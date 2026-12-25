var yd=0,Rl=1,Sd=2;var ua=1,Md=2,cr=3,Qn=0,qt=1,wn=2,xs=0,lr=1,El=2,Tl=3,Al=4,Rd=5;var _s=100,Ed=101,Td=102,Ad=103,wd=104,Ld=200,Cd=201,Pd=202,Id=203,wl=204,Ll=205,Nd=206,Dd=207,Fd=208,Ud=209,Od=210,Bd=211,Hd=212,kd=213,Gd=214,ro=0,ao=1,oo=2,qs=3,co=4,lo=5,ho=6,uo=7,Po=0,zd=1,Vd=2,ei=0,Cl=1,Pl=2,Il=3,Nl=4,Dl=5,Fl=6,da=7,dl="attached",Wd="detached",Ul=300,vs=301,hr=302,Io=303,No=304,zi=1e3,Tn=1001,Ks=1002,xt=1003,Do=1004;var ys=1005;var Ct=1006,ur=1007;var Ln=1008;var ln=1009,Ol=1010,Bl=1011,dr=1012,Fo=1013,kn=1014,gn=1015,Gn=1016,Uo=1017,Oo=1018,Ss=1020,Hl=35902,kl=35899,Gl=1021,zl=1022,Cn=1023,xi=1026,Ti=1027,Bo=1028,Ho=1029,Ki=1030,ko=1031;var Go=1033,fa=33776,pa=33777,ma=33778,ga=33779,zo=35840,Vo=35841,Wo=35842,qo=35843,Ko=36196,Xo=37492,jo=37496,Yo=37488,Jo=37489,ba=37490,Zo=37491,$o=37808,Qo=37809,ec=37810,tc=37811,nc=37812,ic=37813,sc=37814,rc=37815,ac=37816,oc=37817,cc=37818,lc=37819,hc=37820,uc=37821,dc=36492,fc=36494,pc=36495,mc=36283,gc=36284,xa=36285,bc=36286;var os=2300,cs=2301,io=2302,fl=2303,pl=2400,ml=2401,gl=2402,qd=2500;var Vl=0,_a=1,fr=2,Kd=3200;var va=0,Xd=1,Ai="",At="srgb",tn="srgb-linear",kr="linear",tt="srgb";var so=7680;var jd=519,Yd=512,Jd=513,Zd=514,Wl=515,$d=516,Qd=517,ql=518,Kl=519,Xl=35044;var jl="300 es",An=2e3,Xs=2001;function Ip(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=js("canvas");return i.style.display="block",i}var Fu={},Ys=null;function Gr(...i){let e="THREE."+i.shift();Ys?Ys("log",e,...i):console.log(e,...i)}function tf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Re(...i){i=tf(i);let e="THREE."+i.shift();if(Ys)Ys("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ie(...i){i=tf(i);let e="THREE."+i.shift();if(Ys)Ys("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function as(...i){let e=i.join(" ");e in Fu||(Fu[e]=!0,Re(...i))}function nf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sf={[ro]:ro,[oo]:ho,[co]:co,[qs]:lo,[ao]:ao,[ho]:oo,[uo]:uo,[lo]:qs},Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uu=1234567,Br=Math.PI/180,ls=180/Math.PI;function ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function Yl(i,e){return(i%e+e)%e}function Dp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Fp(i,e,t){return i!==e?(t-i)/(e-i):0}function Hr(i,e,t){return(1-t)*i+t*e}function Up(i,e,t,n){return Hr(i,e,1-Math.exp(-t*n))}function Op(i,e=1){return e-Math.abs(Yl(i,e*2)-e)}function Bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function kp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gp(i,e){return i+Math.random()*(e-i)}function zp(i){return i*(.5-Math.random())}function Vp(i){i!==void 0&&(Uu=i);let e=Uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wp(i){return i*Br}function qp(i){return i*ls}function Kp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Xp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*h,o*c);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zl(i,e){if(e.constructor===Float32Array)return i;let t=xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $l(i,e){if(e.constructor===Float32Array)return i;let t=xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pn={DEG2RAD:Br,RAD2DEG:ls,generateUUID:ti,clamp:Xe,euclideanModulo:Yl,mapLinear:Dp,inverseLerp:Fp,lerp:Hr,damp:Up,pingpong:Op,smoothstep:Bp,smootherstep:Hp,randInt:kp,randFloat:Gp,randFloatSpread:zp,seededRandom:Vp,degToRad:Wp,radToDeg:qp,isPowerOfTwo:Kp,ceilPowerOfTwo:Xp,floorPowerOfTwo:Jl,setQuaternionFromProperEuler:jp,normalize:$l,denormalize:Zl},ih=class ih{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ih.prototype.isVector2=!0;var He=ih,nt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==p||h!==m){let g=l*f+c*p+h*m+u*_;g<0&&(f=-f,p=-p,m=-m,_=-_,g=-g);let d=1-o;if(g<.9995){let x=Math.acos(g),y=Math.sin(x);d=Math.sin(d*x)/y,o=Math.sin(o*x)/y,l=l*d+f*o,c=c*d+p*o,h=h*d+m*o,u=u*d+_*o}else{l=l*d+f*o,c=c*d+p*o,h=h*d+m*o,u=u*d+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*p-c*f,e[t+1]=l*m+h*f+c*u-o*p,e[t+2]=c*m+h*p+o*f-l*u,e[t+3]=h*m-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"YZX":this._x=f*h*u+c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u-f*p*m;break;case"XZY":this._x=f*h*u-c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u+f*p*m;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sh=class sh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zc.copy(this).projectOnVector(e),this.sub(zc)}reflect(e){return this.sub(zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sh.prototype.isVector3=!0;var w=sh,zc=new w,Ou=new nt,rh=class rh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],m=n[8],_=s[0],g=s[3],d=s[6],x=s[1],y=s[4],v=s[7],E=s[2],T=s[5],b=s[8];return r[0]=a*_+o*x+l*E,r[3]=a*g+o*y+l*T,r[6]=a*d+o*v+l*b,r[1]=c*_+h*x+u*E,r[4]=c*g+h*y+u*T,r[7]=c*d+h*v+u*b,r[2]=f*_+p*x+m*E,r[5]=f*g+p*y+m*T,r[8]=f*d+p*v+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,m=t*u+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return as("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(e,t)),this}rotate(e){return as("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-e)),this}translate(e,t){return as("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};rh.prototype.isMatrix3=!0;var Ne=rh,Vc=new Ne,Bu=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){let i={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tt&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tn]:{primaries:e,whitePoint:n,transfer:kr,toXYZ:Bu,fromXYZ:Hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:Bu,fromXYZ:Hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),i}var We=Yp();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,fo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cs===void 0&&(Cs=js("canvas")),Cs.width=e.width,Cs.height=e.height;let s=Cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Cs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jp=0,Js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var Zp=0,qc=new w,Pt=class i extends Xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=Ct,a=Ln,o=Cn,l=ln,c=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ti(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Ks:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Ks:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Ul;Pt.DEFAULT_ANISOTROPY=1;var ah=class ah{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],m=l[9],_=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(p+1)/2,E=(d+1)/2,T=(h+f)/4,b=(u+_)/4,R=(m+g)/4;return y>v&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=b/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=R/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=b/r,s=R/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ah.prototype.isVector4=!0;var rt=ah,po=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zr=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Co=class Co{constructor(e,t,n,s,r,a,o,l,c,h,u,f,p,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,p,m,_,g)}set(e,t,n,s,r,a,o,l,c,h,u,f,p,m,_,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=m,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Co().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),a=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,m=c*h,_=c*u;t[0]=f+_*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,m=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*l,p=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($p,e,Qp)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Fi.crossVectors(n,dn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Fi.crossVectors(n,dn)),Fi.normalize(),Ia.crossVectors(dn,Fi),s[0]=Fi.x,s[4]=Ia.x,s[8]=dn.x,s[1]=Fi.y,s[5]=Ia.y,s[9]=dn.y,s[2]=Fi.z,s[6]=Ia.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],m=n[2],_=n[6],g=n[10],d=n[14],x=n[3],y=n[7],v=n[11],E=n[15],T=s[0],b=s[4],R=s[8],N=s[12],L=s[1],D=s[5],U=s[9],G=s[13],P=s[2],z=s[6],V=s[10],k=s[14],Q=s[3],W=s[7],$=s[11],ee=s[15];return r[0]=a*T+o*L+l*P+c*Q,r[4]=a*b+o*D+l*z+c*W,r[8]=a*R+o*U+l*V+c*$,r[12]=a*N+o*G+l*k+c*ee,r[1]=h*T+u*L+f*P+p*Q,r[5]=h*b+u*D+f*z+p*W,r[9]=h*R+u*U+f*V+p*$,r[13]=h*N+u*G+f*k+p*ee,r[2]=m*T+_*L+g*P+d*Q,r[6]=m*b+_*D+g*z+d*W,r[10]=m*R+_*U+g*V+d*$,r[14]=m*N+_*G+g*k+d*ee,r[3]=x*T+y*L+v*P+E*Q,r[7]=x*b+y*D+v*z+E*W,r[11]=x*R+y*U+v*V+E*$,r[15]=x*N+y*G+v*k+E*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],m=e[3],_=e[7],g=e[11],d=e[15],x=l*p-c*f,y=o*p-c*u,v=o*f-l*u,E=a*p-c*h,T=a*f-l*h,b=a*u-o*h;return t*(_*x-g*y+d*v)-n*(m*x-g*E+d*T)+s*(m*y-_*E+d*b)-r*(m*v-_*T+g*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],m=e[12],_=e[13],g=e[14],d=e[15],x=t*o-n*a,y=t*l-s*a,v=t*c-r*a,E=n*l-s*o,T=n*c-r*o,b=s*c-r*l,R=h*_-u*m,N=h*g-f*m,L=h*d-p*m,D=u*g-f*_,U=u*d-p*_,G=f*d-p*g,P=x*G-y*U+v*D+E*L-T*N+b*R;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/P;return e[0]=(o*G-l*U+c*D)*z,e[1]=(s*U-n*G-r*D)*z,e[2]=(_*b-g*T+d*E)*z,e[3]=(f*T-u*b-p*E)*z,e[4]=(l*L-a*G-c*N)*z,e[5]=(t*G-s*L+r*N)*z,e[6]=(g*v-m*b-d*y)*z,e[7]=(h*b-f*v+p*y)*z,e[8]=(a*U-o*L+c*R)*z,e[9]=(n*L-t*U-r*R)*z,e[10]=(m*T-_*v+d*x)*z,e[11]=(u*v-h*T-p*x)*z,e[12]=(o*N-a*D-l*R)*z,e[13]=(t*D-n*N+s*R)*z,e[14]=(_*y-m*E-g*x)*z,e[15]=(h*E-u*y+f*x)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,m=r*u,_=a*h,g=a*u,d=o*u,x=l*c,y=l*h,v=l*u,E=n.x,T=n.y,b=n.z;return s[0]=(1-(_+d))*E,s[1]=(p+v)*E,s[2]=(m-y)*E,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(f+d))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(m+y)*b,s[9]=(g-x)*b,s[10]=(1-(f+_))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),l=Ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,h=1/o,u=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=An,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===An)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Xs)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=An,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===An)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Xs)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Co.prototype.isMatrix4=!0;var Fe=Co,Ps=new w,Un=new Fe,$p=new w(0,0,0),Qp=new w(1,1,1),Fi=new w,Ia=new w,dn=new w,ku=new Fe,Gu=new nt,jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},e0=0,zu=new w,Is=new nt,ui=new Fe,Na=new w,Lr=new w,t0=new w,n0=new nt,Vu=new w(1,0,0),Wu=new w(0,1,0),qu=new w(0,0,1),Ku={type:"added"},i0={type:"removed"},Ns={type:"childadded",child:null},Kc={type:"childremoved",child:null},ut=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new jn,n=new nt,s=new w(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Ne}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Vu,e)}rotateY(e){return this.rotateOnAxis(Wu,e)}rotateZ(e){return this.rotateOnAxis(qu,e)}translateOnAxis(e,t){return zu.copy(e).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vu,e)}translateY(e){return this.translateOnAxis(Wu,e)}translateZ(e){return this.translateOnAxis(qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Na.copy(e):Na.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Lr,Na,this.up):ui.lookAt(Na,Lr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(ui),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(i0),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,t0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,n0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ut.DEFAULT_UP=new w(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},s0={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),d=this._getHandJoint(c,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=We.workingColorSpace){if(e=Yl(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xc(a,r,e+1/3),this.g=Xc(a,r,e),this.b=Xc(a,r,e-1/3)}return We.colorSpaceToWorking(this,s),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=rf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return We.workingToColorSpace(Jt.copy(this),e),Math.round(Xe(Jt.r*255,0,255))*65536+Math.round(Xe(Jt.g*255,0,255))*256+Math.round(Xe(Jt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(Jt.copy(this),t);let n=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=At){We.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,s=Jt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(Da);let n=Hr(Ui.h,Da.h,t),s=Hr(Ui.s,Da.s,t),r=Hr(Ui.l,Da.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Te;Te.NAMES=rf;var hs=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new w,di=new w,jc=new w,fi=new w,Ds=new w,Fs=new w,Xu=new w,Yc=new w,Jc=new w,Zc=new w,$c=new rt,Qc=new rt,el=new rt,Gi=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),di.subVectors(n,t),jc.subVectors(e,t);let a=On.dot(On),o=On.dot(di),l=On.dot(jc),c=di.dot(di),h=di.dot(jc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return $c.setScalar(0),Qc.setScalar(0),el.setScalar(0),$c.fromBufferAttribute(e,t),Qc.fromBufferAttribute(e,n),el.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($c,r.x),a.addScaledVector(Qc,r.y),a.addScaledVector(el,r.z),a}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),di.subVectors(e,t),On.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),di.subVectors(this.a,this.b),On.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ds.subVectors(s,n),Fs.subVectors(r,n),Yc.subVectors(e,n);let l=Ds.dot(Yc),c=Fs.dot(Yc);if(l<=0&&c<=0)return t.copy(n);Jc.subVectors(e,s);let h=Ds.dot(Jc),u=Fs.dot(Jc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ds,a);Zc.subVectors(e,r);let p=Ds.dot(Zc),m=Fs.dot(Zc);if(m>=0&&p<=m)return t.copy(r);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Fs,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Xu.subVectors(r,s),o=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(Xu,o);let d=1/(g+_+f);return a=_*d,o=f*d,t.copy(n).addScaledVector(Ds,a).addScaledVector(Fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),Ua.subVectors(this.max,Cr),Us.subVectors(e.a,Cr),Os.subVectors(e.b,Cr),Bs.subVectors(e.c,Cr),Oi.subVectors(Os,Us),Bi.subVectors(Bs,Os),ns.subVectors(Us,Bs);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ns.z,ns.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ns.z,0,-ns.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ns.y,ns.x,0];return!tl(t,Us,Os,Bs,Ua)||(t=[1,0,0,0,1,0,0,0,1],!tl(t,Us,Os,Bs,Ua))?!1:(Oa.crossVectors(Oi,Bi),t=[Oa.x,Oa.y,Oa.z],tl(t,Us,Os,Bs,Ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new w,new w,new w,new w,new w,new w,new w,new w],Bn=new w,Fa=new zt,Us=new w,Os=new w,Bs=new w,Oi=new w,Bi=new w,ns=new w,Cr=new w,Ua=new w,Oa=new w,is=new w;function tl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=e.dot(is),c=t.dot(is),h=n.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mt=new w,Ba=new He,r0=0,Lt=class extends Xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?xc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$l(e,this.array)}};var Wr=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qr=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},a0=new zt,Pr=new w,nl=new w,on=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):a0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(nl)),this.expandByPoint(Pr.copy(e.center).sub(nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},o0=0,En=new Fe,il=new ut,Hs=new w,fn=new zt,Ir=new zt,Bt=new w,Vt=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ip(e)?qr:Wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return il.lookAt(e),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(fn.min,Ir.min),fn.expandByPoint(Bt),Bt.addVectors(fn.max,Ir.max),fn.expandByPoint(Bt)):(fn.expandByPoint(Ir.min),fn.expandByPoint(Ir.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bt.fromBufferAttribute(o,c),l&&(Hs.fromBufferAttribute(e,c),Bt.add(Hs)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new w,l[N]=new w;let h=new w,u=new w,f=new w,p=new He,m=new He,_=new He,g=new w,d=new w;function x(N,L,D){c[N]=c[L]=c[D]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,D),p.fromBufferAttribute(r,N),m.fromBufferAttribute(r,L),_.fromBufferAttribute(r,D),u.sub(h),f.sub(h),m.sub(p),_.sub(p);let U=1/(m.x*_.y-_.x*m.y);isFinite(U)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(U),d.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(U),o[N].add(g),o[L].add(g),o[D].add(g),l[N].add(d),l[L].add(d),l[D].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,L=y.length;N<L;++N){let D=y[N],U=D.start,G=D.count;for(let P=U,z=U+G;P<z;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new w,E=new w,T=new w,b=new w;function R(N){T.fromBufferAttribute(s,N),b.copy(T);let L=o[N];v.copy(L),v.sub(T.multiplyScalar(T.dot(L))).normalize(),E.crossVectors(b,L);let U=E.dot(l[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,U)}for(let N=0,L=n.count;N<L;++N)c[N]&&R(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new w,r=new w,a=new w,o=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let d=0;d<h;d++)f[m++]=c[p++]}return new Lt(f,h,u)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$s=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ju(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ju(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ju(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Qt=new w,Qs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?xc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zl(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$l(e,this.data.array)}},sl=new w,c0=new w,l0=new Ne,Hn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sl.subVectors(n,t).cross(c0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||l0.getNormalMatrix(e),s=this.coplanarPoint(sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},h0=0,nn=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=lr,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=Ll,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var mi=new w,rl=new w,Ha=new w,ka=new w,us=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rl.copy(e).add(t).multiplyScalar(.5),Ha.copy(t).sub(e).normalize(),ka.copy(this.origin).sub(rl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ha),o=ka.dot(this.direction),l=-ka.dot(Ha),c=ka.lengthSq(),h=Math.abs(1-a*a),u,f,p,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rl).addScaledVector(Ha,f),p}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,p=e.z-a.z,m=t.x-a.x,_=t.y-a.y,g=t.z-a.z,d=n.x-a.x,x=n.y-a.y,y=n.z-a.z,v=Math.abs(l),E=Math.abs(c),T=Math.abs(h),b,R,N,L,D,U,G,P,z,V,k,Q;if(v>=E&&v>=T?(N=l,U=u,z=m,Q=d,l>=0?(b=c,R=h,L=f,D=p,G=_,P=g,V=x,k=y):(b=h,R=c,L=p,D=f,G=g,P=_,V=y,k=x)):E>=T?(N=c,U=f,z=_,Q=x,c>=0?(b=h,R=l,L=p,D=u,G=g,P=m,V=y,k=d):(b=l,R=h,L=u,D=p,G=m,P=g,V=d,k=y)):(N=h,U=p,z=g,Q=y,h>=0?(b=l,R=c,L=u,D=f,G=m,P=_,V=d,k=x):(b=c,R=l,L=f,D=u,G=_,P=m,V=x,k=d)),N===0)return null;let W=b/N,$=R/N,ee=1/N,xe=L-W*U,Pe=D-$*U,j=G-W*z,pe=P-$*z,ve=V-W*Q,we=k-$*Q,me=ve*pe-we*j,Be=xe*we-Pe*ve,yt=j*Pe-pe*xe;if(s){if(me<0||Be<0||yt<0)return null}else if((me<0||Be<0||yt<0)&&(me>0||Be>0||yt>0))return null;let Ce=me+Be+yt;if(Ce===0)return null;let it=ee*(me*U+Be*z+yt*Q);return(Ce>0?it<0:it>0)?null:this.at(it/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yu=new Fe,ss=new us,Ga=new on,Ju=new w,za=new w,Va=new w,Wa=new w,al=new w,qa=new w,Zu=new w,Ka=new w,et=class extends ut{constructor(e=new Vt,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){qa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(al.fromBufferAttribute(u,e),a?qa.addScaledVector(al,h):qa.addScaledVector(al.sub(t),h))}t.add(qa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(Ga.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Ga,Ju)===null||ss.origin.distanceToSquared(Ju)>(e.far-e.near)**2))&&(Yu.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Yu),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let g=f[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,E=y;v<E;v+=3){let T=o.getX(v),b=o.getX(v+1),R=o.getX(v+2);s=Xa(this,d,e,n,c,h,u,T,b,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){let x=o.getX(g),y=o.getX(g+1),v=o.getX(g+2);s=Xa(this,a,e,n,c,h,u,x,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let g=f[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,E=y;v<E;v+=3){let T=v,b=v+1,R=v+2;s=Xa(this,d,e,n,c,h,u,T,b,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){let x=g,y=g+1,v=g+2;s=Xa(this,a,e,n,c,h,u,x,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function u0(i,e,t,n,s,r,a,o){let l;if(e.side===qt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Qn,o),l===null)return null;Ka.copy(o),Ka.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ka);return c<t.near||c>t.far?null:{distance:c,point:Ka.clone(),object:i}}function Xa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,za),i.getVertexPosition(l,Va),i.getVertexPosition(c,Wa);let h=u0(i,e,t,n,za,Va,Wa,Zu);if(h){let u=new w;Gi.getBarycoord(Zu,za,Va,Wa,u),s&&(h.uv=Gi.getInterpolatedAttribute(s,o,l,c,u,new He)),r&&(h.uv1=Gi.getInterpolatedAttribute(r,o,l,c,u,new He)),a&&(h.normal=Gi.getInterpolatedAttribute(a,o,l,c,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new w,materialIndex:0};Gi.getNormal(za,Va,Wa,f.normal),h.face=f,h.barycoord=u}return h}var Nr=new rt,$u=new rt,Qu=new rt,d0=new rt,ed=new Fe,ja=new w,ol=new on,td=new Fe,cl=new us,Kr=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dl,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ja),this.boundingBox.expandByPoint(ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new on),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ja),this.boundingSphere.expandByPoint(ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ol.copy(this.boundingSphere),ol.applyMatrix4(s),e.ray.intersectsSphere(ol)!==!1&&(td.copy(s).invert(),cl.copy(e.ray).applyMatrix4(td),!(this.boundingBox!==null&&cl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,cl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;$u.fromBufferAttribute(s.attributes.skinIndex,e),Qu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Nr.copy(t),t.set(0,0,0,0)):(Nr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Nr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Qu.getComponent(r);if(a!==0){let o=$u.getComponent(r);ed.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(d0.copy(Nr).applyMatrix4(ed),a)}}return t.isVector4&&(t.w=Nr.w),t.applyMatrix4(this.bindMatrixInverse)}},er=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},tr=class extends Pt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=xt,h=xt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nd=new Fe,f0=new Fe,Xr=class i{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Re("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:f0;nd.multiplyMatrices(o,t[r]),nd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new tr(t,e,e,Cn,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Re("Skeleton: No bone found with UUID:",r),a=new er),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},_i=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ks=new Fe,id=new Fe,Ya=[],sd=new zt,p0=new Fe,Dr=new et,Fr=new on,ds=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,p0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),sd.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new on),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),Fr.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),id.multiplyMatrices(n,ks),Dr.matrixWorld=id,Dr.raycast(e,Ya);for(let a=0,o=Ya.length;a<o;a++){let l=Ya[a];l.instanceId=r,l.object=this,t.push(l)}Ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(s*this.count),s,this.count,Bo,gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rs=new on,m0=new He(.5,.5),Ja=new w,Vi=class{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],m=r[8],_=r[9],g=r[10],d=r[11],x=r[12],y=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-a,p-h,d-m,E-x).normalize(),s[1].setComponents(c+a,p+h,d+m,E+x).normalize(),s[2].setComponents(c+o,p+u,d+_,E+y).normalize(),s[3].setComponents(c-o,p-u,d-_,E-y).normalize(),n)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,p-f,d-g,E-v).normalize();else if(s[4].setComponents(c-l,p-f,d-g,E-v).normalize(),t===An)s[5].setComponents(c+l,p+f,d+g,E+v).normalize();else if(t===Xs)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=m0.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ja.x=s.normal.x>0?e.max.x:e.min.x,Ja.y=s.normal.y>0?e.max.y:e.min.y,Ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rd=new Fe,go=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];rd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vi),n[s].setFromProjectionMatrix(rd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var nr=class extends nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bo=new w,xo=new w,ad=new Fe,Ur=new us,Za=new on,ll=new w,od=new w,fs=class extends ut{constructor(e=new Vt,t=new nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bo.fromBufferAttribute(t,s-1),xo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bo.distanceTo(xo);e.setAttribute("lineDistance",new pt(n,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;ad.copy(s).invert(),Ur.copy(e.ray).applyMatrix4(ad);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=p,g=m-1;_<g;_+=c){let d=h.getX(_),x=h.getX(_+1),y=$a(this,e,Ur,l,d,x,_);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(p),d=$a(this,e,Ur,l,_,g,m-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=p,g=m-1;_<g;_+=c){let d=$a(this,e,Ur,l,_,_+1,_);d&&t.push(d)}if(this.isLineLoop){let _=$a(this,e,Ur,l,m-1,p,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $a(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(bo.fromBufferAttribute(o,s),xo.fromBufferAttribute(o,r),t.distanceSqToSegment(bo,xo,ll,od)>n)return;ll.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ll);if(!(c<e.near||c>e.far))return{distance:c,point:od.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var cd=new w,ld=new w,jr=class extends fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)cd.fromBufferAttribute(t,s),ld.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cd.distanceTo(ld);e.setAttribute("lineDistance",new pt(n,1))}else Re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yr=class extends fs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ir=class extends nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hd=new Fe,bl=new us,Qa=new on,eo=new w,Jr=class extends ut{constructor(e=new Vt,t=new ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;hd.copy(s).invert(),bl.copy(e.ray).applyMatrix4(hd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=f,_=p;m<_;m++){let g=c.getX(m);eo.fromBufferAttribute(u,g),ud(eo,g,l,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=f,_=p;m<_;m++)eo.fromBufferAttribute(u,m),ud(eo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ud(i,e,t,n,s,r,a){let o=bl.distanceSqToPoint(i);if(o<t){let l=new w;bl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Zr=class extends Pt{constructor(e=[],t=vs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$r=class extends Pt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends Pt{constructor(e,t,n=kn,s,r,a,o=xt,l=xt,c,h=xi,u=1){if(h!==xi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qr=class extends vi{constructor(e,t=kn,n=vs,s,r,a=xt,o=xt,l,c=xi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ea=class extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yn=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function m(_,g,d,x,y,v,E,T,b,R,N){let L=v/b,D=E/R,U=v/2,G=E/2,P=T/2,z=b+1,V=R+1,k=0,Q=0,W=new w;for(let $=0;$<V;$++){let ee=$*D-G;for(let xe=0;xe<z;xe++){let Pe=xe*L-U;W[_]=Pe*x,W[g]=ee*y,W[d]=P,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[d]=T>0?1:-1,h.push(W.x,W.y,W.z),u.push(xe/b),u.push(1-$/R),k+=1}}for(let $=0;$<R;$++)for(let ee=0;ee<b;ee++){let xe=f+ee+z*$,Pe=f+ee+z*($+1),j=f+(ee+1)+z*($+1),pe=f+(ee+1)+z*$;l.push(xe,Pe,pe),l.push(Pe,j,pe),Q+=6}o.addGroup(p,Q,N),p+=Q,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var sr=class i extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],m=0,_=[],g=n/2,d=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(p,2));function x(){let v=new w,E=new w,T=0,b=(t-e)/n;for(let R=0;R<=r;R++){let N=[],L=R/r,D=L*(t-e)+e;for(let U=0;U<=s;U++){let G=U/s,P=G*l+o,z=Math.sin(P),V=Math.cos(P);E.x=D*z,E.y=-L*n+g,E.z=D*V,u.push(E.x,E.y,E.z),v.set(z,b,V).normalize(),f.push(v.x,v.y,v.z),p.push(G,1-L),N.push(m++)}_.push(N)}for(let R=0;R<s;R++)for(let N=0;N<r;N++){let L=_[N][R],D=_[N+1][R],U=_[N+1][R+1],G=_[N][R+1];(e>0||N!==0)&&(h.push(L,D,G),T+=3),(t>0||N!==r-1)&&(h.push(D,U,G),T+=3)}c.addGroup(d,T,0),d+=T}function y(v){let E=m,T=new He,b=new w,R=0,N=v===!0?e:t,L=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*L,0),f.push(0,L,0),p.push(.5,.5),m++;let D=m;for(let U=0;U<=s;U++){let P=U/s*l+o,z=Math.cos(P),V=Math.sin(P);b.x=N*V,b.y=g*L,b.z=N*z,u.push(b.x,b.y,b.z),f.push(0,L,0),T.x=z*.5+.5,T.y=V*.5*L+.5,p.push(T.x,T.y),m++}for(let U=0;U<s;U++){let G=E+U,P=D+U;v===!0?h.push(P,P+1,G):h.push(P+1,P,G),R+=3}c.addGroup(d,R,v===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ps=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,p=[],m=[],_=[],g=[];for(let d=0;d<h;d++){let x=d*f-a;for(let y=0;y<c;y++){let v=y*u-r;m.push(v,-x,0),_.push(0,0,1),g.push(y/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){let y=x+c*d,v=x+c*(d+1),E=x+1+c*(d+1),T=x+1+c*d;p.push(y,v,T),p.push(v,E,T)}this.setIndex(p),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ta=class i extends Vt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,p=new w,m=new He;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let d=r+g/n*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<s;_++){let g=_*(n+1);for(let d=0;d<n;d++){let x=d+g,y=x,v=x+n+1,E=x+n+2,T=x+1;o.push(y,v,T),o.push(v,E,T)}}this.setIndex(o),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var na=class i extends Vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new w,p=new w,m=new w;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let d=0;d<=s;d++){let x=d/s*r;p.x=(e+t*Math.cos(g))*Math.cos(x),p.y=(e+t*Math.cos(g))*Math.sin(x),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),m.subVectors(p,f).normalize(),h.push(m.x,m.y,m.z),u.push(d/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let d=(s+1)*_+g-1,x=(s+1)*(_-1)+g-1,y=(s+1)*(_-1)+g,v=(s+1)*_+g;l.push(d,x,v),l.push(x,y,v)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(dd(s))s.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(dd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=Ms(i[t]);for(let s in n)e[s]=n[s]}return e}function dd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function g0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ql(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var af={clone:Ms,merge:Zt},b0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b0,this.fragmentShader=x0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=g0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new w().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_o=class extends Jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wt=class extends nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sn=class extends Wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return as('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){as('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ia=class extends nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Po,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vo=class extends nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yo=class extends nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ki(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Or(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function _0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function fd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function v0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Zn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},So=class extends Zn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pl,endingEnd:pl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ml:r=e,o=2*t-n;break;case gl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ml:a=e,l=2*n-t;break;case gl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,d=-f*g+2*f*_-f*m,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,y=(-1-p)*g+(1.5+p)*_+.5*m,v=p*g-p*_;for(let E=0;E!==o;++E)r[E]=d*a[h+E]+x*a[c+E]+y*a[l+E]+v*a[u+E];return r}},Mo=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ro=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Eo=class extends Zn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),_=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*m;return r}let f=o*2,p=e-1;for(let m=0;m!==o;++m){let _=a[c+m],g=a[l+m],d=p*f+m*2,x=u[d],y=u[d+1],v=e*f+m*2,E=h[v],T=h[v+1],b=S0(n,t,x,E,s);r[m]=of(b,_,y,T,g)}return r}};function of(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function y0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function S0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=of(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=y0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ki(t,this.TimeBufferType),this.values=ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ki(e.times,Array),values:ki(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Or(e.settings)&&(n.settings={inTangents:ki(e.settings.inTangents,Array),outTangents:ki(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Eo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case os:t=this.InterpolantFactoryMethodDiscrete;break;case cs:t=this.InterpolantFactoryMethodLinear;break;case io:t=this.InterpolantFactoryMethodSmooth;break;case fl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return os;case this.InterpolantFactoryMethodLinear:return cs;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Or(this.settings)&&(pd(this.settings.inTangents,e),pd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Or(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ie("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ie("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Np(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ie("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===io,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[f+m]||_!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Or(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function md(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=cs;var yi=class extends cn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=os;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};sa.prototype.ValueTypeName="color";var Si=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Si.prototype.ValueTypeName="number";var To=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)nt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Mi=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}};Mi.prototype.ValueTypeName="quaternion";Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends cn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=os;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Wi.prototype.ValueTypeName="vector";var ra=class{constructor(e="",t=-1,n=[],s=qd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(R0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(cn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=_0(l);l=fd(l,1,h),c=fd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Si(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function M0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return Wi;case"color":return sa;case"quaternion":return Mi;case"bool":case"boolean":return yi;case"string":return Ri}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function R0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=M0(i.type);if(i.times===void 0){let n=[],s=[];v0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Or(i.settings)&&(t.settings={inTangents:ki(i.settings.inTangents,Float32Array),outTangents:ki(i.settings.outTangents,Float32Array)}),t}var Kn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(gd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!gd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ao=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cf=new Ao,$n=class{constructor(e){this.manager=e!==void 0?e:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$n.DEFAULT_MATERIAL_NAME="__DEFAULT";var gi={},xl=class extends Error{constructor(e,t){super(e),this.response=t}},rr=class extends $n{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Kn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(gi[e]!==void 0){gi[e].push({onLoad:t,onProgress:n,onError:s});return}gi[e]=[],gi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Re("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=gi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,m=p!==0,_=0,g=new ReadableStream({start(d){x();function x(){u.read().then(({done:y,value:v})=>{if(y)d.close();else{_+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:p});for(let T=0,b=h.length;T<b;T++){let R=h[T];R.onProgress&&R.onProgress(E)}d.enqueue(v),x()}},y=>{d.error(y)})}}});return new Response(g)}else throw new xl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{Kn.add(`file:${e}`,c);let h=gi[e];delete gi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=gi[e];if(h===void 0)throw this.manager.itemError(e),c;delete gi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gs=new WeakMap,wo=class extends $n{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Kn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Gs.get(a);u===void 0&&(u=[],Gs.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=js("img");function l(){h(),t&&t(this);let u=Gs.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Gs.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Kn.remove(`image:${e}`);let f=Gs.get(this)||[];for(let p=0;p<f.length;p++){let m=f[p];m.onError&&m.onError(u)}Gs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Kn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var aa=class extends $n{constructor(e){super(e)}load(e,t,n,s){let r=new Pt,a=new wo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ms=class extends ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},oa=class extends ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hl=new Fe,bd=new w,xd=new w,ar=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(bd),xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Xs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},to=new w,no=new nt,qn=new w,ca=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(to,no,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(to,no,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hi=new w,_d=new He,vd=new He,wt=class extends ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,_d,vd),t.subVectors(vd,_d)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Br*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_l=class extends ar{constructor(){super(new wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ls*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},la=class extends ms{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _l}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vl=class extends ar{constructor(){super(new wt(90,1,.5,500)),this.isPointLightShadow=!0}},gs=class extends ms{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bs=class extends ca{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yl=class extends ar{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qi=class extends ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new yl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ei=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ul=new WeakMap,ha=class extends $n{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Re("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Re("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Kn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{ul.has(a)===!0?(s&&s(ul.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Kn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ul.set(l,c),Kn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Kn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var zs=-90,Vs=1,or=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wt(zs,Vs,e,t);s.layers=this.layers,this.add(s);let r=new wt(zs,Vs,e,t);r.layers=this.layers,this.add(r);let a=new wt(zs,Vs,e,t);a.layers=this.layers,this.add(a);let o=new wt(zs,Vs,e,t);o.layers=this.layers,this.add(o);let l=new wt(zs,Vs,e,t);l.layers=this.layers,this.add(l);let c=new wt(zs,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Lo=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var eh="\\[\\]\\.:\\/",E0=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",T0="[^"+eh.replace("\\.","")+"]",A0=/((?:WC+[\/:])*)/.source.replace("WC",th),w0=/(WCOD+)?/.source.replace("WCOD",T0),L0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),C0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),P0=new RegExp("^"+A0+w0+L0+C0+"$"),I0=["material","materials","bones","map"],Sl=class{constructor(e,t,n){let s=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E0,"")}static parseTrackName(e){let t=P0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);I0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=Sl;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lx=new Float32Array(1);var oh=class oh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};oh.prototype.isMatrix2=!0;var Ml=oh;function nh(i,e,t,n){let s=N0(n);switch(t){case Gl:return i*e;case Bo:return i*e/s.components*s.byteLength;case Ho:return i*e/s.components*s.byteLength;case Ki:return i*e*2/s.components*s.byteLength;case ko:return i*e*2/s.components*s.byteLength;case zl:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case Go:return i*e*4/s.components*s.byteLength;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:case qo:return Math.max(i,16)*Math.max(e,8)/4;case zo:case Wo:return Math.max(i,8)*Math.max(e,8)/2;case Ko:case Xo:case Yo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jo:case ba:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dc:case fc:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xa:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N0(i){switch(i){case ln:case Ol:return{byteLength:1,components:1};case dr:case Bl:case Gn:return{byteLength:2,components:1};case Uo:case Oo:return{byteLength:2,components:4};case kn:case Fo:case gn:return{byteLength:4,components:1};case Hl:case kl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function F0(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<u.length;p++){let m=u[f],_=u[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,m=u.length;p<m;p++){let _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y0=`#ifdef USE_IRIDESCENCE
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
#endif`,J0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,rm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,am=`vec3 transformedNormal = objectNormal;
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
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Am=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Nm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dm=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,e1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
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
#endif`,r1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,u1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,_1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,v1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,M1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,D1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U1=`uniform sampler2D t2D;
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`#include <common>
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
}`,z1=`#if DEPTH_PACKING == 3200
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
}`,V1=`#define DISTANCE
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
}`,W1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,J1=`uniform vec3 diffuse;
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
}`,Z1=`#define LAMBERT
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
}`,$1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Q1=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,tg=`#define NORMAL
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
}`,ng=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ig=`#define PHONG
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
}`,sg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,rg=`#define STANDARD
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
}`,ag=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,og=`#define TOON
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
}`,cg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,lg=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,dg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,fg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:U0,alphahash_pars_fragment:O0,alphamap_fragment:B0,alphamap_pars_fragment:H0,alphatest_fragment:k0,alphatest_pars_fragment:G0,aomap_fragment:z0,aomap_pars_fragment:V0,batching_pars_vertex:W0,batching_vertex:q0,begin_vertex:K0,beginnormal_vertex:X0,bsdfs:j0,iridescence_fragment:Y0,bumpmap_pars_fragment:J0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:$0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:em,color_fragment:tm,color_pars_fragment:nm,color_pars_vertex:im,color_vertex:sm,common:rm,defaultnormal_vertex:am,displacementmap_pars_vertex:om,displacementmap_vertex:cm,emissivemap_fragment:lm,emissivemap_pars_fragment:hm,colorspace_fragment:um,colorspace_pars_fragment:dm,envmap_fragment:fm,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Am,envmap_vertex:bm,fog_vertex:xm,fog_pars_vertex:_m,fog_fragment:vm,fog_pars_fragment:ym,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:Mm,lights_lambert_fragment:Rm,lights_lambert_pars_fragment:Em,lights_pars_begin:Tm,lights_toon_fragment:wm,lights_toon_pars_fragment:Lm,lights_phong_fragment:Cm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Im,lights_physical_pars_fragment:Nm,lights_fragment_begin:Dm,lights_fragment_maps:Fm,lights_fragment_end:Um,lightprobes_pars_fragment:Om,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Gm,map_fragment:zm,map_pars_fragment:Vm,map_particle_fragment:Wm,map_particle_pars_fragment:qm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:Xm,morphinstance_vertex:jm,morphcolor_vertex:Ym,morphnormal_vertex:Jm,morphtarget_pars_vertex:Zm,morphtarget_vertex:$m,normal_fragment_begin:Qm,normal_fragment_maps:e1,normal_pars_fragment:t1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:r1,clearcoat_normal_fragment_maps:a1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:c1,opaque_fragment:l1,packing:h1,premultiplied_alpha_fragment:u1,project_vertex:d1,dithering_fragment:f1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:b1,shadowmap_pars_vertex:x1,shadowmap_vertex:_1,shadowmask_pars_fragment:v1,skinbase_vertex:y1,skinning_pars_vertex:S1,skinning_vertex:M1,skinnormal_vertex:R1,specularmap_fragment:E1,specularmap_pars_fragment:T1,tonemapping_fragment:A1,tonemapping_pars_fragment:w1,transmission_fragment:L1,transmission_pars_fragment:C1,uv_pars_fragment:P1,uv_pars_vertex:I1,uv_vertex:N1,worldpos_vertex:D1,background_vert:F1,background_frag:U1,backgroundCube_vert:O1,backgroundCube_frag:B1,cube_vert:H1,cube_frag:k1,depth_vert:G1,depth_frag:z1,distance_vert:V1,distance_frag:W1,equirect_vert:q1,equirect_frag:K1,linedashed_vert:X1,linedashed_frag:j1,meshbasic_vert:Y1,meshbasic_frag:J1,meshlambert_vert:Z1,meshlambert_frag:$1,meshmatcap_vert:Q1,meshmatcap_frag:eg,meshnormal_vert:tg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:sg,meshphysical_vert:rg,meshphysical_frag:ag,meshtoon_vert:og,meshtoon_frag:cg,points_vert:lg,points_frag:hg,shadow_vert:ug,shadow_frag:dg,sprite_vert:fg,sprite_frag:pg},fe={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},ii={basic:{uniforms:Zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Zt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Zt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Zt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Zt([fe.points,fe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Zt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Zt([fe.common,fe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Zt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Zt([fe.sprite,fe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Zt([fe.common,fe.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Zt([fe.lights,fe.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};ii.physical={uniforms:Zt([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var _c={r:0,b:0,g:0},mg=new Fe,Pf=new Ne;Pf.set(-1,0,0,0,1,0,0,0,1);function gg(i,e,t,n,s,r){let a=new Te(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function p(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let v=x.backgroundBlurriness>0;y=e.get(y,v)}return y}function m(x){let y=!1,v=p(x);v===null?g(a,o):v&&v.isColor&&(g(v,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,y){let v=p(y);v&&v.isCubeTexture?(c===void 0&&(c=new et(new Yn(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Ms(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pf),c.material.toneMapped=We.getTransfer(v.colorSpace)!==tt,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new et(new ps(2,2),new Jn({name:"BackgroundMaterial",uniforms:Ms(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=We.getTransfer(v.colorSpace)!==tt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,y){x.getRGB(_c,Ql(i)),t.buffers.color.setClear(_c.r,_c.g,_c.b,y,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:m,addToRenderList:_,dispose:d}}function bg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(D,U,G,P,z){let V=!1,k=u(D,P,G,U);r!==k&&(r=k,c(r.object)),V=p(D,P,G,z),V&&m(D,P,G,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(D,U,G,P),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,U,G,P){let z=P.wireframe===!0,V=n[U.id];V===void 0&&(V={},n[U.id]=V);let k=D.isInstancedMesh===!0?D.id:0,Q=V[k];Q===void 0&&(Q={},V[k]=Q);let W=Q[G.id];W===void 0&&(W={},Q[G.id]=W);let $=W[z];return $===void 0&&($=f(l()),W[z]=$),$}function f(D){let U=[],G=[],P=[];for(let z=0;z<t;z++)U[z]=0,G[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:P,object:D,attributes:{},index:null}}function p(D,U,G,P){let z=r.attributes,V=U.attributes,k=0,Q=G.getAttributes();for(let W in Q)if(Q[W].location>=0){let ee=z[W],xe=V[W];if(xe===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(xe=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(xe=D.instanceColor)),ee===void 0||ee.attribute!==xe||xe&&ee.data!==xe.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function m(D,U,G,P){let z={},V=U.attributes,k=0,Q=G.getAttributes();for(let W in Q)if(Q[W].location>=0){let ee=V[W];ee===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor));let xe={};xe.attribute=ee,ee&&ee.data&&(xe.data=ee.data),z[W]=xe,k++}r.attributes=z,r.attributesNum=k,r.index=P}function _(){let D=r.newAttributes;for(let U=0,G=D.length;U<G;U++)D[U]=0}function g(D){d(D,0)}function d(D,U){let G=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;G[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),z[D]!==U&&(i.vertexAttribDivisor(D,U),z[D]=U)}function x(){let D=r.newAttributes,U=r.enabledAttributes;for(let G=0,P=U.length;G<P;G++)U[G]!==D[G]&&(i.disableVertexAttribArray(G),U[G]=0)}function y(D,U,G,P,z,V,k){k===!0?i.vertexAttribIPointer(D,U,G,z,V):i.vertexAttribPointer(D,U,G,P,z,V)}function v(D,U,G,P){_();let z=P.attributes,V=G.getAttributes(),k=U.defaultAttributeValues;for(let Q in V){let W=V[Q];if(W.location>=0){let $=z[Q];if($===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let ee=$.normalized,xe=$.itemSize,Pe=e.get($);if(Pe===void 0)continue;let j=Pe.buffer,pe=Pe.type,ve=Pe.bytesPerElement,we=pe===i.INT||pe===i.UNSIGNED_INT||$.gpuType===Fo;if($.isInterleavedBufferAttribute){let me=$.data,Be=me.isInterleavedBuffer===!0?me.stride:me.itemSize,yt=$.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ce=0;Ce<W.locationSize;Ce++)d(W.location+Ce,me.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ce=0;Ce<W.locationSize;Ce++)g(W.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ce=0;Ce<W.locationSize;Ce++)y(W.location+Ce,xe/W.locationSize,pe,ee,Be*ve,(yt+xe/W.locationSize*Ce)*ve,we)}else{if($.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)d(W.location+me,$.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let me=0;me<W.locationSize;me++)g(W.location+me);i.bindBuffer(i.ARRAY_BUFFER,j);for(let me=0;me<W.locationSize;me++)y(W.location+me,xe/W.locationSize,pe,ee,xe*ve,xe/W.locationSize*me*ve,we)}}else if(k!==void 0){let ee=k[Q];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(W.location,ee);break;case 3:i.vertexAttrib3fv(W.location,ee);break;case 4:i.vertexAttrib4fv(W.location,ee);break;default:i.vertexAttrib1fv(W.location,ee)}}}}x()}function E(){N();for(let D in n){let U=n[D];for(let G in U){let P=U[G];for(let z in P){let V=P[z];for(let k in V)h(V[k].object),delete V[k];delete P[z]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let G in U){let P=U[G];for(let z in P){let V=P[z];for(let k in V)h(V[k].object),delete V[k];delete P[z]}}delete n[D.id]}function b(D){for(let U in n){let G=n[U];for(let P in G){let z=G[P];if(z[D.id]===void 0)continue;let V=z[D.id];for(let k in V)h(V[k].object),delete V[k];delete z[D.id]}}}function R(D){for(let U in n){let G=n[U],P=D.isInstancedMesh===!0?D.id:0,z=G[P];if(z!==void 0){for(let V in z){let k=z[V];for(let Q in k)h(k[Q].object),delete k[Q];delete z[V]}delete G[P],Object.keys(G).length===0&&delete n[U]}}}function N(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:R,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function xg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _g(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Cn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let R=b===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ln&&b!==gn&&!R&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,maxSamples:E,samples:T}}function vg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Hn,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,y=x*4,v=d.clippingState||null;l.value=v,v=h(m,f,y,p);for(let E=0;E!==y;++E)v[E]=t[E];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let d=p+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,v=p;y!==_;++y,v+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Ma=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:xs});r.uniforms.tEquirect.value=t;let a=new et(s,r),o=t.minFilter;return t.minFilter===Ln&&(t.minFilter=Ct),new or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},lf=256,yg=3,Sg=20,If=256,Nf=16,Mg=3,Rg=new w,Eg=new Te,mr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new or(1,10,null),this._boxMesh=new et(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Rg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Eg));let g=new or(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lf,Jl(e))}_fromTexture(e,t){e.mapping===vs||e.mapping===hr?this._setSize(e.image.length===0?lf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hf(e,!1,!1),n=Math.log2(e)-yg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===vs||e.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tg(),this._integrationMaterial=Ag());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Mg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(If*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function hf(i,e,t){return new Ma(i,{minFilter:Ln,generateMipmaps:e,type:Gn,colorSpace:tn,depthBuffer:t})}function Ra(i,e,t){return new Jn({name:i,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:qt,blending:xs,depthTest:!1,depthWrite:!1})}function Tg(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${If}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ag(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wg(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function uf(){return Ra("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function df(){return Ra("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Io||p===No)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new Ma(m.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===Io||p===No,_=p===vs||p===hr;if(m||_){let g=t.get(f),d=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new mr(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return m&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new mr(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,p){return p===Io?f.mapping=vs:p===No&&(f.mapping=hr),f}function l(f){let p=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&p++;return p===m}function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Cg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&as("WebGLRenderer: "+n+" extension not supported."),s}}}function Pg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function u(m){let _=m.index,g=m.attributes.position,d=0;if(g===void 0)return;let x=_!==null?_.array.length:g.array.length/3-1,y=g.count>=65535?qr:Wr,v=new y(Math.ceil(x/3)*6,1),E=v.array;if(_!==null){let b=_.array;d=_.version;for(let R=0,N=0;R<x;R+=3){let L=b[R+0],D=b[R+1],U=b[R+2];E[N++]=L,E[N++]=D,E[N++]=D,E[N++]=U,E[N++]=U,E[N++]=L}}else{d=g.version;for(let b=0,R=0;b<x;b+=3){let N=b+0,L=b+1,D=b+2;E[R++]=N,E[R++]=L,E[R++]=L,E[R++]=D,E[R++]=D,E[R++]=N}}v.version=d;let T=r.get(m);T&&e.remove(T),r.set(m,v)}function f(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function Ig(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*a,p),t.update(f,n,p))}function h(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let _=0;for(let g=0;g<p;g++)_+=f[g];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ng(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dg(i,e,t){let n=new WeakMap,s=new rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let N=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let v=o.attributes.position.count*y,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*E*4*u),b=new zr(T,v,E,u);b.type=gn,b.needsUpdate=!0;let R=y*4;for(let L=0;L<u;L++){let D=g[L],U=d[L],G=x[L],P=v*E*4*L;for(let z=0;z<D.count;z++){let V=z*R;p===!0&&(s.fromBufferAttribute(D,z),T[P+V+0]=s.x,T[P+V+1]=s.y,T[P+V+2]=s.z,T[P+V+3]=0),m===!0&&(s.fromBufferAttribute(U,z),T[P+V+4]=s.x,T[P+V+5]=s.y,T[P+V+6]=s.z,T[P+V+7]=0),_===!0&&(s.fromBufferAttribute(G,z),T[P+V+8]=s.x,T[P+V+9]=s.y,T[P+V+10]=s.z,T[P+V+11]=G.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new He(v,E)},n.set(o,f),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Fg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Ug={[Cl]:"LINEAR_TONE_MAPPING",[Pl]:"REINHARD_TONE_MAPPING",[Il]:"CINEON_TONE_MAPPING",[Nl]:"ACES_FILMIC_TONE_MAPPING",[Fl]:"AGX_TONE_MAPPING",[da]:"NEUTRAL_TONE_MAPPING",[Dl]:"CUSTOM_TONE_MAPPING"};function Og(i,e,t,n,s,r){let a=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Vt;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let u=new _o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new et(h,u),p=new bs(-1,1,1,-1,0,1),m=null,_=null,g=!1,d,x=null,y=[],v=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let b=0;b<y.length;b++){let R=y[b];R.setSize&&R.setSize(E,T)}},this.setEffects=function(E){y=E,v=y.length>0&&y[0].isRenderPass===!0;let T=a.width,b=a.height;y.length>0&&o===null&&(o=new pn(T,b,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(T,b,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&y.some(N=>N.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new vi(T,b),r===!0&&(c.format=Ti,c.type=Ss)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let N=0;N<y.length;N++){let L=y[N];L.setSize&&L.setSize(T,b),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(E,T){if(g||E.toneMapping===ei&&y.length===0)return!1;if(x=T,T!==null){let b=T.width,R=T.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return v===!1&&E.setRenderTarget(a),d=E.toneMapping,E.toneMapping=ei,!0},this.hasRenderPass=function(){return v},this.end=function(E,T){E.toneMapping=d,g=!0;let b=a,R=o;for(let N=0;N<y.length;N++){let L=y[N];L.enabled!==!1&&(L.render(E,R,b,T),L.needsSwap!==!1&&(b=R,R=R===o?l:o))}if(m!==E.outputColorSpace||_!==E.toneMapping){m=E.outputColorSpace,_=E.toneMapping,u.defines={},We.getTransfer(m)===tt&&(u.defines.SRGB_TRANSFER="");let N=Ug[_];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,E.setRenderTarget(x),E.render(f,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Df=new Pt,Ff=new vi(1,1),Uf=new Qr(1),Of=new zr,Bf=new mo,Hf=new Zr,ff=[],pf=[],mf=new Float32Array(16),gf=new Float32Array(9),bf=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sc(i,e){let t=pf[e];t===void 0&&(t=new Int32Array(e),pf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(It(t,n))return;bf.set(n),i.uniformMatrix2fv(this.addr,!1,bf),Nt(t,n)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(It(t,n))return;gf.set(n),i.uniformMatrix3fv(this.addr,!1,gf),Nt(t,n)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(It(t,n))return;mf.set(n),i.uniformMatrix4fv(this.addr,!1,mf),Nt(t,n)}}function qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function Yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function Mc(i){return i.version===0&&(i.compareFunction=Kl,i.needsUpdate=!0),i}function Qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mc(Ff):r=Df,t.setTexture2D(e||r,s)}function eb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bf,s)}function tb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mc(Uf):r=Hf,t.setTextureCube(e||r,s)}function nb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Of,s)}function ib(i){switch(i){case 5126:return Bg;case 35664:return Hg;case 35665:return kg;case 35666:return Gg;case 35674:return zg;case 35675:return Vg;case 35676:return Wg;case 5124:case 35670:return qg;case 35667:case 35671:return Kg;case 35668:case 35672:return Xg;case 35669:case 35673:return jg;case 5125:return Yg;case 36294:return Jg;case 36295:return Zg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return nb}}function sb(i,e){i.uniform1fv(this.addr,e)}function rb(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function ab(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function ob(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function cb(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lb(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hb(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ub(i,e){i.uniform1iv(this.addr,e)}function db(i,e){i.uniform2iv(this.addr,e)}function fb(i,e){i.uniform3iv(this.addr,e)}function pb(i,e){i.uniform4iv(this.addr,e)}function mb(i,e){i.uniform1uiv(this.addr,e)}function gb(i,e){i.uniform2uiv(this.addr,e)}function bb(i,e){i.uniform3uiv(this.addr,e)}function xb(i,e){i.uniform4uiv(this.addr,e)}function _b(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Mc(Ff):a=Df;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function vb(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bf,r[a])}function yb(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Mc(Uf):a=Hf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Sb(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Of,r[a])}function Mb(i){switch(i){case 5126:return sb;case 35664:return rb;case 35665:return ab;case 35666:return ob;case 35674:return cb;case 35675:return lb;case 35676:return hb;case 5124:case 35670:return ub;case 35667:case 35671:return db;case 35668:case 35672:return fb;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return gb;case 36295:return bb;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return yb;case 36289:case 36303:case 36311:case 36292:return Sb}}var hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ib(t.type)}},uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mb(t.type)}},dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ch=/(\w+)(\])?(\[|\.)?/g;function xf(i,e){i.seq.push(e),i.map[e.id]=e}function Rb(i,e,t){let n=i.name,s=n.length;for(ch.lastIndex=0;;){let r=ch.exec(n),a=ch.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xf(t,c===void 0?new hh(o,i,e):new uh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new dh(o),xf(t,u)),t=u}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Rb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function _f(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Eb=37297,Tb=0;function Ab(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vf=new Ne;function wb(i){We._getMatrix(vf,We.workingColorSpace,i);let e=`mat3( ${vf.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case kr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ab(i.getShaderSource(e),o)}else return r}function Lb(i,e){let t=wb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cb={[Cl]:"Linear",[Pl]:"Reinhard",[Il]:"Cineon",[Nl]:"ACESFilmic",[Fl]:"AgX",[da]:"Neutral",[Dl]:"Custom"};function Pb(i,e){let t=Cb[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vc=new w;function Ib(){We.getLuminanceCoefficients(vc);let i=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function Db(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Sa(i){return i!==""}function Sf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ub=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(i){return i.replace(Ub,Ob)}function Ob(i,e){let t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fh(t)}var Bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(Bb,Hb)}function Hb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ef(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var kb={[ua]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function Gb(i){return kb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zb={[hr]:"ENVMAP_MODE_REFRACTION"};function Vb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wb={[Po]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[Vd]:"ENVMAP_BLENDING_ADD"};function qb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wb[i.combine]||"ENVMAP_BLENDING_NONE"}function Kb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Gb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vb(t),u=qb(t),f=Nb(t),p=Db(r),m=s.createProgram(),_,g,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Sa).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Sa).join(`
`),g.length>0&&(g+=`
`)):(_=[Ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),g=[Ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Ve.tonemapping_pars_fragment:"",t.toneMapping!==ei?Pb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Lb("linearToOutputTexel",t.outputColorSpace),Ib(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),a=fh(a),a=Sf(a,t),a=Mf(a,t),o=fh(o),o=Sf(o,t),o=Mf(o,t),a=Rf(a),o=Rf(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=d+_+a,y=d+g+o,v=_f(s,s.VERTEX_SHADER,x),E=_f(s,s.FRAGMENT_SHADER,y);s.attachShader(m,v),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(L){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(v)||"",G=s.getShaderInfoLog(E)||"",P=D.trim(),z=U.trim(),V=G.trim(),k=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,E);else{let W=yf(s,v,"vertex"),$=yf(s,E,"fragment");Ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+W+`
`+$)}else P!==""?Re("WebGLProgram: Program Info Log:",P):(z===""||V==="")&&(Q=!1);Q&&(L.diagnostics={runnable:k,programLog:P,vertexShader:{log:z,prefix:_},fragmentShader:{log:V,prefix:g}})}s.deleteShader(v),s.deleteShader(E),b=new pr(s,m),R=Fb(s,m)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let R;this.getAttributes=function(){return R===void 0&&T(this),R};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,Eb)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=E,this}var Xb=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mh(e),t.set(e,n)),n}},mh=class{constructor(e){this.id=Xb++,this.code=e,this.usedTimes=0}};function jb(i){return i===Ki||i===ba||i===xa}function Yb(i,e,t,n,s,r){let a=new Vr,o=new ph,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,R,N,L,D,U){let G=L.fog,P=D.geometry,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,k=e.get(b.envMap||z,V),Q=f[b.type],W=n.precision;b.precision!==null&&(W=n.getMaxPrecision(b.precision),W!==b.precision&&Re("WebGLProgram.getParameters:",b.precision,"not supported, using",W,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ee=$!==void 0?$.length:0,xe=0;P.morphAttributes.position!==void 0&&(xe=1),P.morphAttributes.normal!==void 0&&(xe=2),P.morphAttributes.color!==void 0&&(xe=3);let Pe,j,pe,ve;if(Q){let de=ii[Q];Pe=de.vertexShader,j=de.fragmentShader}else{Pe=b.vertexShader,j=b.fragmentShader;let de=o.getVertexShaderStage(b),st=o.getFragmentShaderStage(b);o.update(b,de,st),pe=de.id,ve=st.id}let we=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Be=D.isInstancedMesh===!0,yt=D.isBatchedMesh===!0,Ce=!!b.map,it=!!b.matcap,ot=!!k,je=ot&&k.isPMREMTexture===!0,kt=!!b.aoMap,Et=!!b.lightMap,an=!!b.bumpMap&&b.wireframe===!1,mt=!!b.normalMap,Wn=!!b.displacementMap,Ft=!!b.emissiveMap,yn=!!b.metalnessMap,Sn=!!b.roughnessMap,Mn=b.anisotropy>0,F=b.clearcoat>0,Rn=b.diffuseRoughness>0,dt=b.dispersion>0,ft=b.retroreflectivity>0,ue=b.iridescence>0,Tt=b.sheen>0,Le=b.transmission>0,De=Mn&&!!b.anisotropyMap,A=F&&!!b.clearcoatMap,S=F&&!!b.clearcoatNormalMap,B=F&&!!b.clearcoatRoughnessMap,te=Rn&&!!b.diffuseRoughnessMap,Z=ue&&!!b.iridescenceMap,se=ue&&!!b.iridescenceThicknessMap,le=Tt&&!!b.sheenColorMap,X=Tt&&!!b.sheenRoughnessMap,Y=!!b.specularMap,ae=!!b.specularColorMap,C=!!b.specularIntensityMap,J=Le&&!!b.transmissionMap,K=Le&&!!b.thicknessMap,oe=!!b.gradientMap,ie=!!b.alphaMap,re=b.alphaTest>0,Ee=!!b.alphaHash,ze=!!b.extensions,ne=ei;b.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Ae=je?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ke={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:Pe,fragmentShader:j,defines:b.defines,customVertexShaderID:pe,customFragmentShaderID:ve,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:W,batching:yt,batchingColor:yt&&D._colorsTexture!==null,instancing:Be,instancingColor:Be&&D.instanceColor!==null,instancingMorph:Be&&D.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ce,matcap:it,envMap:ot,envMapMode:ot&&k.mapping,envMapPMREM:je,envMapMaxLod:je?Ae.length-1:null,envMapSize:je?Ae[0].width:null,aoMap:kt,lightMap:Et,bumpMap:an,normalMap:mt,displacementMap:Wn,emissiveMap:Ft,normalMapObjectSpace:mt&&b.normalMapType===Xd,normalMapTangentSpace:mt&&b.normalMapType===va,packedNormalMap:mt&&b.normalMapType===va&&jb(b.normalMap.format),metalnessMap:yn,roughnessMap:Sn,anisotropy:Mn,anisotropyMap:De,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:B,diffuseRoughness:Rn,diffuseRoughnessMap:te,dispersion:dt,retroreflection:ft,iridescence:ue,iridescenceMap:Z,iridescenceThicknessMap:se,sheen:Tt,sheenColorMap:le,sheenRoughnessMap:X,specularMap:Y,specularColorMap:ae,specularIntensityMap:C,transmission:Le,transmissionMap:J,thicknessMap:K,gradientMap:oe,opaque:b.transparent===!1&&b.blending===lr&&b.alphaToCoverage===!1,alphaMap:ie,alphaTest:re,alphaHash:Ee,combine:b.combine,mapUv:Ce&&p(b.map.channel),aoMapUv:kt&&p(b.aoMap.channel),lightMapUv:Et&&p(b.lightMap.channel),bumpMapUv:an&&p(b.bumpMap.channel),normalMapUv:mt&&p(b.normalMap.channel),displacementMapUv:Wn&&p(b.displacementMap.channel),emissiveMapUv:Ft&&p(b.emissiveMap.channel),metalnessMapUv:yn&&p(b.metalnessMap.channel),roughnessMapUv:Sn&&p(b.roughnessMap.channel),anisotropyMapUv:De&&p(b.anisotropyMap.channel),clearcoatMapUv:A&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:se&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:le&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:X&&p(b.sheenRoughnessMap.channel),specularMapUv:Y&&p(b.specularMap.channel),specularColorMapUv:ae&&p(b.specularColorMap.channel),specularIntensityMapUv:C&&p(b.specularIntensityMap.channel),transmissionMapUv:J&&p(b.transmissionMap.channel),thicknessMapUv:K&&p(b.thicknessMap.channel),alphaMapUv:ie&&p(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(mt||Mn),vertexNormals:!!P.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Ce||ie),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||P.attributes.normal===void 0&&mt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:xe,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:U.filter(de=>de.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ce&&b.map.isVideoTexture===!0&&We.getTransfer(b.map.colorSpace)===tt,decodeVideoTextureEmissive:Ft&&b.emissiveMap.isVideoTexture===!0&&We.getTransfer(b.emissiveMap.colorSpace)===tt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===wn,flipSided:b.side===qt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ze&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&b.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function _(b){let R=[];if(b.shaderID?R.push(b.shaderID):(R.push(b.customVertexShaderID),R.push(b.customFragmentShaderID)),b.defines!==void 0)for(let N in b.defines)R.push(N),R.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(g(R,b),d(R,b),R.push(i.outputColorSpace)),R.push(b.customProgramCacheKey),R.join()}function g(b,R){b.push(R.precision),b.push(R.outputColorSpace),b.push(R.envMapMode),b.push(R.envMapPMREM),b.push(R.envMapMaxLod),b.push(R.envMapSize),b.push(R.mapUv),b.push(R.alphaMapUv),b.push(R.lightMapUv),b.push(R.aoMapUv),b.push(R.bumpMapUv),b.push(R.normalMapUv),b.push(R.displacementMapUv),b.push(R.emissiveMapUv),b.push(R.metalnessMapUv),b.push(R.roughnessMapUv),b.push(R.anisotropyMapUv),b.push(R.clearcoatMapUv),b.push(R.clearcoatNormalMapUv),b.push(R.clearcoatRoughnessMapUv),b.push(R.diffuseRoughnessMapUv),b.push(R.iridescenceMapUv),b.push(R.iridescenceThicknessMapUv),b.push(R.sheenColorMapUv),b.push(R.sheenRoughnessMapUv),b.push(R.specularMapUv),b.push(R.specularColorMapUv),b.push(R.specularIntensityMapUv),b.push(R.transmissionMapUv),b.push(R.thicknessMapUv),b.push(R.combine),b.push(R.fogExp2),b.push(R.sizeAttenuation),b.push(R.morphTargetsCount),b.push(R.numSunLights),b.push(R.numDirLights),b.push(R.numPointLights),b.push(R.numSpotLights),b.push(R.numSpotLightMaps),b.push(R.numHemiLights),b.push(R.numRectAreaLights),b.push(R.numSunLightShadows),b.push(R.numDirLightShadows),b.push(R.numPointLightShadows),b.push(R.numSpotLightShadows),b.push(R.numSpotLightShadowsWithMaps),b.push(R.numLightProbes),b.push(R.numLightProbeGrids),b.push(R.shadowMapType),b.push(R.toneMapping),b.push(R.numClippingPlanes),b.push(R.numClipIntersection),b.push(R.depthPacking)}function d(b,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let R=f[b.type],N;if(R){let L=ii[R];N=af.clone(L.uniforms)}else N=b.uniforms;return N}function y(b,R){let N=h.get(R);return N!==void 0?++N.usedTimes:(N=new Kb(i,R,b,s),c.push(N),h.set(R,N)),N}function v(b){if(--b.usedTimes===0){let R=c.indexOf(b);c[R]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function E(b){o.remove(b)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:y,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:T}}function Jb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Tf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Af(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,m,_,g,d){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:d},i[e]=x):(x.id=f.id,x.object=f,x.geometry=p,x.material=m,x.materialVariant=a(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=g,x.group=d),e++,x}function l(f,p,m,_,g,d,x){x.reversedDepth===!0&&(g=-g);let y=o(f,p,m,_,g,d);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):t.push(y)}function c(f,p,m,_,g,d){let x=o(f,p,m,_,g,d);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,p){t.length>1&&t.sort(f||Zb),n.length>1&&n.sort(p||Tf),s.length>1&&s.sort(p||Tf)}function u(){for(let f=e,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function $b(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Af,i.set(n,[a])):s>=r.length?(a=new Af,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Te};break;case"SpotLight":t={position:new w,direction:new w,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new w,halfWidth:new w,halfHeight:new w};break}return i[e.id]=t,t}}}function e2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var t2=0;function n2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function i2(i){let e=new Qb,t=e2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);let s=new w,r=new Fe,a=new Fe;function o(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,m=0,_=0,g=0,d=0,x=0,y=0,v=0,E=0,T=0,b=0,R=0,N=0,L=0;c.sort(n2);for(let U=0,G=c.length;U<G;U++){let P=c[U],z=P.color,V=P.intensity,k=P.distance,Q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ki?Q=P.shadow.map.texture:Q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*V,u+=z.g*V,f+=z.b*V;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],V);L++}else if(P.isSunLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,ee=t.get(P);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[m]=ee,n.sunShadowMap[m]=Q;let xe=$.getViewportCount();for(let Pe=0;Pe<xe;Pe++)n.sunShadowMatrix[_+Pe]=$.getMatrix(Pe),n.sunShadowCascade[_+Pe]=$._cascadeData[Pe];_+=xe,m++}n.sun[p]=W,p++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,ee=t.get(P);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,n.directionalShadow[g]=ee,n.directionalShadowMap[g]=Q,n.directionalShadowMatrix[g]=P.shadow.matrix,E++}n.directional[g]=W,g++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(z).multiplyScalar(V),W.distance=k,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[x]=W;let $=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,$.updateMatrices(P),P.castShadow&&N++),n.spotLightMatrix[x]=$.matrix,P.castShadow){let ee=t.get(P);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,n.spotShadow[x]=ee,n.spotShadowMap[x]=Q,b++}x++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(z).multiplyScalar(V),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=W,y++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let $=P.shadow,ee=t.get(P);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,ee.shadowCameraNear=$.camera.near,ee.shadowCameraFar=$.camera.far,n.pointShadow[d]=ee,n.pointShadowMap[d]=Q,n.pointShadowMatrix[d]=P.shadow.matrix,T++}n.point[d]=W,d++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(V),W.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[v]=W,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.sunLength!==p||D.directionalLength!==g||D.pointLength!==d||D.spotLength!==x||D.rectAreaLength!==y||D.hemiLength!==v||D.numSunShadows!==m||D.numDirectionalShadows!==E||D.numPointShadows!==T||D.numSpotShadows!==b||D.numSpotMaps!==R||D.numLightProbes!==L)&&(n.sun.length=p,n.directional.length=g,n.spot.length=x,n.rectArea.length=y,n.point.length=d,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+R-N,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=L,D.sunLength=p,D.directionalLength=g,D.pointLength=d,D.spotLength=x,D.rectAreaLength=y,D.hemiLength=v,D.numSunShadows=m,D.numDirectionalShadows=E,D.numPointShadows=T,D.numSpotShadows=b,D.numSpotMaps=R,D.numLightProbes=L,n.version=t2++)}function l(c,h){let u=0,f=0,p=0,m=0,_=0,g=0,d=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){let v=c[x];if(v.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(d),u++}else if(v.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),f++}else if(v.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),m++}else if(v.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(v.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(d),p++}else if(v.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(d),g++}}}return{setup:o,setupView:l,state:n}}function wf(i){let e=new i2(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function s2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new wf(i),e.set(s,[o])):r>=a.length?(o=new wf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var r2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,o2=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],c2=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],Lf=new Fe,ya=new w,lh=new w;function l2(i,e,t){let n=new Vi,s=new He,r=new He,a=new rt,o=new vo,l=new yo,c={},h=t.maxTextureSize,u={[Qn]:qt,[qt]:Qn,[wn]:wn},f=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:r2,fragmentShader:a2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Vt;m.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new et(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let d=this.type;this.render=function(T,b,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Md&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ua);let N=i.getRenderTarget(),L=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(xs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let G=d!==this.type;G&&b.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=T.length;P<z;P++){let V=T[P],k=V.shadow;if(k===void 0){Re("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Q=k.getFrameExtents();s.multiply(Q),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,k.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||G===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===cr){if(V.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new pn(s.x,s.y,{format:Ki,type:Gn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new vi(s.x,s.y,gn),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=xi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=xt,k.map.depthTexture.magFilter=xt}else V.isPointLight?(k.map=new Ma(s.x),k.map.depthTexture=new Qr(s.x,kn)):(k.map=new pn(s.x,s.y),k.map.depthTexture=new vi(s.x,s.y,kn)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=xi,this.type===ua?(k.map.depthTexture.compareFunction=W?ql:Wl,k.map.depthTexture.minFilter=Ct,k.map.depthTexture.magFilter=Ct):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=xt,k.map.depthTexture.magFilter=xt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,R);let ee=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:R.layers;for(let xe=0;xe<$;xe++){let Pe=k.getCamera(xe);if(V.isPointLight){let j=k.camera,pe=k.matrix,ve=V.distance||j.far;ve!==j.far&&(j.far=ve,j.updateProjectionMatrix()),ya.setFromMatrixPosition(V.matrixWorld),j.position.copy(ya),lh.copy(j.position),lh.add(o2[xe]),j.up.copy(c2[xe]),j.lookAt(lh),j.updateMatrixWorld(),pe.makeTranslation(-ya.x,-ya.y,-ya.z),Lf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Lf,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(k.map),i.clear());let j=k.getViewport(xe);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(a)}n=k.getFrustum(xe),v(b,R,Pe,V,ee,this.type)}k.isPointLightShadow!==!0&&this.type===cr&&x(k,R),k.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(N,L,D)};function x(T,b){let R=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new pn(s.x,s.y,{format:Ki,type:Gn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,R,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,R,p,_,null)}function y(T,b,R,N){let L=null,D=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)L=D;else if(L=R.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let U=L.uuid,G=b.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let z=P[G];z===void 0&&(z=L.clone(),P[G]=z,b.addEventListener("dispose",E)),L=z}if(L.visible=b.visible,L.wireframe=b.wireframe,N===cr?L.side=b.shadowSide!==null?b.shadowSide:b.side:L.side=b.shadowSide!==null?b.shadowSide:u[b.side],L.alphaMap=b.alphaMap,L.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,L.map=b.map,L.clipShadows=b.clipShadows,L.clippingPlanes=b.clippingPlanes,L.clipIntersection=b.clipIntersection,L.displacementMap=b.displacementMap,L.displacementScale=b.displacementScale,L.displacementBias=b.displacementBias,L.wireframeLinewidth=b.wireframeLinewidth,L.linewidth=b.linewidth,R.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let U=i.properties.get(L);U.light=R}return L}function v(T,b,R,N,L,D){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===cr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let P=e.update(T),z=T.material;if(Array.isArray(z)){let V=P.groups;for(let k=0,Q=V.length;k<Q;k++){let W=V[k],$=z[W.materialIndex];if($&&$.visible){let ee=y(T,$,N,D);T.onBeforeShadow(i,T,b,R,P,ee,W),i.renderBufferDirect(R,null,P,ee,T,W),T.onAfterShadow(i,T,b,R,P,ee,W)}}}else if(z.visible){let V=y(T,z,N,D);T.onBeforeShadow(i,T,b,R,P,V,null),i.renderBufferDirect(R,null,P,V,T,null),T.onAfterShadow(i,T,b,R,P,V,null)}}let G=T.children;for(let P=0,z=G.length;P<z;P++)v(G[P],b,R,N,L,D)}function E(T){T.target.removeEventListener("dispose",E);for(let R in c){let N=c[R],L=T.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function h2(i,e){function t(){let C=!1,J=new rt,K=null,oe=new rt(0,0,0,0);return{setMask:function(ie){K!==ie&&!C&&(i.colorMask(ie,ie,ie,ie),K=ie)},setLocked:function(ie){C=ie},setClear:function(ie,re,Ee,ze,ne){ne===!0&&(ie*=ze,re*=ze,Ee*=ze),J.set(ie,re,Ee,ze),oe.equals(J)===!1&&(i.clearColor(ie,re,Ee,ze),oe.copy(J))},reset:function(){C=!1,K=null,oe.set(-1,0,0,0)}}}function n(){let C=!1,J=!1,K=null,oe=null,ie=null;return{setReversed:function(re){if(J!==re){let Ee=e.get("EXT_clip_control");re?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),J=re;let ze=ie;ie=null,this.setClear(ze)}},getReversed:function(){return J},setTest:function(re){re?me(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(re){K!==re&&!C&&(i.depthMask(re),K=re)},setFunc:function(re){if(J&&(re=sf[re]),oe!==re){switch(re){case ro:i.depthFunc(i.NEVER);break;case ao:i.depthFunc(i.ALWAYS);break;case oo:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case ho:i.depthFunc(i.GREATER);break;case uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=re}},setLocked:function(re){C=re},setClear:function(re){ie!==re&&(ie=re,J&&(re=1-re),i.clearDepth(re))},reset:function(){C=!1,K=null,oe=null,ie=null,J=!1}}}function s(){let C=!1,J=null,K=null,oe=null,ie=null,re=null,Ee=null,ze=null,ne=null;return{setTest:function(Ae){C||(Ae?me(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Ae){J!==Ae&&!C&&(i.stencilMask(Ae),J=Ae)},setFunc:function(Ae,ke,de){(K!==Ae||oe!==ke||ie!==de)&&(i.stencilFunc(Ae,ke,de),K=Ae,oe=ke,ie=de)},setOp:function(Ae,ke,de){(re!==Ae||Ee!==ke||ze!==de)&&(i.stencilOp(Ae,ke,de),re=Ae,Ee=ke,ze=de)},setLocked:function(Ae){C=Ae},setClear:function(Ae){ne!==Ae&&(i.clearStencil(Ae),ne=Ae)},reset:function(){C=!1,J=null,K=null,oe=null,ie=null,re=null,Ee=null,ze=null,ne=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,m=[],_=null,g=!1,d=null,x=null,y=null,v=null,E=null,T=null,b=null,R=new Te(0,0,0),N=0,L=!1,D=null,U=null,G=null,P=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=Q>=2);let $=null,ee={},xe=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),j=new rt().fromArray(xe),pe=new rt().fromArray(Pe);function ve(C,J,K,oe){let ie=new Uint8Array(4),re=i.createTexture();i.bindTexture(C,re),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<K;Ee++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(J+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return re}let we={};we[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(qs),an(!1),mt(Rl),me(i.CULL_FACE),kt(xs);function me(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Be(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function yt(C,J){return f[C]!==J?(i.bindFramebuffer(C,J),f[C]=J,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=J),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Ce(C,J){let K=m,oe=!1;if(C){K=p.get(J),K===void 0&&(K=[],p.set(J,K));let ie=C.textures;if(K.length!==ie.length||K[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Ee=ie.length;re<Ee;re++)K[re]=i.COLOR_ATTACHMENT0+re;K.length=ie.length,oe=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,oe=!0);oe&&i.drawBuffers(K)}function it(C){return _!==C?(i.useProgram(C),_=C,!0):!1}let ot={[_s]:i.FUNC_ADD,[Ed]:i.FUNC_SUBTRACT,[Td]:i.FUNC_REVERSE_SUBTRACT};ot[Ad]=i.MIN,ot[wd]=i.MAX;let je={[Ld]:i.ZERO,[Cd]:i.ONE,[Pd]:i.SRC_COLOR,[wl]:i.SRC_ALPHA,[Od]:i.SRC_ALPHA_SATURATE,[Fd]:i.DST_COLOR,[Nd]:i.DST_ALPHA,[Id]:i.ONE_MINUS_SRC_COLOR,[Ll]:i.ONE_MINUS_SRC_ALPHA,[Ud]:i.ONE_MINUS_DST_COLOR,[Dd]:i.ONE_MINUS_DST_ALPHA,[Bd]:i.CONSTANT_COLOR,[Hd]:i.ONE_MINUS_CONSTANT_COLOR,[kd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(C,J,K,oe,ie,re,Ee,ze,ne,Ae){if(C===xs){g===!0&&(Be(i.BLEND),g=!1);return}if(g===!1&&(me(i.BLEND),g=!0),C!==Rd){if(C!==d||Ae!==L){if((x!==_s||E!==_s)&&(i.blendEquation(i.FUNC_ADD),x=_s,E=_s),Ae)switch(C){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case El:i.blendFunc(i.ONE,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Al:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ie("WebGLState: Invalid blending: ",C);break}else switch(C){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case El:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tl:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Al:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",C);break}y=null,v=null,T=null,b=null,R.set(0,0,0),N=0,d=C,L=Ae}return}ie=ie||J,re=re||K,Ee=Ee||oe,(J!==x||ie!==E)&&(i.blendEquationSeparate(ot[J],ot[ie]),x=J,E=ie),(K!==y||oe!==v||re!==T||Ee!==b)&&(i.blendFuncSeparate(je[K],je[oe],je[re],je[Ee]),y=K,v=oe,T=re,b=Ee),(ze.equals(R)===!1||ne!==N)&&(i.blendColor(ze.r,ze.g,ze.b,ne),R.copy(ze),N=ne),d=C,L=!1}function Et(C,J){C.side===wn?Be(i.CULL_FACE):me(i.CULL_FACE);let K=C.side===qt;J&&(K=!K),an(K),C.blending===lr&&C.transparent===!1?kt(xs):kt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let oe=C.stencilWrite;o.setTest(oe),oe&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ft(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function an(C){D!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),D=C)}function mt(C){C!==yd?(me(i.CULL_FACE),C!==U&&(C===Rl?i.cullFace(i.BACK):C===Sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),U=C}function Wn(C){C!==G&&(k&&i.lineWidth(C),G=C)}function Ft(C,J,K){C?(me(i.POLYGON_OFFSET_FILL),(P!==J||z!==K)&&(P=J,z=K,a.getReversed()&&(J=-J,K=-K),i.polygonOffset(J,K))):Be(i.POLYGON_OFFSET_FILL)}function yn(C){C?me(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function Sn(C){C===void 0&&(C=i.TEXTURE0+V-1),$!==C&&(i.activeTexture(C),$=C)}function Mn(C,J,K){K===void 0&&($===null?K=i.TEXTURE0+V-1:K=$);let oe=ee[K];oe===void 0&&(oe={type:void 0,texture:void 0},ee[K]=oe),(oe.type!==C||oe.texture!==J)&&($!==K&&(i.activeTexture(K),$=K),i.bindTexture(C,J||we[C]),oe.type=C,oe.texture=J)}function F(){let C=ee[$];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Rn(){try{i.compressedTexImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function ft(){try{i.texSubImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function ue(){try{i.texSubImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function De(){try{i.texStorage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function A(){try{i.texStorage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function S(){try{i.texImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function B(){try{i.texImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function te(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function Z(C,J){u[C]!==J&&(i.pixelStorei(C,J),u[C]=J)}function se(C){j.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),j.copy(C))}function le(C){pe.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),pe.copy(C))}function X(C,J){let K=c.get(J);K===void 0&&(K=new WeakMap,c.set(J,K));let oe=K.get(C);oe===void 0&&(oe=i.getUniformBlockIndex(J,C.name),i.uniformBlockBinding(J,oe,oe),K.set(C,oe))}function Y(C,J,K){let ie=c.get(J).get(C);l[ie]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,K),l[ie]=K)}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,ee={},f={},l={},p=new WeakMap,m=[],_=null,g=!1,d=null,x=null,y=null,v=null,E=null,T=null,b=null,R=new Te(0,0,0),N=0,L=!1,D=null,U=null,G=null,P=null,z=null,j.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Be,bindFramebuffer:yt,drawBuffers:Ce,useProgram:it,setBlending:kt,setMaterial:Et,setFlipSided:an,setCullFace:mt,setLineWidth:Wn,setPolygonOffset:Ft,setScissorTest:yn,activeTexture:Sn,bindTexture:Mn,unbindTexture:F,compressedTexImage2D:Rn,compressedTexImage3D:dt,texImage2D:S,texImage3D:B,pixelStorei:Z,getParameter:te,updateUBOMapping:X,uniformBlockBinding:Y,texStorage2D:De,texStorage3D:A,texSubImage2D:ft,texSubImage3D:ue,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Le,scissor:se,viewport:le,reset:ae}}function u2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,u=new Set,f,p=new WeakMap,m=new Set,_=new FinalizationRegistry(A=>m.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(A,S){return g?new OffscreenCanvas(A,S):js("canvas")}function x(A,S,B){let te=1,Z=De(A);if((Z.width>B||Z.height>B)&&(te=B/Math.max(Z.width,Z.height)),te<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let se=Math.floor(te*Z.width),le=Math.floor(te*Z.height);f===void 0&&(f=d(se,le));let X=S?d(se,le):f;return X.width=se,X.height=le,X.getContext("2d").drawImage(A,0,0,se,le),Re("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+se+"x"+le+")."),X}else return"data"in A&&Re("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),A;return A}function y(A){return A.generateMipmaps}function v(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,S,B,te,Z,se=!1){if(A!==null){if(i[A]!==void 0)return i[A];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let le;te&&(le=e.get("EXT_texture_norm16"),le||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=S;if(S===i.RED&&(B===i.FLOAT&&(X=i.R32F),B===i.HALF_FLOAT&&(X=i.R16F),B===i.UNSIGNED_BYTE&&(X=i.R8),B===i.UNSIGNED_SHORT&&le&&(X=le.R16_EXT),B===i.SHORT&&le&&(X=le.R16_SNORM_EXT)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.R8UI),B===i.UNSIGNED_SHORT&&(X=i.R16UI),B===i.UNSIGNED_INT&&(X=i.R32UI),B===i.BYTE&&(X=i.R8I),B===i.SHORT&&(X=i.R16I),B===i.INT&&(X=i.R32I)),S===i.RG&&(B===i.FLOAT&&(X=i.RG32F),B===i.HALF_FLOAT&&(X=i.RG16F),B===i.UNSIGNED_BYTE&&(X=i.RG8),B===i.UNSIGNED_SHORT&&le&&(X=le.RG16_EXT),B===i.SHORT&&le&&(X=le.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RG8UI),B===i.UNSIGNED_SHORT&&(X=i.RG16UI),B===i.UNSIGNED_INT&&(X=i.RG32UI),B===i.BYTE&&(X=i.RG8I),B===i.SHORT&&(X=i.RG16I),B===i.INT&&(X=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGB8UI),B===i.UNSIGNED_SHORT&&(X=i.RGB16UI),B===i.UNSIGNED_INT&&(X=i.RGB32UI),B===i.BYTE&&(X=i.RGB8I),B===i.SHORT&&(X=i.RGB16I),B===i.INT&&(X=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),B===i.UNSIGNED_INT&&(X=i.RGBA32UI),B===i.BYTE&&(X=i.RGBA8I),B===i.SHORT&&(X=i.RGBA16I),B===i.INT&&(X=i.RGBA32I)),S===i.RGB&&(B===i.UNSIGNED_SHORT&&le&&(X=le.RGB16_EXT),B===i.SHORT&&le&&(X=le.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),S===i.RGBA){let Y=se?kr:We.getTransfer(Z);B===i.FLOAT&&(X=i.RGBA32F),B===i.HALF_FLOAT&&(X=i.RGBA16F),B===i.UNSIGNED_BYTE&&(X=Y===tt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&le&&(X=le.RGBA16_EXT),B===i.SHORT&&le&&(X=le.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function b(A,S){let B;return A?S===null||S===kn||S===Ss?B=i.DEPTH24_STENCIL8:S===gn?B=i.DEPTH32F_STENCIL8:S===dr&&(B=i.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===kn||S===Ss?B=i.DEPTH_COMPONENT24:S===gn?B=i.DEPTH_COMPONENT32F:S===dr&&(B=i.DEPTH_COMPONENT16),B}function R(A,S){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==xt&&A.minFilter!==Ct?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function N(A){let S=new WeakRef(A);n.get(A).__ref=S,m.add(S),_.register(A,S,S)}function L(A){let S=n.get(A).__ref;S!==void 0&&(m.delete(S),_.unregister(S))}function D(A){G(A.target)}function U(A){P(A.target)}function G(A){A.removeEventListener("dispose",D),L(A),V(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function P(A){A.removeEventListener("dispose",U),L(A),Q(A)}function z(){for(let A of m){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):G(S))}m.clear(),u.clear()}function V(A){let S=n.get(A);if(S.__webglInit===void 0)return;let B=A.source,te=p.get(B);if(te){let Z=te[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&k(A),Object.keys(te).length===0&&p.delete(B)}n.remove(A)}function k(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let B=A.source,te=p.get(B);delete te[S.__cacheKey],a.memory.textures--}function Q(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&G(B),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let se=0;se<S.__webglFramebuffer[Z].length;se++)i.deleteFramebuffer(S.__webglFramebuffer[Z][se]);else i.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)i.deleteFramebuffer(S.__webglFramebuffer[Z]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let te=A.textures;for(let Z=0,se=te.length;Z<se;Z++){let le=n.get(te[Z]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(te[Z])}n.remove(A)}let W=0;function $(){W=0}function ee(){return W}function xe(A){W=A}function Pe(){let A=W;return A>=s.maxTextures&&Re("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function j(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function pe(A,S){let B=n.get(A);if(A.isVideoTexture&&Tt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let te=A.image;if(te===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(B,A,S);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function ve(A,S){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Et(B,A,S);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function we(A,S){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Et(B,A,S);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function me(A,S){let B=n.get(A);if(A.version>0&&B.__version!==A.version){an(B,A,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}let Be={[zi]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Ks]:i.MIRRORED_REPEAT},yt={[xt]:i.NEAREST,[Do]:i.NEAREST_MIPMAP_NEAREST,[ys]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[ur]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},Ce={[Yd]:i.NEVER,[Kl]:i.ALWAYS,[Jd]:i.LESS,[Wl]:i.LEQUAL,[Zd]:i.EQUAL,[ql]:i.GEQUAL,[$d]:i.GREATER,[Qd]:i.NOTEQUAL};function it(A,S){if(S.type===gn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Ct||S.magFilter===ur||S.magFilter===ys||S.magFilter===Ln||S.minFilter===Ct||S.minFilter===ur||S.minFilter===ys||S.minFilter===Ln)&&Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Be[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Be[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Be[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,yt[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,yt[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ce[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===xt||S.minFilter!==ys&&S.minFilter!==Ln||S.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ot(A,S){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",D),N(S));let te=S.source,Z=p.get(te);Z===void 0&&(Z={},p.set(te,Z));let se=j(S);if(se!==A.__cacheKey){Z[se]===void 0&&(Z[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Z[se].usedTimes++;let le=Z[A.__cacheKey];le!==void 0&&(Z[A.__cacheKey].usedTimes--,le.usedTimes===0&&k(S)),A.__cacheKey=se,A.__webglTexture=Z[se].texture}return B}function je(A,S,B){return Math.floor(Math.floor(A/B)/S)}function kt(A,S,B,te){let se=A.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,B,te,S.data);else{se.sort((C,J)=>C.start-J.start);let le=0;for(let C=1;C<se.length;C++){let J=se[le],K=se[C],oe=J.start+J.count,ie=je(K.start,S.width,4),re=je(J.start,S.width,4);K.start<=oe+1&&ie===re&&je(K.start+K.count-1,S.width,4)===ie?J.count=Math.max(J.count,K.start+K.count-J.start):(++le,se[le]=K)}se.length=le+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let C=0,J=se.length;C<J;C++){let K=se[C],oe=Math.floor(K.start/4),ie=Math.ceil(K.count/4),re=oe%S.width,Ee=Math.floor(oe/S.width),ze=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,re,Ee,ze,ne,B,te,S.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function Et(A,S,B){let te=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(te=i.TEXTURE_3D);let Z=ot(A,S),se=S.source;t.bindTexture(te,A.__webglTexture,i.TEXTURE0+B);let le=n.get(se);if(se.version!==le.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ne=We.getPrimaries(We.workingColorSpace),Ae=S.colorSpace===Ai?null:We.getPrimaries(S.colorSpace),ke=S.colorSpace===Ai||ne===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Y=x(S.image,!1,s.maxTextureSize);Y=Le(S,Y);let ae=r.convert(S.format,S.colorSpace),C=r.convert(S.type),J=T(S.internalFormat,ae,C,S.normalized,S.colorSpace,S.isVideoTexture);it(te,S);let K,oe=S.mipmaps,ie=S.isVideoTexture!==!0,re=le.__version===void 0||Z===!0,Ee=se.dataReady,ze=R(S,Y);if(S.isDepthTexture)J=b(S.format===Ti,S.type),re&&(ie?t.texStorage2D(i.TEXTURE_2D,1,J,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,J,Y.width,Y.height,0,ae,C,null));else if(S.isDataTexture)if(oe.length>0){ie&&re&&t.texStorage2D(i.TEXTURE_2D,ze,J,oe[0].width,oe[0].height);for(let ne=0,Ae=oe.length;ne<Ae;ne++)K=oe[ne],ie?Ee&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,K.width,K.height,ae,C,K.data):t.texImage2D(i.TEXTURE_2D,ne,J,K.width,K.height,0,ae,C,K.data);S.generateMipmaps=!1}else ie?(re&&t.texStorage2D(i.TEXTURE_2D,ze,J,Y.width,Y.height),Ee&&kt(S,Y,ae,C)):t.texImage2D(i.TEXTURE_2D,0,J,Y.width,Y.height,0,ae,C,Y.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ie&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,J,oe[0].width,oe[0].height,Y.depth);for(let ne=0,Ae=oe.length;ne<Ae;ne++)if(K=oe[ne],S.format!==Cn)if(ae!==null)if(ie){if(Ee)if(S.layerUpdates.size>0){let ke=nh(K.width,K.height,S.format,S.type);for(let de of S.layerUpdates){let st=K.data.subarray(de*ke/K.data.BYTES_PER_ELEMENT,(de+1)*ke/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,de,K.width,K.height,1,ae,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,Y.depth,ae,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,J,K.width,K.height,Y.depth,0,K.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,Y.depth,ae,C,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,J,K.width,K.height,Y.depth,0,ae,C,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ie&&re&&t.texStorage2D(i.TEXTURE_2D,ze,J,oe[0].width,oe[0].height);for(let ne=0,Ae=oe.length;ne<Ae;ne++)K=oe[ne],S.format!==Cn?ae!==null?ie?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,K.width,K.height,ae,K.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,J,K.width,K.height,0,K.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?Ee&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,K.width,K.height,ae,C,K.data):t.texImage2D(i.TEXTURE_2D,ne,J,K.width,K.height,0,ae,C,K.data)}else if(S.isDataArrayTexture)if(ie){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,J,Y.width,Y.height,Y.depth),Ee)if(S.layerUpdates.size>0){let ne=nh(Y.width,Y.height,S.format,S.type);for(let Ae of S.layerUpdates){let ke=Y.data.subarray(Ae*ne/Y.data.BYTES_PER_ELEMENT,(Ae+1)*ne/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ae,Y.width,Y.height,1,ae,C,ke)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ae,C,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,Y.width,Y.height,Y.depth,0,ae,C,Y.data);else if(S.isData3DTexture)ie?(re&&t.texStorage3D(i.TEXTURE_3D,ze,J,Y.width,Y.height,Y.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ae,C,Y.data)):t.texImage3D(i.TEXTURE_3D,0,J,Y.width,Y.height,Y.depth,0,ae,C,Y.data);else if(S.isFramebufferTexture){if(re)if(ie)t.texStorage2D(i.TEXTURE_2D,ze,J,Y.width,Y.height);else{let ne=Y.width,Ae=Y.height;for(let ke=0;ke<ze;ke++)t.texImage2D(i.TEXTURE_2D,ke,J,ne,Ae,0,ae,C,null),ne>>=1,Ae>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),Y.parentNode!==ne){ne.appendChild(Y),u.add(S),ne.onpaint=Ae=>{let ke=Ae.changedElements;for(let de of u)ke.includes(de.image)&&(de.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Y);else{let ke=i.RGBA,de=i.RGBA,st=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ke,de,st,Y)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ie&&re){let ne=De(oe[0]);t.texStorage2D(i.TEXTURE_2D,ze,J,ne.width,ne.height)}for(let ne=0,Ae=oe.length;ne<Ae;ne++)K=oe[ne],ie?Ee&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ae,C,K):t.texImage2D(i.TEXTURE_2D,ne,J,ae,C,K);S.generateMipmaps=!1}else if(ie){if(re){let ne=De(Y);t.texStorage2D(i.TEXTURE_2D,ze,J,ne.width,ne.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,C,Y)}else t.texImage2D(i.TEXTURE_2D,0,J,ae,C,Y);y(S)&&S.mipmapsAutoUpdate===!0&&v(te),le.__version=se.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function an(A,S,B){if(S.image.length!==6)return;let te=ot(A,S),Z=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let se=n.get(Z);if(Z.version!==se.__version||te===!0){t.activeTexture(i.TEXTURE0+B);let le=We.getPrimaries(We.workingColorSpace),X=S.colorSpace===Ai?null:We.getPrimaries(S.colorSpace),Y=S.colorSpace===Ai||le===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ae=S.isCompressedTexture||S.image[0].isCompressedTexture,C=S.image[0]&&S.image[0].isDataTexture,J=[];for(let de=0;de<6;de++)!ae&&!C?J[de]=x(S.image[de],!0,s.maxCubemapSize):J[de]=C?S.image[de].image:S.image[de],J[de]=Le(S,J[de]);let K=J[0],oe=r.convert(S.format,S.colorSpace),ie=r.convert(S.type),re=T(S.internalFormat,oe,ie,S.normalized,S.colorSpace),Ee=S.isVideoTexture!==!0,ze=se.__version===void 0||te===!0,ne=Z.dataReady,Ae=R(S,K);it(i.TEXTURE_CUBE_MAP,S);let ke;if(S.isDepthTexture){if(re=b(S.format===Ti,S.type),ze)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,re,K.width,K.height);else for(let de=0;de<6;de++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,K.width,K.height,0,oe,ie,null)}else if(ae){Ee&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,re,K.width,K.height);for(let de=0;de<6;de++){ke=J[de].mipmaps;for(let st=0;st<ke.length;st++){let Ut=ke[st];S.format!==Cn?oe!==null?Ee?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,st,0,0,Ut.width,Ut.height,oe,Ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,st,re,Ut.width,Ut.height,0,Ut.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,st,0,0,Ut.width,Ut.height,oe,ie,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,st,re,Ut.width,Ut.height,0,oe,ie,Ut.data)}}}else{if(ke=S.mipmaps,Ee&&ze){ke.length>0&&Ae++;let de=De(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,re,de.width,de.height)}for(let de=0;de<6;de++)if(C){Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,J[de].width,J[de].height,oe,ie,J[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,J[de].width,J[de].height,0,oe,ie,J[de].data);for(let st=0;st<ke.length;st++){let Ni=ke[st].image[de].image;Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,st+1,0,0,Ni.width,Ni.height,oe,ie,Ni.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,st+1,re,Ni.width,Ni.height,0,oe,ie,Ni.data)}}else{Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,oe,ie,J[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,oe,ie,J[de]);for(let st=0;st<ke.length;st++){let Ut=ke[st];Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,st+1,0,0,oe,ie,Ut.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,st+1,re,oe,ie,Ut.image[de])}}}y(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),se.__version=Z.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function mt(A,S,B,te,Z,se){let le=r.convert(B.format,B.colorSpace),X=r.convert(B.type),Y=T(B.internalFormat,le,X,B.normalized,B.colorSpace),ae=n.get(S),C=n.get(B);if(C.__renderTarget=S,!ae.__hasExternalTextures){let J=Math.max(1,S.width>>se),K=Math.max(1,S.height>>se);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,se,Y,J,K,S.depth,0,le,X,null):t.texImage2D(Z,se,Y,J,K,0,le,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ue(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Z,C.__webglTexture,0,ft(S)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,Z,C.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Wn(A,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let te=S.depthTexture,Z=te&&te.isDepthTexture?te.type:null,se=b(S.stencilBuffer,Z),le=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(S),se,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(S),se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,se,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,A)}else{let te=S.textures;for(let Z=0;Z<te.length;Z++){let se=te[Z],le=r.convert(se.format,se.colorSpace),X=r.convert(se.type),Y=T(se.internalFormat,le,X,se.normalized,se.colorSpace);ue(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(S),Y,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(S),Y,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Y,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(A,S,B){let te=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(S.depthTexture);Z.__renderTarget=S;let se=te?S.depthTexture.image[0]:S.depthTexture.image;(!Z.__webglTexture||se.width!==S.width||se.height!==S.height)&&(se.width=S.width,se.height=S.height,S.depthTexture.needsUpdate=!0),te?me(S.depthTexture,0):pe(S.depthTexture,0);let le=Z.__webglTexture,X=ft(S),Y=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,ae=S.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===xi)ue(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,Y,le,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ae,Y,le,0);else if(S.depthTexture.format===Ti)ue(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,Y,le,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ae,Y,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(A){let S=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let te=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),te){let Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,te.removeEventListener("dispose",Z)};te.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=te}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(B)for(let te=0;te<6;te++)Ft(S.__webglFramebuffer[te],A,te);else A.texture.mipmaps.length>0?Ft(S.__webglFramebuffer[0],A,0):Ft(S.__webglFramebuffer,A,0);else if(B){S.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[te]),S.__webglDepthbuffer[te]===void 0)S.__webglDepthbuffer[te]=i.createRenderbuffer(),Wn(S.__webglDepthbuffer[te],A,!1);else{let Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,se)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Wn(S.__webglDepthbuffer,A,!1);else{let Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Sn(A,S,B){let te=n.get(A);S!==void 0&&mt(te.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&yn(A)}function Mn(A){let S=A.texture,B=n.get(A),te=n.get(S);A.addEventListener("dispose",U),N(A);let Z=A.textures,se=A.isWebGLCubeRenderTarget===!0,le=Z.length>1;if(le||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=S.version,a.memory.textures++),se){B.__webglFramebuffer=[];for(let X=0;X<6;X++)if(S.mipmaps.length>0){B.__webglFramebuffer[X]=[];for(let Y=0;Y<S.mipmaps.length;Y++)B.__webglFramebuffer[X][Y]=i.createFramebuffer()}else B.__webglFramebuffer[X]=i.createFramebuffer()}else{if(S.mipmaps.length>0){B.__webglFramebuffer=[];for(let X=0;X<S.mipmaps.length;X++)B.__webglFramebuffer[X]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(le)for(let X=0,Y=Z.length;X<Y;X++){let ae=n.get(Z[X]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ue(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let X=0;X<Z.length;X++){let Y=Z[X];B.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[X]);let ae=r.convert(Y.format,Y.colorSpace),C=r.convert(Y.type),J=T(Y.internalFormat,ae,C,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),K=ft(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,J,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,B.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Wn(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),it(i.TEXTURE_CUBE_MAP,S);for(let X=0;X<6;X++)if(S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)mt(B.__webglFramebuffer[X][Y],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,Y);else mt(B.__webglFramebuffer[X],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);y(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(le){for(let X=0,Y=Z.length;X<Y;X++){let ae=Z[X],C=n.get(ae),J=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,C.__webglTexture),it(J,ae),mt(B.__webglFramebuffer,A,ae,i.COLOR_ATTACHMENT0+X,J,0),y(ae)&&v(J)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(X=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,te.__webglTexture),it(X,S),S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)mt(B.__webglFramebuffer[Y],A,S,i.COLOR_ATTACHMENT0,X,Y);else mt(B.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,X,0);y(S)?v(X):S.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&yn(A)}function F(A){let S=A.textures;for(let B=0,te=S.length;B<te;B++){let Z=S[B];if(y(Z)&&Z.mipmapsAutoUpdate===!0){let se=E(A),le=n.get(Z).__webglTexture;t.bindTexture(se,le),v(se),t.unbindTexture()}}}let Rn=[];function dt(A){if(A.samples>0){if(ue(A)===!1){let S=A.textures,B=A.width,te=A.height,Z=i.COLOR_BUFFER_BIT,se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(A),X=S.length>1;if(X)for(let ae=0;ae<S.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ae=0;ae<S.length;ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);let C=n.get(S[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,B,te,0,0,B,te,Z,i.NEAREST),l===!0&&(Rn.length=0,Rn.push(i.COLOR_ATTACHMENT0+ae),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Rn.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let ae=0;ae<S.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);let C=n.get(S[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ft(A){return Math.min(s.maxSamples,A.samples)}function ue(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Tt(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Le(A,S){let B=A.colorSpace,te=A.format,Z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==tn&&B!==Ai&&(We.getTransfer(B)===tt?(te!==Cn||Z!==ln)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",B)),S}function De(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=$,this.getTextureUnits=ee,this.setTextureUnits=xe,this.setTexture2D=pe,this.setTexture2DArray=ve,this.setTexture3D=we,this.setTextureCube=me,this.rebindTextures=Sn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ue,this.dispose=z}function d2(i,e){function t(n,s=Ai){let r,a=We.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ol)return i.BYTE;if(n===Bl)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Fo)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===Gl)return i.ALPHA;if(n===zl)return i.RGB;if(n===Cn)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===Bo)return i.RED;if(n===Ho)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===ko)return i.RG_INTEGER;if(n===Go)return i.RGBA_INTEGER;if(n===fa||n===pa||n===ma||n===ga)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===Vo||n===Wo||n===qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===Xo||n===jo||n===Yo||n===Jo||n===ba||n===Zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ko||n===Xo)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yo)return r.COMPRESSED_R11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$o||n===Qo||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===cc||n===lc||n===hc||n===uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sc)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rc)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lc)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hc)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uc)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===fc||n===pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dc)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===gc||n===xa||n===bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var f2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p2=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jn({vertexShader:f2,fragmentShader:p2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends Xn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,m=null,_=typeof XRWebGLBinding<"u",g=new gh,d={},x=t.getContextAttributes(),y=null,v=null,E=[],T=[],b=new He,R=null,N=null,L=new wt;L.viewport=new rt;let D=new wt;D.viewport=new rt;let U=[L,D],G=new Lo,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let pe=E[j];return pe===void 0&&(pe=new Zs,E[j]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(j){let pe=E[j];return pe===void 0&&(pe=new Zs,E[j]=pe),pe.getGripSpace()},this.getHand=function(j){let pe=E[j];return pe===void 0&&(pe=new Zs,E[j]=pe),pe.getHandSpace()};function V(j){let pe=T.indexOf(j.inputSource);if(pe===-1)return;let ve=E[pe];ve!==void 0&&(ve.update(j.inputSource,j.frame,c||a),ve.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Q);for(let j=0;j<E.length;j++){let pe=T[j];pe!==null&&(T[j]=null,E[j].disconnect(pe))}P=null,z=null,g.reset();for(let j in d)delete d[j];if(e.setRenderTarget(y),p=null,f=null,u=null,s=null,v=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(b.width,b.height,!1),N!==null){let j=N.camera;j.fov=N.fov,j.zoom=N.zoom,j.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,we=null,me=null;x.depth&&(me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=x.stencil?Ti:xi,we=x.stencil?Ss:kn);let Be={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new pn(f.textureWidth,f.textureHeight,{format:Cn,type:ln,depthTexture:new vi(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new pn(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(j){for(let pe=0;pe<j.removed.length;pe++){let ve=j.removed[pe],we=T.indexOf(ve);we>=0&&(T[we]=null,E[we].disconnect(ve))}for(let pe=0;pe<j.added.length;pe++){let ve=j.added[pe],we=T.indexOf(ve);if(we===-1){for(let Be=0;Be<E.length;Be++)if(Be>=T.length){T.push(ve),we=Be;break}else if(T[Be]===null){T[Be]=ve,we=Be;break}if(we===-1)break}let me=E[we];me&&me.connect(ve)}}function W(j,pe){pe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(pe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let pe=j.near,ve=j.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),G.near=D.near=L.near=pe,G.far=D.far=L.far=ve,(P!==G.near||z!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),P=G.near,z=G.far),G.layers.mask=j.layers.mask|6,L.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let we=j.parent,me=G.cameras;W(G,we);for(let Be=0;Be<me.length;Be++)W(me[Be],we);G.projectionMatrix.copy(L.projectionMatrix),G.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&j.isPerspectiveCamera&&(N={camera:j,fov:j.fov,zoom:j.zoom}),$(j,G,we)};function $(j,pe,ve){ve===null?j.matrix.copy(pe.matrixWorld):(j.matrix.copy(ve.matrixWorld),j.matrix.invert(),j.matrix.multiply(pe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(pe.projectionMatrix),j.projectionMatrixInverse.copy(pe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ls*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(j){return d[j]};let ee=null;function xe(j,pe){if(h=pe.getViewerPose(c||a),m=pe,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let we=!1;ve.length!==G.cameras.length&&(G.cameras.length=0,we=!0);for(let Ce=0;Ce<ve.length;Ce++){let it=ve[Ce],ot=null;if(p!==null)ot=p.getViewport(it);else{let kt=u.getViewSubImage(f,it);ot=kt.viewport,Ce===0&&(e.setRenderTargetTextures(v,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(v))}let je=U[Ce];je===void 0&&(je=new wt,je.layers.enable(Ce),je.viewport=new rt,U[Ce]=je),je.matrix.fromArray(it.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(it.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ot.x,ot.y,ot.width,ot.height),Ce===0&&(G.matrix.copy(je.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),we===!0&&G.cameras.push(je)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ce=u.getDepthInformation(ve[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(Ce,s.renderState)}if(me&&me.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Ce=0;Ce<ve.length;Ce++){let it=ve[Ce].camera;if(it){let ot=d[it];ot||(ot=new ea,d[it]=ot);let je=u.getCameraImage(it);ot.sourceTexture=je}}}}for(let ve=0;ve<E.length;ve++){let we=T[ve],me=E[ve];we!==null&&me!==void 0&&me.update(we,pe,c||a)}ee&&ee(j,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),m=null}let Pe=new Cf;Pe.setAnimationLoop(xe),this.setAnimationLoop=function(j){ee=j},this.dispose=function(){}}},m2=new Fe,kf=new Ne;kf.set(-1,0,0,0,1,0,0,0,1);function g2(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Ql(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,y,v){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,v)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,x,y):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===qt&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===qt&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=e.get(d),y=x.envMap,v=x.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(m2.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(kf),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,x,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=y*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,x){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qt&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){let x=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function b2(i,e,t,n){let s={},r={};function a(x,y){let v=y.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,y){let v=s[x.id];v===void 0&&(m(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",g));let E=y.program;n.updateUBOMapping(x,E);let T=e.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){let y=i.createBuffer(),v=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){let y=s[x.id],v=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,b=v.length;T<b;T++){let R=v[T];if(Array.isArray(R))for(let N=0,L=R.length;N<L;N++)h(R[N],T,N,E);else h(R,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,v,E){if(f(x,y,v,E)===!0){let T=x.__offset,b=x.value;if(Array.isArray(b)){let R=0;for(let N=0;N<b.length;N++){let L=b[N],D=_(L,!0);u(L,x.__data,R),R+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function u(x,y,v){typeof x=="number"||typeof x=="boolean"?y[v]=x:x.isMatrix3?(y[v]=x.elements[0],y[v+1]=x.elements[1],y[v+2]=x.elements[2],y[v+3]=0,y[v+4]=x.elements[3],y[v+5]=x.elements[4],y[v+6]=x.elements[5],y[v+7]=0,y[v+8]=x.elements[6],y[v+9]=x.elements[7],y[v+10]=x.elements[8],y[v+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-v),v):x.toArray(y,v)}function f(x,y,v,E){let T=x.value,b=y+"_"+v;if(Array.isArray(T)){E[b]===void 0&&(E[b]=[]);let R=E[b],N=!1;for(let L=0;L<T.length;L++)p(T[L],R,L)===!0&&(N=!0);return N}return p(T,E,b)}function p(x,y,v){if(y[v]===void 0)return typeof x=="number"||typeof x=="boolean"?y[v]=x:ArrayBuffer.isView(x)?y[v]=x.slice():y[v]=x.clone(),!0;{let E=y[v];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return y[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function m(x){let y=x.uniforms,v=0,E=16;for(let b=0,R=y.length;b<R;b++){let N=Array.isArray(y[b])?y[b]:[y[b]];for(let L=0,D=N.length;L<D;L++){let U=N[L],G=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(y[b])||Array.isArray(U.value),z=v;for(let k=0,Q=G.length;k<Q;k++){let W=G[k],$=_(W,P),ee=v%E,xe=ee%$.boundary,Pe=ee+xe;v+=xe,Pe!==0&&E-Pe<$.storage&&(v+=E-Pe),k===0&&(z=v),v+=$.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((v-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}let T=v%E;return T>0&&(v+=E-T),x.__size=v,x.__cache={},this}function _(x,y){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(x){let y=x.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:d}}var x2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function _2(){return ni===null&&(ni=new tr(x2,16,16,Ki,Gn),ni.name="DFG_LUT",ni.minFilter=Ct,ni.magFilter=Ct,ni.wrapS=Tn,ni.wrapT=Tn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var yc=class{constructor(e={}){let{canvas:t=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ln}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=p,g=new Set([Go,ko,Ho]),d=new Set([ln,kn,dr,Ss,Uo,Oo]),x=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,T=null,b=[],R=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,D=!1,U=null,G=null,P=null,z=null;this._outputColorSpace=At;let V=0,k=0,Q=null,W=-1,$=null,ee=new rt,xe=new rt,Pe=null,j=new Te(0),pe=0,ve=t.width,we=t.height,me=1,Be=null,yt=null,Ce=new rt(0,0,ve,we),it=new rt(0,0,ve,we),ot=!1,je=new Vi,kt=new go,Et=!1,an=!1,mt=new Fe,Wn=new w,Ft=new rt,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Sn=!1;function Mn(){return Q===null?me:1}let F=n;function Rn(M,I){return t.getContext(M,I)}let dt,ft,ue,Tt,Le,De,A,S,B,te,Z,se,le,X,Y,ae,C,J,K,oe,ie,re,Ee;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",de,!1),F===null){let I="webgl2";if(F=Rn(I,M),F===null)throw Rn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(M){throw t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Ie("WebGLRenderer: "+M.message),M}function ze(){dt=new Cg(F),dt.init(),ie=new d2(F,dt),ft=new _g(F,dt,e,ie),ue=new h2(F,dt),ft.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),G=F.createFramebuffer(),P=F.createFramebuffer(),z=F.createFramebuffer(),Tt=new Ng(F),Le=new Jb,De=new u2(F,dt,ue,Le,ft,ie,Tt),A=new Lg(L),S=new F0(F),re=new bg(F,S),B=new Pg(F,S,Tt,re),te=new Fg(F,B,S,re,Tt),J=new Dg(F,ft,De),Y=new vg(Le),Z=new Yb(L,A,dt,ft,re,Y),se=new g2(L,Le),le=new $b,X=new s2(dt),C=new gg(L,A,ue,te,m,l),ae=new l2(L,te,ft),Ee=new b2(F,Tt,ft,ue),K=new xg(F,dt,Tt),oe=new Ig(F,dt,Tt),Tt.programs=Z.programs,L.capabilities=ft,L.extensions=dt,L.properties=Le,L.renderLists=le,L.shadowMap=ae,L.state=ue,L.info=Tt}_!==ln&&(N=new Og(_,t.width,t.height,o,s,r));let ne=new bh(L,F);this.xr=ne,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=dt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=dt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(M){M!==void 0&&(me=M,this.setSize(ve,we,!1))},this.getSize=function(M){return M.set(ve,we)},this.setSize=function(M,I,q=!0){if(ne.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=M,we=I,t.width=Math.floor(M*me),t.height=Math.floor(I*me),q===!0&&(t.style.width=M+"px",t.style.height=I+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(ve*me,we*me).floor()},this.setDrawingBufferSize=function(M,I,q){ve=M,we=I,me=q,t.width=Math.floor(M*q),t.height=Math.floor(I*q),this.setViewport(0,0,M,I)},this.setEffects=function(M){if(_===ln){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let I=0;I<M.length;I++)if(M[I].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ee)},this.getViewport=function(M){return M.copy(Ce)},this.setViewport=function(M,I,q,O){M.isVector4?Ce.set(M.x,M.y,M.z,M.w):Ce.set(M,I,q,O),ue.viewport(ee.copy(Ce).multiplyScalar(Mn()).round())},this.getScissor=function(M){return M.copy(it)},this.setScissor=function(M,I,q,O){M.isVector4?it.set(M.x,M.y,M.z,M.w):it.set(M,I,q,O),ue.scissor(xe.copy(it).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(M){ue.setScissorTest(ot=M)},this.setOpaqueSort=function(M){Be=M},this.setTransparentSort=function(M){yt=M},this.getClearColor=function(M){return M.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,q=!0){let O=0;if(M){let H=!1;if(Q!==null){let he=Q.texture.format;H=g.has(he)}if(H){let he=Q.texture.type,_e=d.has(he),ce=C.getClearColor(),ge=C.getClearAlpha(),Me=ce.r,Oe=ce.g,Ye=ce.b;_e?(x[0]=Me,x[1]=Oe,x[2]=Ye,x[3]=ge,F.clearBufferuiv(F.COLOR,0,x)):(y[0]=Me,y[1]=Oe,y[2]=Ye,y[3]=ge,F.clearBufferiv(F.COLOR,0,y))}else O|=F.COLOR_BUFFER_BIT}I&&(O|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(O|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&F.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",de,!1),C.dispose(),le.dispose(),X.dispose(),De.dispose(),Le.dispose(),A.dispose(),te.dispose(),B.dispose(),re.dispose(),Ee.dispose(),Z.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Eu),ne.removeEventListener("sessionend",Tu),Qi.stop()};function Ae(M){M.preventDefault(),Gr("WebGLRenderer: Context Lost."),D=!0}function ke(){Gr("WebGLRenderer: Context Restored."),D=!1;let M=Tt.autoReset,I=ae.enabled,q=ae.autoUpdate,O=ae.needsUpdate,H=ae.type;ze(),Tt.autoReset=M,ae.enabled=I,ae.autoUpdate=q,ae.needsUpdate=O,ae.type=H}function de(M){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function st(M){let I=M.target;I.removeEventListener("dispose",st),Ut(I)}function Ut(M){Ni(M),Le.remove(M)}function Ni(M){let I=Le.get(M).programs;I!==void 0&&(I.forEach(function(q){Z.releaseProgram(q)}),M.isShaderMaterial&&Z.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,q,O,H,he){I===null&&(I=yn);let _e=H.isMesh&&H.matrixWorld.determinantAffine()<0,ce=Lp(M,I,q,O,H);ue.setMaterial(O,_e);let ge=q.index,Me=1;if(O.wireframe===!0){if(ge=B.getWireframeAttribute(q),ge===void 0)return;Me=2}let Oe=q.drawRange,Ye=q.attributes.position,ye=Oe.start*Me,Je=(Oe.start+Oe.count)*Me;he!==null&&(ye=Math.max(ye,he.start*Me),Je=Math.min(Je,(he.start+he.count)*Me)),ge!==null?(ye=Math.max(ye,0),Je=Math.min(Je,ge.count)):Ye!=null&&(ye=Math.max(ye,0),Je=Math.min(Je,Ye.count));let St=Je-ye;if(St<0||St===1/0)return;re.setup(H,O,ce,q,ge);let ht,ct=K;if(ge!==null&&(ht=S.get(ge),ct=oe,ct.setIndex(ht)),H.isMesh)O.wireframe===!0?(ue.setLineWidth(O.wireframeLinewidth*Mn()),ct.setMode(F.LINES)):ct.setMode(F.TRIANGLES);else if(H.isLine){let Xt=O.linewidth;Xt===void 0&&(Xt=1),ue.setLineWidth(Xt*Mn()),H.isLineSegments?ct.setMode(F.LINES):H.isLineLoop?ct.setMode(F.LINE_LOOP):ct.setMode(F.LINE_STRIP)}else H.isPoints?ct.setMode(F.POINTS):H.isSprite&&ct.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))ct.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Xt=H._multiDrawStarts,Se=H._multiDrawCounts,$t=H._multiDrawCount,Qe=ge?S.get(ge).bytesPerElement:1,es=Le.get(O).currentProgram.getUniforms();for(let jt=0;jt<$t;jt++)es.setValue(F,"_gl_DrawID",jt),ct.render(Xt[jt]/Qe,Se[jt])}else if(H.isInstancedMesh)ct.renderInstances(ye,St,H.count);else if(q.isInstancedBufferGeometry){let Xt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Se=Math.min(q.instanceCount,Xt);ct.renderInstances(ye,St,Se)}else ct.render(ye,St)};function Ru(M,I,q,O){U!==null&&M.isNodeMaterial&&U.setObject(O,M),Et===!0&&Y.setState(M,q,!1),M.transparent===!0&&M.side===wn&&M.forceSinglePass===!1?(M.side=qt,M.needsUpdate=!0,wr(M,I,O),M.side=Qn,M.needsUpdate=!0,wr(M,I,O),M.side=wn):wr(M,I,O)}this.compile=function(M,I,q=null){q===null&&(q=M),U!==null&&U.renderStart(M,I,q),T=X.get(q),T.init(I),R.push(T),q.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),M!==q&&M.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),an=this.localClippingEnabled,Et=Y.init(this.clippingPlanes,an),Et===!0&&Y.setGlobalState(this.clippingPlanes,I),U!==null&&ae.render(T.state.shadowsArray,q,I);let O=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let he=H.material;if(he)if(Array.isArray(he))for(let _e=0;_e<he.length;_e++){let ce=he[_e];Ru(ce,q,I,H),O.add(ce)}else Ru(he,q,I,H),O.add(he)}),T=R.pop(),U!==null&&U.renderEnd(),O},this.compileAsync=function(M,I,q=null){let O=this.compile(M,I,q);return new Promise(H=>{function he(){if(O.forEach(function(_e){let ge=Le.get(_e).currentProgram;(ge===void 0||ge.isReady())&&O.delete(_e)}),O.size===0){H(M);return}setTimeout(he,10)}dt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let kc=null;function Ap(M){kc&&kc(M)}function Eu(){Qi.stop()}function Tu(){Qi.start()}let Qi=new Cf;Qi.setAnimationLoop(Ap),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(M){kc=M,ne.setAnimationLoop(M),M===null?Qi.stop():Qi.start()},ne.addEventListener("sessionstart",Eu),ne.addEventListener("sessionend",Tu),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(M,I);let q=ne.enabled===!0&&ne.isPresenting===!0,O=N!==null&&(Q===null||q)&&N.begin(L,Q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(I),I=ne.getCamera()),M.isScene===!0&&M.onBeforeRender(L,M,I,Q),T=X.get(M,R.length),T.init(I),T.state.textureUnits=De.getTextureUnits(),R.push(T),mt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?kt.setFromArrayCamera(I):je.setFromProjectionMatrix(mt,An,I.reversedDepth),an=this.localClippingEnabled,Et=Y.init(this.clippingPlanes,an),E=le.get(M,b.length),E.init(),b.push(E),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let _e=L.xr.getDepthSensingMesh();_e!==null&&Gc(_e,I,-1/0,L.sortObjects)}Gc(M,I,0,L.sortObjects),E.finish(),U!==null&&U.updateLights(T.state.lightsArray),L.sortObjects===!0&&E.sort(Be,yt),Sn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Sn&&C.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),Et===!0&&Y.beginShadows();let H=T.state.shadowsArray;if(ae.render(H,M,I),Et===!0&&Y.endShadows(),(O&&N.hasRenderPass())===!1){let _e=E.opaque,ce=E.transmissive;if(T.setupLights(),I.isArrayCamera){let ge=I.cameras;if(ce.length>0)for(let Me=0,Oe=ge.length;Me<Oe;Me++){let Ye=ge[Me];wu(_e,ce,M,Ye)}Sn&&C.render(M);for(let Me=0,Oe=ge.length;Me<Oe;Me++){let Ye=ge[Me];Au(E,M,Ye,Ye.viewport)}}else ce.length>0&&wu(_e,ce,M,I),Sn&&C.render(M),Au(E,M,I)}Q!==null&&k===0&&(De.updateMultisampleRenderTarget(Q),De.updateRenderTargetMipmap(Q)),O&&N.end(L),M.isScene===!0&&M.onAfterRender(L,M,I),re.resetDefaultState(),W=-1,$=null,R.pop(),R.length>0?(T=R[R.length-1],De.setTextureUnits(T.state.textureUnits),Et===!0&&Y.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?E=b[b.length-1]:E=null,U!==null&&U.renderEnd()};function Gc(M,I,q,O){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let _e=I.isArrayCamera?kt:je;if(!M.frustumCulled||M.intersectsFrustum(_e)){O&&Ft.setFromMatrixPosition(M.matrixWorld).applyMatrix4(mt);let ce=te.update(M),ge=M.material;ge.visible&&E.push(M,ce,ge,q,Ft.z,null,I)}}else if(M.isMesh||M.isLine||M.isPoints){let _e=I.isArrayCamera?kt:je;if(!M.frustumCulled||M.intersectsFrustum(_e)){let ce=te.update(M),ge=M.material;if(O&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ft.copy(M.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ft.copy(ce.boundingSphere.center)),Ft.applyMatrix4(M.matrixWorld).applyMatrix4(mt)),Array.isArray(ge)){let Me=ce.groups;for(let Oe=0,Ye=Me.length;Oe<Ye;Oe++){let ye=Me[Oe],Je=ge[ye.materialIndex];Je&&Je.visible&&E.push(M,ce,Je,q,Ft.z,ye,I)}}else ge.visible&&E.push(M,ce,ge,q,Ft.z,null,I)}}}let he=M.children;for(let _e=0,ce=he.length;_e<ce;_e++)Gc(he[_e],I,q,O)}function Au(M,I,q,O){let{opaque:H,transmissive:he,transparent:_e}=M;T.setupLightsView(q),Et===!0&&Y.setGlobalState(L.clippingPlanes,q),O&&ue.viewport(ee.copy(O)),H.length>0&&Ca(H,I,q),he.length>0&&Ca(he,I,q),_e.length>0&&Ca(_e,I,q),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function wu(M,I,q,O){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){let ye=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new pn(1,1,{generateMipmaps:!0,type:ye?Gn:ln,minFilter:Ln,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let he=T.state.transmissionRenderTarget[O.id],_e=O.viewport||ee;he.setSize(_e.z*L.transmissionResolutionScale,_e.w*L.transmissionResolutionScale);let ce=L.getRenderTarget(),ge=L.getActiveCubeFace(),Me=L.getActiveMipmapLevel();L.setRenderTarget(he),L.getClearColor(j),pe=L.getClearAlpha(),pe<1&&L.setClearColor(16777215,.5),L.clear(),Sn&&C.render(q);let Oe=L.toneMapping;L.toneMapping=ei;let Ye=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),Et===!0&&Y.setGlobalState(L.clippingPlanes,O),Ca(M,q,O),De.updateMultisampleRenderTarget(he),De.updateRenderTargetMipmap(he),dt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Je=0,St=I.length;Je<St;Je++){let ht=I[Je],{object:ct,geometry:Xt,material:Se,group:$t}=ht;if(Se.side===wn&&ct.layers.test(O.layers)){let Qe=Se.side;Se.side=qt,Se.needsUpdate=!0,Lu(ct,q,O,Xt,Se,$t),Se.side=Qe,Se.needsUpdate=!0,ye=!0}}ye===!0&&(De.updateMultisampleRenderTarget(he),De.updateRenderTargetMipmap(he))}L.setRenderTarget(ce,ge,Me),L.setClearColor(j,pe),Ye!==void 0&&(O.viewport=Ye),L.toneMapping=Oe}function Ca(M,I,q){let O=I.isScene===!0?I.overrideMaterial:null;for(let H=0,he=M.length;H<he;H++){let _e=M[H],{object:ce,geometry:ge,group:Me}=_e,Oe=_e.material;Oe.allowOverride===!0&&O!==null&&(Oe=O),ce.layers.test(q.layers)&&Lu(ce,I,q,ge,Oe,Me)}}function Lu(M,I,q,O,H,he){U!==null&&H.isNodeMaterial&&U.setObject(M,H),M.onBeforeRender(L,I,q,O,H,he),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(L,I,q,O,M,he),H.transparent===!0&&H.side===wn&&H.forceSinglePass===!1?(H.side=qt,H.needsUpdate=!0,L.renderBufferDirect(q,I,O,H,M,he),H.side=Qn,H.needsUpdate=!0,L.renderBufferDirect(q,I,O,H,M,he),H.side=wn):L.renderBufferDirect(q,I,O,H,M,he),M.onAfterRender(L,I,q,O,H,he)}function Cu(M){let I=0;for(let q of M)q.texture!==null&&I++;return I}function wr(M,I,q){I.isScene!==!0&&(I=yn);let O=Le.get(M),H=T.state.lights,he=T.state.shadowsArray,_e=H.state.version,ce=Z.getParameters(M,H.state,he,I,q,T.state.lightProbeGridArray),ge=Z.getProgramCacheKey(ce),Me=O.programs;O.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Oe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;O.envMap=A.get(M.envMap||O.environment,Oe),O.envMapRotation=O.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Me===void 0&&(M.addEventListener("dispose",st),Me=new Map,O.programs=Me,O.programVariants=new Map);let Ye=Me.get(ge);if(Ye!==void 0){if(O.currentProgram===Ye&&O.lightsStateVersion===_e)return Iu(M,ce),Ye}else ce.uniforms=Z.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,q,ce),M.onBeforeCompile(ce,L),Ye=Z.acquireProgram(ce,ge),Me.set(ge,Ye),O.uniforms=ce.uniforms;let ye=O.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ye.clippingPlanes=Y.uniform),Iu(M,ce),O.needsLights=Pp(M),O.lightsStateVersion=_e,O.needsLights&&(ye.ambientLightColor.value=H.state.ambient,ye.lightProbe.value=H.state.probe,ye.sunLights.value=H.state.sun,ye.sunLightShadows.value=H.state.sunShadow,ye.directionalLights.value=H.state.directional,ye.directionalLightShadows.value=H.state.directionalShadow,ye.spotLights.value=H.state.spot,ye.spotLightShadows.value=H.state.spotShadow,ye.rectAreaLights.value=H.state.rectArea,ye.ltc_1.value=H.state.rectAreaLTC1,ye.ltc_2.value=H.state.rectAreaLTC2,ye.pointLights.value=H.state.point,ye.pointLightShadows.value=H.state.pointShadow,ye.hemisphereLights.value=H.state.hemi,ye.sunShadowMatrix.value=H.state.sunShadowMatrix,ye.sunShadowCascade.value=H.state.sunShadowCascade,ye.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ye.spotLightMatrix.value=H.state.spotLightMatrix,ye.spotLightMap.value=H.state.spotLightMap,ye.pointShadowMatrix.value=H.state.pointShadowMatrix),O.numLightProbeGrids=Cu(T.state.lightProbeGridArray),O.currentProgram=Ye,O.uniformsList=null,Ye}function wp(M,I,q,O,H){let he=Le.get(M),_e=he.currentProgram.id+","+O+","+H,ce=he.programVariants.get(_e);return ce===void 0?(ce=wr(M,I,q),he.programVariants.set(_e,ce)):(he.currentProgram=ce,he.uniformsList=null,he.outputColorSpace=O,he.toneMapping=H),ce}function Pu(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=pr.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function Iu(M,I){let q=Le.get(M);q.outputColorSpace=I.outputColorSpace,q.batching=I.batching,q.batchingColor=I.batchingColor,q.instancing=I.instancing,q.instancingColor=I.instancingColor,q.instancingMorph=I.instancingMorph,q.skinning=I.skinning,q.morphTargets=I.morphTargets,q.morphNormals=I.morphNormals,q.morphColors=I.morphColors,q.morphTargetsCount=I.morphTargetsCount,q.numClippingPlanes=I.numClippingPlanes,q.numIntersection=I.numClipIntersection,q.vertexAlphas=I.vertexAlphas,q.vertexTangents=I.vertexTangents,q.toneMapping=I.toneMapping}function Lp(M,I,q,O,H){I.isScene!==!0&&(I=yn),De.resetTextureUnits();let he=I.fog,_e=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,ce=Q===null?L.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:We.workingColorSpace,ge=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Me=A.get(O.envMap||_e,ge),Oe=O.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ye=!!q.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),ye=!!q.morphAttributes.position,Je=!!q.morphAttributes.normal,St=!!q.morphAttributes.color,ht=ei;O.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ht=L.toneMapping);let ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Xt=ct!==void 0?ct.length:0,Se=Le.get(O),$t=T.state.lights;if(Et===!0&&(an===!0||M!==$)){let gt=M===$&&O.id===W;Y.setState(O,M,gt)}let Qe=!1,es=!1;O.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==$t.state.version||H.isBatchedMesh&&Se.batching===!1||!H.isBatchedMesh&&Se.batching===!0||H.isBatchedMesh&&Se.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Se.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Se.instancing===!1||!H.isInstancedMesh&&Se.instancing===!0||H.isSkinnedMesh&&Se.skinning===!1||!H.isSkinnedMesh&&Se.skinning===!0||H.isInstancedMesh&&Se.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Se.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Se.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Se.instancingMorph===!1&&H.morphTexture!==null||Se.envMap!==Me||O.fog===!0&&Se.fog!==he||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Y.numPlanes||Se.numIntersection!==Y.numIntersection)||Se.vertexAlphas!==Oe||Se.vertexTangents!==Ye||Se.morphTargets!==ye||Se.morphNormals!==Je||Se.morphColors!==St||Se.morphTargetsCount!==Xt||Se.numLightProbeGrids!==Cu(T.state.lightProbeGridArray)?Qe=!0:(Se.outputColorSpace!==ce||Se.toneMapping!==ht)&&(es=!0):(Qe=!0,Se.__version=O.version);let jt=Se.currentProgram;(Qe===!0||es===!0)&&(jt=es===!0?wp(O,I,H,ce,ht):wr(O,I,H),U&&O.isNodeMaterial&&U.onUpdateProgram(O,jt,Se));let Pa=!1,Di=!1,ts=!1,Ze=jt.getUniforms(),Gt=Se.uniforms;if(ue.useProgram(jt.program)&&(Pa=!0,Di=!0,ts=!0),O.id!==W&&(W=O.id,Di=!0),Pa||$!==M){ue.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ze.setValue(F,"projectionMatrix",M.projectionMatrix),Ze.setValue(F,"viewMatrix",M.matrixWorldInverse);let Ot=Ze.map.cameraPosition;Ot!==void 0&&Ot.setValue(F,Wn.setFromMatrixPosition(M.matrixWorld)),ft.logarithmicDepthBuffer&&Ze.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Ze.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),$!==M&&($=M,Di=!0,ts=!0)}if(Se.needsLights&&($t.state.sunShadowMap.length>0&&Ze.setValue(F,"sunShadowMap",$t.state.sunShadowMap,De),$t.state.directionalShadowMap.length>0&&Ze.setValue(F,"directionalShadowMap",$t.state.directionalShadowMap,De),$t.state.spotShadowMap.length>0&&Ze.setValue(F,"spotShadowMap",$t.state.spotShadowMap,De),$t.state.pointShadowMap.length>0&&Ze.setValue(F,"pointShadowMap",$t.state.pointShadowMap,De)),H.isSkinnedMesh){Ze.setOptional(F,H,"bindMatrix"),Ze.setOptional(F,H,"bindMatrixInverse");let gt=H.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),Ze.setValue(F,"boneTexture",gt.boneTexture,De))}H.isBatchedMesh&&(Ze.setOptional(F,H,"batchingTexture"),Ze.setValue(F,"batchingTexture",H._matricesTexture,De),Ze.setOptional(F,H,"batchingIdTexture"),Ze.setValue(F,"batchingIdTexture",H._indirectTexture,De),Ze.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&Ze.setValue(F,"batchingColorTexture",H._colorsTexture,De));let Fn=q.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&J.update(H,q,jt),(Di||Se.receiveShadow!==H.receiveShadow)&&(Se.receiveShadow=H.receiveShadow,Ze.setValue(F,"receiveShadow",H.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(Gt.envMapIntensity.value=I.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=_2()),Di){if(Ze.setValue(F,"toneMappingExposure",L.toneMappingExposure),Se.needsLights&&Cp(Gt,ts),he&&O.fog===!0&&se.refreshFogUniforms(Gt,he),se.refreshMaterialUniforms(Gt,O,me,we,T.state.transmissionRenderTarget[M.id]),Se.needsLights&&Se.numLightProbeGrids>0){let gt=v,Ot=0;for(let hi of T.state.lightProbeGridArray)hi.texture!==null&&(gt.textures[Ot]=hi.texture,gt.min[Ot]=hi.boundingBox.min,gt.max[Ot]=hi.boundingBox.max,gt.resolution[Ot]=hi.resolution,Ot++);for(let hi in gt)gt[hi].length=Ot;Gt.probesSH.value=gt.textures,Gt.probesMin.value=gt.min,Gt.probesMax.value=gt.max,Gt.probesResolution.value=gt.resolution}pr.upload(F,Pu(Se),Gt,De)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(pr.upload(F,Pu(Se),Gt,De),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Ze.setValue(F,"center",H.center),Ze.setValue(F,"modelViewMatrix",H.modelViewMatrix),Ze.setValue(F,"normalMatrix",H.normalMatrix),Ze.setValue(F,"modelMatrix",H.matrixWorld),O.uniformsGroups!==void 0){let gt=O.uniformsGroups;for(let Ot=0,hi=gt.length;Ot<hi;Ot++){let Du=gt[Ot];Ee.update(Du,jt),Ee.bind(Du,jt)}}return jt}function Cp(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.sunLights.needsUpdate=I,M.sunLightShadows.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function Pp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(M,I,q){let O=Le.get(M);O.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Le.get(M.texture).__webglTexture=I,Le.get(M.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:q,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){let q=Le.get(M);q.__webglFramebuffer=I,q.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,q=0){Q=M,V=I,k=q;let O=null,H=!1,he=!1;if(M){let ce=Le.get(M);if(ce.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(F.FRAMEBUFFER,ce.__webglFramebuffer),ee.copy(M.viewport),xe.copy(M.scissor),Pe=M.scissorTest,ue.viewport(ee),ue.scissor(xe),ue.setScissorTest(Pe),W=-1;return}else if(ce.__webglFramebuffer===void 0)De.setupRenderTarget(M);else if(ce.__hasExternalTextures)De.rebindTextures(M,Le.get(M.texture).__webglTexture,Le.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Oe=M.depthTexture;if(ce.__boundDepthTexture!==Oe){if(Oe!==null&&Le.has(Oe)&&(M.width!==Oe.image.width||M.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(M)}}let ge=M.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(he=!0);let Me=Le.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Me[I])?O=Me[I][q]:O=Me[I],H=!0):M.samples>0&&De.useMultisampledRTT(M)===!1?O=Le.get(M).__webglMultisampledFramebuffer:Array.isArray(Me)?O=Me[q]:O=Me,ee.copy(M.viewport),xe.copy(M.scissor),Pe=M.scissorTest}else ee.copy(Ce).multiplyScalar(me).floor(),xe.copy(it).multiplyScalar(me).floor(),Pe=ot;if(q!==0&&(O=G),ue.bindFramebuffer(F.FRAMEBUFFER,O)&&ue.drawBuffers(M,O),ue.viewport(ee),ue.scissor(xe),ue.setScissorTest(Pe),H){let ce=Le.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,ce.__webglTexture,q)}else if(he){let ce=I;for(let ge=0;ge<M.textures.length;ge++){let Me=Le.get(M.textures[ge]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ge,Me.__webglTexture,q,ce)}}else if(M!==null&&q!==0){let ce=Le.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ce.__webglTexture,q)}W=-1};function Nu(M){let I=Le.get(M);return(I.__readFormat!==M.format||I.__readType!==M.type)&&(I.__readFormat=M.format,I.__readType=M.type,I.__formatReadable=ft.textureFormatReadable(M.format),I.__typeReadable=ft.textureTypeReadable(M.type)),I}this.readRenderTargetPixels=function(M,I,q,O,H,he,_e,ce=0){if(!(M&&M.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_e!==void 0&&(ge=ge[_e],Array.isArray(ge)&&(ge=ge[0])),ge){ue.bindFramebuffer(F.FRAMEBUFFER,ge);try{let Me=M.textures[ce],Oe=Me.format,Ye=Me.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ce);let ye=Nu(Me);if(ye.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-O&&q>=0&&q<=M.height-H&&F.readPixels(I,q,O,H,ie.convert(Oe),ie.convert(Ye),he)}finally{let Me=Q!==null?Le.get(Q).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(M,I,q,O,H,he,_e,ce=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_e!==void 0&&(ge=ge[_e],Array.isArray(ge)&&(ge=ge[0])),ge)if(I>=0&&I<=M.width-O&&q>=0&&q<=M.height-H){ue.bindFramebuffer(F.FRAMEBUFFER,ge);let Me=M.textures[ce],Oe=Me.format,Ye=Me.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ce);let ye=Nu(Me);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.bufferData(F.PIXEL_PACK_BUFFER,he.byteLength,F.STREAM_READ),F.readPixels(I,q,O,H,ie.convert(Oe),ie.convert(Ye),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let St=Q!==null?Le.get(Q).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,St);let ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await nf(F,ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,he),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Je),F.deleteSync(ht),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,q=0){let O=Math.pow(2,-q),H=Math.floor(M.image.width*O),he=Math.floor(M.image.height*O),_e=I!==null?I.x:0,ce=I!==null?I.y:0;De.setTexture2D(M,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,_e,ce,H,he),ue.unbindTexture()},this.copyTextureToTexture=function(M,I,q=null,O=null,H=0,he=0){let _e,ce,ge,Me,Oe,Ye,ye,Je,St,ht=M.isCompressedTexture?M.mipmaps[he]:M.image;if(q!==null)_e=q.max.x-q.min.x,ce=q.max.y-q.min.y,ge=q.isBox3?q.max.z-q.min.z:1,Me=q.min.x,Oe=q.min.y,Ye=q.isBox3?q.min.z:0;else{let Ze=Math.pow(2,-H);_e=Math.floor(ht.width*Ze),ce=Math.floor(ht.height*Ze),M.isDataArrayTexture?ge=ht.depth:M.isData3DTexture?ge=Math.floor(ht.depth*Ze):ge=1,Me=0,Oe=0,Ye=0}O!==null?(ye=O.x,Je=O.y,St=O.z):(ye=0,Je=0,St=0);let ct=ie.convert(I.format),Xt=ie.convert(I.type),Se;I.isData3DTexture?(De.setTexture3D(I,0),Se=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(De.setTexture2DArray(I,0),Se=F.TEXTURE_2D_ARRAY):(De.setTexture2D(I,0),Se=F.TEXTURE_2D),ue.activeTexture(F.TEXTURE0),ue.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),ue.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ue.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);let $t=ue.getParameter(F.UNPACK_ROW_LENGTH),Qe=ue.getParameter(F.UNPACK_IMAGE_HEIGHT),es=ue.getParameter(F.UNPACK_SKIP_PIXELS),jt=ue.getParameter(F.UNPACK_SKIP_ROWS),Pa=ue.getParameter(F.UNPACK_SKIP_IMAGES);ue.pixelStorei(F.UNPACK_ROW_LENGTH,ht.width),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht.height),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,Me),ue.pixelStorei(F.UNPACK_SKIP_ROWS,Oe),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,Ye);let Di=M.isDataArrayTexture||M.isData3DTexture,ts=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){let Ze=Le.get(M),Gt=Le.get(I),Fn=Le.get(Ze.__renderTarget),gt=Le.get(Gt.__renderTarget);ue.bindFramebuffer(F.READ_FRAMEBUFFER,Fn.__webglFramebuffer),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Ot=0;Ot<ge;Ot++)Di&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Le.get(M).__webglTexture,H,Ye+Ot),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Le.get(I).__webglTexture,he,St+Ot)),F.blitFramebuffer(Me,Oe,Me+_e,Oe+ce,ye,Je,ye+_e,Je+ce,F.DEPTH_BUFFER_BIT,F.NEAREST);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||Le.has(M)){let Ze=Le.get(M),Gt=Le.get(I);ue.bindFramebuffer(F.READ_FRAMEBUFFER,P),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let Fn=0;Fn<ge;Fn++)Di?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ze.__webglTexture,H,Ye+Fn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ze.__webglTexture,H),ts?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.__webglTexture,he,St+Fn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Gt.__webglTexture,he),H!==0?F.blitFramebuffer(Me,Oe,Me+_e,Oe+ce,ye,Je,ye+_e,Je+ce,F.COLOR_BUFFER_BIT,F.NEAREST):ts?F.copyTexSubImage3D(Se,he,ye,Je,St+Fn,Me,Oe,_e,ce):F.copyTexSubImage2D(Se,he,ye,Je,Me,Oe,_e,ce);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ts?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(Se,he,ye,Je,St,_e,ce,ge,ct,Xt,ht.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(Se,he,ye,Je,St,_e,ce,ge,ct,ht.data):F.texSubImage3D(Se,he,ye,Je,St,_e,ce,ge,ct,Xt,ht):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,he,ye,Je,_e,ce,ct,Xt,ht.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,he,ye,Je,ht.width,ht.height,ct,ht.data):F.texSubImage2D(F.TEXTURE_2D,he,ye,Je,_e,ce,ct,Xt,ht);ue.pixelStorei(F.UNPACK_ROW_LENGTH,$t),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qe),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,es),ue.pixelStorei(F.UNPACK_SKIP_ROWS,jt),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,Pa),he===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&F.generateMipmap(Se),ue.unbindTexture()},this.initRenderTarget=function(M){Le.get(M).__webglFramebuffer===void 0&&De.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?De.setTextureCube(M,0):M.isData3DTexture?De.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?De.setTexture2DArray(M,0):De.setTexture2D(M,0),ue.unbindTexture()},this.resetState=function(){V=0,k=0,Q=null,ue.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};function _h(i,e){if(e===Vl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===fr||e===_a){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===fr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Gf(i){let e=new Map,t=new Map,n=i.clone();return zf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function zf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)zf(i.children[n],e.children[n],t)}var Rc=class extends $n{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Th(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Ec(t,qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ec(t,qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new kh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ei.extractUrlBase(e);a=Ei.resolveURL(c,this.path)}else a=Ei.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new rr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Xf){try{a[qe.KHR_BINARY_GLTF]=new Gh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new jh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case qe.KHR_MATERIALS_UNLIT:a[u]=new Rh;break;case qe.KHR_DRACO_MESH_COMPRESSION:a[u]=new zh(r,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:a[u]=new Vh;break;case qe.KHR_MESH_QUANTIZATION:a[u]=new Wh;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function v2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function bt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Mh=class{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Te(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],tn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new qi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new gs(h),c.distance=u;break;case"spot":c=new la(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Rh=class{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return mn}extendParams(e,t,n){let s=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],tn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(s)}},Eh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=bt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Th=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return bt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(r,r)}return Promise.all(s)}},Ah=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return bt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},wh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return bt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=bt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Lh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return bt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Ch=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return bt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,At)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Ph=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return bt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ih=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return bt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(r[0],r[1],r[2],tn),Promise.all(s)}},Nh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){return bt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=bt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Dh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return bt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(r[0],r[1],r[2],tn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,At)),Promise.all(s)}},Fh=class{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){return bt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return bt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Oh=class{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Bh=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Hh=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ec=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,f,s.mode,s.filter),p})})}else return null}},kh=class{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==In.TRIANGLES&&c.mode!==In.TRIANGLE_STRIP&&c.mode!==In.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let m of u){let _=new Fe,g=new w,d=new nt,x=new w(1,1,1),y=new ds(m.geometry,m.material,f);for(let E=0;E<f;E++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,E),l.SCALE&&x.fromBufferAttribute(l.SCALE,E),y.setMatrixAt(E,_.compose(g,d,x));let v=null;for(let E in l)if(E==="_COLOR_0"){let T=l[E];y.instanceColor=new _i(T.array,T.itemSize,T.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(v===null){let b=y.geometry;v=new Vt,v.name=b.name;for(let R in b.attributes)v.setAttribute(R,b.attributes[R]);for(let R in b.morphAttributes)v.morphAttributes[R]=b.morphAttributes[R];b.index!==null&&v.setIndex(b.index),v.morphTargetsRelative=b.morphTargetsRelative;for(let R of b.groups)v.addGroup(R.start,R.count,R.materialIndex);b.boundingBox!==null&&(v.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(v.boundingSphere=b.boundingSphere.clone()),v.drawRange.start=b.drawRange.start,v.drawRange.count=b.drawRange.count,v.userData=Object.assign({},b.userData),y.geometry=v}let T=l[E];v.setAttribute(E,new _i(T.array,T.itemSize,T.normalized))}ut.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),p.push(y)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Xf="glTF",Ea=12,Vf={JSON:1313821514,BIN:5130562},Gh=class{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ea,r=new DataView(e,Ea),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Vf.JSON){let c=new Uint8Array(e,Ea+a,o);this.content=n.decode(c)}else if(l===Vf.BIN){let c=Ea+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Kh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Kh[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],p=br[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(p){for(let m in p.attributes){let _=p.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}u(p)},o,c,tn,f)})})}},Vh=class{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Wh=class{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}},Tc=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,p=f*u,m=e*c,_=m-c,g=-2*p+3*f,d=p-f,x=1-g,y=d-f+u;for(let v=0;v!==o;v++){let E=a[_+v+o],T=a[_+v+l]*h,b=a[m+v+o],R=a[m+v]*h;r[v]=x*E+y*T+g*b+d*R}return r}},y2=new nt,qh=class extends Tc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return y2.fromArray(r).normalize().toArray(r),r}},In={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wf={9728:xt,9729:Ct,9984:Do,9985:ur,9986:ys,9987:Ln},qf={33071:Tn,33648:Ks,10497:zi},vh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},S2={CUBICSPLINE:void 0,LINEAR:cs,STEP:os},yh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function M2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qn})),i.DefaultMaterial}function Rs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function si(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function R2(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function E2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function T2(i){let e,t=i.extensions&&i.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sh(t.attributes):e=i.indices+":"+Sh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Sh(i.targets[n]);return e}function Sh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Xh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function A2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var w2=new Fe,jh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new v2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new aa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ha(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new rr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Rs(r,o,s),si(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ei.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=vh[s.type],o=br[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Lt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=vh[s.type],c=br[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,g;if(p&&p!==u){let d=Math.floor(f/p),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+d+":"+s.count,y=t.cache.get(x);y||(_=new c(o,d*p,s.count*p/h),y=new $s(_,p/h),t.cache.add(x,y)),g=new Qs(y,l,f%p/h,m)}else o===null?_=new c(s.count*l):_=new c(o,f,s.count*l),g=new Lt(_,l,m);if(s.sparse!==void 0){let d=vh.SCALAR,x=br[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,E=new x(a[1],y,s.sparse.count*d),T=new c(a[2],v,s.sparse.count*l);o!==null&&(g=new Lt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,R=E.length;b<R;b++){let N=E[b];if(g.setX(N,T[b*l]),l>=2&&g.setY(N,T[b*l+1]),l>=3&&g.setZ(N,T[b*l+2]),l>=4&&g.setW(N,T[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Wf[f.magFilter]||Ct,h.minFilter=Wf[f.minFilter]||Ln,h.wrapS=qf[f.wrapS]||zi,h.wrapT=qf[f.wrapT]||zi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==xt&&h.minFilter!==Ct,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,m){t.parse(f,p,m)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let p=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(p,m){let _=p;t.isImageBitmapLoader===!0&&(_=function(g){let d=new Pt(g);d.needsUpdate=!0,p(d)}),t.load(Ei.resolveURL(f,r.path),_,void 0,m)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),si(f,a),f.userData.mimeType=a.mimeType||A2(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ir,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new nr,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Wt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[qe.KHR_MATERIALS_UNLIT]){let u=s[qe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Te(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],tn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,At)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=wn);let h=r.alphaMode||yh.OPAQUE;if(h===yh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===yh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==mn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new He(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==mn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==mn){let u=r.emissiveFactor;o.emissive=new Te().setRGB(u[0],u[1],u[2],tn)}return r.emissiveTexture!==void 0&&a!==mn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,At)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),si(u,r),t.associations.set(u,{materials:e}),r.extensions&&Rs(s,u,r),u})}createUniqueName(e){let t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Kf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=T2(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Kf(new Vt,c,t),c.mode===In.TRIANGLE_STRIP?f=f.then(p=>_h(p,_a)):c.mode===In.TRIANGLE_FAN&&(f=f.then(p=>_h(p,fr))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?M2(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,m=h.length;p<m;p++){let _=h[p],g=a[p],d,x=c[p];if(g.mode===In.TRIANGLES||g.mode===In.TRIANGLE_STRIP||g.mode===In.TRIANGLE_FAN||g.mode===void 0){let y=r.isSkinnedMesh===!0,v=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");y&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),d=y&&v?new Kr(_,x):new et(_,x),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(g.mode===In.LINES)d=new jr(_,x);else if(g.mode===In.LINE_STRIP)d=new fs(_,x);else if(g.mode===In.LINE_LOOP)d=new Yr(_,x);else if(g.mode===In.POINTS)d=new Jr(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(d.geometry.morphAttributes).length>0&&E2(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),si(d,r),g.extensions&&Rs(s,d,g),t.assignFinalMaterial(d),u.push(d)}for(let p=0,m=u.length;p<m;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&Rs(s,u[0],r),u[0];let f=new en;r.extensions&&Rs(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,m=u.length;p<m;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new wt(Pn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new bs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Fe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Xr(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let p=s.channels[u],m=s.samplers[p.sampler],_=p.target,g=_.node,d=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",x)),c.push(m),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],m=u[2],_=u[3],g=u[4],d=[];for(let y=0,v=f.length;y<v;y++){let E=f[y],T=p[y],b=m[y],R=_[y],N=g[y];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let L=n._createAnimationTracks(E,T,b,R,N);if(L)for(let D=0;D<L.length;D++)d.push(L[D])}let x=new ra(r,void 0,d);return si(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,w2)});for(let p=0,m=u.length;p<m;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){let p=h.userData.pivot,m=u[0];h.pivot=new w().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new er:c.length>1?h=new en:c.length===1?h=c[0]:h=new ut,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),si(h,r),r.extensions&&Rs(n,h,r),r.matrix!==void 0){let u=new Fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new en;n.name&&(r.name=s.createUniqueName(n.name)),si(r,n),n.extensions&&Rs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(Gf(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,p]of s.associations)(f instanceof nn||f instanceof Pt)&&u.set(f,p);return h.traverse(f=>{let p=s.associations.get(f);p!=null&&u.set(f,p)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Xi[r.path]===Xi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Xi[r.path]){case Xi.weights:h=Si;break;case Xi.rotation:h=Mi;break;case Xi.translation:case Xi.scale:h=Wi;break;default:n.itemSize===1?h=Si:h=Wi;break}let u=s.interpolation!==void 0?S2[s.interpolation]:cs,f=this._getArrayFromAccessor(n);for(let p=0,m=l.length;p<m;p++){let _=new h(l[p]+"."+Xi[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Xh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Mi?qh:Tc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function L2(i,e,t){let n=e.attributes,s=new zt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),o.normalized){let h=Xh(br[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new w,l=new w;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,m=f.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),f.normalized){let _=Xh(br[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new on;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Kf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Kh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return We.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${We.workingColorSpace}" not supported.`),si(i,e),L2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?R2(i,e.targets,t):i})}var jf=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function o(d){for(var x=new Uint8Array(d.length),y=0;y<d.length;++y){var v=d.charCodeAt(y);x[y]=v>96?v-97:v>64?v-39:v+4}for(var E=0,y=0;y<d.length;++y)x[E++]=x[y]<60?n[x[y]]:(x[y]-60)*64+x[++y];return x.buffer.slice(0,E)}function l(d,x,y,v,E,T,b){var R=d.exports.sbrk,N=v+3&-4,L=R(N*E),D=R(T.length),U=new Uint8Array(d.exports.memory.buffer);U.set(T,D);var G=x(L,v,E,D,T.length);if(G==0&&b&&b(L,N,E),y.set(U.subarray(L,L+v*E)),R(L-R(0)),G!=0)throw new Error("Malformed buffer data: "+G)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function p(d){var x={object:new Worker(d),pending:0,requests:{}};return x.object.onmessage=function(y){var v=y.data;x.pending-=v.count,x.requests[v.id][v.action](v.value),delete x.requests[v.id]},x}function m(d){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),y=new Blob([x],{type:"text/javascript"}),v=URL.createObjectURL(y),E=u.length;E<d;++E)u[E]=p(v);for(var E=d;E<u.length;++E)u[E].object.postMessage({});u.length=d,URL.revokeObjectURL(v)}function _(d,x,y,v,E){for(var T=u[0],b=1;b<u.length;++b)u[b].pending<T.pending&&(T=u[b]);return new Promise(function(R,N){var L=new Uint8Array(y),D=++f;T.pending+=d,T.requests[D]={resolve:R,reject:N},T.object.postMessage({id:D,count:d,size:x,source:L,mode:v,filter:E},[L.buffer])})}function g(d){var x=d.data;self.ready.then(function(y){if(!x.id)return self.close();try{var v=new Uint8Array(x.count*x.size);l(y,y.exports[x.mode],v,x.count,x.size,x.source,y.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:v},[v.buffer])}catch(E){self.postMessage({id:x.id,count:x.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(d){m(d)},decodeVertexBuffer:function(d,x,y,v,E){l(r,r.exports.meshopt_decodeVertexBuffer,d,x,y,v,r.exports[c[E]])},decodeIndexBuffer:function(d,x,y,v){l(r,r.exports.meshopt_decodeIndexBuffer,d,x,y,v)},decodeIndexSequence:function(d,x,y,v){l(r,r.exports.meshopt_decodeIndexSequence,d,x,y,v)},decodeGltfBuffer:function(d,x,y,v,E,T){l(r,r.exports[h[E]],d,x,y,v,r.exports[c[T]])},decodeGltfBufferAsync:function(d,x,y,v,E){return u.length>0?_(d,x,y,h[v],c[E]):a.then(function(){var T=new Uint8Array(d*x);return l(r,r.exports[h[v]],T,d,x,y,r.exports[c[E]]),T})}}})();var Ac=class extends hs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Yn;e.deleteAttribute("uv");let t=new Wt({side:qt}),n=new Wt,s=new gs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new et(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ds(e,n,6),o=new ut;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new et(e,xr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new et(e,xr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new et(e,xr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new et(e,xr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new et(e,xr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new et(e,xr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function xr(i){return new ia({color:0,emissive:16777215,emissiveIntensity:i})}var ji={squat:{n:"Sentadilla con barra",p:["cuadriceps","gluteos"],s:["isquios","lumbar","abs"],cam:{yaw:35,pitch:15},banco:null,barra:{largo:37,discos:[[32,8.5]]},grip:{t:"prono",w:"medio"},eq:[{t:"piso",c:[0,0,1],r:26,sombras:["AL","AR"]}],frames:[{P:[0,40.3,-1],M:[0,52.215,.43],N:[0,70.086,2.574],H:[0,78.973,3.996],CL:[0,67.108,2.217],CR:[0,67.108,2.217],SL:[9,67.108,2.217],SR:[-9,67.108,2.217],EL:[11.054,54.652,-3.837],ER:[-11.054,54.652,-3.837],WL:[15.488,66.862,-3.341],WR:[-15.488,66.862,-3.341],GL:[16,68.271,-3.284],GR:[-16,68.271,-3.284],HL:[5,40.3,-1],HR:[-5,40.3,-1],KL:[7.904,20.694,1.678],KR:[-7.904,20.694,1.678],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.993,.119],leftC:[1,0,0],up:[0,.993,.119],fwdC:[0,-.119,.993],fwd:[0,-.119,.993],face:[0,-.158,.987],bar:{c:[0,68.271,-3.284],ax:[1,0,0]}},{P:[0,39.492,-1.383],M:[0,51.37,.32],N:[0,69.188,2.874],H:[0,78.063,4.366],CL:[0,66.218,2.448],CR:[0,66.218,2.448],SL:[9,66.218,2.448],SR:[-9,66.218,2.448],EL:[11.209,53.84,-3.707],ER:[-11.209,53.84,-3.707],WL:[15.504,66.094,-3.095],WR:[-15.504,66.094,-3.095],GL:[16,67.508,-3.024],GR:[-16,67.508,-3.024],HL:[5,39.492,-1.383],HR:[-5,39.492,-1.383],KL:[8.709,20.465,3.54],KR:[-8.709,20.465,3.54],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.99,.142],leftC:[1,0,0],up:[0,.99,.142],fwdC:[0,-.142,.99],fwd:[0,-.142,.99],face:[0,-.166,.986],bar:{c:[0,67.508,-3.024],ax:[1,0,0]}},{P:[0,38.683,-1.767],M:[0,50.519,.21],N:[0,68.274,3.175],H:[0,77.137,4.738],CL:[0,65.315,2.68],CR:[0,65.315,2.68],SL:[9,65.315,2.68],SR:[-9,65.315,2.68],EL:[11.364,53.015,-3.576],ER:[-11.364,53.015,-3.576],WL:[15.52,65.311,-2.845],WR:[-15.52,65.311,-2.845],GL:[16,66.73,-2.761],GR:[-16,66.73,-2.761],HL:[5,38.683,-1.767],HR:[-5,38.683,-1.767],KL:[9.218,20.219,4.658],KR:[-9.218,20.219,4.658],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.986,.165],leftC:[1,0,0],up:[0,.986,.165],fwdC:[0,-.165,.986],fwd:[0,-.165,.986],face:[0,-.174,.985],bar:{c:[0,66.73,-2.761],ax:[1,0,0]}},{P:[0,37.875,-2.15],M:[0,49.662,.1],N:[0,67.343,3.476],H:[0,76.193,5.11],CL:[0,64.396,2.913],CR:[0,64.396,2.913],SL:[9,64.396,2.913],SR:[-9,64.396,2.913],EL:[11.519,52.18,-3.444],ER:[-11.519,52.18,-3.444],WL:[15.536,64.514,-2.592],WR:[-15.536,64.514,-2.592],GL:[16,65.937,-2.494],GR:[-16,65.937,-2.494],HL:[5,37.875,-2.15],HR:[-5,37.875,-2.15],KL:[9.615,19.978,5.493],KR:[-9.615,19.978,5.493],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.982,.188],leftC:[1,0,0],up:[0,.982,.188],fwdC:[0,-.188,.982],fwd:[0,-.188,.982],face:[0,-.182,.983],bar:{c:[0,65.937,-2.494],ax:[1,0,0]}},{P:[0,37.067,-2.533],M:[0,48.798,-.01],N:[0,66.396,3.776],H:[0,75.233,5.481],CL:[0,63.463,3.145],CR:[0,63.463,3.145],SL:[9,63.463,3.145],SR:[-9,63.463,3.145],EL:[11.674,51.333,-3.313],ER:[-11.674,51.333,-3.313],WL:[15.552,63.702,-2.337],WR:[-15.552,63.702,-2.337],GL:[16,65.129,-2.224],GR:[-16,65.129,-2.224],HL:[5,37.067,-2.533],HR:[-5,37.067,-2.533],KL:[9.945,19.748,6.162],KR:[-9.945,19.748,6.162],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.978,.21],leftC:[1,0,0],up:[0,.978,.21],fwdC:[0,-.21,.978],fwd:[0,-.21,.978],face:[0,-.189,.982],bar:{c:[0,65.129,-2.224],ax:[1,0,0]}},{P:[0,36.258,-2.917],M:[0,47.928,-.12],N:[0,65.432,4.074],H:[0,74.256,5.849],CL:[0,62.515,3.375],CR:[0,62.515,3.375],SL:[9,62.515,3.375],SR:[-9,62.515,3.375],EL:[11.828,50.474,-3.183],ER:[-11.828,50.474,-3.183],WL:[15.568,62.875,-2.081],WR:[-15.568,62.875,-2.081],GL:[16,64.306,-1.954],GR:[-16,64.306,-1.954],HL:[5,36.258,-2.917],HR:[-5,36.258,-2.917],KL:[10.229,19.53,6.718],KR:[-10.229,19.53,6.718],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.972,.233],leftC:[1,0,0],up:[0,.972,.233],fwdC:[0,-.233,.972],fwd:[0,-.233,.972],face:[0,-.197,.98],bar:{c:[0,64.306,-1.954],ax:[1,0,0]}},{P:[0,35.45,-3.3],M:[0,47.051,-.232],N:[0,64.453,4.37],H:[0,73.262,6.215],CL:[0,61.553,3.603],CR:[0,61.553,3.603],SL:[9,61.553,3.603],SR:[-9,61.553,3.603],EL:[11.982,49.603,-3.055],ER:[-11.982,49.603,-3.055],WL:[15.584,62.034,-1.825],WR:[-15.584,62.034,-1.825],GL:[16,63.468,-1.683],GR:[-16,63.468,-1.683],HL:[5,35.45,-3.3],HR:[-5,35.45,-3.3],KL:[10.479,19.326,7.187],KR:[-10.479,19.326,7.187],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.967,.256],leftC:[1,0,0],up:[0,.967,.256],fwdC:[0,-.256,.967],fwd:[0,-.256,.967],face:[0,-.205,.979],bar:{c:[0,63.468,-1.683],ax:[1,0,0]}},{P:[0,34.642,-3.683],M:[0,46.168,-.346],N:[0,63.458,4.661],H:[0,72.252,6.577],CL:[0,60.576,3.826],CR:[0,60.576,3.826],SL:[9,60.576,3.826],SR:[-9,60.576,3.826],EL:[12.135,48.721,-2.928],ER:[-12.135,48.721,-2.928],WL:[15.6,61.177,-1.57],WR:[-15.6,61.177,-1.57],GL:[16,62.614,-1.413],GR:[-16,62.614,-1.413],HL:[5,34.642,-3.683],HR:[-5,34.642,-3.683],KL:[10.702,19.136,7.588],KR:[-10.702,19.136,7.588],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.961,.278],leftC:[1,0,0],up:[0,.961,.278],fwdC:[0,-.278,.961],fwd:[0,-.278,.961],face:[0,-.213,.977],bar:{c:[0,62.614,-1.413],ax:[1,0,0]}},{P:[0,33.833,-4.067],M:[0,45.279,-.461],N:[0,62.447,4.947],H:[0,71.225,6.933],CL:[0,59.586,4.045],CR:[0,59.586,4.045],SL:[9,59.586,4.045],SR:[-9,59.586,4.045],EL:[12.287,47.827,-2.805],ER:[-12.287,47.827,-2.805],WL:[15.616,60.306,-1.317],WR:[-15.616,60.306,-1.317],GL:[16,61.745,-1.146],GR:[-16,61.745,-1.146],HL:[5,33.833,-4.067],HR:[-5,33.833,-4.067],KL:[10.901,18.96,7.932],KR:[-10.901,18.96,7.932],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.954,.3],leftC:[1,0,0],up:[0,.954,.3],fwdC:[0,-.3,.954],fwd:[0,-.3,.954],face:[0,-.221,.975],bar:{c:[0,61.745,-1.146],ax:[1,0,0]}},{P:[0,33.025,-4.45],M:[0,44.384,-.579],N:[0,61.422,5.226],H:[0,70.184,7.282],CL:[0,58.582,4.259],CR:[0,58.582,4.259],SL:[9,58.582,4.259],SR:[-9,58.582,4.259],EL:[12.438,46.922,-2.686],ER:[-12.438,46.922,-2.686],WL:[15.632,59.42,-1.068],WR:[-15.632,59.42,-1.068],GL:[16,60.861,-.881],GR:[-16,60.861,-.881],HL:[5,33.025,-4.45],HR:[-5,33.025,-4.45],KL:[11.082,18.8,8.226],KR:[-11.082,18.8,8.226],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.947,.323],leftC:[1,0,0],up:[0,.947,.323],fwdC:[0,-.323,.947],fwd:[0,-.323,.947],face:[0,-.228,.974],bar:{c:[0,60.861,-.881],ax:[1,0,0]}},{P:[0,32.217,-4.833],M:[0,43.483,-.701],N:[0,60.381,5.499],H:[0,69.127,7.624],CL:[0,57.565,4.465],CR:[0,57.565,4.465],SL:[9,57.565,4.465],SR:[-9,57.565,4.465],EL:[12.588,46.006,-2.572],ER:[-12.588,46.006,-2.572],WL:[15.647,58.519,-.822],WR:[-15.647,58.519,-.822],GL:[16,59.963,-.62],GR:[-16,59.963,-.62],HL:[5,32.217,-4.833],HR:[-5,32.217,-4.833],KL:[11.245,18.656,8.475],KR:[-11.245,18.656,8.475],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.939,.344],leftC:[1,0,0],up:[0,.939,.344],fwdC:[0,-.344,.939],fwd:[0,-.344,.939],face:[0,-.236,.972],bar:{c:[0,59.963,-.62],ax:[1,0,0]}},{P:[0,31.408,-5.217],M:[0,42.576,-.825],N:[0,59.327,5.762],H:[0,68.055,7.958],CL:[0,56.535,4.664],CR:[0,56.535,4.664],SL:[9,56.535,4.664],SR:[-9,56.535,4.664],EL:[12.736,45.079,-2.462],ER:[-12.736,45.079,-2.462],WL:[15.662,57.605,-.581],WR:[-15.662,57.605,-.581],GL:[16,59.05,-.364],GR:[-16,59.05,-.364],HL:[5,31.408,-5.217],HR:[-5,31.408,-5.217],KL:[11.393,18.529,8.685],KR:[-11.393,18.529,8.685],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.931,.366],leftC:[1,0,0],up:[0,.931,.366],fwdC:[0,-.366,.931],fwd:[0,-.366,.931],face:[0,-.244,.97],bar:{c:[0,59.05,-.364],ax:[1,0,0]}},{P:[0,30.6,-5.6],M:[0,41.664,-.953],N:[0,58.259,6.017],H:[0,66.97,8.282],CL:[0,55.494,4.855],CR:[0,55.494,4.855],SL:[9,55.494,4.855],SR:[-9,55.494,4.855],EL:[12.884,44.141,-2.358],ER:[-12.884,44.141,-2.358],WL:[15.678,56.677,-.346],WR:[-15.678,56.677,-.346],GL:[16,58.123,-.114],GR:[-16,58.123,-.114],HL:[5,30.6,-5.6],HR:[-5,30.6,-5.6],KL:[11.527,18.418,8.857],KR:[-11.527,18.418,8.857],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.922,.387],leftC:[1,0,0],up:[0,.922,.387],fwdC:[0,-.387,.922],fwd:[0,-.387,.922],face:[0,-.252,.968],bar:{c:[0,58.123,-.114],ax:[1,0,0]}},{P:[0,29.592,-5.925],M:[0,40.571,-1.083],N:[0,57.041,6.18],H:[0,65.734,8.511],CL:[0,54.296,4.969],CR:[0,54.296,4.969],SL:[9,54.296,4.969],SR:[-9,54.296,4.969],EL:[12.997,43.025,-2.31],ER:[-12.997,43.025,-2.31],WL:[15.689,55.566,-.197],WR:[-15.689,55.566,-.197],GL:[16,57.013,.047],GR:[-16,57.013,.047],HL:[5,29.592,-5.925],HR:[-5,29.592,-5.925],KL:[11.686,18.246,9.127],KR:[-11.686,18.246,9.127],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.915,.403],leftC:[1,0,0],up:[0,.915,.403],fwdC:[0,-.403,.915],fwd:[0,-.403,.915],face:[0,-.259,.966],bar:{c:[0,57.013,.047],ax:[1,0,0]}},{P:[0,28.583,-6.25],M:[0,39.475,-1.214],N:[0,55.814,6.34],H:[0,64.489,8.737],CL:[0,53.091,5.081],CR:[0,53.091,5.081],SL:[9,53.091,5.081],SR:[-9,53.091,5.081],EL:[13.11,41.902,-2.262],ER:[-13.11,41.902,-2.262],WL:[15.701,54.447,-.047],WR:[-15.701,54.447,-.047],GL:[16,55.895,.208],GR:[-16,55.895,.208],HL:[5,28.583,-6.25],HR:[-5,28.583,-6.25],KL:[11.828,18.096,9.351],KR:[-11.828,18.096,9.351],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.908,.42],leftC:[1,0,0],up:[0,.908,.42],fwdC:[0,-.42,.908],fwd:[0,-.42,.908],face:[0,-.266,.964],bar:{c:[0,55.895,.208],ax:[1,0,0]}},{P:[0,27.575,-6.575],M:[0,38.376,-1.346],N:[0,54.577,6.498],H:[0,63.233,8.961],CL:[0,51.877,5.191],CR:[0,51.877,5.191],SL:[9,51.877,5.191],SR:[-9,51.877,5.191],EL:[13.223,40.772,-2.215],ER:[-13.223,40.772,-2.215],WL:[15.713,53.319,.101],WR:[-15.713,53.319,.101],GL:[16,54.767,.368],GR:[-16,54.767,.368],HL:[5,27.575,-6.575],HR:[-5,27.575,-6.575],KL:[11.953,17.969,9.531],KR:[-11.953,17.969,9.531],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.9,.436],leftC:[1,0,0],up:[0,.9,.436],fwdC:[0,-.436,.9],fwd:[0,-.436,.9],face:[0,-.274,.962],bar:{c:[0,54.767,.368],ax:[1,0,0]}},{P:[0,26.567,-6.9],M:[0,37.272,-1.479],N:[0,53.331,6.653],H:[0,61.969,9.181],CL:[0,50.655,5.297],CR:[0,50.655,5.297],SL:[9,50.655,5.297],SR:[-9,50.655,5.297],EL:[13.336,39.635,-2.17],ER:[-13.336,39.635,-2.17],WL:[15.724,52.183,.248],WR:[-15.724,52.183,.248],GL:[16,53.63,.527],GR:[-16,53.63,.527],HL:[5,26.567,-6.9],HR:[-5,26.567,-6.9],KL:[12.062,17.868,9.667],KR:[-12.062,17.868,9.667],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.892,.452],leftC:[1,0,0],up:[0,.892,.452],fwdC:[0,-.452,.892],fwd:[0,-.452,.892],face:[0,-.281,.96],bar:{c:[0,53.63,.527],ax:[1,0,0]}},{P:[0,25.558,-7.225],M:[0,36.166,-1.614],N:[0,52.076,6.803],H:[0,60.694,9.397],CL:[0,49.424,5.401],CR:[0,49.424,5.401],SL:[9,49.424,5.401],SR:[-9,49.424,5.401],EL:[13.449,38.491,-2.127],ER:[-13.449,38.491,-2.127],WL:[15.736,51.037,.394],WR:[-15.736,51.037,.394],GL:[16,52.485,.684],GR:[-16,52.485,.684],HL:[5,25.558,-7.225],HR:[-5,25.558,-7.225],KL:[12.157,17.793,9.76],KR:[-12.157,17.793,9.76],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.884,.468],leftC:[1,0,0],up:[0,.884,.468],fwdC:[0,-.468,.884],fwd:[0,-.468,.884],face:[0,-.288,.958],bar:{c:[0,52.485,.684],ax:[1,0,0]}},{P:[0,24.55,-7.55],M:[0,35.055,-1.75],N:[0,50.813,6.95],H:[0,59.411,9.609],CL:[0,48.187,5.5],CR:[0,48.187,5.5],SL:[9,48.187,5.5],SR:[-9,48.187,5.5],EL:[13.562,37.34,-2.086],ER:[-13.562,37.34,-2.086],WL:[15.748,49.884,.537],WR:[-15.748,49.884,.537],GL:[16,51.331,.839],GR:[-16,51.331,.839],HL:[5,24.55,-7.55],HR:[-5,24.55,-7.55],KL:[12.237,17.747,9.809],KR:[-12.237,17.747,9.809],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.875,.483],leftC:[1,0,0],up:[0,.875,.483],fwdC:[0,-.483,.875],fwd:[0,-.483,.875],face:[0,-.295,.955],bar:{c:[0,51.331,.839],ax:[1,0,0]}},{P:[0,23.542,-7.875],M:[0,33.942,-1.888],N:[0,49.541,7.092],H:[0,58.119,9.817],CL:[0,46.941,5.595],CR:[0,46.941,5.595],SL:[9,46.941,5.595],SR:[-9,46.941,5.595],EL:[13.674,36.183,-2.047],ER:[-13.674,36.183,-2.047],WL:[15.759,48.722,.677],WR:[-15.759,48.722,.677],GL:[16,50.169,.992],GR:[-16,50.169,.992],HL:[5,23.542,-7.875],HR:[-5,23.542,-7.875],KL:[12.303,17.73,9.814],KR:[-12.303,17.73,9.814],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.867,.499],leftC:[1,0,0],up:[0,.867,.499],fwdC:[0,-.499,.867],fwd:[0,-.499,.867],face:[0,-.303,.953],bar:{c:[0,50.169,.992],ax:[1,0,0]}},{P:[0,22.533,-8.2],M:[0,32.825,-2.028],N:[0,48.262,7.229],H:[0,56.818,10.019],CL:[0,45.689,5.686],CR:[0,45.689,5.686],SL:[9,45.689,5.686],SR:[-9,45.689,5.686],EL:[13.786,35.019,-2.011],ER:[-13.786,35.019,-2.011],WL:[15.771,47.552,.815],WR:[-15.771,47.552,.815],GL:[16,48.998,1.141],GR:[-16,48.998,1.141],HL:[5,22.533,-8.2],HR:[-5,22.533,-8.2],KL:[12.355,17.745,9.772],KR:[-12.355,17.745,9.772],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.858,.514],leftC:[1,0,0],up:[0,.858,.514],fwdC:[0,-.514,.858],fwd:[0,-.514,.858],face:[0,-.31,.951],bar:{c:[0,48.998,1.141],ax:[1,0,0]}},{P:[0,21.525,-8.525],M:[0,31.705,-2.171],N:[0,46.974,7.361],H:[0,55.509,10.215],CL:[0,44.429,5.772],CR:[0,44.429,5.772],SL:[9,44.429,5.772],SR:[-9,44.429,5.772],EL:[13.897,33.848,-1.978],ER:[-13.897,33.848,-1.978],WL:[15.782,46.373,.949],WR:[-15.782,46.373,.949],GL:[16,47.818,1.286],GR:[-16,47.818,1.286],HL:[5,21.525,-8.525],HR:[-5,21.525,-8.525],KL:[12.393,17.793,9.68],KR:[-12.393,17.793,9.68],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.848,.53],leftC:[1,0,0],up:[0,.848,.53],fwdC:[0,-.53,.848],fwd:[0,-.53,.848],face:[0,-.317,.948],bar:{c:[0,47.818,1.286],ax:[1,0,0]}},{P:[0,20.517,-8.85],M:[0,30.582,-2.316],N:[0,45.679,7.486],H:[0,54.192,10.406],CL:[0,43.163,5.853],CR:[0,43.163,5.853],SL:[9,43.163,5.853],SR:[-9,43.163,5.853],EL:[14.008,32.671,-1.948],ER:[-14.008,32.671,-1.948],WL:[15.794,45.187,1.079],WR:[-15.794,45.187,1.079],GL:[16,46.631,1.428],GR:[-16,46.631,1.428],HL:[5,20.517,-8.85],HR:[-5,20.517,-8.85],KL:[12.419,17.875,9.534],KR:[-12.419,17.875,9.534],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.839,.545],leftC:[1,0,0],up:[0,.839,.545],fwdC:[0,-.545,.839],fwd:[0,-.545,.839],face:[0,-.324,.946],bar:{c:[0,46.631,1.428],ax:[1,0,0]}},{P:[0,19.508,-9.175],M:[0,29.456,-2.463],N:[0,44.376,7.605],H:[0,52.867,10.589],CL:[0,41.89,5.927],CR:[0,41.89,5.927],SL:[9,41.89,5.927],SR:[-9,41.89,5.927],EL:[14.119,31.488,-1.922],ER:[-14.119,31.488,-1.922],WL:[15.805,43.993,1.204],WR:[-15.805,43.993,1.204],GL:[16,45.436,1.565],GR:[-16,45.436,1.565],HL:[5,19.508,-9.175],HR:[-5,19.508,-9.175],KL:[12.431,17.991,9.331],KR:[-12.431,17.991,9.331],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.829,.559],leftC:[1,0,0],up:[0,.829,.559],fwdC:[0,-.559,.829],fwd:[0,-.559,.829],face:[0,-.332,.943],bar:{c:[0,45.436,1.565],ax:[1,0,0]}},{P:[0,18.5,-9.5],M:[0,28.327,-2.613],N:[0,43.067,7.718],H:[0,51.535,10.766],CL:[0,40.61,5.996],CR:[0,40.61,5.996],SL:[9,40.61,5.996],SR:[-9,40.61,5.996],EL:[14.228,30.299,-1.9],ER:[-14.228,30.299,-1.9],WL:[15.817,42.792,1.325],WR:[-15.817,42.792,1.325],GL:[16,44.234,1.697],GR:[-16,44.234,1.697],HL:[5,18.5,-9.5],HR:[-5,18.5,-9.5],KL:[12.43,18.142,9.065],KR:[-12.43,18.142,9.065],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.819,.574],leftC:[1,0,0],up:[0,.819,.574],fwdC:[0,-.574,.819],fwd:[0,-.574,.819],face:[0,-.339,.941],bar:{c:[0,44.234,1.697],ax:[1,0,0]}}]},frontsquat:{n:"Sentadilla frontal",p:["cuadriceps"],s:["gluteos","abs"],cam:{yaw:35,pitch:15},banco:null,barra:{largo:37,discos:[[32,8.5]]},grip:{t:"prono",w:"medio"},eq:[{t:"piso",c:[0,0,1],r:26,sombras:["AL","AR"]}],frames:[{P:[0,40.3,-.5],M:[0,52.224,.845],N:[0,70.219,1.295],H:[0,79.216,1.52],CL:[0,67.22,1.22],CR:[0,67.22,1.22],SL:[9,67.22,1.22],SR:[-9,67.22,1.22],EL:[5.222,79.501,-4.338],ER:[-5.222,79.501,-4.338],WL:[9.634,71.132,4.578],WR:[-9.634,71.132,4.578],GL:[11.5,67.592,8.35],GR:[-11.5,67.592,8.35],HL:[5,40.3,-.5],HR:[-5,40.3,-.5],KL:[7.921,20.668,1.959],KR:[-7.921,20.668,1.959],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.994,.112],leftC:[1,0,0],up:[0,.998,.06],fwdC:[0,-.06,.998],fwd:[0,-.06,.998],face:[0,-.025,1],bar:{c:[0,67.592,8.35],ax:[1,0,0]}},{P:[0,39.4,-.75],M:[0,51.308,.731],N:[0,69.296,1.387],H:[0,78.29,1.715],CL:[0,66.298,1.278],CR:[0,66.298,1.278],SL:[9,66.298,1.278],SR:[-9,66.298,1.278],EL:[5.323,78.657,-4.176],ER:[-5.323,78.657,-4.176],WL:[9.664,70.177,4.669],WR:[-9.664,70.177,4.669],GL:[11.5,66.589,8.412],GR:[-11.5,66.589,8.412],HL:[5,39.4,-.75],HR:[-5,39.4,-.75],KL:[8.796,20.361,4.056],KR:[-8.796,20.361,4.056],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.992,.123],leftC:[1,0,0],up:[0,.997,.071],fwdC:[0,-.071,.997],fwd:[0,-.071,.997],face:[0,-.036,.999],bar:{c:[0,66.589,8.412],ax:[1,0,0]}},{P:[0,38.5,-1],M:[0,50.391,.617],N:[0,68.37,1.479],H:[0,77.36,1.91],CL:[0,65.373,1.335],CR:[0,65.373,1.335],SL:[9,65.373,1.335],SR:[-9,65.373,1.335],EL:[5.42,77.807,-4.011],ER:[-5.42,77.807,-4.011],WL:[9.692,69.217,4.761],WR:[-9.692,69.217,4.761],GL:[11.5,65.582,8.472],GR:[-11.5,65.582,8.472],HL:[5,38.5,-1],HR:[-5,38.5,-1],KL:[9.344,20.033,5.332],KR:[-9.344,20.033,5.332],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.991,.135],leftC:[1,0,0],up:[0,.997,.083],fwdC:[0,-.083,.997],fwd:[0,-.083,.997],face:[0,-.048,.999],bar:{c:[0,65.582,8.472],ax:[1,0,0]}},{P:[0,37.6,-1.25],M:[0,49.471,.503],N:[0,67.44,1.571],H:[0,76.424,2.105],CL:[0,64.445,1.393],CR:[0,64.445,1.393],SL:[9,64.445,1.393],SR:[-9,64.445,1.393],EL:[5.512,76.952,-3.843],ER:[-5.512,76.952,-3.843],WL:[9.72,68.252,4.853],WR:[-9.72,68.252,4.853],GL:[11.5,64.572,8.532],GR:[-11.5,64.572,8.532],HL:[5,37.6,-1.25],HR:[-5,37.6,-1.25],KL:[9.771,19.707,6.305],KR:[-9.771,19.707,6.305],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.989,.146],leftC:[1,0,0],up:[0,.996,.094],fwdC:[0,-.094,.996],fwd:[0,-.094,.996],face:[0,-.059,.998],bar:{c:[0,64.572,8.532],ax:[1,0,0]}},{P:[0,36.7,-1.5],M:[0,48.55,.389],N:[0,66.505,1.663],H:[0,75.483,2.3],CL:[0,63.513,1.45],CR:[0,63.513,1.45],SL:[9,63.513,1.45],SR:[-9,63.513,1.45],EL:[5.6,76.09,-3.672],ER:[-5.6,76.09,-3.672],WL:[9.746,67.284,4.945],WR:[-9.746,67.284,4.945],GL:[11.5,63.558,8.59],GR:[-11.5,63.558,8.59],HL:[5,36.7,-1.5],HR:[-5,36.7,-1.5],KL:[10.127,19.387,7.101],KR:[-10.127,19.387,7.101],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.988,.157],leftC:[1,0,0],up:[0,.994,.106],fwdC:[0,-.106,.994],fwd:[0,-.106,.994],face:[0,-.071,.997],bar:{c:[0,63.558,8.59],ax:[1,0,0]}},{P:[0,35.8,-1.75],M:[0,47.628,.275],N:[0,65.567,1.754],H:[0,74.537,2.494],CL:[0,62.577,1.508],CR:[0,62.577,1.508],SL:[9,62.577,1.508],SR:[-9,62.577,1.508],EL:[5.685,75.224,-3.5],ER:[-5.685,75.224,-3.5],WL:[9.771,66.311,5.036],WR:[-9.771,66.311,5.036],GL:[11.5,62.54,8.648],GR:[-11.5,62.54,8.648],HL:[5,35.8,-1.75],HR:[-5,35.8,-1.75],KL:[10.434,19.076,7.777],KR:[-10.434,19.076,7.777],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.986,.169],leftC:[1,0,0],up:[0,.993,.117],fwdC:[0,-.117,.993],fwd:[0,-.117,.993],face:[0,-.082,.997],bar:{c:[0,62.54,8.648],ax:[1,0,0]}},{P:[0,34.9,-2],M:[0,46.704,.16],N:[0,64.625,1.846],H:[0,73.585,2.688],CL:[0,61.638,1.565],CR:[0,61.638,1.565],SL:[9,61.638,1.565],SR:[-9,61.638,1.565],EL:[5.766,74.351,-3.326],ER:[-5.766,74.351,-3.326],WL:[9.795,65.334,5.128],WR:[-9.795,65.334,5.128],GL:[11.5,61.519,8.704],GR:[-11.5,61.519,8.704],HL:[5,34.9,-2],HR:[-5,34.9,-2],KL:[10.705,18.774,8.364],KR:[-10.705,18.774,8.364],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.984,.18],leftC:[1,0,0],up:[0,.992,.128],fwdC:[0,-.128,.992],fwd:[0,-.128,.992],face:[0,-.094,.996],bar:{c:[0,61.519,8.704],ax:[1,0,0]}},{P:[0,34,-2.25],M:[0,45.778,.046],N:[0,63.679,1.936],H:[0,72.629,2.882],CL:[0,60.695,1.621],CR:[0,60.695,1.621],SL:[9,60.695,1.621],SR:[-9,60.695,1.621],EL:[5.844,73.473,-3.15],ER:[-5.844,73.473,-3.15],WL:[9.818,64.353,5.218],WR:[-9.818,64.353,5.218],GL:[11.5,60.495,8.759],GR:[-11.5,60.495,8.759],HL:[5,34,-2.25],HR:[-5,34,-2.25],KL:[10.946,18.484,8.881],KR:[-10.946,18.484,8.881],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.982,.191],leftC:[1,0,0],up:[0,.99,.14],fwdC:[0,-.14,.99],fwd:[0,-.14,.99],face:[0,-.105,.994],bar:{c:[0,60.495,8.759],ax:[1,0,0]}},{P:[0,33.1,-2.5],M:[0,44.851,-.069],N:[0,62.729,2.027],H:[0,71.668,3.075],CL:[0,59.749,1.677],CR:[0,59.749,1.677],SL:[9,59.749,1.677],SR:[-9,59.749,1.677],EL:[5.919,72.59,-2.973],ER:[-5.919,72.59,-2.973],WL:[9.841,63.368,5.308],WR:[-9.841,63.368,5.308],GL:[11.5,59.467,8.812],GR:[-11.5,59.467,8.812],HL:[5,33.1,-2.5],HR:[-5,33.1,-2.5],KL:[11.163,18.205,9.338],KR:[-11.163,18.205,9.338],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.979,.203],leftC:[1,0,0],up:[0,.989,.151],fwdC:[0,-.151,.989],fwd:[0,-.151,.989],face:[0,-.116,.993],bar:{c:[0,59.467,8.812],ax:[1,0,0]}},{P:[0,32.2,-2.75],M:[0,43.923,-.185],N:[0,61.775,2.116],H:[0,70.701,3.266],CL:[0,58.8,1.733],CR:[0,58.8,1.733],SL:[9,58.8,1.733],SR:[-9,58.8,1.733],EL:[5.991,71.701,-2.795],ER:[-5.991,71.701,-2.795],WL:[9.862,62.379,5.397],WR:[-9.862,62.379,5.397],GL:[11.5,58.435,8.863],GR:[-11.5,58.435,8.863],HL:[5,32.2,-2.75],HR:[-5,32.2,-2.75],KL:[11.359,17.938,9.746],KR:[-11.359,17.938,9.746],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.977,.214],leftC:[1,0,0],up:[0,.987,.162],fwdC:[0,-.162,.987],fwd:[0,-.162,.987],face:[0,-.128,.992],bar:{c:[0,58.435,8.863],ax:[1,0,0]}},{P:[0,31.3,-3],M:[0,42.992,-.301],N:[0,60.817,2.204],H:[0,69.73,3.457],CL:[0,57.846,1.787],CR:[0,57.846,1.787],SL:[9,57.846,1.787],SR:[-9,57.846,1.787],EL:[6.061,70.807,-2.617],ER:[-6.061,70.807,-2.617],WL:[9.883,61.386,5.485],WR:[-9.883,61.386,5.485],GL:[11.5,57.4,8.913],GR:[-11.5,57.4,8.913],HL:[5,31.3,-3],HR:[-5,31.3,-3],KL:[11.537,17.685,10.111],KR:[-11.537,17.685,10.111],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.974,.225],leftC:[1,0,0],up:[0,.985,.174],fwdC:[0,-.174,.985],fwd:[0,-.174,.985],face:[0,-.139,.99],bar:{c:[0,57.4,8.913],ax:[1,0,0]}},{P:[0,30.4,-3.25],M:[0,42.061,-.417],N:[0,59.856,2.292],H:[0,68.753,3.646],CL:[0,56.89,1.84],CR:[0,56.89,1.84],SL:[9,56.89,1.84],SR:[-9,56.89,1.84],EL:[6.129,69.907,-2.438],ER:[-6.129,69.907,-2.438],WL:[9.903,60.389,5.572],WR:[-9.903,60.389,5.572],GL:[11.5,56.362,8.961],GR:[-11.5,56.362,8.961],HL:[5,30.4,-3.25],HR:[-5,30.4,-3.25],KL:[11.698,17.446,10.437],KR:[-11.698,17.446,10.437],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.972,.236],leftC:[1,0,0],up:[0,.983,.185],fwdC:[0,-.185,.983],fwd:[0,-.185,.983],face:[0,-.15,.989],bar:{c:[0,56.362,8.961],ax:[1,0,0]}},{P:[0,29.5,-3.5],M:[0,41.128,-.534],N:[0,58.891,2.378],H:[0,67.772,3.834],CL:[0,55.93,1.893],CR:[0,55.93,1.893],SL:[9,55.93,1.893],SR:[-9,55.93,1.893],EL:[6.194,69.003,-2.259],ER:[-6.194,69.003,-2.259],WL:[9.923,59.389,5.658],WR:[-9.923,59.389,5.658],GL:[11.5,55.321,9.007],GR:[-11.5,55.321,9.007],HL:[5,29.5,-3.5],HR:[-5,29.5,-3.5],KL:[11.843,17.222,10.727],KR:[-11.843,17.222,10.727],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.969,.247],leftC:[1,0,0],up:[0,.981,.196],fwdC:[0,-.196,.981],fwd:[0,-.196,.981],face:[0,-.162,.987],bar:{c:[0,55.321,9.007],ax:[1,0,0]}},{P:[0,28.392,-3.75],M:[0,39.973,-.609],N:[0,57.69,2.57],H:[0,66.571,4.03],CL:[0,54.738,2.04],CR:[0,54.738,2.04],SL:[9,54.738,2.04],SR:[-9,54.738,2.04],EL:[6.278,67.88,-1.943],ER:[-6.278,67.88,-1.943],WL:[9.947,58.142,5.848],WR:[-9.947,58.142,5.848],GL:[11.5,54.022,9.144],GR:[-11.5,54.022,9.144],HL:[5,28.392,-3.75],HR:[-5,28.392,-3.75],KL:[12.007,16.942,11.076],KR:[-12.007,16.942,11.076],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.965,.262],leftC:[1,0,0],up:[0,.978,.211],fwdC:[0,-.211,.978],fwd:[0,-.211,.978],face:[0,-.162,.987],bar:{c:[0,54.022,9.144],ax:[1,0,0]}},{P:[0,27.283,-4],M:[0,38.816,-.685],N:[0,56.484,2.76],H:[0,65.363,4.226],CL:[0,53.539,2.186],CR:[0,53.539,2.186],SL:[9,53.539,2.186],SR:[-9,53.539,2.186],EL:[6.358,66.748,-1.626],ER:[-6.358,66.748,-1.626],WL:[9.971,56.888,6.037],WR:[-9.971,56.888,6.037],GL:[11.5,52.716,9.279],GR:[-11.5,52.716,9.279],HL:[5,27.283,-4],HR:[-5,27.283,-4],KL:[12.15,16.685,11.38],KR:[-12.15,16.685,11.38],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.961,.276],leftC:[1,0,0],up:[0,.974,.226],fwdC:[0,-.226,.974],fwd:[0,-.226,.974],face:[0,-.163,.987],bar:{c:[0,52.716,9.279],ax:[1,0,0]}},{P:[0,26.175,-4.25],M:[0,37.657,-.761],N:[0,55.27,2.951],H:[0,64.149,4.421],CL:[0,52.334,2.332],CR:[0,52.334,2.332],SL:[9,52.334,2.332],SR:[-9,52.334,2.332],EL:[6.435,65.608,-1.306],ER:[-6.435,65.608,-1.306],WL:[9.994,55.627,6.225],WR:[-9.994,55.627,6.225],GL:[11.5,51.404,9.411],GR:[-11.5,51.404,9.411],HL:[5,26.175,-4.25],HR:[-5,26.175,-4.25],KL:[12.274,16.454,11.643],KR:[-12.274,16.454,11.643],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.957,.291],leftC:[1,0,0],up:[0,.971,.24],fwdC:[0,-.24,.971],fwd:[0,-.24,.971],face:[0,-.163,.987],bar:{c:[0,51.404,9.411],ax:[1,0,0]}},{P:[0,25.067,-4.5],M:[0,36.494,-.838],N:[0,54.049,3.14],H:[0,62.927,4.615],CL:[0,51.123,2.477],CR:[0,51.123,2.477],SL:[9,51.123,2.477],SR:[-9,51.123,2.477],EL:[6.51,64.458,-.986],ER:[-6.51,64.458,-.986],WL:[10.017,54.359,6.412],WR:[-10.017,54.359,6.412],GL:[11.5,50.087,9.541],GR:[-11.5,50.087,9.541],HL:[5,25.067,-4.5],HR:[-5,25.067,-4.5],KL:[12.38,16.25,11.865],KR:[-12.38,16.25,11.865],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.952,.305],leftC:[1,0,0],up:[0,.967,.255],fwdC:[0,-.255,.967],fwd:[0,-.255,.967],face:[0,-.164,.986],bar:{c:[0,50.087,9.541],ax:[1,0,0]}},{P:[0,23.958,-4.75],M:[0,35.329,-.916],N:[0,52.822,3.328],H:[0,61.699,4.808],CL:[0,49.906,2.621],CR:[0,49.906,2.621],SL:[9,49.906,2.621],SR:[-9,49.906,2.621],EL:[6.583,63.299,-.664],ER:[-6.583,63.299,-.664],WL:[10.038,53.085,6.596],WR:[-10.038,53.085,6.596],GL:[11.5,48.763,9.668],GR:[-11.5,48.763,9.668],HL:[5,23.958,-4.75],HR:[-5,23.958,-4.75],KL:[12.466,16.078,12.047],KR:[-12.466,16.078,12.047],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.948,.32],leftC:[1,0,0],up:[0,.963,.27],fwdC:[0,-.27,.963],fwd:[0,-.27,.963],face:[0,-.165,.986],bar:{c:[0,48.763,9.668],ax:[1,0,0]}},{P:[0,22.85,-5],M:[0,34.162,-.994],N:[0,51.588,3.514],H:[0,60.464,5],CL:[0,48.684,2.763],CR:[0,48.684,2.763],SL:[9,48.684,2.763],SR:[-9,48.684,2.763],EL:[6.654,62.132,-.343],ER:[-6.654,62.132,-.343],WL:[10.059,51.803,6.779],WR:[-10.059,51.803,6.779],GL:[11.5,47.433,9.792],GR:[-11.5,47.433,9.792],HL:[5,22.85,-5],HR:[-5,22.85,-5],KL:[12.533,15.939,12.19],KR:[-12.533,15.939,12.19],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.943,.334],leftC:[1,0,0],up:[0,.959,.284],fwdC:[0,-.284,.959],fwd:[0,-.284,.959],face:[0,-.165,.986],bar:{c:[0,47.433,9.792],ax:[1,0,0]}},{P:[0,21.742,-5.25],M:[0,32.991,-1.073],N:[0,50.347,3.698],H:[0,59.223,5.189],CL:[0,47.455,2.903],CR:[0,47.455,2.903],SL:[9,47.455,2.903],SR:[-9,47.455,2.903],EL:[6.723,60.955,-.022],ER:[-6.723,60.955,-.022],WL:[10.08,50.515,6.959],WR:[-10.08,50.515,6.959],GL:[11.5,46.098,9.913],GR:[-11.5,46.098,9.913],HL:[5,21.742,-5.25],HR:[-5,21.742,-5.25],KL:[12.579,15.839,12.292],KR:[-12.579,15.839,12.292],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.937,.348],leftC:[1,0,0],up:[0,.954,.299],fwdC:[0,-.299,.954],fwd:[0,-.299,.954],face:[0,-.166,.986],bar:{c:[0,46.098,9.913],ax:[1,0,0]}},{P:[0,20.633,-5.5],M:[0,31.818,-1.153],N:[0,49.1,3.88],H:[0,57.975,5.377],CL:[0,46.22,3.041],CR:[0,46.22,3.041],SL:[9,46.22,3.041],SR:[-9,46.22,3.041],EL:[6.79,59.77,.299],ER:[-6.79,59.77,.299],WL:[10.1,49.221,7.137],WR:[-10.1,49.221,7.137],GL:[11.5,44.758,10.03],GR:[-11.5,44.758,10.03],HL:[5,20.633,-5.5],HR:[-5,20.633,-5.5],KL:[12.604,15.781,12.35],KR:[-12.604,15.781,12.35],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.932,.362],leftC:[1,0,0],up:[0,.95,.313],fwdC:[0,-.313,.95],fwd:[0,-.313,.95],face:[0,-.166,.986],bar:{c:[0,44.758,10.03],ax:[1,0,0]}},{P:[0,19.525,-5.75],M:[0,30.643,-1.234],N:[0,47.847,4.06],H:[0,56.721,5.561],CL:[0,44.98,3.177],CR:[0,44.98,3.177],SL:[9,44.98,3.177],SR:[-9,44.98,3.177],EL:[6.855,58.575,.618],ER:[-6.855,58.575,.618],WL:[10.119,47.92,7.311],WR:[-10.119,47.92,7.311],GL:[11.5,43.412,10.143],GR:[-11.5,43.412,10.143],HL:[5,19.525,-5.75],HR:[-5,19.525,-5.75],KL:[12.605,15.77,12.363],KR:[-12.605,15.77,12.363],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.926,.376],leftC:[1,0,0],up:[0,.945,.327],fwdC:[0,-.327,.945],fwd:[0,-.327,.945],face:[0,-.167,.986],bar:{c:[0,43.412,10.143],ax:[1,0,0]}},{P:[0,18.417,-6],M:[0,29.465,-1.317],N:[0,46.587,4.236],H:[0,55.46,5.743],CL:[0,43.733,3.311],CR:[0,43.733,3.311],SL:[9,43.733,3.311],SR:[-9,43.733,3.311],EL:[6.918,57.373,.936],ER:[-6.918,57.373,.936],WL:[10.138,46.613,7.482],WR:[-10.138,46.613,7.482],GL:[11.5,42.06,10.252],GR:[-11.5,42.06,10.252],HL:[5,18.417,-6],HR:[-5,18.417,-6],KL:[12.58,15.811,12.324],KR:[-12.58,15.811,12.324],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.921,.39],leftC:[1,0,0],up:[0,.94,.342],fwdC:[0,-.342,.94],fwd:[0,-.342,.94],face:[0,-.167,.986],bar:{c:[0,42.06,10.252],ax:[1,0,0]}},{P:[0,17.308,-6.25],M:[0,28.285,-1.401],N:[0,45.321,4.41],H:[0,54.193,5.921],CL:[0,42.482,3.441],CR:[0,42.482,3.441],SL:[9,42.482,3.441],SR:[-9,42.482,3.441],EL:[6.98,56.161,1.251],ER:[-6.98,56.161,1.251],WL:[10.156,45.3,7.65],WR:[-10.156,45.3,7.65],GL:[11.5,40.704,10.357],GR:[-11.5,40.704,10.357],HL:[5,17.308,-6.25],HR:[-5,17.308,-6.25],KL:[12.526,15.909,12.227],KR:[-12.526,15.909,12.227],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.915,.404],leftC:[1,0,0],up:[0,.935,.356],fwdC:[0,-.356,.935],fwd:[0,-.356,.935],face:[0,-.168,.986],bar:{c:[0,40.704,10.357],ax:[1,0,0]}},{P:[0,16.2,-6.5],M:[0,27.102,-1.486],N:[0,44.049,4.58],H:[0,52.921,6.096],CL:[0,41.225,3.569],CR:[0,41.225,3.569],SL:[9,41.225,3.569],SR:[-9,41.225,3.569],EL:[7.041,54.941,1.564],ER:[-7.041,54.941,1.564],WL:[10.174,43.981,7.813],WR:[-10.174,43.981,7.813],GL:[11.5,39.344,10.457],GR:[-11.5,39.344,10.457],HL:[5,16.2,-6.5],HR:[-5,16.2,-6.5],KL:[12.439,16.069,12.065],KR:[-12.439,16.069,12.065],AL:[9,1.8,0],AR:[-9,1.8,0],LL:[8.32,0,-1.881],LR:[-8.32,0,-1.881],TL:[11.381,0,6.583],TR:[-11.381,0,6.583],left:[1,0,0],pu:[0,.909,.418],leftC:[1,0,0],up:[0,.929,.37],fwdC:[0,-.37,.929],fwd:[0,-.37,.929],face:[0,-.168,.986],bar:{c:[0,39.344,10.457],ax:[1,0,0]}}]},bench:{n:"Press plano con barra",p:["pecho"],s:["triceps","hombros"],cam:{yaw:130,pitch:30},banco:19,barra:{largo:36,discos:[[31,8]]},grip:{t:"prono",w:"medio"},eq:[{t:"piso",c:[0,0,-12],r:30,sombras:["AL","AR"]},{t:"linea",a:[4,15.5,-36],b:[4,0,-36],w:2.4},{t:"linea",a:[-4,15.5,-36],b:[-4,0,-36],w:2.4},{t:"linea",a:[4,15.5,4],b:[4,0,4],w:2.4},{t:"linea",a:[-4,15.5,4],b:[-4,0,4],w:2.4},{t:"caja",a:[-6.5,15.5,-42],b:[6.5,19,9],cls:"tq-banco",tapa:"tq-banco-t",dk:-6}],frames:[{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[14.846,35.593,-25.159],ER:[-14.846,35.593,-25.159],WL:[18.122,48.151,-25.913],WR:[-18.122,48.151,-25.913],GL:[18.5,49.6,-26],GR:[-18.5,49.6,-26],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,49.6,-26],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[16.409,34.661,-24.411],ER:[-16.409,34.661,-24.411],WL:[18.284,47.461,-25.697],WR:[-18.284,47.461,-25.697],GL:[18.5,48.938,-25.846],GR:[-18.5,48.938,-25.846],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,48.938,-25.846],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[17.343,33.93,-23.923],ER:[-17.343,33.93,-23.923],WL:[18.38,46.791,-25.509],WR:[-18.38,46.791,-25.509],GL:[18.5,48.275,-25.692],GR:[-18.5,48.275,-25.692],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,48.275,-25.692],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[18.057,33.26,-23.524],ER:[-18.057,33.26,-23.524],WL:[18.454,46.128,-25.329],WR:[-18.454,46.128,-25.329],GL:[18.5,47.613,-25.537],GR:[-18.5,47.613,-25.537],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,47.613,-25.537],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[18.641,32.62,-23.177],ER:[-18.641,32.62,-23.177],WL:[18.515,45.468,-25.155],WR:[-18.515,45.468,-25.155],GL:[18.5,46.95,-25.383],GR:[-18.5,46.95,-25.383],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,46.95,-25.383],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[19.136,31.996,-22.864],ER:[-19.136,31.996,-22.864],WL:[18.566,44.809,-24.984],WR:[-18.566,44.809,-24.984],GL:[18.5,46.288,-25.229],GR:[-18.5,46.288,-25.229],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,46.288,-25.229],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[19.564,31.382,-22.576],ER:[-19.564,31.382,-22.576],WL:[18.61,44.152,-24.816],WR:[-18.61,44.152,-24.816],GL:[18.5,45.625,-25.075],GR:[-18.5,45.625,-25.075],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,45.625,-25.075],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[19.937,30.772,-22.309],ER:[-19.937,30.772,-22.309],WL:[18.649,43.495,-24.651],WR:[-18.649,43.495,-24.651],GL:[18.5,44.963,-24.921],GR:[-18.5,44.963,-24.921],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,44.963,-24.921],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[20.263,30.165,-22.059],ER:[-20.263,30.165,-22.059],WL:[18.682,42.838,-24.487],WR:[-18.682,42.838,-24.487],GL:[18.5,44.3,-24.767],GR:[-18.5,44.3,-24.767],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,44.3,-24.767],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[20.549,29.556,-21.824],ER:[-20.549,29.556,-21.824],WL:[18.712,42.181,-24.324],WR:[-18.712,42.181,-24.324],GL:[18.5,43.638,-24.612],GR:[-18.5,43.638,-24.612],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,43.638,-24.612],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[20.799,28.946,-21.602],ER:[-20.799,28.946,-21.602],WL:[18.738,41.524,-24.163],WR:[-18.738,41.524,-24.163],GL:[18.5,42.975,-24.458],GR:[-18.5,42.975,-24.458],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,42.975,-24.458],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[21.014,28.332,-21.392],ER:[-21.014,28.332,-21.392],WL:[18.76,40.866,-24.003],WR:[-18.76,40.866,-24.003],GL:[18.5,42.313,-24.304],GR:[-18.5,42.313,-24.304],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,42.313,-24.304],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[21.198,27.713,-21.194],ER:[-21.198,27.713,-21.194],WL:[18.779,40.208,-23.844],WR:[-18.779,40.208,-23.844],GL:[18.5,41.65,-24.15],GR:[-18.5,41.65,-24.15],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,41.65,-24.15],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[21.352,27.088,-21.007],ER:[-21.352,27.088,-21.007],WL:[18.795,39.55,-23.687],WR:[-18.795,39.55,-23.687],GL:[18.5,40.988,-23.996],GR:[-18.5,40.988,-23.996],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,40.988,-23.996],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[21.476,26.457,-20.83],ER:[-21.476,26.457,-20.83],WL:[18.808,38.89,-23.53],WR:[-18.808,38.89,-23.53],GL:[18.5,40.325,-23.842],GR:[-18.5,40.325,-23.842],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,40.325,-23.842],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[21.571,25.818,-20.664],ER:[-21.571,25.818,-20.664],WL:[18.818,38.23,-23.375],WR:[-18.818,38.23,-23.375],GL:[18.5,39.663,-23.687],GR:[-18.5,39.663,-23.687],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,39.663,-23.687],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[21.637,25.17,-20.509],ER:[-21.637,25.17,-20.509],WL:[18.825,37.569,-23.221],WR:[-18.825,37.569,-23.221],GL:[18.5,39,-23.533],GR:[-18.5,39,-23.533],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,39,-23.533],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[21.675,24.514,-20.366],ER:[-21.675,24.514,-20.366],WL:[18.828,36.907,-23.067],WR:[-18.828,36.907,-23.067],GL:[18.5,38.338,-23.379],GR:[-18.5,38.338,-23.379],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,38.338,-23.379],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[21.683,23.848,-20.234],ER:[-21.683,23.848,-20.234],WL:[18.829,36.245,-22.916],WR:[-18.829,36.245,-22.916],GL:[18.5,37.675,-23.225],GR:[-18.5,37.675,-23.225],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,37.675,-23.225],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[21.661,23.173,-20.115],ER:[-21.661,23.173,-20.115],WL:[18.827,35.581,-22.765],WR:[-18.827,35.581,-22.765],GL:[18.5,37.013,-23.071],GR:[-18.5,37.013,-23.071],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,37.013,-23.071],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[21.607,22.488,-20.01],ER:[-21.607,22.488,-20.01],WL:[18.821,34.916,-22.616],WR:[-18.821,34.916,-22.616],GL:[18.5,36.35,-22.917],GR:[-18.5,36.35,-22.917],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,36.35,-22.917],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[21.521,21.794,-19.919],ER:[-21.521,21.794,-19.919],WL:[18.813,34.25,-22.468],WR:[-18.813,34.25,-22.468],GL:[18.5,35.688,-22.762],GR:[-18.5,35.688,-22.762],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,35.688,-22.762],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[21.402,21.09,-19.844],ER:[-21.402,21.09,-19.844],WL:[18.8,33.583,-22.322],WR:[-18.8,33.583,-22.322],GL:[18.5,35.025,-22.608],GR:[-18.5,35.025,-22.608],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,35.025,-22.608],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[21.248,20.377,-19.787],ER:[-21.248,20.377,-19.787],WL:[18.784,32.916,-22.178],WR:[-18.784,32.916,-22.178],GL:[18.5,34.363,-22.454],GR:[-18.5,34.363,-22.454],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,34.363,-22.454],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,26.005,-11.905],N:[0,24.5,-29.842],H:[0,26.265,-38.667],CL:[0,24.751,-26.853],CR:[0,24.751,-26.853],SL:[8.718,23.009,-25.45],SR:[-8.718,23.009,-25.45],EL:[21.057,19.657,-19.748],ER:[-21.057,19.657,-19.748],WL:[18.765,32.247,-22.036],WR:[-18.765,32.247,-22.036],GL:[18.5,33.7,-22.3],GR:[-18.5,33.7,-22.3],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.403,-.915],leftC:[1,0,0],up:[0,0,-1],fwdC:[0,1,0],fwd:[0,1,0],face:[0,.981,.196],bar:{c:[0,33.7,-22.3],ax:[1,0,0]}}]},incbench:{n:"Press inclinado con barra",p:["pecho"],s:["hombros","triceps"],cam:{yaw:130,pitch:25},banco:null,barra:{largo:36,discos:[[31,8]]},grip:{t:"prono",w:"pocoabierto"},eq:[{t:"piso",c:[0,0,-8],r:30,sombras:["AL","AR"]},{t:"losa",c:[0,27.738370660521547,-17.264861872168954],ejes:[[1,0,0],[0,.8191520442889918,.573576436351046],[0,.573576436351046,-.8191520442889918]],med:[6.5,1.75,17],cls:"tq-banco",tapa:"tq-banco-t",dk:-6},{t:"losa",c:[0,17.25,6],ejes:[[1,0,0],[0,1,0],[0,0,1]],med:[6.5,1.75,7],cls:"tq-banco",tapa:"tq-banco-t",dk:0},{t:"linea",a:[4,15.5,8],b:[4,0,8],w:2.4},{t:"linea",a:[-4,15.5,8],b:[-4,0,8],w:2.4},{t:"linea",a:[4,34.973228780508435,-28.589596383127077],b:[4,0,-28.589596383127077],w:2.4},{t:"linea",a:[-4,34.973228780508435,-28.589596383127077],b:[-4,0,-28.589596383127077],w:2.4}],frames:[{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[12.152,51.447,-21.542],ER:[-12.152,51.447,-21.542],WL:[14.705,64.193,-21.686],WR:[-14.705,64.193,-21.686],GL:[15,65.664,-21.702],GR:[-15,65.664,-21.702],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,65.664,-21.702],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[12.152,51.447,-21.542],ER:[-12.152,51.447,-21.542],WL:[14.705,64.193,-21.686],WR:[-14.705,64.193,-21.686],GL:[15,65.664,-21.702],GR:[-15,65.664,-21.702],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,65.664,-21.702],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[12.152,51.447,-21.542],ER:[-12.152,51.447,-21.542],WL:[14.705,64.193,-21.686],WR:[-14.705,64.193,-21.686],GL:[15,65.664,-21.702],GR:[-15,65.664,-21.702],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,65.664,-21.702],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[12.152,51.447,-21.542],ER:[-12.152,51.447,-21.542],WL:[14.705,64.193,-21.686],WR:[-14.705,64.193,-21.686],GL:[15,65.664,-21.702],GR:[-15,65.664,-21.702],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,65.664,-21.702],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[12.152,51.447,-21.542],ER:[-12.152,51.447,-21.542],WL:[14.705,64.193,-21.686],WR:[-14.705,64.193,-21.686],GL:[15,65.664,-21.702],GR:[-15,65.664,-21.702],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,65.664,-21.702],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[12.152,51.447,-21.542],ER:[-12.152,51.447,-21.542],WL:[14.705,64.193,-21.686],WR:[-14.705,64.193,-21.686],GL:[15,65.664,-21.702],GR:[-15,65.664,-21.702],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,65.664,-21.702],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[12.152,51.447,-21.542],ER:[-12.152,51.447,-21.542],WL:[14.705,64.193,-21.686],WR:[-14.705,64.193,-21.686],GL:[15,65.664,-21.702],GR:[-15,65.664,-21.702],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,65.664,-21.702],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[12.152,51.447,-21.542],ER:[-12.152,51.447,-21.542],WL:[14.705,64.193,-21.686],WR:[-14.705,64.193,-21.686],GL:[15,65.664,-21.702],GR:[-15,65.664,-21.702],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,65.664,-21.702],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[12.152,51.447,-21.542],ER:[-12.152,51.447,-21.542],WL:[14.705,64.193,-21.686],WR:[-14.705,64.193,-21.686],GL:[15,65.664,-21.702],GR:[-15,65.664,-21.702],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,65.664,-21.702],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[12.152,51.447,-21.542],ER:[-12.152,51.447,-21.542],WL:[14.705,64.193,-21.686],WR:[-14.705,64.193,-21.686],GL:[15,65.664,-21.702],GR:[-15,65.664,-21.702],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,65.664,-21.702],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[12.152,51.447,-21.542],ER:[-12.152,51.447,-21.542],WL:[14.705,64.193,-21.686],WR:[-14.705,64.193,-21.686],GL:[15,65.664,-21.702],GR:[-15,65.664,-21.702],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,65.664,-21.702],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[12.152,51.447,-21.542],ER:[-12.152,51.447,-21.542],WL:[14.705,64.193,-21.686],WR:[-14.705,64.193,-21.686],GL:[15,65.664,-21.702],GR:[-15,65.664,-21.702],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,65.664,-21.702],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[20.036,33.031,-15.037],ER:[-20.036,33.031,-15.037],WL:[15.521,44.995,-17.374],WR:[-15.521,44.995,-17.374],GL:[15,46.376,-17.643],GR:[-15,46.376,-17.643],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,46.376,-17.643],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[20.036,33.031,-15.037],ER:[-20.036,33.031,-15.037],WL:[15.521,44.995,-17.374],WR:[-15.521,44.995,-17.374],GL:[15,46.376,-17.643],GR:[-15,46.376,-17.643],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,46.376,-17.643],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[20.036,33.031,-15.037],ER:[-20.036,33.031,-15.037],WL:[15.521,44.995,-17.374],WR:[-15.521,44.995,-17.374],GL:[15,46.376,-17.643],GR:[-15,46.376,-17.643],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,46.376,-17.643],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[20.036,33.031,-15.037],ER:[-20.036,33.031,-15.037],WL:[15.521,44.995,-17.374],WR:[-15.521,44.995,-17.374],GL:[15,46.376,-17.643],GR:[-15,46.376,-17.643],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,46.376,-17.643],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[20.036,33.031,-15.037],ER:[-20.036,33.031,-15.037],WL:[15.521,44.995,-17.374],WR:[-15.521,44.995,-17.374],GL:[15,46.376,-17.643],GR:[-15,46.376,-17.643],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,46.376,-17.643],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[20.036,33.031,-15.037],ER:[-20.036,33.031,-15.037],WL:[15.521,44.995,-17.374],WR:[-15.521,44.995,-17.374],GL:[15,46.376,-17.643],GR:[-15,46.376,-17.643],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,46.376,-17.643],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[20.036,33.031,-15.037],ER:[-20.036,33.031,-15.037],WL:[15.521,44.995,-17.374],WR:[-15.521,44.995,-17.374],GL:[15,46.376,-17.643],GR:[-15,46.376,-17.643],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,46.376,-17.643],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[20.036,33.031,-15.037],ER:[-20.036,33.031,-15.037],WL:[15.521,44.995,-17.374],WR:[-15.521,44.995,-17.374],GL:[15,46.376,-17.643],GR:[-15,46.376,-17.643],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,46.376,-17.643],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[20.036,33.031,-15.037],ER:[-20.036,33.031,-15.037],WL:[15.521,44.995,-17.374],WR:[-15.521,44.995,-17.374],GL:[15,46.376,-17.643],GR:[-15,46.376,-17.643],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,46.376,-17.643],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[20.036,33.031,-15.037],ER:[-20.036,33.031,-15.037],WL:[15.521,44.995,-17.374],WR:[-15.521,44.995,-17.374],GL:[15,46.376,-17.643],GR:[-15,46.376,-17.643],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,46.376,-17.643],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[20.036,33.031,-15.037],ER:[-20.036,33.031,-15.037],WL:[15.521,44.995,-17.374],WR:[-15.521,44.995,-17.374],GL:[15,46.376,-17.643],GR:[-15,46.376,-17.643],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,46.376,-17.643],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[20.036,33.031,-15.037],ER:[-20.036,33.031,-15.037],WL:[15.521,44.995,-17.374],WR:[-15.521,44.995,-17.374],GL:[15,46.376,-17.643],GR:[-15,46.376,-17.643],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,46.376,-17.643],ax:[1,0,0]}},{P:[0,24.5,0],M:[0,32.561,-8.889],N:[0,41.617,-24.445],H:[0,44.725,-32.892],CL:[0,40.108,-21.853],CR:[0,40.108,-21.853],SL:[8.718,37.876,-21.702],SR:[-8.718,37.876,-21.702],EL:[20.036,33.031,-15.037],ER:[-20.036,33.031,-15.037],WL:[15.521,44.995,-17.374],WR:[-15.521,44.995,-17.374],GL:[15,46.376,-17.643],GR:[-15,46.376,-17.643],HL:[5,24.5,0],HR:[-5,24.5,0],KL:[13.965,20.769,17.485],KR:[-13.965,20.769,17.485],AL:[13,1.8,17],AR:[-13,1.8,17],LL:[12.515,0,15.06],LR:[-12.515,0,15.06],TL:[14.698,0,23.791],TR:[-14.698,0,23.791],left:[1,0,0],pu:[0,.855,-.518],leftC:[1,0,0],up:[0,.574,-.819],fwdC:[0,.819,.574],fwd:[0,.819,.574],face:[0,.938,.345],bar:{c:[0,46.376,-17.643],ax:[1,0,0]}}]},pullup:{n:"Dominadas",p:["dorsales"],s:["biceps","trapecio","antebrazos"],cam:{yaw:150,pitch:15},banco:null,barra:null,grip:{t:"prono",w:"pocoabierto"},eq:[{t:"piso",c:[0,0,-4],r:24,sombras:[]},{t:"linea",a:[-34,100,0],b:[34,100,0],w:2.6,tramos:8},{t:"linea",a:[34,100,0],b:[34,114,0],w:2.6},{t:"linea",a:[-34,100,0],b:[-34,114,0],w:2.6}],frames:[{P:[0,43,0],M:[0,54.984,-.628],N:[0,72.973,0],H:[0,81.961,.449],CL:[0,69.974,-.105],CR:[0,69.974,-.105],SL:[8.966,69.19,-.132],SR:[-8.966,69.19,-.132],EL:[10.565,83.099,-.072],ER:[-10.565,83.099,-.072],WL:[12.045,96.023,-.017],WR:[-12.045,96.023,-.017],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,43,0],HR:[-5,43,0],KL:[5.392,23.184,2.678],KR:[-5.392,23.184,2.678],AL:[4,11.2,-12],AR:[-4,11.2,-12],LL:[3.801,10.594,-13.592],LR:[-3.801,10.594,-13.592],TL:[4.697,5.221,-6.428],TR:[-4.697,5.221,-6.428],left:[1,0,0],pu:[0,.999,-.052],leftC:[1,0,0],up:[0,1,0],fwdC:[0,0,1],fwd:[0,0,1],face:[0,-.05,.999]},{P:[0,44.048,.02],M:[0,56.03,-.632],N:[0,74.022,-.104],H:[0,83.011,.356],CL:[0,71.024,-.192],CR:[0,71.024,-.192],SL:[8.961,70.197,-.314],SR:[-8.961,70.197,-.314],EL:[14.311,83.106,.548],ER:[-14.311,83.106,.548],WL:[12.926,96.025,.129],WR:[-12.926,96.025,.129],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,44.048,.02],HR:[-5,44.048,.02],KL:[5.391,24.231,2.688],KR:[-5.391,24.231,2.688],AL:[4,12.233,-11.979],AR:[-4,12.233,-11.979],LL:[3.801,11.627,-13.571],LR:[-3.801,11.627,-13.571],TL:[4.697,6.254,-6.407],TR:[-4.697,6.254,-6.407],left:[1,0,0],pu:[0,.999,-.054],leftC:[1,0,0],up:[0,1,-.004],fwdC:[0,.004,1],fwd:[0,.004,1],face:[0,-.051,.999]},{P:[0,45.096,.04],M:[0,57.077,-.635],N:[0,75.072,-.209],H:[0,84.059,.263],CL:[0,72.073,-.28],CR:[0,72.073,-.28],SL:[8.955,71.202,-.496],SR:[-8.955,71.202,-.496],EL:[15.812,83.343,.757],ER:[-15.812,83.343,.757],WL:[13.279,96.081,.178],WR:[-13.279,96.081,.178],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,45.096,.04],HR:[-5,45.096,.04],KL:[5.39,25.277,2.698],KR:[-5.39,25.277,2.698],AL:[4,13.267,-11.958],AR:[-4,13.267,-11.958],LL:[3.801,12.661,-13.55],LR:[-3.801,12.661,-13.55],TL:[4.697,7.288,-6.386],TR:[-4.697,7.288,-6.386],left:[1,0,0],pu:[0,.998,-.056],leftC:[1,0,0],up:[0,1,-.008],fwdC:[0,.008,1],fwd:[0,.008,1],face:[0,-.052,.999]},{P:[0,46.144,.06],M:[0,58.123,-.639],N:[0,76.12,-.313],H:[0,85.107,.17],CL:[0,73.121,-.367],CR:[0,73.121,-.367],SL:[8.948,72.205,-.677],SR:[-8.948,72.205,-.677],EL:[16.916,83.608,.897],ER:[-16.916,83.608,.897],WL:[13.539,96.143,.211],WR:[-13.539,96.143,.211],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,46.144,.06],HR:[-5,46.144,.06],KL:[5.389,26.324,2.708],KR:[-5.389,26.324,2.708],AL:[4,14.3,-11.937],AR:[-4,14.3,-11.937],LL:[3.801,13.694,-13.53],LR:[-3.801,13.694,-13.53],TL:[4.697,8.321,-6.365],TR:[-4.697,8.321,-6.365],left:[1,0,0],pu:[0,.998,-.058],leftC:[1,0,0],up:[0,1,-.012],fwdC:[0,.012,1],fwd:[0,.012,1],face:[0,-.054,.999]},{P:[0,47.192,.08],M:[0,59.17,-.642],N:[0,77.169,-.418],H:[0,86.155,.077],CL:[0,74.169,-.455],CR:[0,74.169,-.455],SL:[8.939,73.207,-.857],SR:[-8.939,73.207,-.857],EL:[17.806,83.88,1.003],ER:[-17.806,83.88,1.003],WL:[13.748,96.207,.236],WR:[-13.748,96.207,.236],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,47.192,.08],HR:[-5,47.192,.08],KL:[5.388,27.37,2.718],KR:[-5.388,27.37,2.718],AL:[4,15.333,-11.917],AR:[-4,15.333,-11.917],LL:[3.801,14.727,-13.509],LR:[-3.801,14.727,-13.509],TL:[4.697,9.354,-6.344],TR:[-4.697,9.354,-6.344],left:[1,0,0],pu:[0,.998,-.06],leftC:[1,0,0],up:[0,1,-.017],fwdC:[0,.017,1],fwd:[0,.017,1],face:[0,-.055,.998]},{P:[0,48.24,.1],M:[0,60.216,-.646],N:[0,78.216,-.522],H:[0,87.202,-.017],CL:[0,75.216,-.543],CR:[0,75.216,-.543],SL:[8.93,74.207,-1.037],SR:[-8.93,74.207,-1.037],EL:[18.553,84.151,1.086],ER:[-18.553,84.151,1.086],WL:[13.924,96.271,.256],WR:[-13.924,96.271,.256],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,48.24,.1],HR:[-5,48.24,.1],KL:[5.387,28.417,2.728],KR:[-5.387,28.417,2.728],AL:[4,16.367,-11.896],AR:[-4,16.367,-11.896],LL:[3.801,15.761,-13.488],LR:[-3.801,15.761,-13.488],TL:[4.697,10.388,-6.324],TR:[-4.697,10.388,-6.324],left:[1,0,0],pu:[0,.998,-.062],leftC:[1,0,0],up:[0,1,-.021],fwdC:[0,.021,1],fwd:[0,.021,1],face:[0,-.056,.998]},{P:[0,49.288,.12],M:[0,61.263,-.65],N:[0,79.263,-.627],H:[0,88.248,-.11],CL:[0,76.263,-.63],CR:[0,76.263,-.63],SL:[8.918,75.206,-1.216],SR:[-8.918,75.206,-1.216],EL:[19.193,84.416,1.154],ER:[-19.193,84.416,1.154],WL:[14.075,96.333,.271],WR:[-14.075,96.333,.271],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,49.288,.12],HR:[-5,49.288,.12],KL:[5.386,29.463,2.738],KR:[-5.386,29.463,2.738],AL:[4,17.4,-11.875],AR:[-4,17.4,-11.875],LL:[3.801,16.794,-13.467],LR:[-3.801,16.794,-13.467],TL:[4.697,11.421,-6.303],TR:[-4.697,11.421,-6.303],left:[1,0,0],pu:[0,.998,-.064],leftC:[1,0,0],up:[0,1,-.025],fwdC:[0,.025,1],fwd:[0,.025,1],face:[0,-.057,.998]},{P:[0,50.335,.14],M:[0,62.309,-.653],N:[0,80.309,-.731],H:[0,89.294,-.203],CL:[0,77.309,-.718],CR:[0,77.309,-.718],SL:[8.906,76.203,-1.395],SR:[-8.906,76.203,-1.395],EL:[19.747,84.67,1.208],ER:[-19.747,84.67,1.208],WL:[14.205,96.393,.284],WR:[-14.205,96.393,.284],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,50.335,.14],HR:[-5,50.335,.14],KL:[5.385,30.51,2.748],KR:[-5.385,30.51,2.748],AL:[4,18.433,-11.854],AR:[-4,18.433,-11.854],LL:[3.801,17.827,-13.446],LR:[-3.801,17.827,-13.446],TL:[4.697,12.454,-6.282],TR:[-4.697,12.454,-6.282],left:[1,0,0],pu:[0,.998,-.066],leftC:[1,0,0],up:[0,1,-.029],fwdC:[0,.029,1],fwd:[0,.029,1],face:[0,-.059,.998]},{P:[0,51.383,.16],M:[0,63.356,-.657],N:[0,81.355,-.836],H:[0,90.338,-.297],CL:[0,78.355,-.806],CR:[0,78.355,-.806],SL:[8.892,77.198,-1.572],SR:[-8.892,77.198,-1.572],EL:[20.23,84.911,1.251],ER:[-20.23,84.911,1.251],WL:[14.319,96.45,.294],WR:[-14.319,96.45,.294],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,51.383,.16],HR:[-5,51.383,.16],KL:[5.384,31.557,2.758],KR:[-5.384,31.557,2.758],AL:[4,19.467,-11.833],AR:[-4,19.467,-11.833],LL:[3.801,18.861,-13.425],LR:[-3.801,18.861,-13.425],TL:[4.697,13.488,-6.261],TR:[-4.697,13.488,-6.261],left:[1,0,0],pu:[0,.998,-.068],leftC:[1,0,0],up:[0,.999,-.033],fwdC:[0,.033,.999],fwd:[0,.033,.999],face:[0,-.06,.998]},{P:[0,52.431,.18],M:[0,64.402,-.66],N:[0,82.4,-.94],H:[0,91.383,-.39],CL:[0,79.4,-.894],CR:[0,79.4,-.894],SL:[8.877,78.192,-1.749],SR:[-8.877,78.192,-1.749],EL:[20.65,85.136,1.284],ER:[-20.65,85.136,1.284],WL:[14.418,96.503,.302],WR:[-14.418,96.503,.302],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,52.431,.18],HR:[-5,52.431,.18],KL:[5.383,32.603,2.768],KR:[-5.383,32.603,2.768],AL:[4,20.5,-11.812],AR:[-4,20.5,-11.812],LL:[3.801,19.894,-13.405],LR:[-3.801,19.894,-13.405],TL:[4.697,14.521,-6.24],TR:[-4.697,14.521,-6.24],left:[1,0,0],pu:[0,.998,-.07],leftC:[1,0,0],up:[0,.999,-.037],fwdC:[0,.037,.999],fwd:[0,.037,.999],face:[0,-.061,.998]},{P:[0,53.479,.2],M:[0,65.448,-.664],N:[0,83.444,-1.045],H:[0,92.426,-.484],CL:[0,80.445,-.981],CR:[0,80.445,-.981],SL:[8.861,79.185,-1.925],SR:[-8.861,79.185,-1.925],EL:[21.012,85.343,1.306],ER:[-21.012,85.343,1.306],WL:[14.503,96.551,.307],WR:[-14.503,96.551,.307],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,53.479,.2],HR:[-5,53.479,.2],KL:[5.381,33.65,2.778],KR:[-5.381,33.65,2.778],AL:[4,21.533,-11.792],AR:[-4,21.533,-11.792],LL:[3.801,20.927,-13.384],LR:[-3.801,20.927,-13.384],TL:[4.697,15.554,-6.219],TR:[-4.697,15.554,-6.219],left:[1,0,0],pu:[0,.997,-.072],leftC:[1,0,0],up:[0,.999,-.042],fwdC:[0,.042,.999],fwd:[0,.042,.999],face:[0,-.062,.998]},{P:[0,54.527,.22],M:[0,66.494,-.668],N:[0,84.488,-1.149],H:[0,93.47,-.577],CL:[0,81.489,-1.069],CR:[0,81.489,-1.069],SL:[8.844,80.176,-2.101],SR:[-8.844,80.176,-2.101],EL:[21.321,85.527,1.318],ER:[-21.321,85.527,1.318],WL:[14.575,96.595,.31],WR:[-14.575,96.595,.31],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,54.527,.22],HR:[-5,54.527,.22],KL:[5.38,34.696,2.788],KR:[-5.38,34.696,2.788],AL:[4,22.567,-11.771],AR:[-4,22.567,-11.771],LL:[3.801,21.961,-13.363],LR:[-3.801,21.961,-13.363],TL:[4.697,16.588,-6.199],TR:[-4.697,16.588,-6.199],left:[1,0,0],pu:[0,.997,-.074],leftC:[1,0,0],up:[0,.999,-.046],fwdC:[0,.046,.999],fwd:[0,.046,.999],face:[0,-.064,.998]},{P:[0,55.575,.24],M:[0,67.54,-.671],N:[0,85.531,-1.254],H:[0,94.512,-.67],CL:[0,82.532,-1.157],CR:[0,82.532,-1.157],SL:[8.825,81.165,-2.275],SR:[-8.825,81.165,-2.275],EL:[21.578,85.687,1.317],ER:[-21.578,85.687,1.317],WL:[14.636,96.632,.31],WR:[-14.636,96.632,.31],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,55.575,.24],HR:[-5,55.575,.24],KL:[5.379,35.743,2.798],KR:[-5.379,35.743,2.798],AL:[4,23.6,-11.75],AR:[-4,23.6,-11.75],LL:[3.801,22.994,-13.342],LR:[-3.801,22.994,-13.342],TL:[4.697,17.621,-6.178],TR:[-4.697,17.621,-6.178],left:[1,0,0],pu:[0,.997,-.076],leftC:[1,0,0],up:[0,.999,-.05],fwdC:[0,.05,.999],fwd:[0,.05,.999],face:[0,-.065,.998]},{P:[0,56.623,.26],M:[0,68.586,-.675],N:[0,86.573,-1.359],H:[0,95.554,-.764],CL:[0,83.576,-1.245],CR:[0,83.576,-1.245],SL:[8.805,82.153,-2.449],SR:[-8.805,82.153,-2.449],EL:[21.785,85.82,1.302],ER:[-21.785,85.82,1.302],WL:[14.685,96.663,.306],WR:[-14.685,96.663,.306],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,56.623,.26],HR:[-5,56.623,.26],KL:[5.378,36.789,2.808],KR:[-5.378,36.789,2.808],AL:[4,24.633,-11.729],AR:[-4,24.633,-11.729],LL:[3.801,24.027,-13.321],LR:[-3.801,24.027,-13.321],TL:[4.697,18.654,-6.157],TR:[-4.697,18.654,-6.157],left:[1,0,0],pu:[0,.997,-.078],leftC:[1,0,0],up:[0,.999,-.054],fwdC:[0,.054,.999],fwd:[0,.054,.999],face:[0,-.066,.998]},{P:[0,57.671,.28],M:[0,69.632,-.679],N:[0,87.615,-1.463],H:[0,96.595,-.857],CL:[0,84.618,-1.332],CR:[0,84.618,-1.332],SL:[8.784,83.14,-2.621],SR:[-8.784,83.14,-2.621],EL:[21.941,85.92,1.27],ER:[-21.941,85.92,1.27],WL:[14.722,96.687,.299],WR:[-14.722,96.687,.299],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,57.671,.28],HR:[-5,57.671,.28],KL:[5.377,37.836,2.818],KR:[-5.377,37.836,2.818],AL:[4,25.667,-11.708],AR:[-4,25.667,-11.708],LL:[3.801,25.061,-13.3],LR:[-3.801,25.061,-13.3],TL:[4.697,19.688,-6.136],TR:[-4.697,19.688,-6.136],left:[1,0,0],pu:[0,.997,-.08],leftC:[1,0,0],up:[0,.998,-.058],fwdC:[0,.058,.998],fwd:[0,.058,.998],face:[0,-.067,.998]},{P:[0,58.719,.3],M:[0,70.678,-.682],N:[0,88.657,-1.568],H:[0,97.636,-.95],CL:[0,85.66,-1.42],CR:[0,85.66,-1.42],SL:[8.761,84.125,-2.793],SR:[-8.761,84.125,-2.793],EL:[22.045,85.985,1.218],ER:[-22.045,85.985,1.218],WL:[14.746,96.702,.286],WR:[-14.746,96.702,.286],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,58.719,.3],HR:[-5,58.719,.3],KL:[5.376,38.883,2.828],KR:[-5.376,38.883,2.828],AL:[4,26.7,-11.687],AR:[-4,26.7,-11.687],LL:[3.801,26.094,-13.28],LR:[-3.801,26.094,-13.28],TL:[4.697,20.721,-6.115],TR:[-4.697,20.721,-6.115],left:[1,0,0],pu:[0,.997,-.082],leftC:[1,0,0],up:[0,.998,-.062],fwdC:[0,.062,.998],fwd:[0,.062,.998],face:[0,-.069,.998]},{P:[0,59.767,.32],M:[0,71.724,-.686],N:[0,89.697,-1.672],H:[0,98.675,-1.044],CL:[0,86.702,-1.508],CR:[0,86.702,-1.508],SL:[8.737,85.109,-2.963],SR:[-8.737,85.109,-2.963],EL:[22.093,86.011,1.139],ER:[-22.093,86.011,1.139],WL:[14.757,96.709,.268],WR:[-14.757,96.709,.268],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,59.767,.32],HR:[-5,59.767,.32],KL:[5.375,39.929,2.837],KR:[-5.375,39.929,2.837],AL:[4,27.733,-11.667],AR:[-4,27.733,-11.667],LL:[3.801,27.127,-13.259],LR:[-3.801,27.127,-13.259],TL:[4.697,21.754,-6.094],TR:[-4.697,21.754,-6.094],left:[1,0,0],pu:[0,.996,-.084],leftC:[1,0,0],up:[0,.998,-.066],fwdC:[0,.066,.998],fwd:[0,.066,.998],face:[0,-.07,.998]},{P:[0,60.815,.34],M:[0,72.77,-.689],N:[0,90.737,-1.776],H:[0,99.715,-1.137],CL:[0,87.743,-1.595],CR:[0,87.743,-1.595],SL:[8.712,86.091,-3.133],SR:[-8.712,86.091,-3.133],EL:[22.08,85.994,1.027],ER:[-22.08,85.994,1.027],WL:[14.754,96.704,.242],WR:[-14.754,96.704,.242],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,60.815,.34],HR:[-5,60.815,.34],KL:[5.374,40.976,2.847],KR:[-5.374,40.976,2.847],AL:[4,28.767,-11.646],AR:[-4,28.767,-11.646],LL:[3.801,28.161,-13.238],LR:[-3.801,28.161,-13.238],TL:[4.697,22.788,-6.074],TR:[-4.697,22.788,-6.074],left:[1,0,0],pu:[0,.996,-.086],leftC:[1,0,0],up:[0,.998,-.071],fwdC:[0,.071,.998],fwd:[0,.071,.998],face:[0,-.071,.997]},{P:[0,61.863,.36],M:[0,73.816,-.693],N:[0,91.777,-1.881],H:[0,100.753,-1.23],CL:[0,88.784,-1.683],CR:[0,88.784,-1.683],SL:[8.686,87.071,-3.301],SR:[-8.686,87.071,-3.301],EL:[22.001,85.93,.872],ER:[-22.001,85.93,.872],WL:[14.735,96.689,.205],WR:[-14.735,96.689,.205],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,61.863,.36],HR:[-5,61.863,.36],KL:[5.373,42.022,2.857],KR:[-5.373,42.022,2.857],AL:[4,29.8,-11.625],AR:[-4,29.8,-11.625],LL:[3.801,29.194,-13.217],LR:[-3.801,29.194,-13.217],TL:[4.697,23.821,-6.053],TR:[-4.697,23.821,-6.053],left:[1,0,0],pu:[0,.996,-.088],leftC:[1,0,0],up:[0,.997,-.075],fwdC:[0,.075,.997],fwd:[0,.075,.997],face:[0,-.072,.997]},{P:[0,62.91,.38],M:[0,74.862,-.696],N:[0,92.816,-1.985],H:[0,101.791,-1.323],CL:[0,89.824,-1.77],CR:[0,89.824,-1.77],SL:[8.659,88.051,-3.468],SR:[-8.659,88.051,-3.468],EL:[21.847,85.816,.664],ER:[-21.847,85.816,.664],WL:[14.699,96.663,.156],WR:[-14.699,96.663,.156],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,62.91,.38],HR:[-5,62.91,.38],KL:[5.371,43.069,2.867],KR:[-5.371,43.069,2.867],AL:[4,30.833,-11.604],AR:[-4,30.833,-11.604],LL:[3.801,30.227,-13.196],LR:[-3.801,30.227,-13.196],TL:[4.697,24.854,-6.032],TR:[-4.697,24.854,-6.032],left:[1,0,0],pu:[0,.996,-.09],leftC:[1,0,0],up:[0,.997,-.079],fwdC:[0,.079,.997],fwd:[0,.079,.997],face:[0,-.074,.997]},{P:[0,63.958,.4],M:[0,75.908,-.7],N:[0,93.854,-2.089],H:[0,102.829,-1.416],CL:[0,90.863,-1.858],CR:[0,90.863,-1.858],SL:[8.63,89.029,-3.635],SR:[-8.63,89.029,-3.635],EL:[21.608,85.651,.385],ER:[-21.608,85.651,.385],WL:[14.643,96.624,.091],WR:[-14.643,96.624,.091],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,63.958,.4],HR:[-5,63.958,.4],KL:[5.37,44.116,2.876],KR:[-5.37,44.116,2.876],AL:[4,31.867,-11.583],AR:[-4,31.867,-11.583],LL:[3.801,31.261,-13.175],LR:[-3.801,31.261,-13.175],TL:[4.697,25.888,-6.011],TR:[-4.697,25.888,-6.011],left:[1,0,0],pu:[0,.996,-.092],leftC:[1,0,0],up:[0,.997,-.083],fwdC:[0,.083,.997],fwd:[0,.083,.997],face:[0,-.075,.997]},{P:[0,65.006,.42],M:[0,76.954,-.704],N:[0,94.892,-2.193],H:[0,103.866,-1.509],CL:[0,91.902,-1.945],CR:[0,91.902,-1.945],SL:[8.6,90.006,-3.8],SR:[-8.6,90.006,-3.8],EL:[21.272,85.438,.017],ER:[-21.272,85.438,.017],WL:[14.564,96.574,.004],WR:[-14.564,96.574,.004],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,65.006,.42],HR:[-5,65.006,.42],KL:[5.369,45.162,2.886],KR:[-5.369,45.162,2.886],AL:[4,32.9,-11.562],AR:[-4,32.9,-11.562],LL:[3.801,32.294,-13.155],LR:[-3.801,32.294,-13.155],TL:[4.697,26.921,-5.99],TR:[-4.697,26.921,-5.99],left:[1,0,0],pu:[0,.996,-.094],leftC:[1,0,0],up:[0,.996,-.087],fwdC:[0,.087,.996],fwd:[0,.087,.996],face:[0,-.076,.997]},{P:[0,66.054,.44],M:[0,77.999,-.707],N:[0,95.929,-2.297],H:[0,104.902,-1.602],CL:[0,92.941,-2.032],CR:[0,92.941,-2.032],SL:[8.569,90.981,-3.964],SR:[-8.569,90.981,-3.964],EL:[20.823,85.184,-.466],ER:[-20.823,85.184,-.466],WL:[14.458,96.514,-.11],WR:[-14.458,96.514,-.11],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,66.054,.44],HR:[-5,66.054,.44],KL:[5.368,46.209,2.896],KR:[-5.368,46.209,2.896],AL:[4,33.933,-11.542],AR:[-4,33.933,-11.542],LL:[3.801,33.327,-13.134],LR:[-3.801,33.327,-13.134],TL:[4.697,27.954,-5.969],TR:[-4.697,27.954,-5.969],left:[1,0,0],pu:[0,.995,-.096],leftC:[1,0,0],up:[0,.996,-.091],fwdC:[0,.091,.996],fwd:[0,.091,.996],face:[0,-.077,.997]},{P:[0,67.102,.46],M:[0,79.045,-.711],N:[0,96.965,-2.401],H:[0,105.937,-1.695],CL:[0,93.979,-2.12],CR:[0,93.979,-2.12],SL:[8.537,91.955,-4.126],SR:[-8.537,91.955,-4.126],EL:[20.248,84.908,-1.094],ER:[-20.248,84.908,-1.094],WL:[14.323,96.449,-.257],WR:[-14.323,96.449,-.257],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,67.102,.46],HR:[-5,67.102,.46],KL:[5.367,47.256,2.905],KR:[-5.367,47.256,2.905],AL:[4,34.967,-11.521],AR:[-4,34.967,-11.521],LL:[3.801,34.361,-13.113],LR:[-3.801,34.361,-13.113],TL:[4.697,28.988,-5.949],TR:[-4.697,28.988,-5.949],left:[1,0,0],pu:[0,.995,-.098],leftC:[1,0,0],up:[0,.995,-.095],fwdC:[0,.095,.995],fwd:[0,.095,.995],face:[0,-.079,.997]},{P:[0,68.15,.48],M:[0,80.09,-.714],N:[0,98.001,-2.505],H:[0,106.972,-1.787],CL:[0,95.016,-2.207],CR:[0,95.016,-2.207],SL:[8.503,92.927,-4.288],SR:[-8.503,92.927,-4.288],EL:[19.531,84.639,-1.901],ER:[-19.531,84.639,-1.901],WL:[14.154,96.386,-.447],WR:[-14.154,96.386,-.447],GL:[12.5,100,0],GR:[-12.5,100,0],HL:[5,68.15,.48],HR:[-5,68.15,.48],KL:[5.366,48.302,2.915],KR:[-5.366,48.302,2.915],AL:[4,36,-11.5],AR:[-4,36,-11.5],LL:[3.801,35.394,-13.092],LR:[-3.801,35.394,-13.092],TL:[4.697,30.021,-5.928],TR:[-4.697,30.021,-5.928],left:[1,0,0],pu:[0,.995,-.1],leftC:[1,0,0],up:[0,.995,-.1],fwdC:[0,.1,.995],fwd:[0,.1,.995],face:[0,-.08,.997]}]},chinup:{n:"Dominadas supinas",p:["dorsales","biceps"],s:["trapecio","antebrazos"],cam:{yaw:35,pitch:10},banco:null,barra:null,grip:{t:"supino",w:"medio"},eq:[{t:"piso",c:[0,0,-4],r:24,sombras:[]},{t:"linea",a:[-34,100,0],b:[34,100,0],w:2.6,tramos:8},{t:"linea",a:[34,100,0],b:[34,114,0],w:2.6},{t:"linea",a:[-34,100,0],b:[-34,114,0],w:2.6}],frames:[{P:[0,44.3,0],M:[0,56.284,-.628],N:[0,74.273,0],H:[0,83.267,.314],CL:[0,71.274,-.105],CR:[0,71.274,-.105],SL:[8.966,70.49,-.132],SR:[-8.966,70.49,-.132],EL:[8.983,84.49,-.066],ER:[-8.983,84.49,-.066],WL:[8.997,97.498,-.011],WR:[-8.997,97.498,-.011],GL:[9,100,0],GR:[-9,100,0],HL:[5,44.3,0],HR:[-5,44.3,0],KL:[5.377,24.464,2.53],KR:[-5.377,24.464,2.53],AL:[4,12.3,-12],AR:[-4,12.3,-12],LL:[3.801,11.694,-13.592],LR:[-3.801,11.694,-13.592],TL:[4.697,6.321,-6.428],TR:[-4.697,6.321,-6.428],left:[1,0,0],pu:[0,.999,-.052],leftC:[1,0,0],up:[0,1,0],fwdC:[0,0,1],fwd:[0,0,1],face:[0,-.035,.999]},{P:[0,45.271,.042],M:[0,57.252,-.626],N:[0,75.243,-.058],H:[0,84.239,.226],CL:[0,72.245,-.153],CR:[0,72.245,-.153],SL:[8.961,71.418,-.277],SR:[-8.961,71.418,-.277],EL:[10.023,84.9,3.345],ER:[-10.023,84.9,3.345],WL:[9.165,97.564,.54],WR:[-9.165,97.564,.54],GL:[9,100,0],GR:[-9,100,0],HL:[5,45.271,.042],HR:[-5,45.271,.042],KL:[5.385,25.445,2.646],KR:[-5.385,25.445,2.646],AL:[4,13.371,-11.958],AR:[-4,13.371,-11.958],LL:[3.801,12.765,-13.55],LR:[-3.801,12.765,-13.55],TL:[4.697,7.392,-6.386],TR:[-4.697,7.392,-6.386],left:[1,0,0],pu:[0,.998,-.056],leftC:[1,0,0],up:[0,1,-.003],fwdC:[0,.003,1],fwd:[0,.003,1],face:[0,-.032,1]},{P:[0,46.242,.083],M:[0,58.221,-.624],N:[0,76.214,-.116],H:[0,85.21,.138],CL:[0,73.215,-.201],CR:[0,73.215,-.201],SL:[8.955,72.345,-.421],SR:[-8.955,72.345,-.421],EL:[10.438,85.296,4.687],ER:[-10.438,85.296,4.687],WL:[9.232,97.628,.756],WR:[-9.232,97.628,.756],GL:[9,100,0],GR:[-9,100,0],HL:[5,46.242,.083],HR:[-5,46.242,.083],KL:[5.392,26.426,2.761],KR:[-5.392,26.426,2.761],AL:[4,14.442,-11.917],AR:[-4,14.442,-11.917],LL:[3.801,13.836,-13.509],LR:[-3.801,13.836,-13.509],TL:[4.697,8.463,-6.344],TR:[-4.697,8.463,-6.344],left:[1,0,0],pu:[0,.998,-.059],leftC:[1,0,0],up:[0,1,-.007],fwdC:[0,.007,1],fwd:[0,.007,1],face:[0,-.028,1]},{P:[0,47.213,.125],M:[0,59.189,-.623],N:[0,77.184,-.174],H:[0,86.181,.05],CL:[0,74.185,-.249],CR:[0,74.185,-.249],SL:[8.948,73.271,-.564],SR:[-8.948,73.271,-.564],EL:[10.742,85.679,5.667],ER:[-10.742,85.679,5.667],WL:[9.281,97.69,.914],WR:[-9.281,97.69,.914],GL:[9,100,0],GR:[-9,100,0],HL:[5,47.213,.125],HR:[-5,47.213,.125],KL:[5.4,27.407,2.875],KR:[-5.4,27.407,2.875],AL:[4,15.513,-11.875],AR:[-4,15.513,-11.875],LL:[3.801,14.907,-13.467],LR:[-3.801,14.907,-13.467],TL:[4.697,9.533,-6.303],TR:[-4.697,9.533,-6.303],left:[1,0,0],pu:[0,.998,-.062],leftC:[1,0,0],up:[0,1,-.01],fwdC:[0,.01,1],fwd:[0,.01,1],face:[0,-.025,1]},{P:[0,48.183,.167],M:[0,60.157,-.621],N:[0,78.153,-.232],H:[0,87.151,-.037],CL:[0,75.154,-.297],CR:[0,75.154,-.297],SL:[8.939,74.196,-.708],SR:[-8.939,74.196,-.708],EL:[10.987,86.049,6.455],ER:[-10.987,86.049,6.455],WL:[9.321,97.75,1.041],WR:[-9.321,97.75,1.041],GL:[9,100,0],GR:[-9,100,0],HL:[5,48.183,.167],HR:[-5,48.183,.167],KL:[5.407,28.388,2.988],KR:[-5.407,28.388,2.988],AL:[4,16.583,-11.833],AR:[-4,16.583,-11.833],LL:[3.801,15.977,-13.425],LR:[-3.801,15.977,-13.425],TL:[4.697,10.604,-6.261],TR:[-4.697,10.604,-6.261],left:[1,0,0],pu:[0,.998,-.066],leftC:[1,0,0],up:[0,1,-.013],fwdC:[0,.013,1],fwd:[0,.013,1],face:[0,-.022,1]},{P:[0,49.154,.208],M:[0,61.126,-.619],N:[0,79.123,-.29],H:[0,88.121,-.125],CL:[0,76.123,-.345],CR:[0,76.123,-.345],SL:[8.93,75.12,-.851],SR:[-8.93,75.12,-.851],EL:[11.192,86.406,7.118],ER:[-11.192,86.406,7.118],WL:[9.354,97.807,1.148],WR:[-9.354,97.807,1.148],GL:[9,100,0],GR:[-9,100,0],HL:[5,49.154,.208],HR:[-5,49.154,.208],KL:[5.415,29.369,3.1],KR:[-5.415,29.369,3.1],AL:[4,17.654,-11.792],AR:[-4,17.654,-11.792],LL:[3.801,17.048,-13.384],LR:[-3.801,17.048,-13.384],TL:[4.697,11.675,-6.219],TR:[-4.697,11.675,-6.219],left:[1,0,0],pu:[0,.998,-.069],leftC:[1,0,0],up:[0,1,-.017],fwdC:[0,.017,1],fwd:[0,.017,1],face:[0,-.018,1]},{P:[0,50.125,.25],M:[0,62.094,-.617],N:[0,80.092,-.348],H:[0,89.091,-.213],CL:[0,77.092,-.393],CR:[0,77.092,-.393],SL:[8.918,76.043,-.993],SR:[-8.918,76.043,-.993],EL:[11.368,86.751,7.687],ER:[-11.368,86.751,7.687],WL:[9.382,97.863,1.24],WR:[-9.382,97.863,1.24],GL:[9,100,0],GR:[-9,100,0],HL:[5,50.125,.25],HR:[-5,50.125,.25],KL:[5.422,30.35,3.211],KR:[-5.422,30.35,3.211],AL:[4,18.725,-11.75],AR:[-4,18.725,-11.75],LL:[3.801,18.119,-13.342],LR:[-3.801,18.119,-13.342],TL:[4.697,12.746,-6.178],TR:[-4.697,12.746,-6.178],left:[1,0,0],pu:[0,.997,-.072],leftC:[1,0,0],up:[0,1,-.02],fwdC:[0,.02,1],fwd:[0,.02,1],face:[0,-.015,1]},{P:[0,51.096,.292],M:[0,63.062,-.615],N:[0,81.06,-.406],H:[0,90.06,-.301],CL:[0,78.061,-.441],CR:[0,78.061,-.441],SL:[8.906,76.965,-1.135],SR:[-8.906,76.965,-1.135],EL:[11.521,87.08,8.184],ER:[-11.521,87.08,8.184],WL:[9.407,97.916,1.32],WR:[-9.407,97.916,1.32],GL:[9,100,0],GR:[-9,100,0],HL:[5,51.096,.292],HR:[-5,51.096,.292],KL:[5.429,31.331,3.321],KR:[-5.429,31.331,3.321],AL:[4,19.796,-11.708],AR:[-4,19.796,-11.708],LL:[3.801,19.19,-13.3],LR:[-3.801,19.19,-13.3],TL:[4.697,13.817,-6.136],TR:[-4.697,13.817,-6.136],left:[1,0,0],pu:[0,.997,-.076],leftC:[1,0,0],up:[0,1,-.023],fwdC:[0,.023,1],fwd:[0,.023,1],face:[0,-.012,1]},{P:[0,52.067,.333],M:[0,64.029,-.613],N:[0,82.029,-.464],H:[0,91.028,-.389],CL:[0,79.029,-.489],CR:[0,79.029,-.489],SL:[8.892,77.886,-1.276],SR:[-8.892,77.886,-1.276],EL:[11.654,87.395,8.621],ER:[-11.654,87.395,8.621],WL:[9.428,97.967,1.39],WR:[-9.428,97.967,1.39],GL:[9,100,0],GR:[-9,100,0],HL:[5,52.067,.333],HR:[-5,52.067,.333],KL:[5.436,32.313,3.43],KR:[-5.436,32.313,3.43],AL:[4,20.867,-11.667],AR:[-4,20.867,-11.667],LL:[3.801,20.261,-13.259],LR:[-3.801,20.261,-13.259],TL:[4.697,14.888,-6.094],TR:[-4.697,14.888,-6.094],left:[1,0,0],pu:[0,.997,-.079],leftC:[1,0,0],up:[0,1,-.027],fwdC:[0,.027,1],fwd:[0,.027,1],face:[0,-.008,1]},{P:[0,53.037,.375],M:[0,64.997,-.611],N:[0,82.997,-.522],H:[0,91.997,-.477],CL:[0,79.997,-.537],CR:[0,79.997,-.537],SL:[8.877,78.807,-1.417],SR:[-8.877,78.807,-1.417],EL:[11.771,87.693,9.007],ER:[-11.771,87.693,9.007],WL:[9.447,98.015,1.453],WR:[-9.447,98.015,1.453],GL:[9,100,0],GR:[-9,100,0],HL:[5,53.037,.375],HR:[-5,53.037,.375],KL:[5.443,33.294,3.539],KR:[-5.443,33.294,3.539],AL:[4,21.938,-11.625],AR:[-4,21.938,-11.625],LL:[3.801,21.332,-13.217],LR:[-3.801,21.332,-13.217],TL:[4.697,15.958,-6.053],TR:[-4.697,15.958,-6.053],left:[1,0,0],pu:[0,.997,-.082],leftC:[1,0,0],up:[0,1,-.03],fwdC:[0,.03,1],fwd:[0,.03,1],face:[0,-.005,1]},{P:[0,54.008,.417],M:[0,65.964,-.61],N:[0,83.964,-.58],H:[0,92.964,-.565],CL:[0,80.964,-.585],CR:[0,80.964,-.585],SL:[8.861,79.726,-1.557],SR:[-8.861,79.726,-1.557],EL:[11.874,87.974,9.347],ER:[-11.874,87.974,9.347],WL:[9.463,98.06,1.508],WR:[-9.463,98.06,1.508],GL:[9,100,0],GR:[-9,100,0],HL:[5,54.008,.417],HR:[-5,54.008,.417],KL:[5.45,34.276,3.646],KR:[-5.45,34.276,3.646],AL:[4,23.008,-11.583],AR:[-4,23.008,-11.583],LL:[3.801,22.402,-13.175],LR:[-3.801,22.402,-13.175],TL:[4.697,17.029,-6.011],TR:[-4.697,17.029,-6.011],left:[1,0,0],pu:[0,.996,-.086],leftC:[1,0,0],up:[0,.999,-.033],fwdC:[0,.033,.999],fwd:[0,.033,.999],face:[0,-.002,1]},{P:[0,54.979,.458],M:[0,66.932,-.608],N:[0,84.932,-.638],H:[0,93.932,-.653],CL:[0,81.932,-.633],CR:[0,81.932,-.633],SL:[8.844,80.645,-1.697],SR:[-8.844,80.645,-1.697],EL:[11.963,88.235,9.646],ER:[-11.963,88.235,9.646],WL:[9.478,98.102,1.556],WR:[-9.478,98.102,1.556],GL:[9,100,0],GR:[-9,100,0],HL:[5,54.979,.458],HR:[-5,54.979,.458],KL:[5.457,35.258,3.753],KR:[-5.457,35.258,3.753],AL:[4,24.079,-11.542],AR:[-4,24.079,-11.542],LL:[3.801,23.473,-13.134],LR:[-3.801,23.473,-13.134],TL:[4.697,18.1,-5.969],TR:[-4.697,18.1,-5.969],left:[1,0,0],pu:[0,.996,-.089],leftC:[1,0,0],up:[0,.999,-.037],fwdC:[0,.037,.999],fwd:[0,.037,.999],face:[0,.002,1]},{P:[0,55.95,.5],M:[0,67.94,.021],N:[0,85.926,-.697],H:[0,94.919,-1.056],CL:[0,82.928,-.577],CR:[0,82.928,-.577],SL:[8.825,81.553,-1.685],SR:[-8.825,81.553,-1.685],EL:[12.057,88.557,9.998],ER:[-12.057,88.557,9.998],WL:[9.493,98.154,1.613],WR:[-9.493,98.154,1.613],GL:[9,100,0],GR:[-9,100,0],HL:[5,55.95,.5],HR:[-5,55.95,.5],KL:[5.464,36.239,3.858],KR:[-5.464,36.239,3.858],AL:[4,25.15,-11.5],AR:[-4,25.15,-11.5],LL:[3.801,24.544,-13.092],LR:[-3.801,24.544,-13.092],TL:[4.697,19.171,-5.928],TR:[-4.697,19.171,-5.928],left:[1,0,0],pu:[0,.999,-.04],leftC:[1,0,0],up:[0,.999,-.04],fwdC:[0,.04,.999],fwd:[0,.04,.999],face:[0,.04,.999]},{P:[0,56.921,.542],M:[0,68.91,.023],N:[0,86.893,-.755],H:[0,95.884,-1.144],CL:[0,83.896,-.626],CR:[0,83.896,-.626],SL:[8.805,82.467,-1.822],SR:[-8.805,82.467,-1.822],EL:[12.124,88.778,10.226],ER:[-12.124,88.778,10.226],WL:[9.504,98.19,1.649],WR:[-9.504,98.19,1.649],GL:[9,100,0],GR:[-9,100,0],HL:[5,56.921,.542],HR:[-5,56.921,.542],KL:[5.47,37.221,3.963],KR:[-5.47,37.221,3.963],AL:[4,26.221,-11.458],AR:[-4,26.221,-11.458],LL:[3.801,25.615,-13.05],LR:[-3.801,25.615,-13.05],TL:[4.697,20.242,-5.886],TR:[-4.697,20.242,-5.886],left:[1,0,0],pu:[0,.999,-.043],leftC:[1,0,0],up:[0,.999,-.043],fwdC:[0,.043,.999],fwd:[0,.043,.999],face:[0,.043,.999]},{P:[0,57.892,.583],M:[0,69.879,.025],N:[0,87.859,-.813],H:[0,96.849,-1.232],CL:[0,84.862,-.674],CR:[0,84.862,-.674],SL:[8.784,83.38,-1.958],SR:[-8.784,83.38,-1.958],EL:[12.18,88.973,10.419],ER:[-12.18,88.973,10.419],WL:[9.513,98.222,1.68],WR:[-9.513,98.222,1.68],GL:[9,100,0],GR:[-9,100,0],HL:[5,57.892,.583],HR:[-5,57.892,.583],KL:[5.477,38.203,4.067],KR:[-5.477,38.203,4.067],AL:[4,27.292,-11.417],AR:[-4,27.292,-11.417],LL:[3.801,26.686,-13.009],LR:[-3.801,26.686,-13.009],TL:[4.697,21.313,-5.844],TR:[-4.697,21.313,-5.844],left:[1,0,0],pu:[0,.999,-.047],leftC:[1,0,0],up:[0,.999,-.047],fwdC:[0,.047,.999],fwd:[0,.047,.999],face:[0,.047,.999]},{P:[0,58.863,.625],M:[0,70.848,.026],N:[0,88.825,-.871],H:[0,97.814,-1.32],CL:[0,85.829,-.722],CR:[0,85.829,-.722],SL:[8.761,84.293,-2.093],SR:[-8.761,84.293,-2.093],EL:[12.227,89.138,10.576],ER:[-12.227,89.138,10.576],WL:[9.52,98.248,1.706],WR:[-9.52,98.248,1.706],GL:[9,100,0],GR:[-9,100,0],HL:[5,58.863,.625],HR:[-5,58.863,.625],KL:[5.484,39.185,4.171],KR:[-5.484,39.185,4.171],AL:[4,28.363,-11.375],AR:[-4,28.363,-11.375],LL:[3.801,27.757,-12.967],LR:[-3.801,27.757,-12.967],TL:[4.697,22.383,-5.803],TR:[-4.697,22.383,-5.803],left:[1,0,0],pu:[0,.999,-.05],leftC:[1,0,0],up:[0,.999,-.05],fwdC:[0,.05,.999],fwd:[0,.05,.999],face:[0,.05,.999]},{P:[0,59.833,.667],M:[0,71.816,.028],N:[0,89.791,-.929],H:[0,98.778,-1.408],CL:[0,86.795,-.77],CR:[0,86.795,-.77],SL:[8.737,85.204,-2.228],SR:[-8.737,85.204,-2.228],EL:[12.262,89.268,10.697],ER:[-12.262,89.268,10.697],WL:[9.526,98.269,1.725],WR:[-9.526,98.269,1.725],GL:[9,100,0],GR:[-9,100,0],HL:[5,59.833,.667],HR:[-5,59.833,.667],KL:[5.49,40.167,4.273],KR:[-5.49,40.167,4.273],AL:[4,29.433,-11.333],AR:[-4,29.433,-11.333],LL:[3.801,28.827,-12.925],LR:[-3.801,28.827,-12.925],TL:[4.697,23.454,-5.761],TR:[-4.697,23.454,-5.761],left:[1,0,0],pu:[0,.999,-.053],leftC:[1,0,0],up:[0,.999,-.053],fwdC:[0,.053,.999],fwd:[0,.053,.999],face:[0,.053,.999]},{P:[0,60.804,.708],M:[0,72.785,.03],N:[0,90.756,-.987],H:[0,99.742,-1.496],CL:[0,87.761,-.818],CR:[0,87.761,-.818],SL:[8.712,86.115,-2.362],SR:[-8.712,86.115,-2.362],EL:[12.288,89.359,10.78],ER:[-12.288,89.359,10.78],WL:[9.53,98.284,1.739],WR:[-9.53,98.284,1.739],GL:[9,100,0],GR:[-9,100,0],HL:[5,60.804,.708],HR:[-5,60.804,.708],KL:[5.496,41.149,4.375],KR:[-5.496,41.149,4.375],AL:[4,30.504,-11.292],AR:[-4,30.504,-11.292],LL:[3.801,29.898,-12.884],LR:[-3.801,29.898,-12.884],TL:[4.697,24.525,-5.719],TR:[-4.697,24.525,-5.719],left:[1,0,0],pu:[0,.998,-.057],leftC:[1,0,0],up:[0,.998,-.057],fwdC:[0,.057,.998],fwd:[0,.057,.998],face:[0,.057,.998]},{P:[0,61.775,.75],M:[0,73.753,.032],N:[0,91.721,-1.045],H:[0,100.705,-1.584],CL:[0,88.727,-.866],CR:[0,88.727,-.866],SL:[8.686,87.025,-2.495],SR:[-8.686,87.025,-2.495],EL:[12.302,89.404,10.819],ER:[-12.302,89.404,10.819],WL:[9.533,98.291,1.745],WR:[-9.533,98.291,1.745],GL:[9,100,0],GR:[-9,100,0],HL:[5,61.775,.75],HR:[-5,61.775,.75],KL:[5.503,42.132,4.476],KR:[-5.503,42.132,4.476],AL:[4,31.575,-11.25],AR:[-4,31.575,-11.25],LL:[3.801,30.969,-12.842],LR:[-3.801,30.969,-12.842],TL:[4.697,25.596,-5.678],TR:[-4.697,25.596,-5.678],left:[1,0,0],pu:[0,.998,-.06],leftC:[1,0,0],up:[0,.998,-.06],fwdC:[0,.06,.998],fwd:[0,.06,.998],face:[0,.06,.998]},{P:[0,62.746,.792],M:[0,74.722,.034],N:[0,92.686,-1.103],H:[0,101.668,-1.672],CL:[0,89.692,-.914],CR:[0,89.692,-.914],SL:[8.659,87.934,-2.627],SR:[-8.659,87.934,-2.627],EL:[12.305,89.395,10.811],ER:[-12.305,89.395,10.811],WL:[9.533,98.29,1.744],WR:[-9.533,98.29,1.744],GL:[9,100,0],GR:[-9,100,0],HL:[5,62.746,.792],HR:[-5,62.746,.792],KL:[5.509,43.114,4.576],KR:[-5.509,43.114,4.576],AL:[4,32.646,-11.208],AR:[-4,32.646,-11.208],LL:[3.801,32.04,-12.8],LR:[-3.801,32.04,-12.8],TL:[4.697,26.667,-5.636],TR:[-4.697,26.667,-5.636],left:[1,0,0],pu:[0,.998,-.063],leftC:[1,0,0],up:[0,.998,-.063],fwdC:[0,.063,.998],fwd:[0,.063,.998],face:[0,.063,.998]},{P:[0,63.717,.833],M:[0,75.69,.036],N:[0,93.65,-1.161],H:[0,102.63,-1.76],CL:[0,90.657,-.962],CR:[0,90.657,-.962],SL:[8.63,88.842,-2.758],SR:[-8.63,88.842,-2.758],EL:[12.295,89.326,10.745],ER:[-12.295,89.326,10.745],WL:[9.531,98.278,1.733],WR:[-9.531,98.278,1.733],GL:[9,100,0],GR:[-9,100,0],HL:[5,63.717,.833],HR:[-5,63.717,.833],KL:[5.515,44.096,4.676],KR:[-5.515,44.096,4.676],AL:[4,33.717,-11.167],AR:[-4,33.717,-11.167],LL:[3.801,33.111,-12.759],LR:[-3.801,33.111,-12.759],TL:[4.697,27.738,-5.594],TR:[-4.697,27.738,-5.594],left:[1,0,0],pu:[0,.998,-.066],leftC:[1,0,0],up:[0,.998,-.066],fwdC:[0,.066,.998],fwd:[0,.066,.998],face:[0,.066,.998]},{P:[0,64.688,.875],M:[0,76.658,.037],N:[0,94.614,-1.219],H:[0,103.592,-1.847],CL:[0,91.622,-1.01],CR:[0,91.622,-1.01],SL:[8.6,89.749,-2.889],SR:[-8.6,89.749,-2.889],EL:[12.27,89.184,10.61],ER:[-12.27,89.184,10.61],WL:[9.527,98.255,1.711],WR:[-9.527,98.255,1.711],GL:[9,100,0],GR:[-9,100,0],HL:[5,64.688,.875],HR:[-5,64.688,.875],KL:[5.521,45.078,4.774],KR:[-5.521,45.078,4.774],AL:[4,34.788,-11.125],AR:[-4,34.788,-11.125],LL:[3.801,34.182,-12.717],LR:[-3.801,34.182,-12.717],TL:[4.697,28.808,-5.553],TR:[-4.697,28.808,-5.553],left:[1,0,0],pu:[0,.998,-.07],leftC:[1,0,0],up:[0,.998,-.07],fwdC:[0,.07,.998],fwd:[0,.07,.998],face:[0,.07,.998]},{P:[0,65.658,.917],M:[0,77.626,.039],N:[0,95.578,-1.277],H:[0,104.554,-1.935],CL:[0,92.586,-1.058],CR:[0,92.586,-1.058],SL:[8.569,90.656,-3.018],SR:[-8.569,90.656,-3.018],EL:[12.227,88.958,10.388],ER:[-12.227,88.958,10.388],WL:[9.52,98.219,1.676],WR:[-9.52,98.219,1.676],GL:[9,100,0],GR:[-9,100,0],HL:[5,65.658,.917],HR:[-5,65.658,.917],KL:[5.527,46.061,4.872],KR:[-5.527,46.061,4.872],AL:[4,35.858,-11.083],AR:[-4,35.858,-11.083],LL:[3.801,35.252,-12.675],LR:[-3.801,35.252,-12.675],TL:[4.697,29.879,-5.511],TR:[-4.697,29.879,-5.511],left:[1,0,0],pu:[0,.997,-.073],leftC:[1,0,0],up:[0,.997,-.073],fwdC:[0,.073,.997],fwd:[0,.073,.997],face:[0,.073,.997]},{P:[0,66.629,.958],M:[0,78.594,.041],N:[0,96.541,-1.335],H:[0,105.515,-2.023],CL:[0,93.55,-1.105],CR:[0,93.55,-1.105],SL:[8.537,91.562,-3.147],SR:[-8.537,91.562,-3.147],EL:[12.162,88.635,10.055],ER:[-12.162,88.635,10.055],WL:[9.51,98.167,1.622],WR:[-9.51,98.167,1.622],GL:[9,100,0],GR:[-9,100,0],HL:[5,66.629,.958],HR:[-5,66.629,.958],KL:[5.533,47.043,4.97],KR:[-5.533,47.043,4.97],AL:[4,36.929,-11.042],AR:[-4,36.929,-11.042],LL:[3.801,36.323,-12.634],LR:[-3.801,36.323,-12.634],TL:[4.697,30.95,-5.469],TR:[-4.697,30.95,-5.469],left:[1,0,0],pu:[0,.997,-.076],leftC:[1,0,0],up:[0,.997,-.076],fwdC:[0,.076,.997],fwd:[0,.076,.997],face:[0,.076,.997]},{P:[0,67.6,1],M:[0,79.562,.043],N:[0,97.504,-1.392],H:[0,106.476,-2.11],CL:[0,94.514,-1.153],CR:[0,94.514,-1.153],SL:[8.503,92.467,-3.275],SR:[-8.503,92.467,-3.275],EL:[12.07,88.203,9.574],ER:[-12.07,88.203,9.574],WL:[9.495,98.097,1.544],WR:[-9.495,98.097,1.544],GL:[9,100,0],GR:[-9,100,0],HL:[5,67.6,1],HR:[-5,67.6,1],KL:[5.539,48.025,5.066],KR:[-5.539,48.025,5.066],AL:[4,38,-11],AR:[-4,38,-11],LL:[3.801,37.394,-12.592],LR:[-3.801,37.394,-12.592],TL:[4.697,32.021,-5.428],TR:[-4.697,32.021,-5.428],left:[1,0,0],pu:[0,.997,-.08],leftC:[1,0,0],up:[0,.997,-.08],fwdC:[0,.08,.997],fwd:[0,.08,.997],face:[0,.08,.997]}]}};var Yh={cuadriceps:"Cu\xE1driceps",gluteos:"Gl\xFAteo mayor",aductores:"Aductores (aductor mayor)",isquios:"Isquiotibiales",gemelos:"Gemelos y s\xF3leo",lumbar:"Erectores de la columna",abs:"Abdominales",oblicuos:"Oblicuos",pechoAlto:"Pecho alto (porci\xF3n clavicular)",pecho:"Pecho (porci\xF3n esternal)",deltAnt:"Deltoides anterior",deltLat:"Deltoides lateral",deltPost:"Deltoides posterior",triceps:"Tr\xEDceps",biceps:"B\xEDceps y braquial",antebrazos:"Antebrazos (agarre)",trapSup:"Trapecio superior",trapMed:"Trapecio medio e inferior y romboides",dorsales:"Dorsal ancho y redondo mayor"},Jh=[{id:"sentadilla",n:"Sentadilla",vars:["squat","frontsquat"]},{id:"banca",n:"Press de banca",vars:["bench","incbench"]},{id:"dominadas",n:"Dominadas",vars:["pullup","chinup"]}],_t={squat:{n:"Sentadilla trasera",corto:"Trasera (barra alta)",apoyo:["A"],barra:!0,rodillaPie:!0,equilibrio:"pies",palma:"fwd",agarre:1.5,m:{p:["cuadriceps","gluteos","aductores"],s:["lumbar","isquios","abs","oblicuos"],e:["trapSup","trapMed","dorsales","gemelos","antebrazos"]},tec:[["Barra","Sobre el trapecio, debajo de la nuca (barra alta)."],["Manos","Agarre cerrado a 1,5\u20132 veces el ancho de hombros, mu\xF1ecas derechas, codos abajo y un poco atr\xE1s: la espalda alta se aprieta y hace de estante."],["Pies","Al ancho de los hombros, puntas abiertas 15\u201330\xB0, todo el pie apoyado; las rodillas siguen la l\xEDnea de las puntas."],["Espalda","Neutra todo el recorrido: el abdomen y los erectores la sostienen (no se redondea abajo)."]],por:"Cu\xE1driceps y gl\xFAteo mayor mueven; el aductor mayor ayuda a extender la cadera, sobre todo abajo. Los isquios ayudan menos: se estiran en la cadera lo que se acortan en la rodilla."},frontsquat:{n:"Sentadilla frontal",corto:"Frontal",apoyo:["A"],barra:!0,rodillaPie:!0,equilibrio:"pies",rack:!0,palma:"arriba",agarre:.7,m:{p:["cuadriceps","gluteos"],s:["aductores","abs","trapMed","lumbar"],e:["trapSup","deltAnt","oblicuos","isquios","gemelos","antebrazos"]},tec:[["Barra","Apoyada sobre los deltoides delanteros, pegada al cuello; las manos solo la acomodan."],["Manos","Agarre de arranque (front rack): dedos debajo de la barra, palmas hacia arriba, codos altos y adelante, brazos casi paralelos al piso."],["Pies","Igual que en la trasera; el torso queda m\xE1s vertical y las rodillas van m\xE1s adelante."],["Espalda","La espalda alta y el abdomen trabajan m\xE1s para no dejar caer los codos ni el pecho."]],por:"Recluta los mismos m\xFAsculos que la trasera, con menos compresi\xF3n y menos esfuerzo en la rodilla (Gullett 2009). Lo que cambia es la postura: torso vertical y codos altos, que piden espalda alta y abdomen firmes."},bench:{n:"Press de banca plano",corto:"Plano",apoyo:["A"],barra:!0,trayecto:2.4,enPalma:.062,palma:"pies",agarre:1.35,m:{p:["pecho","triceps","deltAnt"],s:["pechoAlto"],e:["trapMed","dorsales","antebrazos","biceps"]},tec:[["Banco","Cola, espalda alta y cabeza apoyadas; arco leve en la espalda baja."],["Manos","Agarre a 1,5\u20132 veces el ancho de hombros (~2 de los antebrazos en vertical abajo); la barra en la base de la palma, mu\xF1eca firme sobre el antebrazo, pulgar alrededor."],["Esc\xE1pulas","Juntas y hacia abajo todo el recorrido: el trapecio medio y los romboides las sostienen."],["Codos","A ~45\u201375\xB0 del torso, nunca a 90\xB0; abajo la barra toca la mitad del pecho y los antebrazos quedan casi verticales. Sube en diagonal hasta quedar sobre los hombros."],["Pies","Firmes en el piso, un poco atr\xE1s de las rodillas."]],por:"El pecho esternal, el tr\xEDceps y el deltoides anterior empujan; el dorsal gu\xEDa la barra al bajar y la espalda alta sostiene las esc\xE1pulas."},incbench:{n:"Press inclinado",corto:"Inclinado 35\xB0",apoyo:["A"],barra:!0,trayecto:-2.6,pecho:2.4,enPalma:.062,palma:"pies",agarre:1.35,m:{p:["pechoAlto","deltAnt","triceps"],s:["pecho"],e:["trapMed","dorsales","antebrazos","biceps"]},tec:[["Banco","A 30\u201345\xB0: m\xE1s inclinado pasa a ser un press de hombros."],["Manos","Un poco m\xE1s cerrado que en el plano; la barra baja a la parte alta del pecho, bajo las clav\xEDculas, y sube por encima de los hombros."],["Codos","A ~45\xB0 del torso (de costado el brazo y el torso forman una flecha hacia arriba), antebrazos casi verticales."],["Esc\xE1pulas","Juntas y hacia abajo, igual que en el plano."],["Pies","En el piso, cola apoyada."]],por:"El tr\xEDceps empuja igual que en el plano. Inclinado trabaja m\xE1s la porci\xF3n clavicular del pecho (lo m\xE1ximo cerca de 30\xB0) y el deltoides anterior, y menos la esternal; pasando 45\xB0 el deltoides toma el mando (Trebs 2010; Rodr\xEDguez-Ridao 2020)."},pullup:{n:"Dominadas",corto:"Pronas",apoyo:[],colgado:!0,equilibrio:"barra",incl:{th1:22,s1:7},codo:[.55,-.55,1],fija:!0,palma:"fwd",agarre:1.5,m:{p:["dorsales"],s:["biceps","trapMed","deltPost","antebrazos"],e:["pecho","lumbar","oblicuos","abs"]},tec:[["Manos","Palmas hacia adelante, a 1,2\u20131,5 veces el ancho de hombros, pulgar alrededor de la barra."],["Esc\xE1pulas","Arranca baj\xE1ndolas y junt\xE1ndolas (trapecio inferior y medio) antes de doblar los codos."],["Codos","Tir\xE1 de los codos hacia el piso y un poco atr\xE1s (\xABal bolsillo de atr\xE1s\xBB), no hacia afuera: de frente los antebrazos quedan casi verticales y arriba los codos terminan pegados a las costillas, con el pecho hacia la barra."],["Cuerpo","Abdomen y gl\xFAteos firmes, piernas derechas y juntas. Al subir el torso se inclina atr\xE1s para que la cabeza pase por detr\xE1s de la barra y, de contrapeso, los pies se van un poco adelante; cuando el ment\xF3n la supera el pecho vuelve hacia la barra. De costado, la cabeza dibuja una U. El poco vaiv\xE9n que queda lo frena el abdomen: sin impulso."]],por:"El dorsal ancho es el que m\xE1s trabaja; el trapecio inferior arranca el movimiento y trabaja m\xE1s que en la supina; b\xEDceps y pecho trabajan menos que en la supina (Youdas 2010)."},chinup:{n:"Dominadas supinas",corto:"Supinas",apoyo:[],colgado:!0,equilibrio:"barra",incl:{th0:3,th1:16,s1:10,vuelta:.45},codo:[.3,.35,1],fija:!0,palma:"atras",agarre:1.5,m:{p:["dorsales","biceps"],s:["pecho","trapMed","antebrazos","deltPost"],e:["lumbar","oblicuos","abs"]},tec:[["Manos","Palmas hacia vos, al ancho de los hombros."],["Esc\xE1pulas","Igual que en la prona: abajo y juntas primero."],["Codos","Hacia abajo y un poco adelante, cerca del cuerpo; arriba quedan junto a las costillas, nunca cruzados delante del pecho."],["Cuerpo","Firme, sin impulso, piernas derechas y juntas; m\xE1s vertical que en la prona, pero igual la cabeza pasa por detr\xE1s de la barra, los pies se adelantan un poco y arriba el pecho vuelve hacia la barra."]],por:"Con las palmas hacia vos trabajan m\xE1s el b\xEDceps y el pecho que en la prona (Youdas 2010); el dorsal sigue siendo el que m\xE1s trabaja."}},Zh=[["Schoenfeld 2010 \xB7 Squatting kinematics and kinetics (J Strength Cond Res)","https://pubmed.ncbi.nlm.nih.gov/20182386/"],["Gullett et al. 2009 \xB7 Back vs front squats (J Strength Cond Res)","https://pubmed.ncbi.nlm.nih.gov/19002072/"],["Trebs et al. 2010 \xB7 Chest press at several angles, EMG (J Strength Cond Res)","https://pubmed.ncbi.nlm.nih.gov/20512064/"],["Rodr\xEDguez-Ridao et al. 2020 \xB7 Five bench inclinations, EMG (IJERPH)","https://pubmed.ncbi.nlm.nih.gov/33049982/"],["StrongLifts \xB7 How to do pull-ups with proper form (codos abajo y pegados, pecho a la barra)","https://stronglifts.com/pullup/"],["Garage Gym Reviews \xB7 How to do a pull-up (codos atr\xE1s, agarre un poco m\xE1s ancho que los hombros)","https://www.garagegymreviews.com/how-to-do-a-pull-up"],["StrongLifts \xB7 How to squat / How to bench press","https://stronglifts.com/squat/"],["BarBend \xB7 Front squat","https://barbend.com/front-squat/"],["NASM \xB7 Incline barbell bench press","https://www.nasm.org/resource-center/exercise-library/incline-barbell-bench-press"],["Youdas et al. 2010 \xB7 Pull-up vs chin-up, EMG (J Strength Cond Res)","https://pubmed.ncbi.nlm.nih.gov/21068680/"]];var P2=.023,Yf=[[.081,"N","H",1],[.497,"P","N",.5]];for(let i of["L","R"])Yf.push([.028,"S"+i,"E"+i,.436],[.016,"E"+i,"W"+i,.43],[.006,"W"+i,"G"+i,.5],[.1,"H"+i,"K"+i,.433],[.0465,"K"+i,"A"+i,.433],[.0145,"L"+i,"T"+i,.5]);function Ta(i,e=new w){e.set(0,0,0);let t=0;for(let[n,s,r,a]of Yf){let o=i[s],l=i[r]||o;o&&(e.x+=n*(o.x+(l.x-o.x)*a),e.y+=n*(o.y+(l.y-o.y)*a),e.z+=n*(o.z+(l.z-o.z)*a),t+=n)}return e.multiplyScalar(1/t)}function wc(i,e,t,n,s=6){let r=i.length,a=e/r,o=8,l=a/o,c=new Array(r),h=i[0],u=0;for(let f=0;f<s;f++)for(let p=0;p<r;p++){let m=i[p],_=i[(p+1)%r],g=Array.isArray(t)?t[p]:t;for(let d=0;d<o;d++){let x=m+(_-m)*(d/o);u+=(g*g*(x-h)-2*n*g*u)*l,h+=u*l}f===s-1&&(c[p]=h)}return c.map((f,p)=>c[(p+r-1)%r])}var Jf=(i,e=0)=>Math.sqrt(9.81/Math.max(.2,i*P2)+e);var I2={codo:[-5,150],rodilla:[-5,155],cadera:[-20,135],munecaFlex:[-95,85],munecaDesvio:[-25,40],munecaGiro:35,tobillo:[-50,42],columna:30,cuello:45,rodillaPie:2.5,piePlano:6,equilibrio:[1.5,9]},$h={barra:-.3,cuerpo:-1.2},N2=new w,D2=new w,F2=new w,$f=i=>i.name.replace(/^mixamorig:?/,"");function U2(i,e,t,n){let s=N2.subVectors(i,t),r=D2.subVectors(e,t);s.addScaledVector(n,-s.dot(n)),r.addScaledVector(n,-r.dot(n));let a=F2.subVectors(r,s),o=a.lengthSq(),l=o<1e-12?0:Math.max(0,Math.min(1,-s.dot(a)/o));return Math.sqrt(s.lengthSq()+2*l*s.dot(a)+l*l*o)}function Qf(i,e,t,n){let s=new w().subVectors(e,i),r=new w().subVectors(n,t),a=new w().subVectors(i,t),o=s.dot(s),l=r.dot(r),c=r.dot(a),h,u;if(o<1e-12&&l<1e-12)return a.length();if(o<1e-12)h=0,u=Math.min(1,Math.max(0,c/l));else{let f=s.dot(a);if(l<1e-12)u=0,h=Math.min(1,Math.max(0,-f/o));else{let p=s.dot(r),m=o*l-p*p;h=m>1e-12?Math.min(1,Math.max(0,(p*c-f*l)/m)):0,u=(p*h+c)/l,u<0?(u=0,h=Math.min(1,Math.max(0,-f/o))):u>1&&(u=1,h=Math.min(1,Math.max(0,(p-f)/o)))}}return i.clone().addScaledVector(s,h).sub(t.clone().addScaledVector(r,u)).length()}var Yi={};for(let i of["Left","Right"]){Object.assign(Yi,{[i+"Arm"]:i+"ForeArm",[i+"ForeArm"]:i+"Hand",[i+"Hand"]:i+"HandMiddle1",[i+"UpLeg"]:i+"Leg",[i+"Leg"]:i+"Foot",[i+"Foot"]:i+"ToeBase",[i+"ToeBase"]:i+"Toe_End"});for(let e of["Index","Middle","Ring","Pinky","Thumb"])for(let t=1;t<=3;t++)Yi[i+"Hand"+e+t]=i+"Hand"+e+(t+1)}Object.assign(Yi,{Hips:"Spine",Spine:"Spine1",Spine1:"Spine2",Spine2:"Neck",Neck:"Head",Head:"HeadTop_End"});var Cc={},Pc={},nu=()=>.012;function ep(i,e){let t={},n={};for(let c in i)t[c]=i[c].getWorldPosition(new w);let s=t.LeftHand,r=t.LeftHandMiddle1.clone().sub(s).normalize(),a=new w(0,-1,0),o=[],l=new w;for(let c of e){let h=c.geometry,u=h.attributes.position,f=h.attributes.skinIndex,p=h.attributes.skinWeight;for(let m=0;m<u.count;m++){let _=0,g=0;for(let x=0;x<4;x++){let y=p.getComponent(m,x);y>_&&(_=y,g=f.getComponent(m,x))}let d=$f(c.skeleton.bones[g]);if(l.fromBufferAttribute(u,m),c.applyBoneTransform(m,l),l.applyMatrix4(c.matrixWorld),(Pc[d]=Pc[d]||[]).push([c,m]),Yi[d]&&t[Yi[d]]&&(n[d]=n[d]||[]).push(Qf(l,l,t[d],t[Yi[d]])),d==="LeftHand"){let x=l.clone().sub(s).dot(r),y=Math.round(x*100);y>=0&&y<14&&(o[y]=Math.max(o[y]??-1,l.clone().sub(s).dot(a)))}}}for(let c in n){let h=n[c].sort((u,f)=>u-f);Cc[c]=h[Math.floor(h.length*(/Hand./.test(c)?.95:.75))]}nu=c=>{let h=Math.round(c*100),u=0;for(let f=h-1;f<=h+1;f++)o[f]!=null&&(u=Math.max(u,o[f]));return u||.012}}var Qh=new nt,O2=new nt,Zf=new nt,eu=new w,tu=new w;function iu(i,e,t,n,s,r,a=.001){let o=$f(i),l=s.r+(Cc[o]||.008)+a,c=i.parent;c.matrixWorld.decompose(eu,Qh,tu),Qh.invert(),i.getWorldQuaternion(Zf).normalize();let h=p=>{i.quaternion.copy(Qh).multiply(O2.setFromAxisAngle(t,n*p).multiply(Zf)),i.updateMatrix(),i.matrixWorld.multiplyMatrices(c.matrixWorld,i.matrix)},u=p=>(h(p),eu.setFromMatrixPosition(i.matrixWorld),tu.copy(e.position).applyMatrix4(i.matrixWorld),U2(eu,tu,s.P,s.ax)>=l),f=0;if(u(0)){let p=0,m=null;for(let _=1;_<=12;_++)if(u(_/12))p=_/12;else{m=_/12;break}if(m!==null)for(let _=0;_<6;_++){let g=(p+m)/2;u(g)?p=g:m=g}f=p}else{f=0;for(let p=1;p<=24;p++)if(u(-p/12)){let m=-p/12,_=-(p-1)/12;for(let g=0;g<6;g++){let d=(m+_)/2;u(d)?m=d:_=d}f=m;break}}return h(f),i.updateMatrixWorld(!0),f*n}var Es=new w;function su(i,e,t=1,n=-1/0){let s=1/0;for(let r of i){let a=Pc[r]||[];for(let o=0;o<a.length;o+=t){let[l,c]=a[o];Es.fromBufferAttribute(l.geometry.attributes.position,c),l.applyBoneTransform(c,Es),Es.applyMatrix4(l.matrixWorld),Es.sub(e.P),Es.addScaledVector(e.ax,-Es.dot(e.ax));let h=Es.length()-e.r;if(h<s&&(s=h,s<n))return s}}return s}var Ge=i=>i.getWorldPosition(new w),Ts=(i,e)=>Pn.radToDeg(i.angleTo(e)),Lc=Pn.radToDeg,Ic=[];for(let i of["Left","Right"]){for(let e of["ForeArm","Hand"])for(let t of["Spine","Spine1","Spine2","Head","LeftUpLeg","RightUpLeg","LeftLeg","RightLeg"])Ic.push([i+e,t]);Ic.push([i+"Arm","Head"],[i+"Arm","LeftUpLeg"],[i+"Arm","RightUpLeg"])}Ic.push(["LeftUpLeg","RightUpLeg"],["LeftLeg","RightLeg"],["LeftFoot","RightFoot"],["LeftForeArm","RightForeArm"],["LeftHand","RightHand"]);var Nc={};function tp(i){for(let e of["Left","Right"]){Nc[e+"tob"]=Ge(i[e+"Foot"]).sub(Ge(i[e+"Leg"])).angleTo(Ge(i[e+"ToeBase"]).sub(Ge(i[e+"Foot"])));let t=Ge(i[e+"ToeBase"]).sub(Ge(i[e+"Foot"]));Nc[e+"pie"]=Math.asin(t.y/t.length())}}function np(i,e,t,n){let s=I2,r=[],a=[],o=(m,_,g,d)=>{r.push([m,+_.toFixed(1)]),(_<g||_>d)&&a.push([m,+_.toFixed(1),g,d])},l=Ge(i.Spine1).sub(Ge(i.Hips)).normalize(),c=Ge(i.LeftUpLeg).sub(Ge(i.RightUpLeg)).normalize(),h=new w().crossVectors(c,l).normalize();for(let m of["Left","Right"]){let _=Ge(i[m+"Arm"]),g=Ge(i[m+"ForeArm"]),d=Ge(i[m+"Hand"]),x=Ge(i[m+"HandMiddle1"]),y=Ge(i[m+"UpLeg"]),v=Ge(i[m+"Leg"]),E=Ge(i[m+"Foot"]),T=Ge(i[m+"ToeBase"]);o(m+" codo",Ts(g.clone().sub(_),d.clone().sub(g)),...s.codo),o(m+" rodilla",Ts(v.clone().sub(y),E.clone().sub(v)),...s.rodilla);let b=v.clone().sub(y);o(m+" cadera",Ts(l.clone().negate(),b)*Math.sign(b.dot(h)||1),...s.cadera);let R=d.clone().sub(g).normalize(),N=x.clone().sub(d).normalize(),L=(z,V)=>V.applyQuaternion(i[z].getWorldQuaternion(new nt).multiply(e[z].clone().invert())),D=L(m+"ForeArm",new w(0,-1,0));D.addScaledVector(R,-D.dot(R)).normalize();let U=new w().crossVectors(R,D);o(m+" mu\xF1eca flex/ext",Lc(Math.atan2(N.dot(D),N.dot(R))),...s.munecaFlex),o(m+" mu\xF1eca desv\xEDo",Math.abs(Lc(Math.asin(Math.max(-1,Math.min(1,N.dot(U)))))),0,s.munecaDesvio[1]);let G=L(m+"Hand",new w(0,-1,0)),P=new w().crossVectors(N,G);if(P.addScaledVector(R,-P.dot(R)).normalize(),o(m+" mu\xF1eca giro",Ts(P,U),0,s.munecaGiro),o(m+" tobillo",Lc(Nc[m+"tob"]-E.clone().sub(v).angleTo(T.clone().sub(E))),...s.tobillo),t.apoyo.includes("A")){let z=T.clone().sub(E);o(m+" pie plano",Math.abs(Lc(Math.asin(z.y/z.length())-Nc[m+"pie"])),0,s.piePlano);let V=v.clone().sub(E).setY(0),k=z.clone().setY(0);if(Ts(v.clone().sub(y),E.clone().sub(v))>20){let Q=k.clone().normalize(),W=new w(Q.z,0,-Q.x);W.dot(c)*(m==="Left"?1:-1)<0&&W.negate(),o(m+" rodilla hacia adentro del pie (cm)",-V.dot(W)*100,-1/0,s.rodillaPie)}}}let u=["Hips","Spine","Spine1","Spine2","Neck"].map(m=>Ge(i[m]));for(let m=1;m<4;m++)o("columna "+m,Ts(u[m].clone().sub(u[m-1]),u[m+1].clone().sub(u[m])),0,s.columna);o("cuello",Ts(u[4].clone().sub(u[3]),Ge(i.HeadTop_End).sub(Ge(i.Head))),0,s.cuello);let f={N:Ge(i.Neck),H:Ge(i.Head),P:Ge(i.Hips)};for(let[m,_]of[["Left","L"],["Right","R"]])Object.assign(f,{["S"+_]:Ge(i[m+"Arm"]),["E"+_]:Ge(i[m+"ForeArm"]),["W"+_]:Ge(i[m+"Hand"]),["G"+_]:Ge(i[m+"HandMiddle1"]),["H"+_]:Ge(i[m+"UpLeg"]),["K"+_]:Ge(i[m+"Leg"]),["A"+_]:Ge(i[m+"Foot"]),["L"+_]:Ge(i[m+"Foot"]),["T"+_]:Ge(i[m+"ToeBase"])});let p=Ta(f);if(t.equilibrio==="pies"){let m=1/0,_=-1/0,g=new w;for(let y of["Left","Right"])g.add(Ge(i[y+"Toe_End"]||i[y+"ToeBase"]).sub(Ge(i[y+"Foot"])).setY(0));g.normalize();for(let y of["Left","Right"]){let v=Ge(i[y+"Foot"]),E=Ge(i[y+"Toe_End"]||i[y+"ToeBase"]),T=E.clone().sub(v).setY(0).length();m=Math.min(m,v.dot(g)-.3*T),_=Math.max(_,E.dot(g))}let d=p.dot(g),x=d<m?m-d:d>_?d-_:0;o("centro de masa fuera de los pies (cm)",x*100,0,s.equilibrio[0])}else if(t.equilibrio==="barra"&&n){let m=n.ax.clone().normalize(),_=p.clone().sub(n.P);_.addScaledVector(m,-_.dot(m)),_.y=0,o("centro de masa vs barra (cm)",_.length()*100,0,s.equilibrio[1])}for(let[m,_]of Ic){let g=Qf(Ge(i[m]),Ge(i[Yi[m]]),Ge(i[_]),Ge(i[Yi[_]]))-Cc[m]-Cc[_];g*100<$h.cuerpo&&a.push(["choque "+m+"/"+_,+(g*100).toFixed(1),$h.cuerpo,1/0])}if(n){let m=1/0,_="";for(let g in Pc){let d=su([g],n);d<m&&(m=d,_=g)}o("barra (cm, "+_+")",m*100,$h.barra,1/0)}return{med:r,malo:a}}var B2=new Te("#7A66FF"),H2=new Te("#B4A9FF"),Sr=2.8,un=Pn.degToRad,Rt=i=>document.querySelector(i),_n=Rt("#lienzo"),Dn=Rt("#visor"),vt=i=>new w(i[0],i[1],i[2]),$i=new yc({canvas:_n,antialias:!0,alpha:!0,powerPreference:"high-performance"});$i.setPixelRatio(Math.min(window.devicePixelRatio||1,2));$i.toneMapping=da;$i.toneMappingExposure=1.05;var vn=new hs,k2=new mr($i);vn.environment=k2.fromScene(new Ac,.04).texture;vn.environmentIntensity=.55;var hn=new wt(28,1,.05,100),dp=new qi(16777215,2.2);dp.position.set(2,4,3);vn.add(dp);var fp=new qi(10325247,1.6);fp.position.set(-3,2.5,-3);vn.add(fp);vn.add(new oa(14672895,1711411,.5));var Dt=new en;vn.add(Dt);var ip=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(0,0,0,.55)"),t.addColorStop(.55,"rgba(0,0,0,.22)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new et(new ps(1,1),new mn({map:new $r(i),transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=-1,vn.add(n),n})(),La=new et(new ta(.985,1,96),new mn({color:8021759,transparent:!0,opacity:.22,depthWrite:!1}));La.rotation.x=-Math.PI/2;La.position.y=.002;vn.add(La);var be={},Er={},Uc={},ws=[],ci=1,at=1,vr={},Mr={},mu=[["Spine","Spine1","pelvis"],["Spine1","Spine2","pecho"],["Spine2","Neck","pecho"],["Neck","Head","pecho"],["Head","HeadTop_End","pecho"]];for(let i of["Left","Right"])mu.push([i+"Shoulder",i+"Arm","clav"],[i+"Arm",i+"ForeArm","brazo"],[i+"ForeArm",i+"Hand","brazo"],[i+"Hand",i+"HandMiddle1","brazo"],[i+"UpLeg",i+"Leg","pierna"],[i+"Leg",i+"Foot","pierna"],[i+"Foot",i+"ToeBase","pierna"]);var sp={pelvis:[1,0,0],pecho:[1,0,0],clav:[0,1,0],pierna:[1,0,0],brazoLeft:[0,-1,0],brazoRight:[0,1,0]},Oc=new Fe,Fv=new nt,rp=new nt;function Bc(i,e,t){let n=i.clone().normalize(),s=e.clone().sub(n.clone().multiplyScalar(e.dot(n)));s.lengthSq()<1e-8&&s.set(1,0,0).sub(n.clone().multiplyScalar(n.x)),s.normalize();let r=new w().crossVectors(s,n);return Oc.makeBasis(s,n,r),(t||new nt).setFromRotationMatrix(Oc)}var Ke=i=>i.getWorldPosition(new w);async function G2(){let i=new Rc().setMeshoptDecoder(jf),e=await(window.__glb||fetch("xbot.glb").then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.arrayBuffer()})),t=await i.parseAsync(e,"");Dt.add(t.scene),t.scene.traverse(r=>{r.isBone&&(be[r.name.replace(/^mixamorig:?/,"")]=r),r.isSkinnedMesh&&(ws.push(r),r.frustumCulled=!1)}),t.scene.updateMatrixWorld(!0);for(let r in be)Er[r]=be[r].getWorldQuaternion(new nt),Mr[r]=be[r].quaternion.clone();for(let[r,a,o]of mu){let l=o==="brazo"?sp["brazo"+(r.startsWith("Left")?"Left":"Right")]:sp[o];Uc[r]=Bc(Ke(be[a]).sub(Ke(be[r])),vt(l))}for(let r of["Left","Right"])vr[r+"Arm"]=Ke(be[r+"ForeArm"]).distanceTo(Ke(be[r+"Arm"])),vr[r+"ForeArm"]=Ke(be[r+"Hand"]).distanceTo(Ke(be[r+"ForeArm"]));Uc.Hips=Bc(new w(0,1,0),new w(1,0,0)),ci=Ke(be.HeadTop_End).y-Ke(be.LeftToe_End).y;let n=ji.squat.frames[0];at=(Ke(be.LeftLeg).distanceTo(Ke(be.LeftUpLeg))+Ke(be.LeftFoot).distanceTo(Ke(be.LeftLeg)))/(vt(n.HL).distanceTo(vt(n.KL))+vt(n.KL).distanceTo(vt(n.AL)));for(let r of ws){let a=/Joints/i.test(r.name)||/Joints/i.test(r.material.name);r.material=z2(a?{color:2830146,roughness:.45,metalness:.3}:void 0),r.userData.junta=a}W2(),ep(be,ws),tp(be)}var pp={cP:{value:B2.clone()},cS:{value:H2.clone()},uE:{value:.15}};function z2(i={color:13225176,roughness:.5,metalness:.05}){let e=new Wt(i);return e.onBeforeCompile=t=>{Object.assign(t.uniforms,pp),t.vertexShader=`attribute vec2 mus;
varying vec2 vMus;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMus = mus;`),t.fragmentShader=`uniform vec3 cP;
uniform vec3 cS;
uniform float uE;
varying vec2 vMus;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, cS, vMus.y * .72);
diffuseColor.rgb = mix(diffuseColor.rgb, cP, vMus.x * .95);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += cP * vMus.x * uE + cS * vMus.y * uE * .35;`)},e}var Ue=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},wi=(i,e,t,n=.015)=>Ue(i-n,i+n,t)*(1-Ue(e-n,e+n,t)),V2=new Set(["abs","oblicuos","lumbar","trapSup","dorsales"]),uu=null;function W2(){let i=Ke(be.Hips).y,e=Ke(be.LeftArm),t=Ke(be.RightArm);uu=new Map;for(let n of ws){let s=n.userData.junta,r=n.geometry,a=r.attributes.position,o=r.attributes.normal,l=r.attributes.skinIndex,c=r.attributes.skinWeight,h=n.skeleton.bones.map(d=>d.name.replace(/^mixamorig:?/,"").replace(/^(Left|Right)/,"")),u=a.count,f={};for(let d in Yh)f[d]=new Float32Array(u);let p=new w,m=new w,_=new w,g=new w;for(let d=0;d<u;d++){g.fromBufferAttribute(a,d),p.copy(g),n.applyBoneTransform(d,p),p.applyMatrix4(n.matrixWorld),m.fromBufferAttribute(o,d),_.copy(g).addScaledVector(m,g.length()*.002+.001),n.applyBoneTransform(d,_),_.applyMatrix4(n.matrixWorld),m.subVectors(_,p).normalize();let x={};for(let V=0;V<4;V++){let k=h[l.getComponent(d,V)],Q=c.getComponent(d,V);Q&&(x[k]=(x[k]||0)+Q)}let y=V=>x[V]||0,v=Ue(.05,.45,m.z),E=Ue(.05,.45,-m.z),T=(p.y-i)/ci,b=Math.abs(p.x)/ci,R=Math.min(p.distanceTo(e),p.distanceTo(t))/ci,N=-Math.sign(p.x)*m.x,L=-N,D=y("Spine")+y("Spine1")+y("Spine2")+y("Hips");f.cuadriceps[d]=y("UpLeg")*v*Ue(0,.05,-T)*(1-.8*Ue(.35,.7,N)),f.isquios[d]=y("UpLeg")*E*Ue(.1,.14,-T)*(1-.7*Ue(.35,.7,N)),f.aductores[d]=y("UpLeg")*Ue(.15,.5,N)*wi(.03,.21,-T,.025)*(1-Ue(.55,.85,-m.z)),f.gluteos[d]=(y("Hips")+y("UpLeg"))*E*(1-Ue(.1,.14,-T))*(1-Ue(.03,.06,T))*(1-Ue(.4,.8,N)),f.gemelos[d]=y("Leg")*Ue(-.1,.4,-m.z)*wi(.3,.45,-T,.02),f.lumbar[d]=(y("Spine")+y("Hips")+y("Spine1"))*E*wi(.03,.125,T,.02)*(1-Ue(.045,.06,b));let U=.022+Math.max(0,T-.12)*.32;f.trapMed[d]=(y("Spine2")+y("Spine1")+y("Shoulder")*.7)*E*wi(.115,.245,T,.015)*(1-Ue(U-.006,U+.006,b)),f.dorsales[d]=Math.min(1,D+y("Shoulder")*.5)*Ue(.1,.5,Math.max(-m.z,L*.9))*(1-Ue(.35,.7,m.y))*wi(.035,.215,T,.015)*(T>.12?Ue(U,U+.012,b):Ue(.038,.05,b))*(1-Ue(.125,.14,b)),f.trapSup[d]=(y("Neck")+y("Shoulder")+y("Spine2")*.6)*Ue(-.1,.35,Math.max(m.y,-m.z))*(1-Ue(.1,.4,m.z))*wi(.235,.31,T,.015)*(1-Ue(.085,.1,b)),f.abs[d]=(y("Spine")+y("Spine1")+y("Hips"))*v*Ue(-.01,.02,T)*(1-Ue(.15,.17,T))*(1-Ue(.05,.065,b)),f.oblicuos[d]=(y("Spine")+y("Spine1")+y("Hips")*.7)*Ue(.15,.55,L)*(1-Ue(.2,.5,-m.z))*wi(0,.15,T,.02)*Ue(.035,.05,b);let G=(y("Spine2")+y("Spine1")+y("Shoulder"))*Ue(.2,.6,m.z)*(1-Ue(.11,.13,b));f.pecho[d]=G*wi(.15,.21,T,.012),f.pechoAlto[d]=G*wi(.21,.275,T,.012);let P=(y("Arm")+y("Shoulder")*.6)*(1-Ue(.055,.08,R))*Ue(.035,.06,b-.07);f.deltAnt[d]=P*Ue(.2,.6,m.z),f.deltLat[d]=P*Ue(.3,.7,m.y)*(1-Ue(.4,.7,Math.abs(m.z))),f.deltPost[d]=P*Ue(.2,.6,-m.z);let z=Ue(.05,.08,R);f.triceps[d]=y("Arm")*Ue(.05,.45,-m.z)*z,f.biceps[d]=y("Arm")*Ue(.05,.45,m.z)*z,f.antebrazos[d]=y("ForeArm")*(.45+.55*Ue(-.2,.6,-m.y))}for(let d in f)for(let x=0;x<u;x++)f[d][x]=s&&!V2.has(d)?0:Math.min(1,f[d][x]);uu.set(n,f),r.setAttribute("mus",new Lt(new Float32Array(u*2),2))}}function mp(i,e){let t=_t[i].m;for(let[n,s]of uu){let r=n.geometry.attributes.mus,a=r.array;for(let o=0;o<a.length/2;o++){let l=0,c=0,h=0;if(e)l=s[e][o];else{for(let u of t.p)l=Math.max(l,s[u][o]);for(let u of t.s)c=Math.max(c,s[u][o]);for(let u of t.e)h=Math.max(h,s[u][o])}a[o*2]=l,a[o*2+1]=Math.max(c,h*.5)*(1-l)}r.needsUpdate=!0}}var du=new Wt({color:14277603,metalness:.9,roughness:.25}),Ht=(()=>{let i=new en,e=new Wt({color:2303546,metalness:.2,roughness:.55}),t=new Wt({color:8021759,metalness:.2,roughness:.4,emissive:2760576,emissiveIntensity:.4}),n=(s,r,a)=>{let o=new et(new sr(s,s,r,32),a);return o.rotation.z=Math.PI/2,o};i.add(n(.014,2.2,du));for(let s of[-1,1]){let r=n(.225,.05,e);r.position.x=s*.8,i.add(r);let a=n(.19,.035,e);a.position.x=s*.85,i.add(a);let o=new et(new na(.225,.006,8,64),t);o.rotation.y=Math.PI/2,o.position.x=s*(.8-.026),i.add(o);let l=n(.03,.03,du);l.position.x=s*.895,i.add(l)}return i.visible=!1,vn.add(i),i})(),Ji=new en;vn.add(Ji);var ru={marco:new Wt({color:2830146,roughness:.45,metalness:.5}),tapizado:new Wt({color:3422812,roughness:.7,metalness:.05})},xn=[],zn=new w,wa=0;function q2(i){for(let t of xn)Ji.remove(t.mesh),t.mesh.geometry.dispose();xn=[];let e=_t[i];for(let t of ji[i].eq||[])if(t.t==="linea"){let n=t.a.slice(),s=t.b.slice(),r=Math.abs(n[0]-s[0])<1e-6&&Math.abs(n[2]-s[2])<1e-6;e.fija&&r&&(n[1]<s[1]?n[1]=0:s[1]=0);let a=e.fija&&!r,o=new et(new sr(1,1,1,a?28:16),a?du:ru.marco);xn.push({mesh:o,t:"linea",a:n,b:s,r:t.w/2*(a?.75:1)})}else t.t==="caja"?xn.push({mesh:new et(new ap,ru.tapizado),t:"caja",a:t.a,b:t.b}):t.t==="losa"&&xn.push({mesh:new et(new ap,ru.tapizado),t:"losa",c:t.c,ejes:t.ejes,med:t.med});for(let t of xn)Ji.add(t.mesh)}function ap(){return new Yn(1,1,1)}var K2=new w(0,1,0);function X2(){let i=e=>{let t=vt(e).multiplyScalar(at).add(zn);return e[1]===0&&(t.y=0),t};for(let e of xn){let t=e.mesh;if(e.t==="linea"){let n=i(e.a),s=i(e.b),r=s.clone().sub(n),a=r.length();t.position.copy(n).add(s).multiplyScalar(.5),t.quaternion.setFromUnitVectors(K2,r.normalize()),t.scale.set(e.r*at,a,e.r*at)}else if(e.t==="caja"){let n=i(e.a),s=i(e.b);t.position.copy(n).add(s).multiplyScalar(.5),t.quaternion.identity(),t.scale.set(Math.abs(s.x-n.x),Math.abs(s.y-n.y),Math.abs(s.z-n.z))}else{t.position.copy(i(e.c));let n=vt(e.ejes[0]),s=vt(e.ejes[1]);Oc.makeBasis(n,s,new w().crossVectors(n,s)),t.quaternion.setFromRotationMatrix(Oc),t.scale.set(e.med[0]*2*at,e.med[1]*2*at,e.med[2]*2*at)}}}var au=(i,e,t)=>i&&e?[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t,i[2]+(e[2]-i[2])*t]:i||e,gp=["left","pu","leftC","up","fwdC","fwd","face"],j2=i=>ji[i]._dos??(ji[i]._dos=new Set(ji[i].frames.map(e=>JSON.stringify(e))).size<=2),gu=0,bu="";function rn(i,e,t){_t[i].colgado&&xu(i);let n=bp(i,e);return _t[i].colgado&&Z2(n,i,t??J2(e)),n}function bp(i,e){gu=e,bu=i;let t=ji[i].frames,n,s,r;if(j2(i))n=t[0],s=t[t.length-1],r=e;else{let o=e*(t.length-1),l=Math.min(t.length-2,Math.floor(o));r=o-l,n=t[l],s=t[l+1]}let a={};for(let o in n)o!=="bar"&&(a[o]=vt(au(n[o],s[o],r)));for(let o of gp)a[o]&&a[o].normalize();if(n.bar&&(a.barC=vt(au(n.bar.c,s.bar.c,r)),a.barAx=vt(au(n.bar.ax,s.bar.ax,r)).normalize()),_t[i].trayecto&&a.barC&&a.barC.addScaledVector(a.up,-_t[i].trayecto*e),_t[i].pecho&&a.barC&&a.barC.addScaledVector(a.fwdC,-_t[i].pecho*e),_t[i].rodillaPie)for(let o of["L","R"]){let l=a["H"+o],c=a["K"+o],h=a["A"+o],u=h.clone().sub(l).normalize(),f=l.clone().addScaledVector(u,c.clone().sub(l).dot(u)),p=c.clone().sub(f),m=a["T"+o].clone().sub(h).setY(0).normalize(),_=new w(m.z,0,-m.x);_.dot(a.left)*(o==="L"?1:-1)<0&&_.negate();let g=y=>y.clone().sub(h).dot(_);if(g(c)>=0||p.length()<.001)continue;let d=c.clone(),x=g(c);for(let y=-60;y<=60;y+=1){let v=f.clone().add(p.clone().applyAxisAngle(u,un(y))),E=g(v);Math.abs(E)<Math.abs(x)&&v.clone().sub(c).dot(a.fwdC)>-2&&(x=E,d=v)}c.copy(d)}return a}var Y2={adel0:2,ext:6,rodilla:3,punta:45};function xp(i,e,t){let n=new w(0,-1,0),s=new w(0,0,1),r=a=>n.clone().multiplyScalar(Math.cos(un(a))).add(s.clone().multiplyScalar(Math.sin(un(a))));for(let a of["L","R"]){let o=i["H"+a],l=i["K"+a],c=i["A"+a],h=i["T"+a],u=i["L"+a],f=l.distanceTo(o),p=c.distanceTo(l),m=h.distanceTo(c),_=u.distanceTo(c),g=R=>R.x,d=o.clone().add(r(t).multiplyScalar(f));d.x=g(l);let x=d.clone().add(r(t-e.rodilla).multiplyScalar(p));x.x=g(c);let y=x.clone().sub(d).normalize(),v=s.clone().sub(y.clone().multiplyScalar(s.dot(y))).normalize(),E=un(90-e.punta),T=x.clone().add(y.clone().multiplyScalar(Math.cos(E)*m)).add(v.clone().multiplyScalar(Math.sin(E)*m));T.x=g(h);let b=x.clone().add(y.clone().multiplyScalar(.35*_)).add(v.clone().multiplyScalar(-.94*_));b.x=g(u),l.copy(d),c.copy(x),h.copy(T),u.copy(b)}}var _p={th0:4,th1:22,s0:.5,s1:7,hasta:.72,vuelta:.55,pasa:.8,barraY:100},Vn=280,ou={},op={w:7,z:.7},cp={w:9,z:.55},lp={z:.6,activo:30};function xu(i){if(ou[i])return ou[i];let e={..._p,..._t[i].incl},t={...Y2,..._t[i].piernas},n=[],s=[];for(let E=0;E<Vn;E++){let T=oi(ai(E/Vn));n.push(T),s.push(Ue(0,e.hasta,T)-e.vuelta*Ue(e.pasa,1,T))}let r=wc(s,Sr,op.w,op.z),a=new w,o=n.map(E=>bp(i,E)),l=E=>{let T={};for(let b in E)T[b]=E[b].clone();return T},c=(E,T,b=0)=>{let R=l(o[E]);return Sp(R,r[E],e,b),xp(R,t,T),R},h=r.map((E,T)=>{let b=c(T,0),R=b.N.y-b.P.y,N=b.N.z-b.P.z;return Math.max(t.adel0,Pn.radToDeg(Math.atan2(-N,R))-t.ext)}),u=wc(h,Sr,cp.w,cp.z),f=32,p=[],m=[],_=Ls,g=yp();for(let E=0;E<f;E++){let T=Math.round(E*Vn/f)%Vn;gu=n[T],bu=i,bn(c(T,u[T]),i);let b=vp(),R=b.clone().sub(g.P);R.addScaledVector(g.ax,-R.dot(g.ax)),p.push(Math.atan2(R.z,-R.y)),m.push(-R.y/at)}Ls=_;let d=(E,T)=>{let b=T*f/Vn,R=Math.floor(b)%f,N=b-Math.floor(b);return E[R]+(E[(R+1)%f]-E[R])*N},x=[],y=[];for(let E=0;E<Vn;E++)x.push(d(p,E)),y.push(Jf(d(m,E),lp.activo));let v=wc(x,Sr,y,lp.z);return ou[i]={f:r,a:u,r:v,C:e,CP:t,fObj:s,aObj:h,rObj:x}}function vp(){let i=t=>Ke(be[t]),e={N:i("Neck"),H:i("Head"),P:i("Hips")};for(let[t,n]of[["Left","L"],["Right","R"]])Object.assign(e,{["S"+n]:i(t+"Arm"),["E"+n]:i(t+"ForeArm"),["W"+n]:i(t+"Hand"),["G"+n]:i(t+"HandMiddle1"),["H"+n]:i(t+"UpLeg"),["K"+n]:i(t+"Leg"),["A"+n]:i(t+"Foot"),["L"+n]:i(t+"Foot"),["T"+n]:i(t+"ToeBase")});return Ta(e)}function yp(){let i=xn.find(e=>e.t==="linea"&&Math.abs(e.a[1]-e.b[1])<1e-6);return{P:vt(i.a).multiplyScalar(at).add(zn),ax:vt(i.b).sub(vt(i.a)).normalize(),r:i.r*at}}function J2(i){let e=0,t=.45;for(let n=0;n<30;n++){let s=(e+t)/2;oi(ai(s))<i?e=s:t=s}return(e+t)/2}function Z2(i,e,t){let n=xu(e),s=(t%1+1)%1*Vn,r=Math.floor(s)%Vn,a=(r+1)%Vn,o=s-Math.floor(s),l=c=>n[c][r]+(n[c][a]-n[c][r])*o;Sp(i,l("f"),n.C,l("r")),xp(i,n.CP,l("a"))}function Sp(i,e,t,n=0){let s=-un(t.th0+(t.th1-t.th0)*e)+n,r=Math.cos(s),a=Math.sin(s),o=t.s0+(t.s1-t.s0)*e,l=(c,h)=>{let u=h?c.y-t.barraY:c.y,f=c.z,p=u*r-f*a,m=u*a+f*r;c.y=h?p+t.barraY:p,c.z=h?m-o:m};for(let c in i)/^[GW][LR]$/.test(c)||c==="barC"||c==="barAx"||l(i[c],!gp.includes(c))}function hp(i,e,t){let n=new w().crossVectors(i,e),s=n.length(),r=t.clone().normalize();if(s<1e-4)return r;n.normalize(),n.dot(r)<0&&s<.3&&n.negate();let a=Ue(.05,.35,s);return r.multiplyScalar(1-a).add(n.multiplyScalar(a)).normalize()}function $2(i,e){return i.palma==="atras"?e.fwdC.clone().negate():i.palma==="pies"?e.up.clone().negate():i.palma==="arriba"?e.up.clone():e.fwdC.clone()}var Ls=1/0,fu=null;function bn(i,e){Dt.position.set(0,0,0),Dt.updateMatrixWorld(!0);let t={},n=(d,x)=>new w().subVectors(i[x],i[d]).normalize();for(let[d,x]of[["Left","L"],["Right","R"]]){let y=n("H"+x,"K"+x),v=n("K"+x,"A"+x),E=n("L"+x,"T"+x),T=hp(y,v,new w().crossVectors(E,y));t[d+"Shoulder"]=[n("C"+x,"S"+x),i.up],t[d+"UpLeg"]=[y,T],t[d+"Leg"]=[v,T],t[d+"Foot"]=[n("A"+x,"T"+x),T]}t.Spine=[n("P","M"),i.left],t.Spine1=[n("M","N"),i.leftC],t.Spine2=[n("M","N"),i.leftC],t.Neck=[n("N","H"),i.leftC],t.Head=[n("N","H"),i.leftC];let s=be.Hips,r=Bc(i.pu,i.left).multiply(Uc.Hips.clone().invert()).multiply(Er.Hips);Ci(s,r);let a=i.P.clone().multiplyScalar(at);s.position.copy(s.parent.worldToLocal(a)),s.updateMatrixWorld(!0);let o=_t[e];o.colgado&&zn.set(0,wa,0);let l=d=>/(Arm|ForeArm|Hand)$/.test(d);for(let[d]of mu)l(d)||Dc(d,t[d]);for(let[d,x]of[["Left","L"],["Right","R"]])o.apoyo.includes("A")&&(Ci(be[d+"Foot"],Q2(n("A"+x,"T"+x),i.fwdC).multiply(Er[d+"Foot"])),be[d+"ToeBase"].quaternion.copy(Mr[d+"ToeBase"]),be[d+"ToeBase"].updateMatrixWorld(!0));let c=o.fija?new w(0,0,o.palma==="atras"?-1:1):$2(o,i),h=null,u=null;o.barra&&i.barC&&(h=Ke(be.Neck).add(new w().subVectors(i.barC,i.N).multiplyScalar(at)),o.rack?h=Ke(be.LeftArm).add(Ke(be.RightArm)).multiplyScalar(.5).add(i.fwdC.clone().multiplyScalar(ri.fwd)).add(i.up.clone().multiplyScalar(ri.up)):h.add(i.fwdC.clone().multiplyScalar(-.01*ci)),u=i.barAx.clone());let f={},p={},m={};for(let d of["L","R"]){let x=i["G"+d],y=i["W"+d];if(o.rack){let v=h.clone().add(u.clone().multiplyScalar(x.clone().sub(i.barC).dot(u)*at)),E=i.left.clone().multiplyScalar(d==="L"?1:-1),T=Ke(be[d==="L"?"LeftArm":"RightArm"]);v.add(E.clone().multiplyScalar(T.clone().sub(v).dot(E)+ri.ancho)),p[d]=i.fwdC.clone().negate().add(i.up.clone().multiplyScalar(ri.du)).normalize(),m[d]={P:v.clone(),ax:u.clone(),r:.014},f[d]=cu(v,p[d],c,ri.k,.014).add(i.fwdC.clone().multiplyScalar(ri.mf)).add(i.up.clone().multiplyScalar(ri.mu))}else if(h||o.fija){let v=h?h.clone().add(u.clone().multiplyScalar(x.clone().sub(i.barC).dot(u)*at)):x.clone().multiplyScalar(at).add(zn);p[d]=o.fija?new w(0,1,0):new w().subVectors(x,y).normalize();let E=xn.find(b=>b.t==="linea"&&Math.abs(b.a[1]-b.b[1])<1e-6),T=h?.014:E?E.r*at:.022;m[d]={P:v.clone(),ax:u?u.clone():new w(1,0,0),r:T},f[d]=cu(v,p[d],c,o.enPalma??.08,T)}else p[d]=new w().subVectors(x,y).normalize(),f[d]=null}if(o.apoyo.length){let d=new w,x=new w,y=0;for(let v of["L","R"])d.add(i["A"+v].clone().multiplyScalar(at)),x.add(Ke(be[v==="L"?"LeftFoot":"RightFoot"])),y++;Dt.position.copy(d.sub(x).divideScalar(y))}else{let d=new w;for(let[x,y]of[["Left","L"],["Right","R"]]){let v=Ke(be[x+"Arm"]),E=new w().subVectors(i["W"+y],i["S"+y]),T=Math.min(E.length()*at,(vr[x+"Arm"]+vr[x+"ForeArm"])*.97);d.add(f[y].clone().sub(v.add(E.normalize().multiplyScalar(T))))}Dt.position.copy(d.multiplyScalar(.5))}if(fu=f,Dt.updateMatrixWorld(!0),h&&o.apoyo.length){h.add(Dt.position);for(let d of["L","R"])f[d].add(Dt.position),m[d].P.add(Dt.position)}for(let[d,x]of[["Left","L"],["Right","R"]]){let y=Ke(be[d+"Arm"]),v=vr[d+"Arm"],E=vr[d+"ForeArm"],T=f[x]||y.clone().add(new w().subVectors(i["W"+x],i["S"+x]).multiplyScalar(at)),b,R,N,L;for(let V=0;V<(o.fija?2:1);V++){if(V===1){let xe=Math.max(-.45,Math.min(.45,L.x/Math.max(.3,L.y)*.6));p[x]=new w(0,1,0).addScaledVector(new w(1,0,0),xe).normalize(),T=f[x]=cu(m[x].P,p[x],c,o.enPalma??.08,m[x].r)}let k=T.clone().sub(y),Q=k.length();k.normalize(),Q=Math.min(Q,(v+E)*.999);let W;if(o.rack)W=i.fwdC.clone().add(i.up.clone().multiplyScalar(-ri.pd)).add(i.left.clone().multiplyScalar((x==="L"?1:-1)*ri.pl));else if(o.codo)W=i.left.clone().multiplyScalar((x==="L"?1:-1)*o.codo[0]).add(i.fwdC.clone().multiplyScalar(o.codo[1])).add(i.up.clone().multiplyScalar(-(o.codo[2]||0)));else{let xe=i["S"+x],Pe=new w().subVectors(i["E"+x],xe),j=new w().subVectors(i["W"+x],xe).normalize();W=Pe.sub(j.clone().multiplyScalar(Pe.dot(j)))}W.sub(k.clone().multiplyScalar(W.dot(k))),W.lengthSq()<1e-6&&W.copy(i.fwdC).negate(),W.normalize();let $=(v*v-E*E+Q*Q)/(2*Q),ee=Math.sqrt(Math.max(0,v*v-$*$));b=y.clone().add(k.clone().multiplyScalar($)).add(W.multiplyScalar(ee)),R=y.clone().add(k.clone().multiplyScalar(Q)),N=b.clone().sub(y).normalize(),L=R.clone().sub(b).normalize()}let D=hp(N,L,new w().crossVectors(N,i.fwdC)),U=new w().crossVectors(p[x],c);U.addScaledVector(L,-U.dot(L));let G=new w().crossVectors(U,L);d!=="Left"&&G.negate();let P=D;if(G.lengthSq()>1e-6){G.normalize();let V=D.clone().addScaledVector(L,-D.dot(L)).normalize(),k=Math.atan2(new w().crossVectors(V,G).dot(L),V.dot(G));P=V.applyAxisAngle(L,k*nx)}Dc(d+"Arm",[N,D]),Dc(d+"ForeArm",[L,P]);let z=p[x];Dc(d+"Hand",[z,d==="Left"?c:c.clone().negate()]),tx(d,z,c,o.agarre,m[x])}Dt.updateMatrixWorld(!0);let _=1/0;for(let d of["LeftToe_End","RightToe_End","LeftFoot","RightFoot","LeftHandMiddle1","RightHandMiddle1"])_=Math.min(_,Ke(be[d]).y);let g=.012*ci;o.colgado?Ls=Math.min(Ls,_):(Dt.position.y+=g-_,Dt.updateMatrixWorld(!0),h&&(h.y+=g-_),zn.copy(Dt.position)),h?(Ht.visible=!0,Ht.position.copy(h),Ht.quaternion.setFromUnitVectors(new w(1,0,0),u)):Ht.visible=!1,X2()}function Q2(i,e){let t=new w(i.x,0,i.z);return t.lengthSq()<1e-6&&t.set(e.x,0,e.z),t.lengthSq()<1e-6&&t.set(0,0,1),new nt().setFromUnitVectors(new w(0,0,1),t.normalize())}function Dc(i,e){e&&Ci(be[i],Bc(e[0],e[1]).multiply(Uc[i].clone().invert()).multiply(Er[i]))}var up=["Index","Middle","Ring","Pinky"];function cu(i,e,t,n,s){return t=t.clone().addScaledVector(e,-t.dot(e)).normalize(),i.clone().addScaledVector(e,-n).addScaledVector(t,-(s+nu(n)+.005))}var ex=[0,1.57,1.8,1.3];function tx(i,e,t,n,s){let r=new w().crossVectors(e,t).normalize(),a=new nt;for(let c of up)for(let h=1;h<=3;h++){let u=be[i+"Hand"+c+h];u&&u.quaternion.copy(Mr[i+"Hand"+c+h])}be[i+"Hand"].updateMatrixWorld(!0);for(let c of up)for(let h=1;h<=3;h++){let u=be[i+"Hand"+c+h];if(u){if(s&&n){iu(u,be[i+"Hand"+c+(h+1)],r,ex[h]*Math.min(1,n/1.35),s,Ci);continue}a.setFromAxisAngle(r,n*(h===1?.55:.75)),Ci(u,a.multiply(u.getWorldQuaternion(new nt)))}}for(let c=1;c<=3;c++){let h=be[i+"HandThumb"+c];h&&(h.quaternion.copy(Mr[i+"HandThumb"+c]),h.updateMatrixWorld(!0))}if(!n||!be[i+"HandThumb2"])return;let o=Ke(be[i+"HandThumb2"]).sub(Ke(be[i+"HandThumb1"])),l=Math.sign(new w().crossVectors(e,o).dot(t))||1;if(s){let c=[1,2,3].map(d=>i+"HandThumb"+d),h=be[i+"HandThumb1"],u=h.quaternion.clone(),f=null,p=-1/0,m=d=>{h.quaternion.copy(u);for(let x of[2,3])be[i+"HandThumb"+x].quaternion.copy(Mr[i+"HandThumb"+x]);h.updateMatrixWorld(!0),Ci(h,a.setFromAxisAngle(e,l*Fc.gira*n*d).multiply(h.getWorldQuaternion(new nt)));for(let x of[2,3]){let y=be[i+"HandThumb"+x],v=Ke(be[i+"HandThumb"+(x+1)]||y).sub(Ke(y)).normalize();iu(y,be[i+"HandThumb"+(x+1)],new w().crossVectors(v,t).normalize(),Fc.cierra*2*n,s,Ci)}return su(c,s,1,0)},_=bu+i+Math.round(gu*50),g=lu.get(_);if(g!==void 0&&m(g)>=0)return;for(let d of[1,.9,.8,.7,.6,.5,.4,.3,.2,.1,0,-.15,-.3,-.5,-.7,-.9,-1.1,-1.3,-1.5,-1.8,-2.1]){let x=m(d);if(x>=0){lu.set(_,d);return}x>p&&(p=x,f=d)}m(f),lu.set(_,f);return}a.setFromAxisAngle(e,l*Fc.gira*n),Ci(be[i+"HandThumb1"],a.multiply(be[i+"HandThumb1"].getWorldQuaternion(new nt)));for(let c of[2,3]){let h=be[i+"HandThumb"+c],u=Ke(be[i+"HandThumb"+(c+1)]||h).sub(Ke(h)).normalize(),f=new w().crossVectors(u,t).normalize();a.setFromAxisAngle(f,Fc.cierra*n),Ci(h,a.multiply(h.getWorldQuaternion(new nt)))}}var nx=.8,lu=new Map,Fc={gira:.7,cierra:.35},ri={fwd:.115,up:.11,ancho:.05,k:.075,mf:0,mu:0,du:.3,pd:0,pl:.5};function Ci(i,e){i.parent.getWorldQuaternion(rp),i.quaternion.copy(rp.invert().multiply(e)),i.updateMatrixWorld(!0)}var Kt="squat",Aa=0,As=!0,yr=new w,Mp=1,$e={yaw:0,pitch:.3,zoom:1},Rp=un(-8),Ep=un(82),_u=.35,vu=2.2;function Tr(){let i=_t[Kt].cam||ji[Kt].cam;return{yaw:un(i.yaw),pitch:un(Math.max(10,i.pitch)),zoom:1}}function ix(i){let e=new zt,t=new zt;wa=0,Ls=1/0;for(let r=0;r<1;r+=.05){bn(rn(i,oi(ai(r)),r),i);for(let a in be)e.expandByPoint(Ke(be[a]))}_t[i].colgado&&Ls<.02*ci&&(wa=.02*ci-Ls,e.translate(new w(0,wa,0))),e.expandByScalar(.07*ci),t.copy(e);let n=e.getCenter(new w);_t[i].barra&&t.expandByPoint(n.clone().setX(n.x-.75)).expandByPoint(n.clone().setX(n.x+.75)),bn(rn(i,0),i),Ji.updateMatrixWorld(!0);for(let r of xn){let a=new zt().setFromObject(r.mesh);a.min.x=Math.max(a.min.x,n.x-.75),a.max.x=Math.min(a.max.x,n.x+.75),a.min.y=Math.max(a.min.y,e.min.y-.1),t.union(a)}t.getCenter(yr),Mp=t.getSize(new w).length()/2;let s=Math.max(e.max.x-e.min.x,e.max.z-e.min.z)*1.25;ip.scale.set(s,s*.8,1),ip.position.set(n.x,.003,n.z),La.scale.setScalar(s*.5),La.position.set(n.x,.002,n.z)}function sx(){let i=Mp/Math.sin(un(hn.fov/2))*(hn.aspect<1?.97/Math.min(1,hn.aspect*1.2):.82)*$e.zoom;hn.position.set(yr.x+Math.sin($e.yaw)*Math.cos($e.pitch)*i,yr.y+Math.sin($e.pitch)*i,yr.z+Math.cos($e.yaw)*Math.cos($e.pitch)*i),hn.lookAt(yr)}var ai=i=>i<.45?i/.45:i<.55?1:1-(i-.55)/.45,oi=i=>i*i*(3-2*i);function Hc(){let i=Dn.getBoundingClientRect();$i.setSize(i.width,i.height,!1),hn.aspect=i.width/i.height,hn.updateProjectionMatrix(),Ii()}new ResizeObserver(Hc).observe(Dn);var Rr=0,pu=0;function rx(i){if(pu=0,window.__quieto)return;let e=Rr?Math.min(.05,(i-Rr)/1e3):0;Rr=i,As&&(Aa=(Aa+e)%Sr);let t=oi(ai(Aa/Sr));bn(rn(Kt,t,Aa/Sr),Kt),pp.uE.value=.12+.22*t,sx(),$i.render(vn,hn),As&&Ii()}function Ii(){!pu&&!document.hidden&&(pu=requestAnimationFrame(rx))}document.addEventListener("visibilitychange",()=>{Rr=0,Ii()});var Pi=new Map,Li=null,Zi=null,li=()=>Dn.classList.contains("pleno"),Ar=()=>Dn.classList.toggle("movida",Math.abs($e.yaw-Tr().yaw)>.02||Math.abs($e.pitch-Tr().pitch)>.02||Math.abs($e.zoom-1)>.02);function Tp(){let i=[...Pi.values()];Li=i.length>=2?li()?{dos:!0,dist:Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)||1,zoom:$e.zoom}:null:i.length===1?{dos:!1,x:i[0].x,y:i[0].y,yaw:$e.yaw,pitch:$e.pitch}:null}_n.addEventListener("pointerdown",i=>{if(Pi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Zi=Pi.size===1?{x:i.clientX,y:i.clientY,t:performance.now()}:null,Dn.classList.add("girando"),Tp(),li()||i.pointerType==="mouse")try{_n.setPointerCapture(i.pointerId)}catch{}});_n.addEventListener("pointermove",i=>{if(!Pi.has(i.pointerId)||(Pi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Zi&&Math.hypot(i.clientX-Zi.x,i.clientY-Zi.y)>10&&(Zi=null),!Li))return;let e=Dn.clientWidth||300,t=Dn.clientHeight||400;if(Li.dos){let n=[...Pi.values()],s=Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y)||1;$e.zoom=Math.min(vu,Math.max(_u,Li.zoom*Li.dist/s))}else $e.yaw=Li.yaw-(i.clientX-Li.x)/e*Math.PI*1.3,li()&&($e.pitch=Math.min(Ep,Math.max(Rp,Li.pitch+(i.clientY-Li.y)/t*Math.PI*.9)));Ar(),Ii()});var yu=i=>{Pi.has(i.pointerId)&&(Pi.delete(i.pointerId),i.type==="pointerup"&&Zi&&!li()&&performance.now()-Zi.t<500&&Su(),i.type!=="pointerup"&&(Zi=null),Tp(),Pi.size||Dn.classList.remove("girando"))};_n.addEventListener("pointerup",yu);_n.addEventListener("pointercancel",yu);_n.addEventListener("lostpointercapture",yu);_n.addEventListener("wheel",i=>{li()&&(i.preventDefault(),$e.zoom=Math.min(vu,Math.max(_u,$e.zoom*Math.exp(i.deltaY*.0015))),Ar(),Ii())},{passive:!1});for(let i of["gesturestart","gesturechange"])_n.addEventListener(i,e=>{li()&&e.preventDefault()});_n.addEventListener("keydown",i=>{let e=i.key,t=!0;e==="ArrowLeft"?$e.yaw+=.3:e==="ArrowRight"?$e.yaw-=.3:e==="Enter"||e===" "?li()||Su():li()?e==="ArrowUp"?$e.pitch=Math.min(Ep,$e.pitch+.2):e==="ArrowDown"?$e.pitch=Math.max(Rp,$e.pitch-.2):e==="+"||e==="="?$e.zoom=Math.max(_u,$e.zoom/1.15):e==="-"?$e.zoom=Math.min(vu,$e.zoom*1.15):e==="0"||e==="Home"?Object.assign($e,Tr()):t=!1:t=!1,t&&(i.preventDefault(),Ar(),Ii())});Rt("#recentrar").addEventListener("click",()=>{Object.assign($e,Tr()),Ar(),Ii()});function Su(){li()||(Dn.classList.add("pleno"),document.documentElement.classList.add("bloqueado"),_n.setAttribute("aria-roledescription","vista 360\xB0"),Rt("#abrir360").hidden=!0,Rt("#cerrar360").hidden=!1,history.pushState&&history.pushState({v360:1},""),Rt("#cerrar360").focus({preventScroll:!0}),Hc())}function Mu(i){if(!li())return;Dn.classList.remove("pleno"),document.documentElement.classList.remove("bloqueado"),Rt("#abrir360").hidden=!1,Rt("#cerrar360").hidden=!0;let e=Tr();$e.pitch=e.pitch,$e.zoom=1,Ar(),!i&&history.state&&history.state.v360&&history.back(),Hc(),_n.focus({preventScroll:!0})}Rt("#abrir360").addEventListener("click",Su);Rt("#cerrar360").addEventListener("click",()=>Mu(!1));addEventListener("popstate",()=>Mu(!0));addEventListener("keydown",i=>{i.key==="Escape"&&Mu(!1)});var ax={sentadilla:[0,1],banca:[2,3],dominadas:[4]},ox=i=>Jh.find(e=>e.vars.includes(i)),_r=i=>i.map(e=>Yh[e]).join(", ");function Nn(i){Kt=i,Aa=0;let e=_t[i],t=ox(i);document.querySelectorAll("[data-grupo]").forEach(a=>a.setAttribute("aria-pressed",a.dataset.grupo===t.id?"true":"false"));let n=Rt("#variantes");n.textContent="";for(let a of t.vars){let o=document.createElement("button");o.type="button",o.textContent=_t[a].corto,o.dataset.ej=a,o.setAttribute("aria-pressed",a===i?"true":"false"),o.addEventListener("click",()=>{a!==Kt&&Nn(a)}),n.append(o)}Rt("#titulo").textContent=e.n,Rt("#prin").textContent=_r(e.m.p),Rt("#secu").textContent=_r(e.m.s),Rt("#esta").textContent=_r(e.m.e);let s=Rt("#tecnica");s.textContent="";for(let[a,o]of e.tec){let l=document.createElement("dt"),c=document.createElement("dd");l.textContent=a,c.textContent=o,s.append(l,c)}Rt("#porque").textContent=e.por;let r=Rt("#fuentes");r.textContent="";for(let a of ax[t.id]){let o=document.createElement("li"),l=document.createElement("a");l.href=Zh[a][1],l.textContent=Zh[a][0],l.target="_blank",l.rel="noopener",o.append(l),r.append(o)}_n.setAttribute("aria-label",e.n+" en 3D. Trabajan sobre todo "+_r(e.m.p)+"; tambi\xE9n ayudan "+_r(e.m.s)+"; estabilizan "+_r(e.m.e)+"."),q2(i),mp(i),ix(i),Object.assign($e,Tr()),Ar(),history.replaceState&&history.replaceState(null,"","?ej="+i+(location.search.includes("dbg")?"&dbg":"")),Rr=0,Ii()}document.querySelectorAll("[data-grupo]").forEach(i=>i.addEventListener("click",()=>{let e=Jh.find(t=>t.id===i.dataset.grupo);e.vars.includes(Kt)||Nn(e.vars[0])}));var hu=Rt("#play");hu.addEventListener("click",()=>{As=!As,hu.setAttribute("aria-label",As?"Pausa":"Reproducir"),hu.dataset.on=As?"1":"0",Rr=0,Ii()});var cx=performance.now();G2().then(()=>{let i=new URLSearchParams(location.search).get("ej");Hc(),Nn(_t[i]?i:"squat"),Dn.classList.add("listo"),window.__listo=Math.round(performance.now()-cx)}).catch(i=>{console.error(i),Rt("#estado").textContent="No se pudo cargar el mu\xF1eco. Recarg\xE1 la p\xE1gina.",Dn.classList.add("error")});new URLSearchParams(location.search).has("dbg")&&(window.__dbg={foto(i,e,t,n,s,r,a){window.__quieto=!0,As=!1,Kt!==i&&Nn(i),bn(a==null?rn(i,e):rn(i,oi(ai(a)),a),i);let o=t?Ke(be[t]):yr.clone(),l=un(n),c=un(s);hn.position.set(o.x+Math.sin(l)*Math.cos(c)*r,o.y+Math.sin(c)*r,o.z+Math.cos(l)*Math.cos(c)*r),hn.lookAt(o),$i.render(vn,hn)},zona(i){mp(Kt,i||void 0)},reposo(i=0,e=0,t=3.2){window.__quieto=!0,Dt.position.set(0,0,0),Ht.visible=!1,Ji.visible=!1;for(let a in be)be[a].quaternion.copy(Mr[a]);Dt.updateMatrixWorld(!0);let n=new w(0,ci*.5,0),s=un(i),r=un(e);hn.position.set(n.x+Math.sin(s)*Math.cos(r)*t,n.y+Math.sin(r)*t,n.z+Math.cos(s)*Math.cos(r)*t),hn.lookAt(n),$i.render(vn,hn)},mano(i,e){bn(rn(i,e),i);let t=a=>a.toArray().map(o=>+o.toFixed(2)),n=Ke(be.LeftHand),s=Ke(be.LeftHandMiddle1).sub(n).normalize(),r=new w(0,-1,0).applyQuaternion(be.LeftHand.getWorldQuaternion(new nt).multiply(Er.LeftHand.clone().invert()));return{dedos:t(s),palma:t(r),muneca:t(n),barra:Ht.visible?t(Ht.position):null,codo:t(Ke(be.LeftForeArm)),hombro:t(Ke(be.LeftArm))}},choque(i,e=.05){window.__quieto=!0,Kt!==i&&Nn(i);let t=[],n=new w,s=new w,r=new w;for(let a=0;a<1;a+=e){bn(rn(i,oi(ai(a)),a),i),Dt.updateMatrixWorld(!0),Ji.updateMatrixWorld(!0);let o,l,c;if(Ht.visible){let p=new w(1,0,0).applyQuaternion(Ht.quaternion);o=Ht.position.clone().addScaledVector(p,-.78),l=Ht.position.clone().addScaledVector(p,.78),c=.014}else{let p=xn.find(m=>m.t==="linea"&&Math.abs(m.a[1]-m.b[1])<1e-6);if(!p)return"sin barra";o=vt(p.a).multiplyScalar(at).add(zn),l=vt(p.b).multiplyScalar(at).add(zn),c=p.r*at}r.subVectors(l,o);let h=r.lengthSq(),u=1/0,f="";for(let p of ws){let m=p.geometry.attributes.position,_=p.geometry.attributes.skinIndex,g=p.geometry.attributes.skinWeight;for(let d=0;d<m.count;d++){let x=0,y=0;for(let b=0;b<4;b++){let R=g.getComponent(d,b);R>x&&(x=R,y=_.getComponent(d,b))}let v=p.skeleton.bones[y].name.replace(/^mixamorig:?/,"");if(/Hand|ForeArm/.test(v))continue;n.fromBufferAttribute(m,d),p.applyBoneTransform(d,n),n.applyMatrix4(p.matrixWorld);let E=Math.max(0,Math.min(1,s.subVectors(n,o).dot(r)/h)),T=n.distanceTo(o.clone().addScaledVector(r,E))-c;T<u&&(u=T,f=v)}}t.push([+a.toFixed(2),+(u*100).toFixed(1),f])}return t},huesos(i,e,t){bn(rn(i,e),i);let n={};for(let s of t)n[s]=Ke(be[s]).toArray().map(r=>+r.toFixed(3));return n.eqOff=zn.toArray().map(s=>+s.toFixed(3)),n},agarre(i,e=.05){window.__quieto=!0,Kt!==i&&Nn(i);let t=[];for(let n=0;n<=1.0001;n+=e)bn(rn(i,n),i),t.push([+n.toFixed(2),...["Left","Right"].map((s,r)=>fu[r?"R":"L"]?+(Ke(be[s+"Hand"]).distanceTo(fu[r?"R":"L"])*100).toFixed(1):null)]);return t},manos(i,e=.05){window.__quieto=!0,Kt!==i&&Nn(i);let t=[],n=new w,s=new w,r=new w;for(let a=0;a<=1.0001;a+=e){bn(rn(i,a),i),Dt.updateMatrixWorld(!0),Ji.updateMatrixWorld(!0);let o,l,c;if(Ht.visible){let p=new w(1,0,0).applyQuaternion(Ht.quaternion);o=Ht.position.clone().addScaledVector(p,-.78),l=Ht.position.clone().addScaledVector(p,.78),c=.014}else{let p=xn.find(m=>m.t==="linea"&&Math.abs(m.a[1]-m.b[1])<1e-6);o=vt(p.a).multiplyScalar(at).add(zn),l=vt(p.b).multiplyScalar(at).add(zn),c=p.r*at}r.subVectors(l,o);let h=r.lengthSq(),u={palma:1/0,dedos:1/0,muneca:1/0},f={};for(let p of ws){let m=p.geometry.attributes.position,_=p.geometry.attributes.skinIndex,g=p.geometry.attributes.skinWeight;for(let d=0;d<m.count;d++){let x=0,y=0;for(let R=0;R<4;R++){let N=g.getComponent(d,R);N>x&&(x=N,y=_.getComponent(d,R))}let v=p.skeleton.bones[y].name.replace(/^mixamorig:?/,"").replace(/^(Left|Right)/,""),E=/Hand(Index|Middle|Ring|Pinky|Thumb)/.test(v)?"dedos":v==="Hand"?"palma":v==="ForeArm"?"muneca":null;if(!E)continue;n.fromBufferAttribute(m,d),p.applyBoneTransform(d,n),n.applyMatrix4(p.matrixWorld);let T=Math.max(0,Math.min(1,s.subVectors(n,o).dot(r)/h)),b=n.distanceTo(o.clone().addScaledVector(r,T))-c;b<u[E]&&(u[E]=b,f[E]=v)}}t.push([+a.toFixed(2),...["palma","dedos","muneca"].map(p=>+(u[p]*100).toFixed(1)),f.dedos])}return t},reglas(i,e=.05){var s;window.__quieto=!0,Kt!==i&&Nn(i);let t=[],n={};for(let r=0;r<1;r+=e/2){bn(rn(i,oi(ai(r)),r),i),Dt.updateMatrixWorld(!0),Ji.updateMatrixWorld(!0);let a=null;if(Ht.visible)a={P:Ht.position.clone(),ax:new w(1,0,0).applyQuaternion(Ht.quaternion),r:.014};else{let c=xn.find(h=>h.t==="linea"&&Math.abs(h.a[1]-h.b[1])<1e-6);c&&(a={P:vt(c.a).multiplyScalar(at).add(zn),ax:vt(c.b).sub(vt(c.a)).normalize(),r:c.r*at})}let{med:o,malo:l}=np(be,Er,_t[i],a,ws);for(let[c,h]of o){let u=n[s=c.replace(/^(Left|Right) /,"")]||(n[s]=[1/0,-1/0]);u[0]=Math.min(u[0],h),u[1]=Math.max(u[1],h)}for(let c of l)t.push([+r.toFixed(2),...c])}return{malos:t,rango:n}},balance(i,e=28){Kt!==i&&Nn(i);let t=xu(i),n=[];for(let s=0;s<e;s++){let r=Math.round(s*Vn/e);n.push([+(r/Vn).toFixed(3),+t.f[r].toFixed(3),+t.a[r].toFixed(1),+t.aObj[r].toFixed(1),+Pn.radToDeg(t.r[r]).toFixed(2),+Pn.radToDeg(t.rObj[r]).toFixed(2)])}return n},poseF(i,e){Kt!==i&&Nn(i);let t=rn(i,oi(ai(e)),e),n={};for(let s in t)n[s]=t[s].toArray().map(r=>+r.toFixed(2));return n.COM=Ta(t).toArray().map(s=>+s.toFixed(2)),n},com(i,e){Kt!==i&&Nn(i),bn(rn(i,oi(ai(e)),e),i);let t=yp(),n=vp().sub(t.P);return n.addScaledVector(t.ax,-n.dot(t.ax)),+(n.z*100).toFixed(1)},brazos(i,e){Kt!==i&&Nn(i),bn(rn(i,oi(ai(e)),e),i);let t=s=>s.toArray().map(r=>+(r*100).toFixed(1)),n={};for(let s of["LeftArm","LeftForeArm","LeftHand","RightArm","RightForeArm","RightHand","Spine2","Neck","Head","Hips"])n[s]=t(Ke(be[s]));return n},pose(i,e){let t=rn(i,e),n={};for(let s in t)n[s]=t[s].toArray().map(r=>+r.toFixed(2));return n},RACK:ri,COLG:_p,EJ:_t,vista:$e,eqLift:()=>wa,escala:()=>at});
