(()=>{var Ku=0,nh=1,ju=2;var Ea=1,Qu=2,_r=3,ms=0,Rn=1,Ze=2,Ni=0,yr=1,wa=2,ih=3,sh=4,td=5;var Ls=100,ed=101,nd=102,id=103,sd=104,rd=200,ad=201,od=202,ld=203,rh=204,ah=205,cd=206,hd=207,ud=208,dd=209,fd=210,pd=211,md=212,gd=213,xd=214,Ro=0,Co=1,Io=2,er=3,Po=4,Lo=5,Do=6,No=7,oh=0,_d=1,yd=2,Mi=0,lh=1,ch=2,hh=3,uh=4,Ta=5,dh=6,fh=7;var ph=300,gs=301,Ds=302,vr=303,fl=304,Aa=306,nr=1e3,Ti=1001,Uo=1002,fn=1003,vd=1004;var Ra=1005;var je=1006,pl=1007;var xs=1008;var On=1009,mh=1010,gh=1011,Mr=1012,ml=1013,Si=1014,Bn=1015,Kn=1016,gl=1017,xl=1018,Sr=1020,xh=35902,_h=35899,yh=1021,vh=1022,Cn=1023,Ri=1026,_s=1027,_l=1028,yl=1029,ys=1030,vl=1031;var Ml=1033,Ca=33776,Ia=33777,Pa=33778,La=33779,Sl=35840,bl=35841,El=35842,wl=35843,Tl=36196,Al=37492,Rl=37496,Cl=37488,Il=37489,Da=37490,Pl=37491,Ll=37808,Dl=37809,Nl=37810,Ul=37811,Fl=37812,Ol=37813,Bl=37814,zl=37815,kl=37816,Hl=37817,Vl=37818,Gl=37819,Wl=37820,Xl=37821,ql=36492,Yl=36494,Zl=36495,Jl=36283,$l=36284,Na=36285,Kl=36286;var ea=2300,Fo=2301,Eo=2302,Wc=2303,Xc=2400,qc=2401,Yc=2402;var Md=3200;var jl=0,Sd=1,ji="",dn="srgb",na="srgb-linear",ia="linear",Ue="srgb";var wo=7680;var bd=519,Ed=512,wd=513,Td=514,Ql=515,Ad=516,Rd=517,tc=518,Cd=519,Id=35044;var Mh="300 es",gi=2e3,ir=2001;function dp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pd(){let i=sr("canvas");return i.style.display="block",i}var fu={},rr=null;function Sh(...i){let t="THREE."+i.shift();rr?rr("log",t,...i):console.log(t,...i)}function Ld(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=Ld(i);let t="THREE."+i.shift();if(rr)rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=Ld(i);let t="THREE."+i.shift();if(rr)rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ws(...i){let t=i.join(" ");t in fu||(fu[t]=!0,oe(...i))}function Dd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nd={[Ro]:Co,[Io]:Do,[Po]:No,[er]:Lo,[Co]:Ro,[Do]:Io,[No]:Po,[Lo]:er},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var To=Math.PI/180,Oo=180/Math.PI;function br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function pp(i,t){return(i%t+t)%t}function xc(i,t,e){return(1-e)*i+e*t}function Wr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var vt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==m){let g=l*u+c*d+h*m+f*v;g<0&&(u=-u,d=-d,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);p=Math.sin(p*_)/b,o=Math.sin(o*_)/b,l=l*p+u*o,c=c*p+d*o,h=h*p+m*o,f=f*p+v*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+m*o,f=f*p+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new z,pu=new ln,_e=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],_=s[1],b=s[4],y=s[7],S=s[2],M=s[5],A=s[8];return r[0]=a*v+o*_+l*S,r[3]=a*g+o*b+l*M,r[6]=a*p+o*y+l*A,r[1]=c*v+h*_+f*S,r[4]=c*g+h*b+f*M,r[7]=c*p+h*y+f*A,r[2]=u*v+d*_+m*S,r[5]=u*g+d*b+m*M,r[8]=u*p+d*y+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(t,e)),this}rotate(t){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yc=new _e,mu=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){let i={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ue&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ue&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ws("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ws("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[na]:{primaries:t,whitePoint:n,transfer:ia,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var Re=mp();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,Bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zs===void 0&&(zs=sr("canvas")),zs.width=t.width,zs.height=t.height;let s=zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gp=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vc(s[a].image)):r.push(vc(s[a]))}else r=vc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var xp=0,Mc=new z,pn=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=je,a=xs,o=Cn,l=On,c=i.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=br(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=ph;pn.DEFAULT_ANISOTROPY=1;var Ve=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(d+1)/2,S=(p+1)/2,M=(h+u)/4,A=(f+v)/4,x=(m+g)/4;return b>y&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=A/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=x/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=A/r,s=x/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zo=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new pn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends zo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sa=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ce=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,v,g)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),a=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_p,t,yp)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),es.crossVectors(n,Wn),es.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),es.crossVectors(n,Wn)),es.normalize(),$a.crossVectors(Wn,es),s[0]=es.x,s[4]=$a.x,s[8]=Wn.x,s[1]=es.y,s[5]=$a.y,s[9]=Wn.y,s[2]=es.z,s[6]=$a.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],b=n[7],y=n[11],S=n[15],M=s[0],A=s[4],x=s[8],T=s[12],R=s[1],P=s[5],N=s[9],F=s[13],C=s[2],L=s[6],G=s[10],Y=s[14],ot=s[3],H=s[7],K=s[11],j=s[15];return r[0]=a*M+o*R+l*C+c*ot,r[4]=a*A+o*P+l*L+c*H,r[8]=a*x+o*N+l*G+c*K,r[12]=a*T+o*F+l*Y+c*j,r[1]=h*M+f*R+u*C+d*ot,r[5]=h*A+f*P+u*L+d*H,r[9]=h*x+f*N+u*G+d*K,r[13]=h*T+f*F+u*Y+d*j,r[2]=m*M+v*R+g*C+p*ot,r[6]=m*A+v*P+g*L+p*H,r[10]=m*x+v*N+g*G+p*K,r[14]=m*T+v*F+g*Y+p*j,r[3]=_*M+b*R+y*C+S*ot,r[7]=_*A+b*P+y*L+S*H,r[11]=_*x+b*N+y*G+S*K,r[15]=_*T+b*F+y*Y+S*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15],_=l*d-c*u,b=o*d-c*f,y=o*u-l*f,S=a*d-c*h,M=a*u-l*h,A=a*f-o*h;return e*(v*_-g*b+p*y)-n*(m*_-g*S+p*M)+s*(m*b-v*S+p*A)-r*(m*y-v*M+g*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],_=e*o-n*a,b=e*l-s*a,y=e*c-r*a,S=n*l-s*o,M=n*c-r*o,A=s*c-r*l,x=h*v-f*m,T=h*g-u*m,R=h*p-d*m,P=f*g-u*v,N=f*p-d*v,F=u*p-d*g,C=_*F-b*N+y*P+S*R-M*T+A*x;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return t[0]=(o*F-l*N+c*P)*L,t[1]=(s*N-n*F-r*P)*L,t[2]=(v*A-g*M+p*S)*L,t[3]=(u*M-f*A-d*S)*L,t[4]=(l*R-a*F-c*T)*L,t[5]=(e*F-s*R+r*T)*L,t[6]=(g*y-m*A-p*b)*L,t[7]=(h*A-u*y+d*b)*L,t[8]=(a*N-o*R+c*x)*L,t[9]=(n*R-e*N-r*x)*L,t[10]=(m*M-v*y+p*_)*L,t[11]=(f*y-h*M-d*_)*L,t[12]=(o*T-a*P-l*x)*L,t[13]=(e*P-n*T+s*x)*L,t[14]=(v*b-m*S-g*_)*L,t[15]=(h*S-f*b+u*_)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,v=a*h,g=a*f,p=o*f,_=l*c,b=l*h,y=l*f,S=n.x,M=n.y,A=n.z;return s[0]=(1-(v+p))*S,s[1]=(d+y)*S,s[2]=(m-b)*S,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(u+p))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(m+b)*A,s[9]=(g-_)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/o,f=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,e.setFromRotationMatrix(di),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=gi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===gi)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ir)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=gi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===gi)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===ir)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ks=new z,di=new Ce,_p=new z(0,0,0),yp=new z(1,1,1),es=new z,$a=new z,Wn=new z,xu=new Ce,_u=new ln,qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _u.setFromEuler(this),this.setFromQuaternion(_u,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vp=0,yu=new z,Hs=new ln,Hi=new Ce,Ka=new z,Xr=new z,Mp=new z,Sp=new ln,vu=new z(1,0,0),Mu=new z(0,1,0),Su=new z(0,0,1),bu={type:"added"},bp={type:"removed"},Vs={type:"childadded",child:null},Sc={type:"childremoved",child:null},Fn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new qn,n=new ln,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new _e}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(vu,t)}rotateY(t){return this.rotateOnAxis(Mu,t)}rotateZ(t){return this.rotateOnAxis(Su,t)}translateOnAxis(t,e){return yu.copy(t).applyQuaternion(this.quaternion),this.position.add(yu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vu,t)}translateY(t){return this.translateOnAxis(Mu,t)}translateZ(t){return this.translateOnAxis(Su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Xr,Ka,this.up):Hi.lookAt(Ka,Xr,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Hi),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bp),Sc.child=t,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,Mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Fn.DEFAULT_UP=new z(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ie=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ep={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ep)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},ja={h:0,s:0,l:0};function bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Re.workingColorSpace){if(t=pp(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bc(a,r,t+1/3),this.g=bc(a,r,t),this.b=bc(a,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=Ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return Re.workingToColorSpace(En.copy(this),t),Math.round(Se(En.r*255,0,255))*65536+Math.round(Se(En.g*255,0,255))*256+Math.round(Se(En.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=dn){Re.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(ja);let n=xc(ns.h,ja.h,e),s=xc(ns.s,ja.s,e),r=xc(ns.l,ja.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new xe;xe.NAMES=Ud;var Ts=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fi=new z,Vi=new z,Ec=new z,Gi=new z,Gs=new z,Ws=new z,Eu=new z,wc=new z,Tc=new z,Ac=new z,Rc=new Ve,Cc=new Ve,Ic=new Ve,qi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fi.subVectors(s,e),Vi.subVectors(n,e),Ec.subVectors(t,e);let a=fi.dot(fi),o=fi.dot(Vi),l=fi.dot(Ec),c=Vi.dot(Vi),h=Vi.dot(Ec),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Rc.setScalar(0),Cc.setScalar(0),Ic.setScalar(0),Rc.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Ic.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Rc,r.x),a.addScaledVector(Cc,r.y),a.addScaledVector(Ic,r.z),a}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),Vi.subVectors(t,e),fi.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),fi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,n),Ws.subVectors(r,n),wc.subVectors(t,n);let l=Gs.dot(wc),c=Ws.dot(wc);if(l<=0&&c<=0)return e.copy(n);Tc.subVectors(t,s);let h=Gs.dot(Tc),f=Ws.dot(Tc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Gs,a);Ac.subVectors(t,r);let d=Gs.dot(Ac),m=Ws.dot(Ac);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ws,o);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return Eu.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(Eu,o);let p=1/(g+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(Gs,a).addScaledVector(Ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(t.matrixWorld),this.union(Qa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),to.subVectors(this.max,qr),Xs.subVectors(t.a,qr),qs.subVectors(t.b,qr),Ys.subVectors(t.c,qr),is.subVectors(qs,Xs),ss.subVectors(Ys,qs),Ms.subVectors(Xs,Ys);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ms.z,Ms.y,is.z,0,-is.x,ss.z,0,-ss.x,Ms.z,0,-Ms.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ms.y,Ms.x,0];return!Pc(e,Xs,qs,Ys,to)||(e=[1,0,0,0,1,0,0,0,1],!Pc(e,Xs,qs,Ys,to))?!1:(eo.crossVectors(is,ss),e=[eo.x,eo.y,eo.z],Pc(e,Xs,qs,Ys,to))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new z,new z,new z,new z,new z,new z,new z,new z],pi=new z,Qa=new ri,Xs=new z,qs=new z,Ys=new z,is=new z,ss=new z,Ms=new z,qr=new z,to=new z,eo=new z,Ss=new z;function Pc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yi=wp();function wp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Tp(i){Math.abs(i)>65504&&oe("DataUtils.toHalfFloat(): Value out of range."),i=Se(i,-65504,65504),Yi.floatView[0]=i;let t=Yi.uint32View[0],e=t>>23&511;return Yi.baseTable[e]+((t&8388607)>>Yi.shiftTable[e])}function Ap(i){let t=i>>10;return Yi.uint32View[0]=Yi.mantissaTable[Yi.offsetTable[t]+(i&1023)]+Yi.exponentTable[t],Yi.floatView[0]}var ra=class{static toHalfFloat(t){return Tp(t)}static fromHalfFloat(t){return Ap(t)}},an=new z,no=new vt,Rp=0,yn=class extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Id,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Nn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Nn(e,this.array),n=Nn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Nn(e,this.array),n=Nn(n,this.array),s=Nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Nn(e,this.array),n=Nn(n,this.array),s=Nn(s,this.array),r=Nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var aa=class extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var oa=class extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cp=new ri,Yr=new z,Lc=new z,Ji=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(Lc)),this.expandByPoint(Yr.copy(t.center).sub(Lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ip=0,si=new Ce,Dc=new Fn,Zs=new z,Xn=new ri,Zr=new ri,un=new z,Ee=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dp(t)?oa:aa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return Dc.lookAt(t),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Xn.min,Zr.min),Xn.expandByPoint(un),un.addVectors(Xn.max,Zr.max),Xn.expandByPoint(un)):(Xn.expandByPoint(Zr.min),Xn.expandByPoint(Zr.max))}Xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(t,c),un.add(Zs)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new z,l[x]=new z;let c=new z,h=new z,f=new z,u=new vt,d=new vt,m=new vt,v=new z,g=new z;function p(x,T,R){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,R),u.fromBufferAttribute(r,x),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,R),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(P),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),o[x].add(v),o[T].add(v),o[R].add(v),l[x].add(g),l[T].add(g),l[R].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let x=0,T=_.length;x<T;++x){let R=_[x],P=R.start,N=R.count;for(let F=P,C=P+N;F<C;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new z,y=new z,S=new z,M=new z;function A(x){S.fromBufferAttribute(s,x),M.copy(S);let T=o[x];b.copy(T),b.sub(S.multiplyScalar(S.dot(T))).normalize(),y.crossVectors(M,T);let P=y.dot(l[x])<0?-1:1;a.setXYZW(x,b.x,b.y,b.z,P)}for(let x=0,T=_.length;x<T;++x){let R=_[x],P=R.start,N=R.count;for(let F=P,C=P+N;F<C;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new yn(u,h,f)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nc=new z,Pp=new z,Lp=new _e,mi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nc.subVectors(n,e).cross(Pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Nc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lp.getNormalMatrix(t),s=this.coplanarPoint(Nc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dp=0,$i=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=br(),this.name="",this.type="Material",this.blending=yr,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=ah,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xi=new z,Uc=new z,io=new z,so=new z,cr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uc.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),so.copy(this.origin).sub(Uc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(io),o=so.dot(this.direction),l=-so.dot(io),c=so.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uc).addScaledVector(io,u),d}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,p=n.x-a.x,_=n.y-a.y,b=n.z-a.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(h),A,x,T,R,P,N,F,C,L,G,Y,ot;if(y>=S&&y>=M?(T=l,N=f,L=m,ot=p,l>=0?(A=c,x=h,R=u,P=d,F=v,C=g,G=_,Y=b):(A=h,x=c,R=d,P=u,F=g,C=v,G=b,Y=_)):S>=M?(T=c,N=u,L=v,ot=_,c>=0?(A=h,x=l,R=d,P=f,F=g,C=m,G=b,Y=p):(A=l,x=h,R=f,P=d,F=m,C=g,G=p,Y=b)):(T=h,N=d,L=g,ot=b,h>=0?(A=l,x=c,R=f,P=u,F=m,C=v,G=p,Y=_):(A=c,x=l,R=u,P=f,F=v,C=m,G=_,Y=p)),T===0)return null;let H=A/T,K=x/T,j=1/T,W=R-H*N,ct=P-K*N,At=F-H*L,wt=C-K*L,_t=G-H*ot,U=Y-K*ot,D=_t*wt-U*At,X=W*U-ct*_t,Q=At*ct-wt*W;if(s){if(D<0||X<0||Q<0)return null}else if((D<0||X<0||Q<0)&&(D>0||X>0||Q>0))return null;let lt=D+X+Q;if(lt===0)return null;let pt=j*(D*N+X*L+Q*ot);return(lt>0?pt<0:pt>0)?null:this.at(pt/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wu=new Ce,bs=new cr,ro=new Ji,Tu=new z,ao=new z,oo=new z,lo=new z,Fc=new z,co=new z,Au=new z,ho=new z,me=class extends Fn{constructor(t=new Ee,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Fc.fromBufferAttribute(f,t),a?co.addScaledVector(Fc,h):co.addScaledVector(Fc.sub(e),h))}e.add(co)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(ro.containsPoint(bs.origin)===!1&&(bs.intersectSphere(ro,Tu)===null||bs.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(wu.copy(r).invert(),bs.copy(t.ray).applyMatrix4(wu),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,S=b;y<S;y+=3){let M=o.getX(y),A=o.getX(y+1),x=o.getX(y+2);s=uo(this,p,t,n,c,h,f,M,A,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);s=uo(this,a,t,n,c,h,f,_,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,S=b;y<S;y+=3){let M=y,A=y+1,x=y+2;s=uo(this,p,t,n,c,h,f,M,A,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=g,b=g+1,y=g+2;s=uo(this,a,t,n,c,h,f,_,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Np(i,t,e,n,s,r,a,o){let l;if(t.side===Rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ms,o),l===null)return null;ho.copy(o),ho.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ho);return c<e.near||c>e.far?null:{distance:c,point:ho.clone(),object:i}}function uo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ao),i.getVertexPosition(l,oo),i.getVertexPosition(c,lo);let h=Np(i,t,e,n,ao,oo,lo,Au);if(h){let f=new z;qi.getBarycoord(Au,ao,oo,lo,f),s&&(h.uv=qi.getInterpolatedAttribute(s,o,l,c,f,new vt)),r&&(h.uv1=qi.getInterpolatedAttribute(r,o,l,c,f,new vt)),a&&(h.normal=qi.getInterpolatedAttribute(a,o,l,c,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};qi.getNormal(ao,oo,lo,u.normal),h.face=u,h.barycoord=f}return h}var as=class extends pn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=fn,h=fn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hr=class extends yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new Ce,Ru=new Ce,fo=[],Cu=new ri,Up=new Ce,Jr=new me,$r=new Ji,xi=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Up)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Cu.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(Cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),$r.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),t.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),Ru.multiplyMatrices(n,Js),Jr.matrixWorld=Ru,Jr.raycast(t,fo);for(let a=0,o=fo.length;a<o;a++){let l=fo[a];l.instanceId=r,l.object=this,e.push(l)}fo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new as(new Float32Array(s*this.count),s,this.count,_l,Bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Es=new Ji,Fp=new vt(.5,.5),po=new z,ur=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],_=r[12],b=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-a,d-h,p-m,S-_).normalize(),s[1].setComponents(c+a,d+h,p+m,S+_).normalize(),s[2].setComponents(c+o,d+f,p+v,S+b).normalize(),s[3].setComponents(c-o,d-f,p-v,S-b).normalize(),n)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,d-u,p-g,S-y).normalize();else if(s[4].setComponents(c-l,d-u,p-g,S-y).normalize(),e===gi)s[5].setComponents(c+l,d+u,p+g,S+y).normalize();else if(e===ir)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=Fp.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(po.x=s.normal.x>0?t.max.x:t.min.x,po.y=s.normal.y>0?t.max.y:t.min.y,po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var os=class extends $i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ho=new z,Vo=new z,Iu=new Ce,Kr=new cr,mo=new Ji,Oc=new z,Pu=new z,dr=class extends Fn{constructor(t=new Ee,e=new os){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ho.fromBufferAttribute(e,s-1),Vo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ho.distanceTo(Vo);t.setAttribute("lineDistance",new te(n,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),mo.radius+=r,t.ray.intersectsSphere(mo)===!1)return;Iu.copy(s).invert(),Kr.copy(t.ray).applyMatrix4(Iu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){let p=h.getX(v),_=h.getX(v+1),b=go(this,t,Kr,l,p,_,v);b&&e.push(b)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(d),p=go(this,t,Kr,l,v,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){let p=go(this,t,Kr,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=go(this,t,Kr,l,m-1,d,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function go(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ho.fromBufferAttribute(o,s),Vo.fromBufferAttribute(o,r),e.distanceSqToSegment(Ho,Vo,Oc,Pu)>n)return;Oc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Oc);if(!(c<t.near||c>t.far))return{distance:c,point:Pu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Lu=new z,Du=new z,Ii=class extends dr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Lu.fromBufferAttribute(e,s),Du.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lu.distanceTo(Du);t.setAttribute("lineDistance",new te(n,1))}else oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var la=class extends pn{constructor(t=[],e=gs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ca=class extends pn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends pn{constructor(t,e,n=Si,s,r,a,o=fn,l=fn,c,h=Ri,f=1){if(h!==Ri&&h!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Go=class extends ls{constructor(t,e=Si,n=gs,s,r,a=fn,o=fn,l,c=Ri){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_i=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2));function m(v,g,p,_,b,y,S,M,A,x,T){let R=y/A,P=S/x,N=y/2,F=S/2,C=M/2,L=A+1,G=x+1,Y=0,ot=0,H=new z;for(let K=0;K<G;K++){let j=K*P-F;for(let W=0;W<L;W++){let ct=W*R-N;H[v]=ct*_,H[g]=j*b,H[p]=C,c.push(H.x,H.y,H.z),H[v]=0,H[g]=0,H[p]=M>0?1:-1,h.push(H.x,H.y,H.z),f.push(W/A),f.push(1-K/x),Y+=1}}for(let K=0;K<x;K++)for(let j=0;j<A;j++){let W=u+j+L*K,ct=u+j+L*(K+1),At=u+(j+1)+L*(K+1),wt=u+(j+1)+L*K;l.push(W,ct,wt),l.push(ct,At,wt),ot+=6}o.addGroup(d,ot,T),d+=ot,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cs=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ki=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,v=[],g=n/2,p=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(d,2));function _(){let y=new z,S=new z,M=0,A=(e-t)/n;for(let x=0;x<=r;x++){let T=[],R=x/r,P=R*(e-t)+t;for(let N=0;N<=s;N++){let F=N/s,C=F*l+o,L=Math.sin(C),G=Math.cos(C);S.x=P*L,S.y=-R*n+g,S.z=P*G,f.push(S.x,S.y,S.z),y.set(L,A,G).normalize(),u.push(y.x,y.y,y.z),d.push(F,1-R),T.push(m++)}v.push(T)}for(let x=0;x<s;x++)for(let T=0;T<r;T++){let R=v[T][x],P=v[T+1][x],N=v[T+1][x+1],F=v[T][x+1];(t>0||T!==0)&&(h.push(R,P,F),M+=3),(e>0||T!==r-1)&&(h.push(P,N,F),M+=3)}c.addGroup(p,M,0),p+=M}function b(y){let S=m,M=new vt,A=new z,x=0,T=y===!0?t:e,R=y===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*R,0),u.push(0,R,0),d.push(.5,.5),m++;let P=m;for(let N=0;N<=s;N++){let C=N/s*l+o,L=Math.cos(C),G=Math.sin(C);A.x=T*G,A.y=g*R,A.z=T*L,f.push(A.x,A.y,A.z),u.push(0,R,0),M.x=L*.5+.5,M.y=G*.5*R+.5,d.push(M.x,M.y),m++}for(let N=0;N<s;N++){let F=S+N,C=P+N;y===!0?h.push(C,C+1,F):h.push(C+1,C,F),x+=3}c.addGroup(p,x,y===!0?1:2),p+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wo=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new z,y=new z,S=new z;for(let M=0;M<e.length;M+=3)d(e[M+0],b),d(e[M+1],y),d(e[M+2],S),l(b,y,S,_)}function l(_,b,y,S){let M=S+1,A=[];for(let x=0;x<=M;x++){A[x]=[];let T=_.clone().lerp(y,x/M),R=b.clone().lerp(y,x/M),P=M-x;for(let N=0;N<=P;N++)N===0&&x===M?A[x][N]=T:A[x][N]=T.clone().lerp(R,N/P)}for(let x=0;x<M;x++)for(let T=0;T<2*(M-x)-1;T++){let R=Math.floor(T/2);T%2===0?(u(A[x][R+1]),u(A[x+1][R]),u(A[x][R])):(u(A[x][R+1]),u(A[x+1][R+1]),u(A[x+1][R]))}}function c(_){let b=new z;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let _=new z;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=g(_)/2/Math.PI+.5,S=p(_)/Math.PI+.5;a.push(y,1-S)}m(),f()}function f(){for(let _=0;_<a.length;_+=6){let b=a[_+0],y=a[_+2],S=a[_+4],M=Math.max(b,y,S),A=Math.min(b,y,S);M>.9&&A<.1&&(b<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,b){let y=_*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function m(){let _=new z,b=new z,y=new z,S=new z,M=new vt,A=new vt,x=new vt;for(let T=0,R=0;T<r.length;T+=9,R+=6){_.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),M.set(a[R+0],a[R+1]),A.set(a[R+2],a[R+3]),x.set(a[R+4],a[R+5]),S.copy(_).add(b).add(y).divideScalar(3);let P=g(S);v(M,R+0,_,P),v(A,R+2,b,P),v(x,R+4,y,P)}}function v(_,b,y,S){S<0&&_.x===1&&(a[b]=_.x-1),y.x===0&&y.z===0&&(a[b]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var xo=new z,_o=new z,Bc=new z,yo=new qi,As=class extends Ee{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(To*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u={},d=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:g,c:p}=yo;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),yo.getNormal(Bc),f[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let b=(_+1)%3,y=f[_],S=f[b],M=yo[h[_]],A=yo[h[b]],x=`${y}_${S}`,T=`${S}_${y}`;T in u&&u[T]?(Bc.dot(u[T].normal)<=r&&(d.push(M.x,M.y,M.z),d.push(A.x,A.y,A.z)),u[T]=null):x in u||(u[x]={index0:c[_],index1:c[b],normal:Bc.clone()})}}for(let m in u)if(u[m]){let{index0:v,index1:g}=u[m];xo.fromBufferAttribute(o,v),_o.fromBufferAttribute(o,g),d.push(xo.x,xo.y,xo.z),d.push(_o.x,_o.y,_o.z)}this.setAttribute("position",new te(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new Ce;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fr=class extends Zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xo=class extends fr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Nu=new z,Uu=new z,zc=new bh,kc=new bh,Hc=new bh,Pi=class extends Zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Uu.subVectors(s[0],s[1]).add(s[0]),c=Uu);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Nu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),zc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,v,g),kc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,v,g),Hc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),kc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Hc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(zc.calc(l),kc.calc(l),Hc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Op(i,t){let e=1-i;return e*e*t}function Bp(i,t){return 2*(1-i)*i*t}function zp(i,t){return i*i*t}function Qr(i,t,e,n){return Op(i,t)+Bp(i,e)+zp(i,n)}function kp(i,t){let e=1-i;return e*e*e*t}function Hp(i,t){let e=1-i;return 3*e*e*i*t}function Vp(i,t){return 3*(1-i)*i*i*t}function Gp(i,t){return i*i*i*t}function ta(i,t,e,n,s){return kp(i,t)+Hp(i,e)+Vp(i,n)+Gp(i,s)}var ua=class extends Zn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(t,s.x,r.x,a.x,o.x),ta(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qo=class extends Zn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(t,s.x,r.x,a.x,o.x),ta(t,s.y,r.y,a.y,o.y),ta(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends Zn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends Zn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Zn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends Zn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y),Qr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rs=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Fu(o,l.x,c.x,h.x,f.x),Fu(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Zc=Object.freeze({__proto__:null,ArcCurve:Xo,CatmullRomCurve3:Pi,CubicBezierCurve:ua,CubicBezierCurve3:qo,EllipseCurve:fr,LineCurve:da,LineCurve3:Yo,QuadraticBezierCurve:fa,QuadraticBezierCurve3:Zo,SplineCurve:Rs}),Jo=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zc[s.type]().fromJSON(s))}return this}},pa=class extends Jo{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new da(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fa(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ua(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Rs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new fr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ai=class extends pa{constructor(t){super(t),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new pa().fromJSON(s))}return this}};function Wp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Fd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Jp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],m=i[u+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ma(r,a,e,o,l,c,0),a}function Fd(i,t,e,n,s){let r;if(s===am(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ou(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ou(a/n|0,i[a],i[a+1],r);return r&&pr(r,r.next)&&(xa(r),r=r.next),r}function Cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ma(i,t,e,n,s,r,a){if(!i)return;!a&&r&&tm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?qp(i,n,s,r):Xp(i)){t.push(l.i,i.i,c.i),xa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Yp(Cs(i),t),ma(i,t,e,n,s,r,2)):a===2&&Zp(i,t,e,n,s,r):ma(Cs(i),t,e,n,s,r,1);break}}}function Xp(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&jr(s,o,r,l,a,c,m.x,m.y)&&Xe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),m=Math.min(h,f,u),v=Math.max(o,l,c),g=Math.max(h,f,u),p=Jc(d,m,t,e,n),_=Jc(v,g,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=p&&y&&y.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&jr(o,h,l,f,c,u,b.x,b.y)&&Xe(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&jr(o,h,l,f,c,u,y.x,y.y)&&Xe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&jr(o,h,l,f,c,u,b.x,b.y)&&Xe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&jr(o,h,l,f,c,u,y.x,y.y)&&Xe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Yp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!pr(n,s)&&Bd(n,e,e.next,s)&&ga(n,s)&&ga(s,n)&&(t.push(n.i,e.i,s.i),xa(e),xa(e.next),e=i=s),e=e.next}while(e!==i);return Cs(e)}function Zp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&im(a,o)){let l=zd(a,o);a=Cs(a,a.next),l=Cs(l,l.next),ma(a,t,e,n,s,r,0),ma(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Jp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Fd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(nm(c))}s.sort($p);for(let r=0;r<s.length;r++)e=Kp(s[r],e);return e}function $p(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Kp(i,t){let e=jp(i,t);if(!e)return t;let n=zd(e,i);return Cs(n,n.next),Cs(e,e.next)}function jp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(pr(i,e))return e;do{if(pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Od(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ga(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Qp(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Qp(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function tm(i,t,e,n){let s=i;do s.z===0&&(s.z=Jc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,em(s)}function em(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Jc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function nm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Od(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function jr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Od(i,t,e,n,s,r,a,o)}function im(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!sm(i,t)&&(ga(i,t)&&ga(t,i)&&rm(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||pr(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pr(i,t){return i.x===t.x&&i.y===t.y}function Bd(i,t,e,n){let s=Mo(Xe(i,t,e)),r=Mo(Xe(i,t,n)),a=Mo(Xe(e,n,i)),o=Mo(Xe(e,n,t));return!!(s!==r&&a!==o||s===0&&vo(i,e,t)||r===0&&vo(i,n,t)||a===0&&vo(e,i,n)||o===0&&vo(e,t,n))}function vo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Mo(i){return i>0?1:i<0?-1:0}function sm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ga(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function rm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zd(i,t){let e=$c(i.i,i.x,i.y),n=$c(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ou(i,t,e,n){let s=$c(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $c(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function am(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Kc=class{static triangulate(t,e,n=2){return Wp(t,e,n)}},Ai=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bu(t),zu(n,t);let a=t.length;e.forEach(Bu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,zu(n,e[l]);let o=Kc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Li=class i extends Ee{constructor(t=new ai([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:om,b,y=!1,S,M,A,x;if(p){b=p.getSpacedPoints(h),y=!0,u=!1;let Z=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(h,Z),M=new z,A=new z,x=new z}u||(g=0,d=0,m=0,v=0);let T=o.extractPoints(c),R=T.shape,P=T.holes;if(!Ai.isClockWise(R)){R=R.reverse();for(let Z=0,st=P.length;Z<st;Z++){let ut=P[Z];Ai.isClockWise(ut)&&(P[Z]=ut.reverse())}}function F(Z){let ut=10000000000000001e-36,mt=Z[0];for(let yt=1;yt<=Z.length;yt++){let Vt=yt%Z.length,Ut=Z[Vt],$t=Ut.x-mt.x,Qt=Ut.y-mt.y,B=$t*$t+Qt*Qt,ue=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(mt.x),Math.abs(mt.y)),Zt=ut*ue*ue;if(B<=Zt){Z.splice(Vt,1),yt--;continue}mt=Ut}}F(R),P.forEach(F);let C=P.length,L=R;for(let Z=0;Z<C;Z++){let st=P[Z];R=R.concat(st)}function G(Z,st,ut){return st||he("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(st,ut)}let Y=R.length;function ot(Z,st,ut){let mt,yt,Vt,Ut=Z.x-st.x,$t=Z.y-st.y,Qt=ut.x-Z.x,B=ut.y-Z.y,ue=Ut*Ut+$t*$t,Zt=Ut*B-$t*Qt;if(Math.abs(Zt)>Number.EPSILON){let I=Math.sqrt(ue),E=Math.sqrt(Qt*Qt+B*B),V=st.x-$t/I,J=st.y+Ut/I,at=ut.x-B/E,bt=ut.y+Qt/E,Et=((at-V)*B-(bt-J)*Qt)/(Ut*B-$t*Qt);mt=V+Ut*Et-Z.x,yt=J+$t*Et-Z.y;let ht=mt*mt+yt*yt;if(ht<=2)return new vt(mt,yt);Vt=Math.sqrt(ht/2)}else{let I=!1;Ut>Number.EPSILON?Qt>Number.EPSILON&&(I=!0):Ut<-Number.EPSILON?Qt<-Number.EPSILON&&(I=!0):Math.sign($t)===Math.sign(B)&&(I=!0),I?(mt=-$t,yt=Ut,Vt=Math.sqrt(ue)):(mt=Ut,yt=$t,Vt=Math.sqrt(ue/2))}return new vt(mt/Vt,yt/Vt)}let H=[];for(let Z=0,st=L.length,ut=st-1,mt=Z+1;Z<st;Z++,ut++,mt++)ut===st&&(ut=0),mt===st&&(mt=0),H[Z]=ot(L[Z],L[ut],L[mt]);let K=[],j,W=H.concat();for(let Z=0,st=C;Z<st;Z++){let ut=P[Z];j=[];for(let mt=0,yt=ut.length,Vt=yt-1,Ut=mt+1;mt<yt;mt++,Vt++,Ut++)Vt===yt&&(Vt=0),Ut===yt&&(Ut=0),j[mt]=ot(ut[mt],ut[Vt],ut[Ut]);K.push(j),W=W.concat(j)}let ct;if(g===0)ct=Ai.triangulateShape(L,P);else{let Z=[],st=[];for(let ut=0;ut<g;ut++){let mt=ut/g,yt=d*Math.cos(mt*Math.PI/2),Vt=m*Math.sin(mt*Math.PI/2)+v;for(let Ut=0,$t=L.length;Ut<$t;Ut++){let Qt=G(L[Ut],H[Ut],Vt);X(Qt.x,Qt.y,-yt),mt===0&&Z.push(Qt)}for(let Ut=0,$t=C;Ut<$t;Ut++){let Qt=P[Ut];j=K[Ut];let B=[];for(let ue=0,Zt=Qt.length;ue<Zt;ue++){let I=G(Qt[ue],j[ue],Vt);X(I.x,I.y,-yt),mt===0&&B.push(I)}mt===0&&st.push(B)}}ct=Ai.triangulateShape(Z,st)}let At=ct.length,wt=m+v;for(let Z=0;Z<Y;Z++){let st=u?G(R[Z],W[Z],wt):R[Z];y?(A.copy(S.normals[0]).multiplyScalar(st.x),M.copy(S.binormals[0]).multiplyScalar(st.y),x.copy(b[0]).add(A).add(M),X(x.x,x.y,x.z)):X(st.x,st.y,0)}for(let Z=1;Z<=h;Z++)for(let st=0;st<Y;st++){let ut=u?G(R[st],W[st],wt):R[st];y?(A.copy(S.normals[Z]).multiplyScalar(ut.x),M.copy(S.binormals[Z]).multiplyScalar(ut.y),x.copy(b[Z]).add(A).add(M),X(x.x,x.y,x.z)):X(ut.x,ut.y,f/h*Z)}for(let Z=g-1;Z>=0;Z--){let st=Z/g,ut=d*Math.cos(st*Math.PI/2),mt=m*Math.sin(st*Math.PI/2)+v;for(let yt=0,Vt=L.length;yt<Vt;yt++){let Ut=G(L[yt],H[yt],mt);X(Ut.x,Ut.y,f+ut)}for(let yt=0,Vt=P.length;yt<Vt;yt++){let Ut=P[yt];j=K[yt];for(let $t=0,Qt=Ut.length;$t<Qt;$t++){let B=G(Ut[$t],j[$t],mt);y?X(B.x,B.y+b[h-1].y,b[h-1].x+ut):X(B.x,B.y,f+ut)}}}_t(),U();function _t(){let Z=s.length/3;if(u){let st=0,ut=Y*st;for(let mt=0;mt<At;mt++){let yt=ct[mt];Q(yt[2]+ut,yt[1]+ut,yt[0]+ut)}st=h+g*2,ut=Y*st;for(let mt=0;mt<At;mt++){let yt=ct[mt];Q(yt[0]+ut,yt[1]+ut,yt[2]+ut)}}else{for(let st=0;st<At;st++){let ut=ct[st];Q(ut[2],ut[1],ut[0])}for(let st=0;st<At;st++){let ut=ct[st];Q(ut[0]+Y*h,ut[1]+Y*h,ut[2]+Y*h)}}n.addGroup(Z,s.length/3-Z,0)}function U(){let Z=s.length/3,st=0;D(L,st),st+=L.length;for(let ut=0,mt=P.length;ut<mt;ut++){let yt=P[ut];D(yt,st),st+=yt.length}n.addGroup(Z,s.length/3-Z,1)}function D(Z,st){let ut=Z.length;for(;--ut>=0;){let mt=ut,yt=ut-1;yt<0&&(yt=Z.length-1);for(let Vt=0,Ut=h+g*2;Vt<Ut;Vt++){let $t=Y*Vt,Qt=Y*(Vt+1),B=st+mt+$t,ue=st+yt+$t,Zt=st+yt+Qt,I=st+mt+Qt;lt(B,ue,Zt,I)}}}function X(Z,st,ut){l.push(Z),l.push(st),l.push(ut)}function Q(Z,st,ut){pt(Z),pt(st),pt(ut);let mt=s.length/3,yt=_.generateTopUV(n,s,mt-3,mt-2,mt-1);gt(yt[0]),gt(yt[1]),gt(yt[2])}function lt(Z,st,ut,mt){pt(Z),pt(st),pt(mt),pt(st),pt(ut),pt(mt);let yt=s.length/3,Vt=_.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);gt(Vt[0]),gt(Vt[1]),gt(Vt[3]),gt(Vt[1]),gt(Vt[2]),gt(Vt[3])}function pt(Z){s.push(l[Z*3+0]),s.push(l[Z*3+1]),s.push(l[Z*3+2])}function gt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return lm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zc[s.type]().fromJSON(s)),new i(n,t.options)}},om={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-f),new vt(u,1-m),new vt(v,1-p)]:[new vt(o,1-l),new vt(h,1-f),new vt(d,1-m),new vt(g,1-p)]}};function lm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Is=class i extends Wo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},yi=class i extends Ee{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Se(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new z,u=new vt,d=new z,m=new z,v=new z,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=e;_++){let b=n+_*h*s,y=Math.sin(b),S=Math.cos(b);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*S,a.push(f.x,f.y,f.z),u.x=_/e,u.y=M/(t.length-1),o.push(u.x,u.y);let A=l[3*M+0]*y,x=l[3*M+1],T=l[3*M+0]*S;c.push(A,x,T)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let y=b+_*t.length,S=y,M=y+t.length,A=y+t.length+1,x=y+1;r.push(S,M,x),r.push(A,x,M)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Jn=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let _=p*u-a;for(let b=0;b<c;b++){let y=b*f-r;m.push(y,-_,0),v.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let b=_+c*p,y=_+c*(p+1),S=_+1+c*(p+1),M=_+1+c*p;d.push(b,y,M),d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},hs=class i extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new z,m=new vt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let v=0;v<s;v++){let g=v*(n+1);for(let p=0;p<n;p++){let _=p+g,b=_,y=_+n+1,S=_+n+2,M=_+1;o.push(b,y,M),o.push(y,S,M)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},us=class i extends Ee{constructor(t=new ai([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(a,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,m=u.holes;Ai.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];Ai.isClockWise(_)===!0&&(m[g]=_.reverse())}let v=Ai.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];d=d.concat(_)}for(let g=0,p=d.length;g<p;g++){let _=d[g];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,p=v.length;g<p;g++){let _=v[g],b=_[0]+f,y=_[1]+f,S=_[2]+f;n.push(b,y,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return cm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function cm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var qe=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new z,u=new z,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let _=[],b=p/n,y=a+b*o,S=t*Math.cos(y),M=Math.sqrt(t*t-S*S),A=0;p===0&&a===0?A=.5/e:p===n&&l===Math.PI&&(A=-.5/e);for(let x=0;x<=e;x++){let T=x/e,R=s+T*r;f.x=-M*Math.cos(R),f.y=S,f.z=M*Math.sin(R),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(T+A,1-b),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let b=h[p][_+1],y=h[p][_],S=h[p+1][_],M=h[p+1][_+1];(p!==0||a>0)&&d.push(b,y,M),(p!==n-1||l<Math.PI)&&d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Di=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new z,d=new z,m=new z;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let p=0;p<=s;p++){let _=p/s*r;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(p/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let p=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,b=(s+1)*(v-1)+g,y=(s+1)*v+g;l.push(p,_,y),l.push(_,b,y)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var _a=class extends Ee{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new z,r=new z;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],u=f.start,d=f.count;for(let m=u,v=u+d;m<v;m+=3)for(let g=0;g<3;g++){let p=o.getX(m+g),_=o.getX(m+(g+1)%3);s.fromBufferAttribute(a,p),r.fromBufferAttribute(a,_),ku(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,f=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,f),ku(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new te(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function ku(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hu(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var kd={clone:Ns,merge:wn},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$o=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mr=class extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vi=class extends mr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ko=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jo=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qc:r=t,o=2*e-n;break;case Yc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qc:a=t,l=2*n-e;break;case Yc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,b=(-1-d)*g+(1.5+d)*v+.5*m,y=d*g-d*v;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+_*a[c+S]+b*a[l+S]+y*a[f+S];return r}},tl=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},el=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends ds{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],p=d*u+m*2,_=f[p],b=f[p+1],y=t*u+m*2,S=h[y],M=h[y+1],A=pm(n,e,_,S,s);r[m]=Hd(A,v,b,M,g)}return r}};function Hd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function pm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Hd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=fm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Vc(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case Fo:e=this.InterpolantFactoryMethodLinear;break;case Eo:e=this.InterpolantFactoryMethodSmooth;break;case Wc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Vc(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){he("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){he("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&fp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){he("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let v=e[f+m];if(v!==e[u+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Vc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Fo;var fs=class extends $n{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ea;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="color";var sl=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="number";var rl=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},ya=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends $n{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ea;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="vector";var Ao={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Gu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Gu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ol=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vd=new ol,gr=class{constructor(t){this.manager=t!==void 0?t:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=new WeakMap,ll=class extends gr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ao.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Ks.get(a);f===void 0&&(f=[],Ks.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=sr("img");function l(){h(),e&&e(this);let f=Ks.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ks.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Ao.remove(`image:${t}`);let u=Ks.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}Ks.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ao.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var va=class extends gr{constructor(t){super(t)}load(t,e,n,s){let r=new pn,a=new ll(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},cl=class extends Fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Gc=new Ce,Wu=new z,Xu=new z,hl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wu),Xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},So=new z,bo=new ln,wi=new z,Ma=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(So,bo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(So,bo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new z,qu=new vt,Yu=new vt,on=class extends Ma{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,qu,Yu),e.subVectors(Yu,qu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(To*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var jc=class extends hl{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},xr=class extends cl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ps=class extends Ma{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var js=-90,Qs=1,ul=class extends Fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(js,Qs,t,e);s.layers=this.layers,this.add(s);let r=new on(js,Qs,t,e);r.layers=this.layers,this.add(r);let a=new on(js,Qs,t,e);a.layers=this.layers,this.add(a);let o=new on(js,Qs,t,e);o.layers=this.layers,this.add(o);let l=new on(js,Qs,t,e);l.layers=this.layers,this.add(l);let c=new on(js,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},dl=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var wh="\\[\\]\\.:\\/",mm=new RegExp("["+wh+"]","g"),Th="[^"+wh+"]",gm="[^"+wh.replace("\\.","")+"]",xm=/((?:WC+[\/:])*)/.source.replace("WC",Th),_m=/(WCOD+)?/.source.replace("WCOD",gm),ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),Mm=new RegExp("^"+xm+_m+ym+vm+"$"),Sm=["material","materials","bones","map"],Qc=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mm,"")}static parseTrackName(t){let e=Mm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;he("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Qc;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O1=new Float32Array(1);var Zu=new Ce,Sa=class{constructor(t,e,n=0,s=1/0){this.ray=new cr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):he("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zu),this}intersectObject(t,e=!0,n=[]){return th(t,this,n,e),n.sort(Ju),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)th(t[s],this,n,e);return n.sort(Ju),n}};function Ju(i,t){return i.distance-t.distance}function th(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)th(r[a],t,e,!0)}}var eh=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},$u=new vt,ba=class{constructor(t=new vt(1/0,1/0),e=new vt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$u.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$u).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};function Ah(i,t,e,n){let s=bm(n);switch(e){case yh:return i*t;case _l:return i*t/s.components*s.byteLength;case yl:return i*t/s.components*s.byteLength;case ys:return i*t*2/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case vh:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case Ml:return i*t*4/s.components*s.byteLength;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:case wl:return Math.max(i,16)*Math.max(t,8)/4;case Sl:case El:return Math.max(i,8)*Math.max(t,8)/2;case Tl:case Al:case Cl:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rl:case Da:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ql:case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Na:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bm(i){switch(i){case On:case mh:return{byteLength:1,components:1};case Mr:case gh:case Kn:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case Si:case ml:case Bn:return{byteLength:4,components:1};case xh:case _h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function uf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Im(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,Bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zm=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#ifdef USE_BUMPMAP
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,t0=`#define PI 3.141592653589793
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
} // validated`,e0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,n0=`vec3 transformedNormal = objectNormal;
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
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,b0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,C0=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,I0=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,Z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
}`,Bg=`#if DEPTH_PACKING == 3200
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
}`,zg=`#define DISTANCE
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
}`,kg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Jg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,Kg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,tx=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,ex=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,lx=`uniform vec3 color;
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
}`,cx=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Pm,alphahash_pars_fragment:Lm,alphamap_fragment:Dm,alphamap_pars_fragment:Nm,alphatest_fragment:Um,alphatest_pars_fragment:Fm,aomap_fragment:Om,aomap_pars_fragment:Bm,batching_pars_vertex:zm,batching_vertex:km,begin_vertex:Hm,beginnormal_vertex:Vm,bsdfs:Gm,iridescence_fragment:Wm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:Jm,color_fragment:$m,color_pars_fragment:Km,color_pars_vertex:jm,color_vertex:Qm,common:t0,cube_uv_reflection_fragment:e0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:a0,colorspace_fragment:o0,colorspace_pars_fragment:l0,envmap_fragment:c0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:b0,envmap_vertex:f0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:x0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:y0,lights_lambert_fragment:v0,lights_lambert_pars_fragment:M0,lights_pars_begin:S0,lights_toon_fragment:E0,lights_toon_pars_fragment:w0,lights_phong_fragment:T0,lights_phong_pars_fragment:A0,lights_physical_fragment:R0,lights_physical_pars_fragment:C0,lights_fragment_begin:I0,lights_fragment_maps:P0,lights_fragment_end:L0,lightprobes_pars_fragment:D0,logdepthbuf_fragment:N0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:O0,map_fragment:B0,map_pars_fragment:z0,map_particle_fragment:k0,map_particle_pars_fragment:H0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:G0,morphinstance_vertex:W0,morphcolor_vertex:X0,morphnormal_vertex:q0,morphtarget_pars_vertex:Y0,morphtarget_vertex:Z0,normal_fragment_begin:J0,normal_fragment_maps:$0,normal_pars_fragment:K0,normal_pars_vertex:j0,normal_vertex:Q0,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:ag,premultiplied_alpha_fragment:og,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:xg,skinning_pars_vertex:_g,skinning_vertex:yg,skinnormal_vertex:vg,specularmap_fragment:Mg,specularmap_pars_fragment:Sg,tonemapping_fragment:bg,tonemapping_pars_fragment:Eg,transmission_fragment:wg,transmission_pars_fragment:Tg,uv_pars_fragment:Ag,uv_pars_vertex:Rg,uv_vertex:Cg,worldpos_vertex:Ig,background_vert:Pg,background_frag:Lg,backgroundCube_vert:Dg,backgroundCube_frag:Ng,cube_vert:Ug,cube_frag:Fg,depth_vert:Og,depth_frag:Bg,distance_vert:zg,distance_frag:kg,equirect_vert:Hg,equirect_frag:Vg,linedashed_vert:Gg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Yg,meshlambert_frag:Zg,meshmatcap_vert:Jg,meshmatcap_frag:$g,meshnormal_vert:Kg,meshnormal_frag:jg,meshphong_vert:Qg,meshphong_frag:tx,meshphysical_vert:ex,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ax,shadow_vert:ox,shadow_frag:lx,sprite_vert:cx,sprite_frag:hx},Ht={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Fi={basic:{uniforms:wn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:wn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:wn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:wn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:wn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new xe(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:wn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:wn([Ht.points,Ht.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:wn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:wn([Ht.common,Ht.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:wn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:wn([Ht.sprite,Ht.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:wn([Ht.common,Ht.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:wn([Ht.lights,Ht.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Fi.physical={uniforms:wn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var ec={r:0,b:0,g:0},ux=new Ce,df=new _e;df.set(-1,0,0,0,1,0,0,0,1);function dx(i,t,e,n,s,r){let a=new xe(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let y=_.backgroundBlurriness>0;b=t.get(b,y)}return b}function m(_){let b=!1,y=d(_);y===null?g(a,o):y&&y.isColor&&(g(y,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,b){let y=d(b);y&&(y.isCubeTexture||y.mapping===Aa)?(c===void 0&&(c=new me(new _i(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Ns(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(df),c.material.toneMapped=Re.getTransfer(y.colorSpace)!==Ue,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new me(new Jn(2,2),new Ye({name:"BackgroundMaterial",uniforms:Ns(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Re.getTransfer(y.colorSpace)!==Ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,b){_.getRGB(ec,Eh(i)),e.buffers.color.setClear(ec.r,ec.g,ec.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:m,addToRenderList:v,dispose:p}}function fx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,N,F,C,L){let G=!1,Y=f(P,C,F,N);r!==Y&&(r=Y,c(r.object)),G=d(P,C,F,L),G&&m(P,C,F,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(P,N,F,C),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,N,F,C){let L=C.wireframe===!0,G=n[N.id];G===void 0&&(G={},n[N.id]=G);let Y=P.isInstancedMesh===!0?P.id:0,ot=G[Y];ot===void 0&&(ot={},G[Y]=ot);let H=ot[F.id];H===void 0&&(H={},ot[F.id]=H);let K=H[L];return K===void 0&&(K=u(l()),H[L]=K),K}function u(P){let N=[],F=[],C=[];for(let L=0;L<e;L++)N[L]=0,F[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:C,object:P,attributes:{},index:null}}function d(P,N,F,C){let L=r.attributes,G=N.attributes,Y=0,ot=F.getAttributes();for(let H in ot)if(ot[H].location>=0){let j=L[H],W=G[H];if(W===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),j===void 0||j.attribute!==W||W&&j.data!==W.data)return!0;Y++}return r.attributesNum!==Y||r.index!==C}function m(P,N,F,C){let L={},G=N.attributes,Y=0,ot=F.getAttributes();for(let H in ot)if(ot[H].location>=0){let j=G[H];j===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(j=P.instanceColor));let W={};W.attribute=j,j&&j.data&&(W.data=j.data),L[H]=W,Y++}r.attributes=L,r.attributesNum=Y,r.index=C}function v(){let P=r.newAttributes;for(let N=0,F=P.length;N<F;N++)P[N]=0}function g(P){p(P,0)}function p(P,N){let F=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;F[P]=1,C[P]===0&&(i.enableVertexAttribArray(P),C[P]=1),L[P]!==N&&(i.vertexAttribDivisor(P,N),L[P]=N)}function _(){let P=r.newAttributes,N=r.enabledAttributes;for(let F=0,C=N.length;F<C;F++)N[F]!==P[F]&&(i.disableVertexAttribArray(F),N[F]=0)}function b(P,N,F,C,L,G,Y){Y===!0?i.vertexAttribIPointer(P,N,F,L,G):i.vertexAttribPointer(P,N,F,C,L,G)}function y(P,N,F,C){v();let L=C.attributes,G=F.getAttributes(),Y=N.defaultAttributeValues;for(let ot in G){let H=G[ot];if(H.location>=0){let K=L[ot];if(K===void 0&&(ot==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),ot==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let j=K.normalized,W=K.itemSize,ct=t.get(K);if(ct===void 0)continue;let At=ct.buffer,wt=ct.type,_t=ct.bytesPerElement,U=wt===i.INT||wt===i.UNSIGNED_INT||K.gpuType===ml;if(K.isInterleavedBufferAttribute){let D=K.data,X=D.stride,Q=K.offset;if(D.isInstancedInterleavedBuffer){for(let lt=0;lt<H.locationSize;lt++)p(H.location+lt,D.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let lt=0;lt<H.locationSize;lt++)g(H.location+lt);i.bindBuffer(i.ARRAY_BUFFER,At);for(let lt=0;lt<H.locationSize;lt++)b(H.location+lt,W/H.locationSize,wt,j,X*_t,(Q+W/H.locationSize*lt)*_t,U)}else{if(K.isInstancedBufferAttribute){for(let D=0;D<H.locationSize;D++)p(H.location+D,K.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let D=0;D<H.locationSize;D++)g(H.location+D);i.bindBuffer(i.ARRAY_BUFFER,At);for(let D=0;D<H.locationSize;D++)b(H.location+D,W/H.locationSize,wt,j,W*_t,W/H.locationSize*D*_t,U)}}else if(Y!==void 0){let j=Y[ot];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(H.location,j);break;case 3:i.vertexAttrib3fv(H.location,j);break;case 4:i.vertexAttrib4fv(H.location,j);break;default:i.vertexAttrib1fv(H.location,j)}}}}_()}function S(){T();for(let P in n){let N=n[P];for(let F in N){let C=N[F];for(let L in C){let G=C[L];for(let Y in G)h(G[Y].object),delete G[Y];delete C[L]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let F in N){let C=N[F];for(let L in C){let G=C[L];for(let Y in G)h(G[Y].object),delete G[Y];delete C[L]}}delete n[P.id]}function A(P){for(let N in n){let F=n[N];for(let C in F){let L=F[C];if(L[P.id]===void 0)continue;let G=L[P.id];for(let Y in G)h(G[Y].object),delete G[Y];delete L[P.id]}}}function x(P){for(let N in n){let F=n[N],C=P.isInstancedMesh===!0?P.id:0,L=F[C];if(L!==void 0){for(let G in L){let Y=L[G];for(let ot in Y)h(Y[ot].object),delete Y[ot];delete L[G]}delete F[C],Object.keys(F).length===0&&delete n[N]}}}function T(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function px(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Cn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let x=A===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==On&&A!==Bn&&!x&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:S,samples:M}}function gx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mi,o=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,b=_*4,y=p.clippingState||null;l.value=y,y=h(m,u,b,d);for(let S=0;S!==b;++S)y[S]=e[S];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=d;b!==v;++b,y+=4)a.copy(f[b]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var wr=4,xx=6,_x=20,yx=256,Ua=new Ps,Gd=new xe,Rh=null,Ch=0,Ih=0,Ph=!1,vx=new z,Us=new z,Ar=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=vx}=r;Rh=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Rh,Ch,Ih),this._renderer.xr.enabled=Ph,t.scissorTest=!1,Er(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rh=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:Kn,format:Cn,colorSpace:na,depthBuffer:!1},s=Wd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wd(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Mx(r)),this._blurMaterial=bx(r,t,e),this._ggxMaterial=Sx(r,t,e)}return s}_compileMaterial(t){let e=new me(new Ee,t);this._renderer.compile(e,Ua)}_sceneToCubeUV(t,e,n,s,r){let l=new on(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Gd),f.toneMapping=Mi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new me(new _i,new Yn({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,g=v.material,p=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,p=!0):(g.color.copy(Gd),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let S=this._cubeSize;Er(s,y*S,b>2?S:0,S,S),f.setRenderTarget(s),p&&f.render(v,l),f.render(t,l)}f.toneMapping=d,f.autoClear=u,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===gs||t.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Er(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ua)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=c*1.25,d=f*u,{_lodMax:m}=this,v=this._sizeLods[n],g=3*v*(n>m-wr?n-m+wr:0),p=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=m-e,Er(r,g,p,3*v,2*v),s.setRenderTarget(r),s.render(o,Ua),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,Er(t,g,p,3*v,2*v),s.setRenderTarget(t),s.render(o,Ua)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],f=3*h*(s>this._lodMax-wr?s-this._lodMax+wr:0),u=4*(this._cubeSize-h);Er(e,f,u,3*h,2*h),a.setRenderTarget(e),a.render(l,Ua)}};function Mx(i){let t=[],e=[],n=i,s=i-wr+1+xx;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,d=3,m=new Float32Array(d*u*f),v=new Float32Array(d*u*f);for(let p=0;p<f;p++){let _=p%3*2/3-1,b=p>2?0:-1,y=[_,b,0,_+2/3,b,0,_+2/3,b+1,0,_,b,0,_+2/3,b+1,0,_,b+1,0];m.set(y,d*u*p);for(let S=0;S<u;S++){let M=h[S*2]*2-1,A=h[S*2+1]*2-1;p===0?Us.set(1,A,M):p===1?Us.set(-M,1,-A):p===2?Us.set(-M,A,1):p===3?Us.set(-1,A,-M):p===4?Us.set(-M,-1,A):Us.set(M,A,-1),Us.toArray(v,(p*u+S)*d)}}let g=new Ee;g.setAttribute("position",new yn(m,d)),g.setAttribute("outputDirection",new yn(v,d)),e.push(new me(g,null)),n>wr&&n--}return{lodMeshes:e,sizeLods:t}}function Wd(i,t,e){let n=new Un(i,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Er(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sx(i,t,e){return new Ye({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:yx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:rc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function bx(i,t,e){return new Ye({name:"SphericalGaussianBlur",defines:{SAMPLES:_x,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:rc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Xd(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rc(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function qd(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function rc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ic=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _i(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Ni});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===xs&&(e.minFilter=je),new ul(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function Ex(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===vr||d===fl)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new ic(m.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let d=u.mapping,m=d===vr||d===fl,v=d===gs||d===Ds;if(m||v){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ar(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Ar(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===vr?u.mapping=gs:d===fl&&(u.mapping=Ds),u}function l(u){let d=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function wx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ws("WebGLRenderer: "+n+" extension not supported."),s}}}function Tx(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,m=f.attributes.position,v=0;if(m===void 0)return;if(d!==null){let _=d.array;v=d.version;for(let b=0,y=_.length;b<y;b+=3){let S=_[b+0],M=_[b+1],A=_[b+2];u.push(S,M,M,A,A,S)}}else{let _=m.array;v=m.version;for(let b=0,y=_.length/3-1;b<y;b+=3){let S=b+0,M=b+1,A=b+2;u.push(S,M,M,A,A,S)}}let g=new(m.count>=65535?oa:aa)(u,1);g.version=v;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Ax(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Rx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:he("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cx(i,t,e){let n=new WeakMap,s=new Ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let T=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let y=o.attributes.position.count*b,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*S*4*f),A=new sa(M,y,S,f);A.type=Bn,A.needsUpdate=!0;let x=b*4;for(let R=0;R<f;R++){let P=g[R],N=p[R],F=_[R],C=y*S*4*R;for(let L=0;L<P.count;L++){let G=L*x;d===!0&&(s.fromBufferAttribute(P,L),M[C+G+0]=s.x,M[C+G+1]=s.y,M[C+G+2]=s.z,M[C+G+3]=0),m===!0&&(s.fromBufferAttribute(N,L),M[C+G+4]=s.x,M[C+G+5]=s.y,M[C+G+6]=s.z,M[C+G+7]=0),v===!0&&(s.fromBufferAttribute(F,L),M[C+G+8]=s.x,M[C+G+9]=s.y,M[C+G+10]=s.z,M[C+G+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new vt(y,S)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ix(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Px={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[uh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[Ta]:"CUSTOM_TONE_MAPPING"};function Lx(i,t,e,n,s,r){let a=new Un(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Ee;c.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new te([0,2,0,0,2,0],2));let h=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new me(c,h),u=new Ps(-1,1,1,-1,0,1),d=null,m=null,v=!1,g,p=null,_=[],b=!1;this.setSize=function(y,S){a.setSize(y,S),o!==null&&o.setSize(y,S),l!==null&&l.setSize(y,S);for(let M=0;M<_.length;M++){let A=_[M];A.setSize&&A.setSize(y,S)}},this.setEffects=function(y){_=y,b=_.length>0&&_[0].isRenderPass===!0;let S=a.width,M=a.height;_.length>0&&o===null&&(o=new Un(S,M,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Un(S,M,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<_.length;A++){let x=_[A];x.setSize&&x.setSize(S,M)}},this.begin=function(y,S){if(v||y.toneMapping===Mi&&_.length===0)return!1;if(p=S,S!==null){let M=S.width,A=S.height;(a.width!==M||a.height!==A)&&this.setSize(M,A)}return b===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Mi,!0},this.hasRenderPass=function(){return b},this.end=function(y,S){y.toneMapping=g,v=!0;let M=a,A=o;for(let x=0;x<_.length;x++){let T=_[x];T.enabled!==!1&&(T.render(y,A,M,S),T.needsSwap!==!1&&(M=A,A=A===o?l:o))}if(d!==y.outputColorSpace||m!==y.toneMapping){d=y.outputColorSpace,m=y.toneMapping,h.defines={},Re.getTransfer(d)===Ue&&(h.defines.SRGB_TRANSFER="");let x=Px[m];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,y.setRenderTarget(p),y.render(f,u),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var ff=new pn,Nh=new ls(1,1),pf=new sa,mf=new ko,gf=new la,Yd=[],Zd=[],Jd=new Float32Array(16),$d=new Float32Array(9),Kd=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yd[s];if(r===void 0&&(r=new Float32Array(s),Yd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ac(i,t){let e=Zd[t];e===void 0&&(e=new Int32Array(t),Zd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function Ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Kd.set(n),i.uniformMatrix2fv(this.addr,!1,Kd),hn(e,n)}}function Bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;$d.set(n),i.uniformMatrix3fv(this.addr,!1,$d),hn(e,n)}}function zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Jd.set(n),i.uniformMatrix4fv(this.addr,!1,Jd),hn(e,n)}}function kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function Wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function Zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nh.compareFunction=e.isReversedDepthBuffer()?tc:Ql,r=Nh):r=ff,e.setTexture2D(t||r,s)}function Jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mf,s)}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gf,s)}function Kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pf,s)}function jx(i){switch(i){case 5126:return Dx;case 35664:return Nx;case 35665:return Ux;case 35666:return Fx;case 35674:return Ox;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Hx;case 35668:case 35672:return Vx;case 35669:case 35673:return Gx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Kx}}function Qx(i,t){i.uniform1fv(this.addr,t)}function t_(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function e_(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function n_(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function i_(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function s_(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function r_(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function a_(i,t){i.uniform1iv(this.addr,t)}function o_(i,t){i.uniform2iv(this.addr,t)}function l_(i,t){i.uniform3iv(this.addr,t)}function c_(i,t){i.uniform4iv(this.addr,t)}function h_(i,t){i.uniform1uiv(this.addr,t)}function u_(i,t){i.uniform2uiv(this.addr,t)}function d_(i,t){i.uniform3uiv(this.addr,t)}function f_(i,t){i.uniform4uiv(this.addr,t)}function p_(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nh:a=ff;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function m_(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mf,r[a])}function g_(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||gf,r[a])}function x_(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pf,r[a])}function __(i){switch(i){case 5126:return Qx;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}var Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jx(e.type)}},Fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=__(e.type)}},Oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function jd(i,t){i.seq.push(t),i.map[t.id]=t}function y_(i,t,e){let n=i.name,s=n.length;for(Lh.lastIndex=0;;){let r=Lh.exec(n),a=Lh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jd(e,c===void 0?new Uh(o,i,t):new Fh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Oh(o),jd(e,f)),e=f}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);y_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var v_=37297,M_=0;function S_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var tf=new _e;function b_(i){Re._getMatrix(tf,Re.workingColorSpace,i);let t=`mat3( ${tf.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(i)){case ia:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ef(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+S_(i.getShaderSource(t),o)}else return r}function E_(i,t){let e=b_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var w_={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[uh]:"ACESFilmic",[dh]:"AgX",[fh]:"Neutral",[Ta]:"Custom"};function T_(i,t){let e=w_[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new z;function A_(){Re.getLuminanceCoefficients(nc);let i=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function C_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function I_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Oa(i){return i!==""}function nf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(i){return i.replace(P_,D_)}var L_=new Map;function D_(i,t){let e=ye[t];if(e===void 0){let n=L_.get(t);if(n!==void 0)e=ye[n],oe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Bh(e)}var N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rf(i){return i.replace(N_,U_)}function U_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function af(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var F_={[Ea]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function O_(i){return F_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var B_={[gs]:"ENVMAP_TYPE_CUBE",[Ds]:"ENVMAP_TYPE_CUBE",[Aa]:"ENVMAP_TYPE_CUBE_UV"};function z_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":B_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var k_={[Ds]:"ENVMAP_MODE_REFRACTION"};function H_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":k_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var V_={[oh]:"ENVMAP_BLENDING_MULTIPLY",[_d]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};function G_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":V_[i.combine]||"ENVMAP_BLENDING_NONE"}function W_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function X_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=O_(e),c=z_(e),h=H_(e),f=G_(e),u=W_(e),d=R_(e),m=C_(r),v=s.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Oa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Oa).join(`
`),p.length>0&&(p+=`
`)):(g=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),p=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?ye.tonemapping_pars_fragment:"",e.toneMapping!==Mi?T_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,E_("linearToOutputTexel",e.outputColorSpace),A_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),a=Bh(a),a=nf(a,e),a=sf(a,e),o=Bh(o),o=nf(o,e),o=sf(o,e),a=rf(a),o=rf(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=_+g+a,y=_+p+o,S=Qd(s,s.VERTEX_SHADER,b),M=Qd(s,s.FRAGMENT_SHADER,y);s.attachShader(v,S),s.attachShader(v,M),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(S)||"",C=s.getShaderInfoLog(M)||"",L=N.trim(),G=F.trim(),Y=C.trim(),ot=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,M);else{let K=ef(s,S,"vertex"),j=ef(s,M,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+K+`
`+j)}else L!==""?oe("WebGLProgram: Program Info Log:",L):(G===""||Y==="")&&(H=!1);H&&(P.diagnostics={runnable:ot,programLog:L,vertexShader:{log:G,prefix:g},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(S),s.deleteShader(M),x=new Tr(s,v),T=I_(s,v)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,v_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=M,this}var q_=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kh(t),e.set(t,n)),n}},kh=class{constructor(t){this.id=q_++,this.code=t,this.usedTimes=0}};function Y_(i){return i===ys||i===Da||i===Na}function Z_(i,t,e,n,s,r){let a=new or,o=new zh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,T,R,P,N,F){let C=P.fog,L=N.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,ot=t.get(x.envMap||G,Y),H=ot&&ot.mapping===Aa?ot.image.height:null,K=d[x.type];x.precision!==null&&(u=n.getMaxPrecision(x.precision),u!==x.precision&&oe("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=j!==void 0?j.length:0,ct=0;L.morphAttributes.position!==void 0&&(ct=1),L.morphAttributes.normal!==void 0&&(ct=2),L.morphAttributes.color!==void 0&&(ct=3);let At,wt,_t,U;if(K){let le=Fi[K];At=le.vertexShader,wt=le.fragmentShader}else{At=x.vertexShader,wt=x.fragmentShader;let le=o.getVertexShaderStage(x),ce=o.getFragmentShaderStage(x);o.update(x,le,ce),_t=le.id,U=ce.id}let D=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),Q=N.isInstancedMesh===!0,lt=N.isBatchedMesh===!0,pt=!!x.map,gt=!!x.matcap,Z=!!ot,st=!!x.aoMap,ut=!!x.lightMap,mt=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,Vt=!!x.displacementMap,Ut=!!x.emissiveMap,$t=!!x.metalnessMap,Qt=!!x.roughnessMap,B=x.anisotropy>0,ue=x.clearcoat>0,Zt=x.dispersion>0,I=x.retroreflectivity>0,E=x.iridescence>0,V=x.sheen>0,J=x.transmission>0,at=B&&!!x.anisotropyMap,bt=ue&&!!x.clearcoatMap,Et=ue&&!!x.clearcoatNormalMap,ht=ue&&!!x.clearcoatRoughnessMap,ft=E&&!!x.iridescenceMap,It=E&&!!x.iridescenceThicknessMap,Xt=V&&!!x.sheenColorMap,Lt=V&&!!x.sheenRoughnessMap,Ct=!!x.specularMap,Kt=!!x.specularColorMap,ne=!!x.specularIntensityMap,re=J&&!!x.transmissionMap,q=J&&!!x.thicknessMap,Dt=!!x.gradientMap,dt=!!x.alphaMap,O=x.alphaTest>0,rt=!!x.alphaHash,$=!!x.extensions,Mt=Mi;x.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let Ot={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:At,fragmentShader:wt,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:U,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:lt,batchingColor:lt&&N._colorsTexture!==null,instancing:Q,instancingColor:Q&&N.instanceColor!==null,instancingMorph:Q&&N.morphTexture!==null,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Re.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:pt,matcap:gt,envMap:Z,envMapMode:Z&&ot.mapping,envMapCubeUVHeight:H,aoMap:st,lightMap:ut,bumpMap:mt,normalMap:yt,displacementMap:Vt,emissiveMap:Ut,normalMapObjectSpace:yt&&x.normalMapType===Sd,normalMapTangentSpace:yt&&x.normalMapType===jl,packedNormalMap:yt&&x.normalMapType===jl&&Y_(x.normalMap.format),metalnessMap:$t,roughnessMap:Qt,anisotropy:B,anisotropyMap:at,clearcoat:ue,clearcoatMap:bt,clearcoatNormalMap:Et,clearcoatRoughnessMap:ht,dispersion:Zt,retroreflection:I,iridescence:E,iridescenceMap:ft,iridescenceThicknessMap:It,sheen:V,sheenColorMap:Xt,sheenRoughnessMap:Lt,specularMap:Ct,specularColorMap:Kt,specularIntensityMap:ne,transmission:J,transmissionMap:re,thicknessMap:q,gradientMap:Dt,opaque:x.transparent===!1&&x.blending===yr&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:O,alphaHash:rt,combine:x.combine,mapUv:pt&&m(x.map.channel),aoMapUv:st&&m(x.aoMap.channel),lightMapUv:ut&&m(x.lightMap.channel),bumpMapUv:mt&&m(x.bumpMap.channel),normalMapUv:yt&&m(x.normalMap.channel),displacementMapUv:Vt&&m(x.displacementMap.channel),emissiveMapUv:Ut&&m(x.emissiveMap.channel),metalnessMapUv:$t&&m(x.metalnessMap.channel),roughnessMapUv:Qt&&m(x.roughnessMap.channel),anisotropyMapUv:at&&m(x.anisotropyMap.channel),clearcoatMapUv:bt&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:Et&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:It&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&m(x.sheenRoughnessMap.channel),specularMapUv:Ct&&m(x.specularMap.channel),specularColorMapUv:Kt&&m(x.specularColorMap.channel),specularIntensityMapUv:ne&&m(x.specularIntensityMap.channel),transmissionMapUv:re&&m(x.transmissionMap.channel),thicknessMapUv:q&&m(x.thicknessMap.channel),alphaMapUv:dt&&m(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(yt||B),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(pt||dt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:X,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ct,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:pt&&x.map.isVideoTexture===!0&&Re.getTransfer(x.map.colorSpace)===Ue,decodeVideoTextureEmissive:Ut&&x.emissiveMap.isVideoTexture===!0&&Re.getTransfer(x.emissiveMap.colorSpace)===Ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ze,flipSided:x.side===Rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($&&x.extensions.multiDraw===!0||lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function g(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)T.push(R),T.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(T,x),_(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function p(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function _(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let T=d[x.type],R;if(T){let P=Fi[T];R=kd.clone(P.uniforms)}else R=x.uniforms;return R}function y(x,T){let R=h.get(T);return R!==void 0?++R.usedTimes:(R=new X_(i,T,x,s),c.push(R),h.set(T,R)),R}function S(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:b,acquireProgram:y,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:A}}function J_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,v,g,p){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:p},i[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=m,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=p),t++,_}function l(u,d,m,v,g,p,_){_.reversedDepth===!0&&(g=-g);let b=o(u,d,m,v,g,p);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(u,d,m,v,g,p){let _=o(u,d,m,v,g,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||$_),n.length>1&&n.sort(d||of),s.length>1&&s.sort(d||of)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function K_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new lf,i.set(n,[a])):s>=r.length?(a=new lf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function j_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new xe};break;case"SpotLight":e={position:new z,direction:new z,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function Q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ty=0;function ey(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ny(i){let t=new j_,e=Q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new Ce,a=new Ce;function o(c){let h=0,f=0,u=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,_=0,b=0,y=0,S=0,M=0,A=0,x=0,T=0,R=0;c.sort(ey);for(let N=0,F=c.length;N<F;N++){let C=c[N],L=C.color,G=C.intensity,Y=C.distance,ot=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ys?ot=C.shadow.map.texture:ot=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=L.r*G,f+=L.g*G,u+=L.b*G;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],G);R++}else if(C.isSunLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,j=e.get(C);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=ot;let W=K.getViewportCount();for(let ct=0;ct<W;ct++)n.sunShadowMatrix[v+ct]=K.getMatrix(ct),n.sunShadowCascade[v+ct]=K._cascadeData[ct];v+=W,m++}n.sun[d]=H,d++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,j=e.get(C);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=ot,n.directionalShadowMatrix[g]=C.shadow.matrix,S++}n.directional[g]=H,g++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(L).multiplyScalar(G),H.distance=Y,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[_]=H;let K=C.shadow;if(C.map&&(n.spotLightMap[x]=C.map,x++,K.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[_]=K.matrix,C.castShadow){let j=e.get(C);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=ot,A++}_++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(L).multiplyScalar(G),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[b]=H,b++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let K=C.shadow,j=e.get(C);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,j.shadowCameraNear=K.camera.near,j.shadowCameraFar=K.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=ot,n.pointShadowMatrix[p]=C.shadow.matrix,M++}n.point[p]=H,p++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(G),H.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[y]=H,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==_||P.rectAreaLength!==b||P.hemiLength!==y||P.numSunShadows!==m||P.numDirectionalShadows!==S||P.numPointShadows!==M||P.numSpotShadows!==A||P.numSpotMaps!==x||P.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+x-T,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,P.sunLength=d,P.directionalLength=g,P.pointLength=p,P.spotLength=_,P.rectAreaLength=b,P.hemiLength=y,P.numSunShadows=m,P.numDirectionalShadows=S,P.numPointShadows=M,P.numSpotShadows=A,P.numSpotMaps=x,P.numLightProbes=R,n.version=ty++)}function l(c,h){let f=0,u=0,d=0,m=0,v=0,g=0,p=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let y=c[_];if(y.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(y.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function cf(i){let t=new ny(i),e=[],n=[],s=[];function r(u){f.camera=u,e.length=0,n.length=0,s.length=0}function a(u){e.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function iy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cf(i),t.set(s,[o])):r>=a.length?(o=new cf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`,ay=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],oy=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],hf=new Ce,Fa=new z,Dh=new z;function ly(i,t,e){let n=new ur,s=new vt,r=new vt,a=new Ve,o=new Ko,l=new jo,c={},h=e.maxTextureSize,f={[ms]:Rn,[Rn]:ms,[Ze]:Ze},u=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ee;m.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new me(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ea;let p=this.type;this.render=function(M,A,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Qu&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ea);let T=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ni),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=p!==this.type;F&&A.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(L=>L.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,L=M.length;C<L;C++){let G=M[C],Y=G.shadow;if(Y===void 0){oe("WebGLShadowMap:",G,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ot=Y.getFrameExtents();s.multiply(ot),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,Y.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=H,Y.map===null||F===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===_r){if(G.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Un(s.x,s.y,{format:ys,type:Kn,minFilter:je,magFilter:je,generateMipmaps:!1}),Y.map.texture.name=G.name+".shadowMap",Y.map.depthTexture=new ls(s.x,s.y,Bn),Y.map.depthTexture.name=G.name+".shadowMapDepth",Y.map.depthTexture.format=Ri,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=fn,Y.map.depthTexture.magFilter=fn}else G.isPointLight?(Y.map=new ic(s.x),Y.map.depthTexture=new Go(s.x,Si)):(Y.map=new Un(s.x,s.y),Y.map.depthTexture=new ls(s.x,s.y,Si)),Y.map.depthTexture.name=G.name+".shadowMap",Y.map.depthTexture.format=Ri,this.type===Ea?(Y.map.depthTexture.compareFunction=H?tc:Ql,Y.map.depthTexture.minFilter=je,Y.map.depthTexture.magFilter=je):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=fn,Y.map.depthTexture.magFilter=fn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let K=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();G.isPointLight!==!0&&Y.updateMatrices(G,x);for(let j=0;j<K;j++){let W=Y.getCamera(j);if(G.isPointLight){let ct=Y.camera,At=Y.matrix,wt=G.distance||ct.far;wt!==ct.far&&(ct.far=wt,ct.updateProjectionMatrix()),Fa.setFromMatrixPosition(G.matrixWorld),ct.position.copy(Fa),Dh.copy(ct.position),Dh.add(ay[j]),ct.up.copy(oy[j]),ct.lookAt(Dh),ct.updateMatrixWorld(),At.makeTranslation(-Fa.x,-Fa.y,-Fa.z),hf.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(hf,ct.coordinateSystem,ct.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,j),i.clear();else{j===0&&(i.setRenderTarget(Y.map),i.clear());let ct=Y.getViewport(j);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),N.viewport(a)}n=Y.getFrustum(j),y(A,x,W,G,this.type)}Y.isPointLightShadow!==!0&&this.type===_r&&_(Y,x),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(T,R,P)};function _(M,A){let x=t.update(v);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Un(s.x,s.y,{format:ys,type:Kn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,x,u,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,x,d,v,null)}function b(M,A,x,T){let R=null,P=x.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)R=P;else if(R=x.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=R.uuid,F=A.uuid,C=c[N];C===void 0&&(C={},c[N]=C);let L=C[F];L===void 0&&(L=R.clone(),C[F]=L,A.addEventListener("dispose",S)),R=L}if(R.visible=A.visible,R.wireframe=A.wireframe,T===_r?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:f[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=x}return R}function y(M,A,x,T,R){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===_r)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,M.matrixWorld);let F=t.update(M),C=M.material;if(Array.isArray(C)){let L=F.groups;for(let G=0,Y=L.length;G<Y;G++){let ot=L[G],H=C[ot.materialIndex];if(H&&H.visible){let K=b(M,H,T,R);M.onBeforeShadow(i,M,A,x,F,K,ot),i.renderBufferDirect(x,null,F,K,M,ot),M.onAfterShadow(i,M,A,x,F,K,ot)}}}else if(C.visible){let L=b(M,C,T,R);M.onBeforeShadow(i,M,A,x,F,L,null),i.renderBufferDirect(x,null,F,L,M,null),M.onAfterShadow(i,M,A,x,F,L,null)}}let N=M.children;for(let F=0,C=N.length;F<C;F++)y(N[F],A,x,T,R)}function S(M){M.target.removeEventListener("dispose",S);for(let x in c){let T=c[x],R=M.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function cy(i,t){function e(){let q=!1,Dt=new Ve,dt=null,O=new Ve(0,0,0,0);return{setMask:function(rt){dt!==rt&&!q&&(i.colorMask(rt,rt,rt,rt),dt=rt)},setLocked:function(rt){q=rt},setClear:function(rt,$,Mt,Ot,le){le===!0&&(rt*=Ot,$*=Ot,Mt*=Ot),Dt.set(rt,$,Mt,Ot),O.equals(Dt)===!1&&(i.clearColor(rt,$,Mt,Ot),O.copy(Dt))},reset:function(){q=!1,dt=null,O.set(-1,0,0,0)}}}function n(){let q=!1,Dt=!1,dt=null,O=null,rt=null;return{setReversed:function($){if(Dt!==$){let Mt=t.get("EXT_clip_control");$?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),Dt=$;let Ot=rt;rt=null,this.setClear(Ot)}},getReversed:function(){return Dt},setTest:function($){$?D(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function($){dt!==$&&!q&&(i.depthMask($),dt=$)},setFunc:function($){if(Dt&&($=Nd[$]),O!==$){switch($){case Ro:i.depthFunc(i.NEVER);break;case Co:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Po:i.depthFunc(i.EQUAL);break;case Lo:i.depthFunc(i.GEQUAL);break;case Do:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}O=$}},setLocked:function($){q=$},setClear:function($){rt!==$&&(rt=$,Dt&&($=1-$),i.clearDepth($))},reset:function(){q=!1,dt=null,O=null,rt=null,Dt=!1}}}function s(){let q=!1,Dt=null,dt=null,O=null,rt=null,$=null,Mt=null,Ot=null,le=null;return{setTest:function(ce){q||(ce?D(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(ce){Dt!==ce&&!q&&(i.stencilMask(ce),Dt=ce)},setFunc:function(ce,we,pe){(dt!==ce||O!==we||rt!==pe)&&(i.stencilFunc(ce,we,pe),dt=ce,O=we,rt=pe)},setOp:function(ce,we,pe){($!==ce||Mt!==we||Ot!==pe)&&(i.stencilOp(ce,we,pe),$=ce,Mt=we,Ot=pe)},setLocked:function(ce){q=ce},setClear:function(ce){le!==ce&&(i.clearStencil(ce),le=ce)},reset:function(){q=!1,Dt=null,dt=null,O=null,rt=null,$=null,Mt=null,Ot=null,le=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],v=null,g=!1,p=null,_=null,b=null,y=null,S=null,M=null,A=null,x=new xe(0,0,0),T=0,R=!1,P=null,N=null,F=null,C=null,L=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ot=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(H)[1]),Y=ot>=1):H.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),Y=ot>=2);let K=null,j={},W=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),At=new Ve().fromArray(W),wt=new Ve().fromArray(ct);function _t(q,Dt,dt,O){let rt=new Uint8Array(4),$=i.createTexture();i.bindTexture(q,$),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<dt;Mt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Dt,0,i.RGBA,1,1,O,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(Dt+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return $}let U={};U[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),D(i.DEPTH_TEST),a.setFunc(er),mt(!1),yt(nh),D(i.CULL_FACE),st(Ni);function D(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function X(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function Q(q,Dt){return u[q]!==Dt?(i.bindFramebuffer(q,Dt),u[q]=Dt,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Dt),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Dt),!0):!1}function lt(q,Dt){let dt=m,O=!1;if(q){dt=d.get(Dt),dt===void 0&&(dt=[],d.set(Dt,dt));let rt=q.textures;if(dt.length!==rt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let $=0,Mt=rt.length;$<Mt;$++)dt[$]=i.COLOR_ATTACHMENT0+$;dt.length=rt.length,O=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,O=!0);O&&i.drawBuffers(dt)}function pt(q){return v!==q?(i.useProgram(q),v=q,!0):!1}let gt={[Ls]:i.FUNC_ADD,[ed]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};gt[id]=i.MIN,gt[sd]=i.MAX;let Z={[rd]:i.ZERO,[ad]:i.ONE,[od]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[fd]:i.SRC_ALPHA_SATURATE,[ud]:i.DST_COLOR,[cd]:i.DST_ALPHA,[ld]:i.ONE_MINUS_SRC_COLOR,[ah]:i.ONE_MINUS_SRC_ALPHA,[dd]:i.ONE_MINUS_DST_COLOR,[hd]:i.ONE_MINUS_DST_ALPHA,[pd]:i.CONSTANT_COLOR,[md]:i.ONE_MINUS_CONSTANT_COLOR,[gd]:i.CONSTANT_ALPHA,[xd]:i.ONE_MINUS_CONSTANT_ALPHA};function st(q,Dt,dt,O,rt,$,Mt,Ot,le,ce){if(q===Ni){g===!0&&(X(i.BLEND),g=!1);return}if(g===!1&&(D(i.BLEND),g=!0),q!==td){if(q!==p||ce!==R){if((_!==Ls||S!==Ls)&&(i.blendEquation(i.FUNC_ADD),_=Ls,S=Ls),ce)switch(q){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",q);break}else switch(q){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",q);break}b=null,y=null,M=null,A=null,x.set(0,0,0),T=0,p=q,R=ce}return}rt=rt||Dt,$=$||dt,Mt=Mt||O,(Dt!==_||rt!==S)&&(i.blendEquationSeparate(gt[Dt],gt[rt]),_=Dt,S=rt),(dt!==b||O!==y||$!==M||Mt!==A)&&(i.blendFuncSeparate(Z[dt],Z[O],Z[$],Z[Mt]),b=dt,y=O,M=$,A=Mt),(Ot.equals(x)===!1||le!==T)&&(i.blendColor(Ot.r,Ot.g,Ot.b,le),x.copy(Ot),T=le),p=q,R=!1}function ut(q,Dt){q.side===Ze?X(i.CULL_FACE):D(i.CULL_FACE);let dt=q.side===Rn;Dt&&(dt=!dt),mt(dt),q.blending===yr&&q.transparent===!1?st(Ni):st(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let O=q.stencilWrite;o.setTest(O),O&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ut(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(q){P!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),P=q)}function yt(q){q!==Ku?(D(i.CULL_FACE),q!==N&&(q===nh?i.cullFace(i.BACK):q===ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),N=q}function Vt(q){q!==F&&(Y&&i.lineWidth(q),F=q)}function Ut(q,Dt,dt){q?(D(i.POLYGON_OFFSET_FILL),(C!==Dt||L!==dt)&&(C=Dt,L=dt,a.getReversed()&&(Dt=-Dt),i.polygonOffset(Dt,dt))):X(i.POLYGON_OFFSET_FILL)}function $t(q){q?D(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function Qt(q){q===void 0&&(q=i.TEXTURE0+G-1),K!==q&&(i.activeTexture(q),K=q)}function B(q,Dt,dt){dt===void 0&&(K===null?dt=i.TEXTURE0+G-1:dt=K);let O=j[dt];O===void 0&&(O={type:void 0,texture:void 0},j[dt]=O),(O.type!==q||O.texture!==Dt)&&(K!==dt&&(i.activeTexture(dt),K=dt),i.bindTexture(q,Dt||U[q]),O.type=q,O.texture=Dt)}function ue(){let q=j[K];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Zt(){try{i.compressedTexImage2D(...arguments)}catch(q){he("WebGLState:",q)}}function I(){try{i.compressedTexImage3D(...arguments)}catch(q){he("WebGLState:",q)}}function E(){try{i.texSubImage2D(...arguments)}catch(q){he("WebGLState:",q)}}function V(){try{i.texSubImage3D(...arguments)}catch(q){he("WebGLState:",q)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(q){he("WebGLState:",q)}}function at(){try{i.compressedTexSubImage3D(...arguments)}catch(q){he("WebGLState:",q)}}function bt(){try{i.texStorage2D(...arguments)}catch(q){he("WebGLState:",q)}}function Et(){try{i.texStorage3D(...arguments)}catch(q){he("WebGLState:",q)}}function ht(){try{i.texImage2D(...arguments)}catch(q){he("WebGLState:",q)}}function ft(){try{i.texImage3D(...arguments)}catch(q){he("WebGLState:",q)}}function It(q){return f[q]!==void 0?f[q]:i.getParameter(q)}function Xt(q,Dt){f[q]!==Dt&&(i.pixelStorei(q,Dt),f[q]=Dt)}function Lt(q){At.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),At.copy(q))}function Ct(q){wt.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),wt.copy(q))}function Kt(q,Dt){let dt=c.get(Dt);dt===void 0&&(dt=new WeakMap,c.set(Dt,dt));let O=dt.get(q);O===void 0&&(O=i.getUniformBlockIndex(Dt,q.name),dt.set(q,O))}function ne(q,Dt){let O=c.get(Dt).get(q);l.get(Dt)!==O&&(i.uniformBlockBinding(Dt,O,q.__bindingPointIndex),l.set(Dt,O))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,j={},u={},d=new WeakMap,m=[],v=null,g=!1,p=null,_=null,b=null,y=null,S=null,M=null,A=null,x=new xe(0,0,0),T=0,R=!1,P=null,N=null,F=null,C=null,L=null,At.set(0,0,i.canvas.width,i.canvas.height),wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:D,disable:X,bindFramebuffer:Q,drawBuffers:lt,useProgram:pt,setBlending:st,setMaterial:ut,setFlipSided:mt,setCullFace:yt,setLineWidth:Vt,setPolygonOffset:Ut,setScissorTest:$t,activeTexture:Qt,bindTexture:B,unbindTexture:ue,compressedTexImage2D:Zt,compressedTexImage3D:I,texImage2D:ht,texImage3D:ft,pixelStorei:Xt,getParameter:It,updateUBOMapping:Kt,uniformBlockBinding:ne,texStorage2D:bt,texStorage3D:Et,texSubImage2D:E,texSubImage3D:V,compressedTexSubImage2D:J,compressedTexSubImage3D:at,scissor:Lt,viewport:Ct,reset:re}}function hy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,f=new Set,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,E){return m?new OffscreenCanvas(I,E):sr("canvas")}function g(I,E,V){let J=1,at=Zt(I);if((at.width>V||at.height>V)&&(J=V/Math.max(at.width,at.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let bt=Math.floor(J*at.width),Et=Math.floor(J*at.height);u===void 0&&(u=v(bt,Et));let ht=E?v(bt,Et):u;return ht.width=bt,ht.height=Et,ht.getContext("2d").drawImage(I,0,0,bt,Et),oe("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+bt+"x"+Et+")."),ht}else return"data"in I&&oe("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function p(I){return I.generateMipmaps}function _(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,E,V,J,at,bt=!1){if(I!==null){if(i[I]!==void 0)return i[I];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Et;J&&(Et=t.get("EXT_texture_norm16"),Et||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=E;if(E===i.RED&&(V===i.FLOAT&&(ht=i.R32F),V===i.HALF_FLOAT&&(ht=i.R16F),V===i.UNSIGNED_BYTE&&(ht=i.R8),V===i.UNSIGNED_SHORT&&Et&&(ht=Et.R16_EXT),V===i.SHORT&&Et&&(ht=Et.R16_SNORM_EXT)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.R8UI),V===i.UNSIGNED_SHORT&&(ht=i.R16UI),V===i.UNSIGNED_INT&&(ht=i.R32UI),V===i.BYTE&&(ht=i.R8I),V===i.SHORT&&(ht=i.R16I),V===i.INT&&(ht=i.R32I)),E===i.RG&&(V===i.FLOAT&&(ht=i.RG32F),V===i.HALF_FLOAT&&(ht=i.RG16F),V===i.UNSIGNED_BYTE&&(ht=i.RG8),V===i.UNSIGNED_SHORT&&Et&&(ht=Et.RG16_EXT),V===i.SHORT&&Et&&(ht=Et.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.RG8UI),V===i.UNSIGNED_SHORT&&(ht=i.RG16UI),V===i.UNSIGNED_INT&&(ht=i.RG32UI),V===i.BYTE&&(ht=i.RG8I),V===i.SHORT&&(ht=i.RG16I),V===i.INT&&(ht=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),V===i.UNSIGNED_INT&&(ht=i.RGB32UI),V===i.BYTE&&(ht=i.RGB8I),V===i.SHORT&&(ht=i.RGB16I),V===i.INT&&(ht=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),V===i.UNSIGNED_INT&&(ht=i.RGBA32UI),V===i.BYTE&&(ht=i.RGBA8I),V===i.SHORT&&(ht=i.RGBA16I),V===i.INT&&(ht=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_SHORT&&Et&&(ht=Et.RGB16_EXT),V===i.SHORT&&Et&&(ht=Et.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),E===i.RGBA){let ft=bt?ia:Re.getTransfer(at);V===i.FLOAT&&(ht=i.RGBA32F),V===i.HALF_FLOAT&&(ht=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ht=ft===Ue?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Et&&(ht=Et.RGBA16_EXT),V===i.SHORT&&Et&&(ht=Et.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function S(I,E){let V;return I?E===null||E===Si||E===Sr?V=i.DEPTH24_STENCIL8:E===Bn?V=i.DEPTH32F_STENCIL8:E===Mr&&(V=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Si||E===Sr?V=i.DEPTH_COMPONENT24:E===Bn?V=i.DEPTH_COMPONENT32F:E===Mr&&(V=i.DEPTH_COMPONENT16),V}function M(I,E){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==fn&&I.minFilter!==je?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function A(I){let E=I.target;E.removeEventListener("dispose",A),T(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function x(I){let E=I.target;E.removeEventListener("dispose",x),P(E)}function T(I){let E=n.get(I);if(E.__webglInit===void 0)return;let V=I.source,J=d.get(V);if(J){let at=J[E.__cacheKey];at.usedTimes--,at.usedTimes===0&&R(I),Object.keys(J).length===0&&d.delete(V)}n.remove(I)}function R(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let V=I.source,J=d.get(V);delete J[E.__cacheKey],a.memory.textures--}function P(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let at=0;at<E.__webglFramebuffer[J].length;at++)i.deleteFramebuffer(E.__webglFramebuffer[J][at]);else i.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)i.deleteFramebuffer(E.__webglFramebuffer[J]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=I.textures;for(let J=0,at=V.length;J<at;J++){let bt=n.get(V[J]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(V[J])}n.remove(I)}let N=0;function F(){N=0}function C(){return N}function L(I){N=I}function G(){let I=N;return I>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}function Y(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ot(I,E){let V=n.get(I);if(I.isVideoTexture&&B(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let J=I.image;if(J===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,I,E);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function H(I,E){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){X(V,I,E);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function K(I,E){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){X(V,I,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function j(I,E){let V=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&V.__version!==I.version){Q(V,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let W={[nr]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},ct={[fn]:i.NEAREST,[vd]:i.NEAREST_MIPMAP_NEAREST,[Ra]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[pl]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},At={[Ed]:i.NEVER,[Cd]:i.ALWAYS,[wd]:i.LESS,[Ql]:i.LEQUAL,[Td]:i.EQUAL,[tc]:i.GEQUAL,[Ad]:i.GREATER,[Rd]:i.NOTEQUAL};function wt(I,E){if(E.type===Bn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===je||E.magFilter===pl||E.magFilter===Ra||E.magFilter===xs||E.minFilter===je||E.minFilter===pl||E.minFilter===Ra||E.minFilter===xs)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,W[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,W[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,W[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ct[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ct[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,At[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fn||E.minFilter!==Ra&&E.minFilter!==xs||E.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function _t(I,E){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",A));let J=E.source,at=d.get(J);at===void 0&&(at={},d.set(J,at));let bt=Y(E);if(bt!==I.__cacheKey){at[bt]===void 0&&(at[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),at[bt].usedTimes++;let Et=at[I.__cacheKey];Et!==void 0&&(at[I.__cacheKey].usedTimes--,Et.usedTimes===0&&R(E)),I.__cacheKey=bt,I.__webglTexture=at[bt].texture}return V}function U(I,E,V){return Math.floor(Math.floor(I/V)/E)}function D(I,E,V,J){let bt=I.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,J,E.data);else{bt.sort((Xt,Lt)=>Xt.start-Lt.start);let Et=0;for(let Xt=1;Xt<bt.length;Xt++){let Lt=bt[Et],Ct=bt[Xt],Kt=Lt.start+Lt.count,ne=U(Ct.start,E.width,4),re=U(Lt.start,E.width,4);Ct.start<=Kt+1&&ne===re&&U(Ct.start+Ct.count-1,E.width,4)===ne?Lt.count=Math.max(Lt.count,Ct.start+Ct.count-Lt.start):(++Et,bt[Et]=Ct)}bt.length=Et+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Xt=0,Lt=bt.length;Xt<Lt;Xt++){let Ct=bt[Xt],Kt=Math.floor(Ct.start/4),ne=Math.ceil(Ct.count/4),re=Kt%E.width,q=Math.floor(Kt/E.width),Dt=ne,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,re),e.pixelStorei(i.UNPACK_SKIP_ROWS,q),e.texSubImage2D(i.TEXTURE_2D,0,re,q,Dt,dt,V,J,E.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function X(I,E,V){let J=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=i.TEXTURE_3D);let at=_t(I,E),bt=E.source;e.bindTexture(J,I.__webglTexture,i.TEXTURE0+V);let Et=n.get(bt);if(bt.version!==Et.__version||at===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let dt=Re.getPrimaries(Re.workingColorSpace),O=E.colorSpace===ji?null:Re.getPrimaries(E.colorSpace),rt=E.colorSpace===ji||dt===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ft=g(E.image,!1,s.maxTextureSize);ft=ue(E,ft);let It=r.convert(E.format,E.colorSpace),Xt=r.convert(E.type),Lt=y(E.internalFormat,It,Xt,E.normalized,E.colorSpace,E.isVideoTexture);wt(J,E);let Ct,Kt=E.mipmaps,ne=E.isVideoTexture!==!0,re=Et.__version===void 0||at===!0,q=bt.dataReady,Dt=M(E,ft);if(E.isDepthTexture)Lt=S(E.format===_s,E.type),re&&(ne?e.texStorage2D(i.TEXTURE_2D,1,Lt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Lt,ft.width,ft.height,0,It,Xt,null));else if(E.isDataTexture)if(Kt.length>0){ne&&re&&e.texStorage2D(i.TEXTURE_2D,Dt,Lt,Kt[0].width,Kt[0].height);for(let dt=0,O=Kt.length;dt<O;dt++)Ct=Kt[dt],ne?q&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Ct.width,Ct.height,It,Xt,Ct.data):e.texImage2D(i.TEXTURE_2D,dt,Lt,Ct.width,Ct.height,0,It,Xt,Ct.data);E.generateMipmaps=!1}else ne?(re&&e.texStorage2D(i.TEXTURE_2D,Dt,Lt,ft.width,ft.height),q&&D(E,ft,It,Xt)):e.texImage2D(i.TEXTURE_2D,0,Lt,ft.width,ft.height,0,It,Xt,ft.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ne&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Lt,Kt[0].width,Kt[0].height,ft.depth);for(let dt=0,O=Kt.length;dt<O;dt++)if(Ct=Kt[dt],E.format!==Cn)if(It!==null)if(ne){if(q)if(E.layerUpdates.size>0){let rt=Ah(Ct.width,Ct.height,E.format,E.type);for(let $ of E.layerUpdates){let Mt=Ct.data.subarray($*rt/Ct.data.BYTES_PER_ELEMENT,($+1)*rt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,$,Ct.width,Ct.height,1,It,Mt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Ct.width,Ct.height,ft.depth,It,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Lt,Ct.width,Ct.height,ft.depth,0,Ct.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Ct.width,Ct.height,ft.depth,It,Xt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Lt,Ct.width,Ct.height,ft.depth,0,It,Xt,Ct.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ne&&re&&e.texStorage2D(i.TEXTURE_2D,Dt,Lt,Kt[0].width,Kt[0].height);for(let dt=0,O=Kt.length;dt<O;dt++)Ct=Kt[dt],E.format!==Cn?It!==null?ne?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Ct.width,Ct.height,It,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Lt,Ct.width,Ct.height,0,Ct.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?q&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Ct.width,Ct.height,It,Xt,Ct.data):e.texImage2D(i.TEXTURE_2D,dt,Lt,Ct.width,Ct.height,0,It,Xt,Ct.data)}else if(E.isDataArrayTexture)if(ne){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Lt,ft.width,ft.height,ft.depth),q)if(E.layerUpdates.size>0){let dt=Ah(ft.width,ft.height,E.format,E.type);for(let O of E.layerUpdates){let rt=ft.data.subarray(O*dt/ft.data.BYTES_PER_ELEMENT,(O+1)*dt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,O,ft.width,ft.height,1,It,Xt,rt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,It,Xt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,ft.width,ft.height,ft.depth,0,It,Xt,ft.data);else if(E.isData3DTexture)ne?(re&&e.texStorage3D(i.TEXTURE_3D,Dt,Lt,ft.width,ft.height,ft.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,It,Xt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,ft.width,ft.height,ft.depth,0,It,Xt,ft.data);else if(E.isFramebufferTexture){if(re)if(ne)e.texStorage2D(i.TEXTURE_2D,Dt,Lt,ft.width,ft.height);else{let dt=ft.width,O=ft.height;for(let rt=0;rt<Dt;rt++)e.texImage2D(i.TEXTURE_2D,rt,Lt,dt,O,0,It,Xt,null),dt>>=1,O>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let dt=i.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),ft.parentNode!==dt){dt.appendChild(ft),f.add(E),dt.onpaint=O=>{let rt=O.changedElements;for(let $ of f)rt.includes($.image)&&($.needsUpdate=!0)},dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ft);else{let rt=i.RGBA,$=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,rt,$,Mt,ft)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Kt.length>0){if(ne&&re){let dt=Zt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,Lt,dt.width,dt.height)}for(let dt=0,O=Kt.length;dt<O;dt++)Ct=Kt[dt],ne?q&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,It,Xt,Ct):e.texImage2D(i.TEXTURE_2D,dt,Lt,It,Xt,Ct);E.generateMipmaps=!1}else if(ne){if(re){let dt=Zt(ft);e.texStorage2D(i.TEXTURE_2D,Dt,Lt,dt.width,dt.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Xt,ft)}else e.texImage2D(i.TEXTURE_2D,0,Lt,It,Xt,ft);p(E)&&_(J),Et.__version=bt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Q(I,E,V){if(E.image.length!==6)return;let J=_t(I,E),at=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let bt=n.get(at);if(at.version!==bt.__version||J===!0){e.activeTexture(i.TEXTURE0+V);let Et=Re.getPrimaries(Re.workingColorSpace),ht=E.colorSpace===ji?null:Re.getPrimaries(E.colorSpace),ft=E.colorSpace===ji||Et===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let It=E.isCompressedTexture||E.image[0].isCompressedTexture,Xt=E.image[0]&&E.image[0].isDataTexture,Lt=[];for(let $=0;$<6;$++)!It&&!Xt?Lt[$]=g(E.image[$],!0,s.maxCubemapSize):Lt[$]=Xt?E.image[$].image:E.image[$],Lt[$]=ue(E,Lt[$]);let Ct=Lt[0],Kt=r.convert(E.format,E.colorSpace),ne=r.convert(E.type),re=y(E.internalFormat,Kt,ne,E.normalized,E.colorSpace),q=E.isVideoTexture!==!0,Dt=bt.__version===void 0||J===!0,dt=at.dataReady,O=M(E,Ct);wt(i.TEXTURE_CUBE_MAP,E);let rt;if(It){q&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,O,re,Ct.width,Ct.height);for(let $=0;$<6;$++){rt=Lt[$].mipmaps;for(let Mt=0;Mt<rt.length;Mt++){let Ot=rt[Mt];E.format!==Cn?Kt!==null?q?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt,0,0,Ot.width,Ot.height,Kt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt,re,Ot.width,Ot.height,0,Ot.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt,0,0,Ot.width,Ot.height,Kt,ne,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt,re,Ot.width,Ot.height,0,Kt,ne,Ot.data)}}}else{if(rt=E.mipmaps,q&&Dt){rt.length>0&&O++;let $=Zt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,O,re,$.width,$.height)}for(let $=0;$<6;$++)if(Xt){q?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Lt[$].width,Lt[$].height,Kt,ne,Lt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,re,Lt[$].width,Lt[$].height,0,Kt,ne,Lt[$].data);for(let Mt=0;Mt<rt.length;Mt++){let le=rt[Mt].image[$].image;q?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt+1,0,0,le.width,le.height,Kt,ne,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt+1,re,le.width,le.height,0,Kt,ne,le.data)}}else{q?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Kt,ne,Lt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,re,Kt,ne,Lt[$]);for(let Mt=0;Mt<rt.length;Mt++){let Ot=rt[Mt];q?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt+1,0,0,Kt,ne,Ot.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt+1,re,Kt,ne,Ot.image[$])}}}p(E)&&_(i.TEXTURE_CUBE_MAP),bt.__version=at.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function lt(I,E,V,J,at,bt){let Et=r.convert(V.format,V.colorSpace),ht=r.convert(V.type),ft=y(V.internalFormat,Et,ht,V.normalized,V.colorSpace),It=n.get(E),Xt=n.get(V);if(Xt.__renderTarget=E,!It.__hasExternalTextures){let Lt=Math.max(1,E.width>>bt),Ct=Math.max(1,E.height>>bt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,bt,ft,Lt,Ct,E.depth,0,Et,ht,null):e.texImage2D(at,bt,ft,Lt,Ct,0,Et,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Qt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,at,Xt.__webglTexture,0,$t(E)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,at,Xt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(I,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let J=E.depthTexture,at=J&&J.isDepthTexture?J.type:null,bt=S(E.stencilBuffer,at),Et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Qt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(E),bt,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(E),bt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,bt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,I)}else{let J=E.textures;for(let at=0;at<J.length;at++){let bt=J[at],Et=r.convert(bt.format,bt.colorSpace),ht=r.convert(bt.type),ft=y(bt.internalFormat,Et,ht,bt.normalized,bt.colorSpace);Qt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(E),ft,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(E),ft,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ft,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(I,E,V){let J=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(E.depthTexture);if(at.__renderTarget=E,(!at.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),J){if(at.__webglInit===void 0&&(at.__webglInit=!0,E.depthTexture.addEventListener("dispose",A)),at.__webglTexture===void 0){at.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),wt(i.TEXTURE_CUBE_MAP,E.depthTexture);let It=r.convert(E.depthTexture.format),Xt=r.convert(E.depthTexture.type),Lt;E.depthTexture.format===Ri?Lt=i.DEPTH_COMPONENT24:E.depthTexture.format===_s&&(Lt=i.DEPTH24_STENCIL8);for(let Ct=0;Ct<6;Ct++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Lt,E.width,E.height,0,It,Xt,null)}}else ot(E.depthTexture,0);let bt=at.__webglTexture,Et=$t(E),ht=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ft=E.depthTexture.format===_s?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ri)Qt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,ht,bt,0,Et):i.framebufferTexture2D(i.FRAMEBUFFER,ft,ht,bt,0);else if(E.depthTexture.format===_s)Qt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,ht,bt,0,Et):i.framebufferTexture2D(i.FRAMEBUFFER,ft,ht,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Z(I){let E=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){let at=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",at)};J.addEventListener("dispose",at),E.__depthDisposeCallback=at}E.__boundDepthTexture=J}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let J=0;J<6;J++)gt(E.__webglFramebuffer[J],I,J);else{let J=I.texture.mipmaps;J&&J.length>0?gt(E.__webglFramebuffer[0],I,0):gt(E.__webglFramebuffer,I,0)}else if(V){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=i.createRenderbuffer(),pt(E.__webglDepthbuffer[J],I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=E.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,bt)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),pt(E.__webglDepthbuffer,I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,bt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(I,E,V){let J=n.get(I);E!==void 0&&lt(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Z(I)}function ut(I){let E=I.texture,V=n.get(I),J=n.get(E);I.addEventListener("dispose",x);let at=I.textures,bt=I.isWebGLCubeRenderTarget===!0,Et=at.length>1;if(Et||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=E.version,a.memory.textures++),bt){V.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[ht]=[];for(let ft=0;ft<E.mipmaps.length;ft++)V.__webglFramebuffer[ht][ft]=i.createFramebuffer()}else V.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let ht=0;ht<E.mipmaps.length;ht++)V.__webglFramebuffer[ht]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ht=0,ft=at.length;ht<ft;ht++){let It=n.get(at[ht]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Qt(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ht=0;ht<at.length;ht++){let ft=at[ht];V.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ht]);let It=r.convert(ft.format,ft.colorSpace),Xt=r.convert(ft.type),Lt=y(ft.internalFormat,It,Xt,ft.normalized,ft.colorSpace,I.isXRRenderTarget===!0),Ct=$t(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,Lt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,V.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),wt(i.TEXTURE_CUBE_MAP,E);for(let ht=0;ht<6;ht++)if(E.mipmaps&&E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)lt(V.__webglFramebuffer[ht][ft],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ft);else lt(V.__webglFramebuffer[ht],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);p(E)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ht=0,ft=at.length;ht<ft;ht++){let It=at[ht],Xt=n.get(It),Lt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Lt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,Xt.__webglTexture),wt(Lt,It),lt(V.__webglFramebuffer,I,It,i.COLOR_ATTACHMENT0+ht,Lt,0),p(It)&&_(Lt)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),wt(ht,E),E.mipmaps&&E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)lt(V.__webglFramebuffer[ft],I,E,i.COLOR_ATTACHMENT0,ht,ft);else lt(V.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,ht,0);p(E)&&_(ht),e.unbindTexture()}I.depthBuffer&&Z(I)}function mt(I){let E=I.textures;for(let V=0,J=E.length;V<J;V++){let at=E[V];if(p(at)){let bt=b(I),Et=n.get(at).__webglTexture;e.bindTexture(bt,Et),_(bt),e.unbindTexture()}}}let yt=[],Vt=[];function Ut(I){if(I.samples>0){if(Qt(I)===!1){let E=I.textures,V=I.width,J=I.height,at=i.COLOR_BUFFER_BIT,bt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(I),ht=E.length>1;if(ht)for(let It=0;It<E.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);let ft=I.texture.mipmaps;ft&&ft.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let It=0;It<E.length;It++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[It]);let Xt=n.get(E[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,at,i.NEAREST),l===!0&&(yt.length=0,Vt.length=0,yt.push(i.COLOR_ATTACHMENT0+It),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(yt.push(bt),Vt.push(bt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Vt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let It=0;It<E.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Et.__webglColorRenderbuffer[It]);let Xt=n.get(E[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function $t(I){return Math.min(s.maxSamples,I.samples)}function Qt(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function B(I){let E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function ue(I,E){let V=I.colorSpace,J=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==na&&V!==ji&&(Re.getTransfer(V)===Ue?(J!==Cn||at!==On)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",V)),E}function Zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=F,this.getTextureUnits=C,this.setTextureUnits=L,this.setTexture2D=ot,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=j,this.rebindTextures=st,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Qt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function uy(i,t){function e(n,s=ji){let r,a=Re.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===vh)return i.RGB;if(n===Cn)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===_l)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===Ca||n===Ia||n===Pa||n===La)if(a===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===bl||n===El||n===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Da||n===Pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===Al)return a===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return r.COMPRESSED_R11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===Yl||n===Zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ql)return a===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===$l||n===Na||n===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:dy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new Hh,p={},_=e.getContextAttributes(),b=null,y=null,S=[],M=[],A=new vt,x=null,T=null,R=new on;R.viewport=new Ve;let P=new on;P.viewport=new Ve;let N=[R,P],F=new dl,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let D=S[U];return D===void 0&&(D=new lr,S[U]=D),D.getTargetRaySpace()},this.getControllerGrip=function(U){let D=S[U];return D===void 0&&(D=new lr,S[U]=D),D.getGripSpace()},this.getHand=function(U){let D=S[U];return D===void 0&&(D=new lr,S[U]=D),D.getHandSpace()};function G(U){let D=M.indexOf(U.inputSource);if(D===-1)return;let X=S[D];X!==void 0&&(X.update(U.inputSource,U.frame,c||a),X.dispatchEvent({type:U.type,data:U.inputSource}))}function Y(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ot);for(let U=0;U<S.length;U++){let D=M[U];D!==null&&(M[U]=null,S[U].disconnect(D))}C=null,L=null,g.reset();for(let U in p)delete p[U];if(t.setRenderTarget(b),d=null,u=null,f=null,s=null,y=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(A.width,A.height,!1),T!==null){let U=T.camera;U.fov=T.fov,U.zoom=T.zoom,U.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ot),_.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,Q=null,lt=null;_.depth&&(lt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=_.stencil?_s:Ri,Q=_.stencil?Sr:Si);let pt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Un(u.textureWidth,u.textureHeight,{format:Cn,type:On,depthTexture:new ls(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let X={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,X),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Un(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ot(U){for(let D=0;D<U.removed.length;D++){let X=U.removed[D],Q=M.indexOf(X);Q>=0&&(M[Q]=null,S[Q].disconnect(X))}for(let D=0;D<U.added.length;D++){let X=U.added[D],Q=M.indexOf(X);if(Q===-1){for(let pt=0;pt<S.length;pt++)if(pt>=M.length){M.push(X),Q=pt;break}else if(M[pt]===null){M[pt]=X,Q=pt;break}if(Q===-1)break}let lt=S[Q];lt&&lt.connect(X)}}let H=new z,K=new z;function j(U,D,X){H.setFromMatrixPosition(D.matrixWorld),K.setFromMatrixPosition(X.matrixWorld);let Q=H.distanceTo(K),lt=D.projectionMatrix.elements,pt=X.projectionMatrix.elements,gt=lt[14]/(lt[10]-1),Z=lt[14]/(lt[10]+1),st=(lt[9]+1)/lt[5],ut=(lt[9]-1)/lt[5],mt=(lt[8]-1)/lt[0],yt=(pt[8]+1)/pt[0],Vt=gt*mt,Ut=gt*yt,$t=Q/(-mt+yt),Qt=$t*-mt;if(D.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Qt),U.translateZ($t),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),lt[10]===-1)U.projectionMatrix.copy(D.projectionMatrix),U.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let B=gt+$t,ue=Z+$t,Zt=Vt-Qt,I=Ut+(Q-Qt),E=st*Z/ue*B,V=ut*Z/ue*B;U.projectionMatrix.makePerspective(Zt,I,E,V,B,ue),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function W(U,D){D===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(D.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let D=U.near,X=U.far;g.texture!==null&&(g.depthNear>0&&(D=g.depthNear),g.depthFar>0&&(X=g.depthFar)),F.near=P.near=R.near=D,F.far=P.far=R.far=X,(C!==F.near||L!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,L=F.far),F.layers.mask=U.layers.mask|6,R.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let Q=U.parent,lt=F.cameras;W(F,Q);for(let pt=0;pt<lt.length;pt++)W(lt[pt],Q);lt.length===2?j(F,R,P):F.projectionMatrix.copy(R.projectionMatrix),T===null&&U.isPerspectiveCamera&&(T={camera:U,fov:U.fov,zoom:U.zoom}),ct(U,F,Q)};function ct(U,D,X){X===null?U.matrix.copy(D.matrixWorld):(U.matrix.copy(X.matrixWorld),U.matrix.invert(),U.matrix.multiply(D.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(D.projectionMatrix),U.projectionMatrixInverse.copy(D.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Oo*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(U){return p[U]};let At=null;function wt(U,D){if(h=D.getViewerPose(c||a),m=D,h!==null){let X=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Q=!1;X.length!==F.cameras.length&&(F.cameras.length=0,Q=!0);for(let Z=0;Z<X.length;Z++){let st=X[Z],ut=null;if(d!==null)ut=d.getViewport(st);else{let yt=f.getViewSubImage(u,st);ut=yt.viewport,Z===0&&(t.setRenderTargetTextures(y,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(y))}let mt=N[Z];mt===void 0&&(mt=new on,mt.layers.enable(Z),mt.viewport=new Ve,N[Z]=mt),mt.matrix.fromArray(st.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(st.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(ut.x,ut.y,ut.width,ut.height),Z===0&&(F.matrix.copy(mt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Q===!0&&F.cameras.push(mt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Z=f.getDepthInformation(X[0]);Z&&Z.isValid&&Z.texture&&g.init(Z,s.renderState)}if(lt&&lt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Z=0;Z<X.length;Z++){let st=X[Z].camera;if(st){let ut=p[st];ut||(ut=new ha,p[st]=ut);let mt=f.getCameraImage(st);ut.sourceTexture=mt}}}}for(let X=0;X<S.length;X++){let Q=M[X],lt=S[X];Q!==null&&lt!==void 0&&lt.update(Q,D,c||a)}At&&At(U,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),m=null}let _t=new uf;_t.setAnimationLoop(wt),this.setAnimationLoop=function(U){At=U},this.dispose=function(){}}},py=new Ce,xf=new _e;xf.set(-1,0,0,0,1,0,0,0,1);function my(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Eh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,b,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),b=_.envMap,y=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gy(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){let M=S.program;n.uniformBlockBinding(y,M)}function c(y,S){let M=s[y.id];M===void 0&&(g(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",_));let A=S.program;n.updateUBOMapping(y,A);let x=t.render.frame;r[y.id]!==x&&(u(y),r[y.id]=x)}function h(y){let S=f();y.__bindingPointIndex=S;let M=i.createBuffer(),A=y.__size,x=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return he("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let S=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let x=0,T=M.length;x<T;x++){let R=M[x];if(Array.isArray(R))for(let P=0,N=R.length;P<N;P++)d(R[P],x,P,A);else d(R,x,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,S,M,A){if(v(y,S,M,A)===!0){let x=y.__offset,T=y.value;if(Array.isArray(T)){let R=0;for(let P=0;P<T.length;P++){let N=T[P],F=p(N);m(N,y.__data,R),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(R+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(T,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,y.__data)}}function m(y,S,M){typeof y=="number"||typeof y=="boolean"?S[0]=y:y.isMatrix3?(S[0]=y.elements[0],S[1]=y.elements[1],S[2]=y.elements[2],S[3]=0,S[4]=y.elements[3],S[5]=y.elements[4],S[6]=y.elements[5],S[7]=0,S[8]=y.elements[6],S[9]=y.elements[7],S[10]=y.elements[8],S[11]=0):ArrayBuffer.isView(y)?S.set(new y.constructor(y.buffer,y.byteOffset,S.length)):y.toArray(S,M)}function v(y,S,M,A){let x=y.value,T=S+"_"+M;if(A[T]===void 0)return typeof x=="number"||typeof x=="boolean"?A[T]=x:ArrayBuffer.isView(x)?A[T]=x.slice():A[T]=x.clone(),!0;{let R=A[T];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return A[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function g(y){let S=y.uniforms,M=0,A=16;for(let T=0,R=S.length;T<R;T++){let P=Array.isArray(S[T])?S[T]:[S[T]];for(let N=0,F=P.length;N<F;N++){let C=P[N],L=Array.isArray(C.value)?C.value:[C.value];for(let G=0,Y=L.length;G<Y;G++){let ot=L[G],H=p(ot),K=M%A,j=K%H.boundary,W=K+j;M+=j,W!==0&&A-W<H.storage&&(M+=A-W),C.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=H.storage}}}let x=M%A;return x>0&&(M+=A-x),y.__size=M,y.__cache={},this}function p(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",y),S}function _(y){let S=y.target;S.removeEventListener("dispose",_);let M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function b(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:b}}var xy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function _y(){return Ui===null&&(Ui=new as(xy,16,16,ys,Kn),Ui.name="DFG_LUT",Ui.minFilter=je,Ui.magFilter=je,Ui.wrapS=Ti,Ui.wrapT=Ti,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var sc=class{constructor(t={}){let{canvas:e=Pd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=On}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=d,g=new Set([Ml,vl,yl]),p=new Set([On,Si,Mr,Sr,gl,xl]),_=new Uint32Array(4),b=new Int32Array(4),y=new z,S=null,M=null,A=[],x=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,N=null,F=null,C=null,L=null;this._outputColorSpace=dn;let G=0,Y=0,ot=null,H=-1,K=null,j=new Ve,W=new Ve,ct=null,At=new xe(0),wt=0,_t=e.width,U=e.height,D=1,X=null,Q=null,lt=new Ve(0,0,_t,U),pt=new Ve(0,0,_t,U),gt=!1,Z=new ur,st=!1,ut=!1,mt=new Ce,yt=new z,Vt=new Ve,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function Qt(){return ot===null?D:1}let B=n;function ue(w,k){return e.getContext(w,k)}let Zt,I,E,V,J,at,bt,Et,ht,ft,It,Xt,Lt,Ct,Kt,ne,re,q,Dt,dt,O,rt,$;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",we,!1),B===null){let k="webgl2";if(B=ue(k,w),B===null)throw ue(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Mt()}catch(w){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",we,!1),he("WebGLRenderer: "+w.message),w}function Mt(){Zt=new wx(B),Zt.init(),O=new uy(B,Zt),I=new mx(B,Zt,t,O),E=new cy(B,Zt),I.reversedDepthBuffer&&u&&E.buffers.depth.setReversed(!0),F=B.createFramebuffer(),C=B.createFramebuffer(),L=B.createFramebuffer(),V=new Rx(B),J=new J_,at=new hy(B,Zt,E,J,I,O,V),bt=new Ex(R),Et=new Im(B),rt=new fx(B,Et),ht=new Tx(B,Et,V,rt),ft=new Ix(B,ht,Et,rt,V),q=new Cx(B,I,at),Kt=new gx(J),It=new Z_(R,bt,Zt,I,rt,Kt),Xt=new my(R,J),Lt=new K_,Ct=new iy(Zt),re=new dx(R,bt,E,ft,m,l),ne=new ly(R,ft,I),$=new gy(B,V,I,E),Dt=new px(B,Zt,V),dt=new Ax(B,Zt,V),V.programs=It.programs,R.capabilities=I,R.extensions=Zt,R.properties=J,R.renderLists=Lt,R.shadowMap=ne,R.state=E,R.info=V}v!==On&&(T=new Lx(v,e.width,e.height,o,s,r));let Ot=new Vh(R,B);this.xr=Ot,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=Zt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Zt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(w){w!==void 0&&(D=w,this.setSize(_t,U,!1))},this.getSize=function(w){return w.set(_t,U)},this.setSize=function(w,k,nt=!0){if(Ot.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=w,U=k,e.width=Math.floor(w*D),e.height=Math.floor(k*D),nt===!0&&(e.style.width=w+"px",e.style.height=k+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(_t*D,U*D).floor()},this.setDrawingBufferSize=function(w,k,nt){_t=w,U=k,D=nt,e.width=Math.floor(w*nt),e.height=Math.floor(k*nt),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(v===On){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(lt)},this.setViewport=function(w,k,nt,tt){w.isVector4?lt.set(w.x,w.y,w.z,w.w):lt.set(w,k,nt,tt),E.viewport(j.copy(lt).multiplyScalar(D).round())},this.getScissor=function(w){return w.copy(pt)},this.setScissor=function(w,k,nt,tt){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,k,nt,tt),E.scissor(W.copy(pt).multiplyScalar(D).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(w){E.setScissorTest(gt=w)},this.setOpaqueSort=function(w){X=w},this.setTransparentSort=function(w){Q=w},this.getClearColor=function(w){return w.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,nt=!0){let tt=0;if(w){let it=!1;if(ot!==null){let Tt=ot.texture.format;it=g.has(Tt)}if(it){let Tt=ot.texture.type,Nt=p.has(Tt),Pt=re.getClearColor(),kt=re.getClearAlpha(),Yt=Pt.r,de=Pt.g,ie=Pt.b;Nt?(_[0]=Yt,_[1]=de,_[2]=ie,_[3]=kt,B.clearBufferuiv(B.COLOR,0,_)):(b[0]=Yt,b[1]=de,b[2]=ie,b[3]=kt,B.clearBufferiv(B.COLOR,0,b))}else tt|=B.COLOR_BUFFER_BIT}k&&(tt|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(tt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&B.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",we,!1),re.dispose(),Lt.dispose(),Ct.dispose(),J.dispose(),bt.dispose(),ft.dispose(),rt.dispose(),$.dispose(),It.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",Hn),Ot.removeEventListener("sessionend",ui),xn.stop()};function le(w){w.preventDefault(),Sh("WebGLRenderer: Context Lost."),P=!0}function ce(){Sh("WebGLRenderer: Context Restored."),P=!1;let w=V.autoReset,k=ne.enabled,nt=ne.autoUpdate,tt=ne.needsUpdate,it=ne.type;Mt(),V.autoReset=w,ne.enabled=k,ne.autoUpdate=nt,ne.needsUpdate=tt,ne.type=it}function we(w){he("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function pe(w){let k=w.target;k.removeEventListener("dispose",pe),Mn(k)}function Mn(w){Tn(w),J.remove(w)}function Tn(w){let k=J.get(w).programs;k!==void 0&&(k.forEach(function(nt){It.releaseProgram(nt)}),w.isShaderMaterial&&It.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,nt,tt,it,Tt){k===null&&(k=Ut);let Nt=it.isMesh&&it.matrixWorld.determinantAffine()<0,Pt=ae(w,k,nt,tt,it);E.setMaterial(tt,Nt);let kt=nt.index,Yt=1;if(tt.wireframe===!0){if(kt=ht.getWireframeAttribute(nt),kt===void 0)return;Yt=2}let de=nt.drawRange,ie=nt.attributes.position,Bt=de.start*Yt,Me=(de.start+de.count)*Yt;Tt!==null&&(Bt=Math.max(Bt,Tt.start*Yt),Me=Math.min(Me,(Tt.start+Tt.count)*Yt)),kt!==null?(Bt=Math.max(Bt,0),Me=Math.min(Me,kt.count)):ie!=null&&(Bt=Math.max(Bt,0),Me=Math.min(Me,ie.count));let Oe=Me-Bt;if(Oe<0||Oe===1/0)return;rt.setup(it,tt,Pt,nt,kt);let be,Te=Dt;if(kt!==null&&(be=Et.get(kt),Te=dt,Te.setIndex(be)),it.isMesh)tt.wireframe===!0?(E.setLineWidth(tt.wireframeLinewidth*Qt()),Te.setMode(B.LINES)):Te.setMode(B.TRIANGLES);else if(it.isLine){let Le=tt.linewidth;Le===void 0&&(Le=1),E.setLineWidth(Le*Qt()),it.isLineSegments?Te.setMode(B.LINES):it.isLineLoop?Te.setMode(B.LINE_LOOP):Te.setMode(B.LINE_STRIP)}else it.isPoints?Te.setMode(B.POINTS):it.isSprite&&Te.setMode(B.TRIANGLES);if(it.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))Te.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Le=it._multiDrawStarts,Wt=it._multiDrawCounts,en=it._multiDrawCount,Ae=kt?Et.get(kt).bytesPerElement:1,Dn=J.get(tt).currentProgram.getUniforms();for(let ei=0;ei<en;ei++)Dn.setValue(B,"_gl_DrawID",ei),Te.render(Le[ei]/Ae,Wt[ei])}else if(it.isInstancedMesh)Te.renderInstances(Bt,Oe,it.count);else if(nt.isInstancedBufferGeometry){let Le=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Wt=Math.min(nt.instanceCount,Le);Te.renderInstances(Bt,Oe,Wt)}else Te.render(Bt,Oe)};function ke(w,k,nt,tt){N!==null&&w.isNodeMaterial&&N.setObject(tt,w),st===!0&&Kt.setState(w,nt,!1),w.transparent===!0&&w.side===Ze&&w.forceSinglePass===!1?(w.side=Rn,w.needsUpdate=!0,xt(w,k,tt),w.side=ms,w.needsUpdate=!0,xt(w,k,tt),w.side=Ze):xt(w,k,tt)}this.compile=function(w,k,nt=null){nt===null&&(nt=w),N!==null&&N.renderStart(w,k,nt),M=Ct.get(nt),M.init(k),x.push(M),nt.traverseVisible(function(it){it.isLight&&it.layers.test(k.layers)&&(M.pushLight(it),it.castShadow&&M.pushShadow(it))}),w!==nt&&w.traverseVisible(function(it){it.isLight&&it.layers.test(k.layers)&&(M.pushLight(it),it.castShadow&&M.pushShadow(it))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),ut=this.localClippingEnabled,st=Kt.init(this.clippingPlanes,ut),st===!0&&Kt.setGlobalState(this.clippingPlanes,k),N!==null&&ne.render(M.state.shadowsArray,nt,k);let tt=new Set;return w.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Tt=it.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){let Pt=Tt[Nt];ke(Pt,nt,k,it),tt.add(Pt)}else ke(Tt,nt,k,it),tt.add(Tt)}),M=x.pop(),N!==null&&N.renderEnd(),tt},this.compileAsync=function(w,k,nt=null){let tt=this.compile(w,k,nt);return new Promise(it=>{function Tt(){if(tt.forEach(function(Nt){let kt=J.get(Nt).currentProgram;(kt===void 0||kt.isReady())&&tt.delete(Nt)}),tt.size===0){it(w);return}setTimeout(Tt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Pn=null;function Ln(w){Pn&&Pn(w)}function Hn(){xn.stop()}function ui(){xn.start()}let xn=new uf;xn.setAnimationLoop(Ln),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(w){Pn=w,Ot.setAnimationLoop(w),w===null?xn.stop():xn.start()},Ot.addEventListener("sessionstart",Hn),Ot.addEventListener("sessionend",ui),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(w,k);let nt=Ot.enabled===!0&&Ot.isPresenting===!0,tt=T!==null&&(ot===null||nt)&&T.begin(R,ot);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(k),k=Ot.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,k,ot),M=Ct.get(w,x.length),M.init(k),M.state.textureUnits=at.getTextureUnits(),x.push(M),mt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z.setFromProjectionMatrix(mt,gi,k.reversedDepth),ut=this.localClippingEnabled,st=Kt.init(this.clippingPlanes,ut),S=Lt.get(w,A.length),S.init(),A.push(S),Ot.enabled===!0&&Ot.isPresenting===!0){let Nt=R.xr.getDepthSensingMesh();Nt!==null&&Vn(Nt,k,-1/0,R.sortObjects)}Vn(w,k,0,R.sortObjects),S.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&S.sort(X,Q),$t=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,$t&&re.addToRenderList(S,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),st===!0&&Kt.beginShadows();let it=M.state.shadowsArray;if(ne.render(it,w,k),st===!0&&Kt.endShadows(),(tt&&T.hasRenderPass())===!1){let Nt=S.opaque,Pt=S.transmissive;if(M.setupLights(),k.isArrayCamera){let kt=k.cameras;if(Pt.length>0)for(let Yt=0,de=kt.length;Yt<de;Yt++){let ie=kt[Yt];Qe(Nt,Pt,w,ie)}$t&&re.render(w);for(let Yt=0,de=kt.length;Yt<de;Yt++){let ie=kt[Yt];vs(S,w,ie,ie.viewport)}}else Pt.length>0&&Qe(Nt,Pt,w,k),$t&&re.render(w),vs(S,w,k)}ot!==null&&Y===0&&(at.updateMultisampleRenderTarget(ot),at.updateRenderTargetMipmap(ot)),tt&&T.end(R),w.isScene===!0&&w.onAfterRender(R,w,k),rt.resetDefaultState(),H=-1,K=null,x.pop(),x.length>0?(M=x[x.length-1],at.setTextureUnits(M.state.textureUnits),st===!0&&Kt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,A.pop(),A.length>0?S=A[A.length-1]:S=null,N!==null&&N.renderEnd()};function Vn(w,k,nt,tt){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)nt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLightProbeGrid)M.pushLightProbeGrid(w);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||w.intersectsFrustum(Z)){tt&&Vt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(mt);let Nt=ft.update(w),Pt=w.material;Pt.visible&&S.push(w,Nt,Pt,nt,Vt.z,null,k)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||w.intersectsFrustum(Z))){let Nt=ft.update(w),Pt=w.material;if(tt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Vt.copy(w.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Vt.copy(Nt.boundingSphere.center)),Vt.applyMatrix4(w.matrixWorld).applyMatrix4(mt)),Array.isArray(Pt)){let kt=Nt.groups;for(let Yt=0,de=kt.length;Yt<de;Yt++){let ie=kt[Yt],Bt=Pt[ie.materialIndex];Bt&&Bt.visible&&S.push(w,Nt,Bt,nt,Vt.z,ie,k)}}else Pt.visible&&S.push(w,Nt,Pt,nt,Vt.z,null,k)}}let Tt=w.children;for(let Nt=0,Pt=Tt.length;Nt<Pt;Nt++)Vn(Tt[Nt],k,nt,tt)}function vs(w,k,nt,tt){let{opaque:it,transmissive:Tt,transparent:Nt}=w;M.setupLightsView(nt),st===!0&&Kt.setGlobalState(R.clippingPlanes,nt),tt&&E.viewport(j.copy(tt)),it.length>0&&ti(it,k,nt),Tt.length>0&&ti(Tt,k,nt),Nt.length>0&&ti(Nt,k,nt),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Qe(w,k,nt,tt){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[tt.id]===void 0){let Bt=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[tt.id]=new Un(1,1,{generateMipmaps:!0,type:Bt?Kn:On,minFilter:xs,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Re.workingColorSpace})}let Tt=M.state.transmissionRenderTarget[tt.id],Nt=tt.viewport||j;Tt.setSize(Nt.z*R.transmissionResolutionScale,Nt.w*R.transmissionResolutionScale);let Pt=R.getRenderTarget(),kt=R.getActiveCubeFace(),Yt=R.getActiveMipmapLevel();R.setRenderTarget(Tt),R.getClearColor(At),wt=R.getClearAlpha(),wt<1&&R.setClearColor(16777215,.5),R.clear(),$t&&re.render(nt);let de=R.toneMapping;R.toneMapping=Mi;let ie=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),M.setupLightsView(tt),st===!0&&Kt.setGlobalState(R.clippingPlanes,tt),ti(w,nt,tt),at.updateMultisampleRenderTarget(Tt),at.updateRenderTargetMipmap(Tt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Me=0,Oe=k.length;Me<Oe;Me++){let be=k[Me],{object:Te,geometry:Le,material:Wt,group:en}=be;if(Wt.side===Ze&&Te.layers.test(tt.layers)){let Ae=Wt.side;Wt.side=Rn,Wt.needsUpdate=!0,et(Te,nt,tt,Le,Wt,en),Wt.side=Ae,Wt.needsUpdate=!0,Bt=!0}}Bt===!0&&(at.updateMultisampleRenderTarget(Tt),at.updateRenderTargetMipmap(Tt))}R.setRenderTarget(Pt,kt,Yt),R.setClearColor(At,wt),ie!==void 0&&(tt.viewport=ie),R.toneMapping=de}function ti(w,k,nt){let tt=k.isScene===!0?k.overrideMaterial:null;for(let it=0,Tt=w.length;it<Tt;it++){let Nt=w[it],{object:Pt,geometry:kt,group:Yt}=Nt,de=Nt.material;de.allowOverride===!0&&tt!==null&&(de=tt),Pt.layers.test(nt.layers)&&et(Pt,k,nt,kt,de,Yt)}}function et(w,k,nt,tt,it,Tt){N!==null&&it.isNodeMaterial&&N.setObject(w,it),w.onBeforeRender(R,k,nt,tt,it,Tt),w.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),it.onBeforeRender(R,k,nt,tt,w,Tt),it.transparent===!0&&it.side===Ze&&it.forceSinglePass===!1?(it.side=Rn,it.needsUpdate=!0,R.renderBufferDirect(nt,k,tt,it,w,Tt),it.side=ms,it.needsUpdate=!0,R.renderBufferDirect(nt,k,tt,it,w,Tt),it.side=Ze):R.renderBufferDirect(nt,k,tt,it,w,Tt),w.onAfterRender(R,k,nt,tt,it,Tt)}function xt(w,k,nt){k.isScene!==!0&&(k=Ut);let tt=J.get(w),it=M.state.lights,Tt=M.state.shadowsArray,Nt=it.state.version,Pt=It.getParameters(w,it.state,Tt,k,nt,M.state.lightProbeGridArray),kt=It.getProgramCacheKey(Pt),Yt=tt.programs;tt.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,tt.fog=k.fog;let de=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;tt.envMap=bt.get(w.envMap||tt.environment,de),tt.envMapRotation=tt.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Yt===void 0&&(w.addEventListener("dispose",pe),Yt=new Map,tt.programs=Yt);let ie=Yt.get(kt);if(ie!==void 0){if(tt.currentProgram===ie&&tt.lightsStateVersion===Nt)return qt(w,Pt),ie}else Pt.uniforms=It.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,nt,Pt),w.onBeforeCompile(Pt,R),ie=It.acquireProgram(Pt,kt),Yt.set(kt,ie),tt.uniforms=Pt.uniforms;let Bt=tt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Bt.clippingPlanes=Kt.uniform),qt(w,Pt),tt.needsLights=Sn(w),tt.lightsStateVersion=Nt,tt.needsLights&&(Bt.ambientLightColor.value=it.state.ambient,Bt.lightProbe.value=it.state.probe,Bt.sunLights.value=it.state.sun,Bt.sunLightShadows.value=it.state.sunShadow,Bt.directionalLights.value=it.state.directional,Bt.directionalLightShadows.value=it.state.directionalShadow,Bt.spotLights.value=it.state.spot,Bt.spotLightShadows.value=it.state.spotShadow,Bt.rectAreaLights.value=it.state.rectArea,Bt.ltc_1.value=it.state.rectAreaLTC1,Bt.ltc_2.value=it.state.rectAreaLTC2,Bt.pointLights.value=it.state.point,Bt.pointLightShadows.value=it.state.pointShadow,Bt.hemisphereLights.value=it.state.hemi,Bt.sunShadowMatrix.value=it.state.sunShadowMatrix,Bt.sunShadowCascade.value=it.state.sunShadowCascade,Bt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Bt.spotLightMatrix.value=it.state.spotLightMatrix,Bt.spotLightMap.value=it.state.spotLightMap,Bt.pointShadowMatrix.value=it.state.pointShadowMatrix),tt.lightProbeGrid=M.state.lightProbeGridArray.length>0,tt.currentProgram=ie,tt.uniformsList=null,ie}function Ft(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Tr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function qt(w,k){let nt=J.get(w);nt.outputColorSpace=k.outputColorSpace,nt.batching=k.batching,nt.batchingColor=k.batchingColor,nt.instancing=k.instancing,nt.instancingColor=k.instancingColor,nt.instancingMorph=k.instancingMorph,nt.skinning=k.skinning,nt.morphTargets=k.morphTargets,nt.morphNormals=k.morphNormals,nt.morphColors=k.morphColors,nt.morphTargetsCount=k.morphTargetsCount,nt.numClippingPlanes=k.numClippingPlanes,nt.numIntersection=k.numClipIntersection,nt.vertexAlphas=k.vertexAlphas,nt.vertexTangents=k.vertexTangents,nt.toneMapping=k.toneMapping}function ve(w,k){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;y.setFromMatrixPosition(k.matrixWorld);for(let nt=0,tt=w.length;nt<tt;nt++){let it=w[nt];if(it.texture!==null&&it.boundingBox.containsPoint(y))return it}return null}function ae(w,k,nt,tt,it){k.isScene!==!0&&(k=Ut),at.resetTextureUnits();let Tt=k.fog,Nt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?k.environment:null,Pt=ot===null?R.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Re.workingColorSpace,kt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Yt=bt.get(tt.envMap||Nt,kt),de=tt.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ie=!!nt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Bt=!!nt.morphAttributes.position,Me=!!nt.morphAttributes.normal,Oe=!!nt.morphAttributes.color,be=Mi;tt.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(be=R.toneMapping);let Te=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Le=Te!==void 0?Te.length:0,Wt=J.get(tt),en=M.state.lights;if(st===!0&&(ut===!0||w!==K)){let se=w===K&&tt.id===H;Kt.setState(tt,w,se)}let Ae=!1;tt.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==en.state.version||Wt.outputColorSpace!==Pt||it.isBatchedMesh&&Wt.batching===!1||!it.isBatchedMesh&&Wt.batching===!0||it.isBatchedMesh&&Wt.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Wt.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Wt.instancing===!1||!it.isInstancedMesh&&Wt.instancing===!0||it.isSkinnedMesh&&Wt.skinning===!1||!it.isSkinnedMesh&&Wt.skinning===!0||it.isInstancedMesh&&Wt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Wt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Wt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Wt.instancingMorph===!1&&it.morphTexture!==null||Wt.envMap!==Yt||tt.fog===!0&&Wt.fog!==Tt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==Kt.numPlanes||Wt.numIntersection!==Kt.numIntersection)||Wt.vertexAlphas!==de||Wt.vertexTangents!==ie||Wt.morphTargets!==Bt||Wt.morphNormals!==Me||Wt.morphColors!==Oe||Wt.toneMapping!==be||Wt.morphTargetsCount!==Le||!!Wt.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Ae=!0):(Ae=!0,Wt.__version=tt.version);let Dn=Wt.currentProgram;Ae===!0&&(Dn=xt(tt,k,it),N&&tt.isNodeMaterial&&N.onUpdateProgram(tt,Dn,Wt));let ei=!1,Ei=!1,Gn=!1,St=Dn.getUniforms(),Rt=Wt.uniforms;if(E.useProgram(Dn.program)&&(ei=!0,Ei=!0,Gn=!0),tt.id!==H&&(H=tt.id,Ei=!0),Wt.needsLights){let se=ve(M.state.lightProbeGridArray,it);Wt.lightProbeGrid!==se&&(Wt.lightProbeGrid=se,Ei=!0)}if(ei||K!==w){E.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),St.setValue(B,"projectionMatrix",w.projectionMatrix),St.setValue(B,"viewMatrix",w.matrixWorldInverse);let Fe=St.map.cameraPosition;Fe!==void 0&&Fe.setValue(B,yt.setFromMatrixPosition(w.matrixWorld)),I.logarithmicDepthBuffer&&St.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&St.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,Ei=!0,Gn=!0)}if(Wt.needsLights&&(en.state.sunShadowMap.length>0&&St.setValue(B,"sunShadowMap",en.state.sunShadowMap,at),en.state.directionalShadowMap.length>0&&St.setValue(B,"directionalShadowMap",en.state.directionalShadowMap,at),en.state.spotShadowMap.length>0&&St.setValue(B,"spotShadowMap",en.state.spotShadowMap,at),en.state.pointShadowMap.length>0&&St.setValue(B,"pointShadowMap",en.state.pointShadowMap,at)),it.isSkinnedMesh){St.setOptional(B,it,"bindMatrix"),St.setOptional(B,it,"bindMatrixInverse");let se=it.skeleton;se&&(se.boneTexture===null&&se.computeBoneTexture(),St.setValue(B,"boneTexture",se.boneTexture,at))}it.isBatchedMesh&&(St.setOptional(B,it,"batchingTexture"),St.setValue(B,"batchingTexture",it._matricesTexture,at),St.setOptional(B,it,"batchingIdTexture"),St.setValue(B,"batchingIdTexture",it._indirectTexture,at),St.setOptional(B,it,"batchingColorTexture"),it._colorsTexture!==null&&St.setValue(B,"batchingColorTexture",it._colorsTexture,at));let ge=nt.morphAttributes;if((ge.position!==void 0||ge.normal!==void 0||ge.color!==void 0)&&q.update(it,nt,Dn),(Ei||Wt.receiveShadow!==it.receiveShadow)&&(Wt.receiveShadow=it.receiveShadow,St.setValue(B,"receiveShadow",it.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&k.environment!==null&&(Rt.envMapIntensity.value=k.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=_y()),Ei){if(St.setValue(B,"toneMappingExposure",R.toneMappingExposure),Wt.needsLights&&rn(Rt,Gn),Tt&&tt.fog===!0&&Xt.refreshFogUniforms(Rt,Tt),Xt.refreshMaterialUniforms(Rt,tt,D,U,M.state.transmissionRenderTarget[w.id]),Wt.needsLights&&Wt.lightProbeGrid){let se=Wt.lightProbeGrid;Rt.probesSH.value=se.texture,Rt.probesMin.value.copy(se.boundingBox.min),Rt.probesMax.value.copy(se.boundingBox.max),Rt.probesResolution.value.copy(se.resolution)}Tr.upload(B,Ft(Wt),Rt,at)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Tr.upload(B,Ft(Wt),Rt,at),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&St.setValue(B,"center",it.center),St.setValue(B,"modelViewMatrix",it.modelViewMatrix),St.setValue(B,"normalMatrix",it.normalMatrix),St.setValue(B,"modelMatrix",it.matrixWorld),tt.uniformsGroups!==void 0){let se=tt.uniformsGroups;for(let Fe=0,Ke=se.length;Fe<Ke;Fe++){let He=se[Fe];$.update(He,Dn),$.bind(He,Dn)}}return Dn}function rn(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Sn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(w,k,nt){let tt=J.get(w);tt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),J.get(w.texture).__webglTexture=k,J.get(w.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:nt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let nt=J.get(w);nt.__webglFramebuffer=k,nt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,nt=0){ot=w,G=k,Y=nt;let tt=null,it=!1,Tt=!1;if(w){let Pt=J.get(w);if(Pt.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(B.FRAMEBUFFER,Pt.__webglFramebuffer),j.copy(w.viewport),W.copy(w.scissor),ct=w.scissorTest,E.viewport(j),E.scissor(W),E.setScissorTest(ct),H=-1;return}else if(Pt.__webglFramebuffer===void 0)at.setupRenderTarget(w);else if(Pt.__hasExternalTextures)at.rebindTextures(w,J.get(w.texture).__webglTexture,J.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let de=w.depthTexture;if(Pt.__boundDepthTexture!==de){if(de!==null&&J.has(de)&&(w.width!==de.image.width||w.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(w)}}let kt=w.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Tt=!0);let Yt=J.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Yt[k])?tt=Yt[k][nt]:tt=Yt[k],it=!0):w.samples>0&&at.useMultisampledRTT(w)===!1?tt=J.get(w).__webglMultisampledFramebuffer:Array.isArray(Yt)?tt=Yt[nt]:tt=Yt,j.copy(w.viewport),W.copy(w.scissor),ct=w.scissorTest}else j.copy(lt).multiplyScalar(D).floor(),W.copy(pt).multiplyScalar(D).floor(),ct=gt;if(nt!==0&&(tt=F),E.bindFramebuffer(B.FRAMEBUFFER,tt)&&E.drawBuffers(w,tt),E.viewport(j),E.scissor(W),E.setScissorTest(ct),it){let Pt=J.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Pt.__webglTexture,nt)}else if(Tt){let Pt=k;for(let kt=0;kt<w.textures.length;kt++){let Yt=J.get(w.textures[kt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+kt,Yt.__webglTexture,nt,Pt)}}else if(w!==null&&nt!==0){let Pt=J.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pt.__webglTexture,nt)}H=-1};function tn(w){let k=J.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=I.textureFormatReadable(w.format),k.__typeReadable=I.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,nt,tt,it,Tt,Nt,Pt=0){if(!(w&&w.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=J.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt){E.bindFramebuffer(B.FRAMEBUFFER,kt);try{let Yt=w.textures[Pt],de=Yt.format,ie=Yt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt);let Bt=tn(Yt);if(Bt.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-tt&&nt>=0&&nt<=w.height-it&&B.readPixels(k,nt,tt,it,O.convert(de),O.convert(ie),Tt)}finally{let Yt=ot!==null?J.get(ot).__webglFramebuffer:null;E.bindFramebuffer(B.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(w,k,nt,tt,it,Tt,Nt,Pt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=J.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt)if(k>=0&&k<=w.width-tt&&nt>=0&&nt<=w.height-it){E.bindFramebuffer(B.FRAMEBUFFER,kt);let Yt=w.textures[Pt],de=Yt.format,ie=Yt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt);let Bt=tn(Yt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Me),B.bufferData(B.PIXEL_PACK_BUFFER,Tt.byteLength,B.STREAM_READ),B.readPixels(k,nt,tt,it,O.convert(de),O.convert(ie),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Oe=ot!==null?J.get(ot).__webglFramebuffer:null;E.bindFramebuffer(B.FRAMEBUFFER,Oe);let be=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Dd(B,be,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Me),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Tt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Me),B.deleteSync(be),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,nt=0){let tt=Math.pow(2,-nt),it=Math.floor(w.image.width*tt),Tt=Math.floor(w.image.height*tt),Nt=k!==null?k.x:0,Pt=k!==null?k.y:0;at.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,nt,0,0,Nt,Pt,it,Tt),E.unbindTexture()},this.copyTextureToTexture=function(w,k,nt=null,tt=null,it=0,Tt=0){let Nt,Pt,kt,Yt,de,ie,Bt,Me,Oe,be=w.isCompressedTexture?w.mipmaps[Tt]:w.image;if(nt!==null)Nt=nt.max.x-nt.min.x,Pt=nt.max.y-nt.min.y,kt=nt.isBox3?nt.max.z-nt.min.z:1,Yt=nt.min.x,de=nt.min.y,ie=nt.isBox3?nt.min.z:0;else{let Rt=Math.pow(2,-it);Nt=Math.floor(be.width*Rt),Pt=Math.floor(be.height*Rt),w.isDataArrayTexture?kt=be.depth:w.isData3DTexture?kt=Math.floor(be.depth*Rt):kt=1,Yt=0,de=0,ie=0}tt!==null?(Bt=tt.x,Me=tt.y,Oe=tt.z):(Bt=0,Me=0,Oe=0);let Te=O.convert(k.format),Le=O.convert(k.type),Wt;k.isData3DTexture?(at.setTexture3D(k,0),Wt=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(at.setTexture2DArray(k,0),Wt=B.TEXTURE_2D_ARRAY):(at.setTexture2D(k,0),Wt=B.TEXTURE_2D),E.activeTexture(B.TEXTURE0),E.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),E.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),E.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let en=E.getParameter(B.UNPACK_ROW_LENGTH),Ae=E.getParameter(B.UNPACK_IMAGE_HEIGHT),Dn=E.getParameter(B.UNPACK_SKIP_PIXELS),ei=E.getParameter(B.UNPACK_SKIP_ROWS),Ei=E.getParameter(B.UNPACK_SKIP_IMAGES);E.pixelStorei(B.UNPACK_ROW_LENGTH,be.width),E.pixelStorei(B.UNPACK_IMAGE_HEIGHT,be.height),E.pixelStorei(B.UNPACK_SKIP_PIXELS,Yt),E.pixelStorei(B.UNPACK_SKIP_ROWS,de),E.pixelStorei(B.UNPACK_SKIP_IMAGES,ie);let Gn=w.isDataArrayTexture||w.isData3DTexture,St=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let Rt=J.get(w),ge=J.get(k),se=J.get(Rt.__renderTarget),Fe=J.get(ge.__renderTarget);E.bindFramebuffer(B.READ_FRAMEBUFFER,se.__webglFramebuffer),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ke=0;Ke<kt;Ke++)Gn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,J.get(w).__webglTexture,it,ie+Ke),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,J.get(k).__webglTexture,Tt,Oe+Ke)),B.blitFramebuffer(Yt,de,Nt,Pt,Bt,Me,Nt,Pt,B.DEPTH_BUFFER_BIT,B.NEAREST);E.bindFramebuffer(B.READ_FRAMEBUFFER,null),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(it!==0||w.isRenderTargetTexture||J.has(w)){let Rt=J.get(w),ge=J.get(k);E.bindFramebuffer(B.READ_FRAMEBUFFER,C),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,L);for(let se=0;se<kt;se++)Gn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.__webglTexture,it,ie+se):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Rt.__webglTexture,it),St?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ge.__webglTexture,Tt,Oe+se):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ge.__webglTexture,Tt),it!==0?B.blitFramebuffer(Yt,de,Nt,Pt,Bt,Me,Nt,Pt,B.COLOR_BUFFER_BIT,B.NEAREST):St?B.copyTexSubImage3D(Wt,Tt,Bt,Me,Oe+se,Yt,de,Nt,Pt):B.copyTexSubImage2D(Wt,Tt,Bt,Me,Yt,de,Nt,Pt);E.bindFramebuffer(B.READ_FRAMEBUFFER,null),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else St?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Wt,Tt,Bt,Me,Oe,Nt,Pt,kt,Te,Le,be.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Wt,Tt,Bt,Me,Oe,Nt,Pt,kt,Te,be.data):B.texSubImage3D(Wt,Tt,Bt,Me,Oe,Nt,Pt,kt,Te,Le,be):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Tt,Bt,Me,Nt,Pt,Te,Le,be.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Tt,Bt,Me,be.width,be.height,Te,be.data):B.texSubImage2D(B.TEXTURE_2D,Tt,Bt,Me,Nt,Pt,Te,Le,be);E.pixelStorei(B.UNPACK_ROW_LENGTH,en),E.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ae),E.pixelStorei(B.UNPACK_SKIP_PIXELS,Dn),E.pixelStorei(B.UNPACK_SKIP_ROWS,ei),E.pixelStorei(B.UNPACK_SKIP_IMAGES,Ei),Tt===0&&k.generateMipmaps&&B.generateMipmap(Wt),E.unbindTexture()},this.initRenderTarget=function(w){J.get(w).__webglFramebuffer===void 0&&at.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?at.setTextureCube(w,0):w.isData3DTexture?at.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?at.setTexture2DArray(w,0):at.setTexture2D(w,0),E.unbindTexture()},this.resetState=function(){G=0,Y=0,ot=null,E.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};var oc=.071,yy=`float h3(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`,vy="varying vec3 n, v, o; void main(){ o = position; vec4 p = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",My=`varying vec3 n, v, o; uniform float on, t, fine, warm; ${yy}
void main(){ vec3 N = normalize(n), V = normalize(v), O = normalize(o); float f = clamp(dot(N, V), 0., 1.), d = sqrt(1. - f * f);
  // two layers of glowing threads, the inner one turning the other way
  float a = n3(O * 4.2 + vec3(0., t * .25, t * .1)), b = n3(O * 7.5 - vec3(t * .3, 0., t * .2) + a * 2.4), th = 1. - smoothstep(0., .10 + .05 * d, abs(b - .5)), th2 = 1. - smoothstep(0., .07, abs(n3(O * 11. + a * 3. - t * .4) - .5));
  vec3 deep = mix(vec3(.85, .33, .07), vec3(.24, .05, .008), smoothstep(.15, .92, d)), c = deep;
  c += (th * .55 + th2 * .28 * fine) * vec3(1., .47, .12) * (1.1 - .55 * d);
  float core = exp(-d * d * (warm > .5 ? 4.6 : 3.4)) * (.94 + .06 * sin(t * 2.1)); c = mix(c, vec3(1., .92, .72), clamp(core * 1.12, 0., 1.));
  c += vec3(1., .66, .34) * pow(d, 7.) * .95;                                  // bright glass edge
  vec3 r = reflect(-V, N); float az = abs(atan(r.x, r.z)), el = asin(clamp(r.y, -1., 1.)); c += vec3(1., .93, .84) * .5 * (smoothstep(1.02, 1.08, el) * (1. - smoothstep(1.30, 1.36, el)) * step(az, 1.0));
  gl_FragColor = vec4(c, on * smoothstep(1., .985, d)); }`,Sy=`varying vec2 q; uniform float on, t, kind, open;
void main(){ float r = 1. + (length(q) - 1.) * (1. + open), a = atan(q.y, q.x), T = 6.2831853; float w = fwidth(r) * 1.1, x, al = 0.; vec3 teal = vec3(.50, .90, .82), amb = vec3(1., .66, .28), c = teal;
  float u = fract(a / T + .5);
  if (kind < .5) { al = smoothstep(.055, .055 - w, abs(r - 1.)) * step(.30, fract(u * 3.)) * .95; float k = abs(fract(u * 48. ) - .5); al = max(al * .0 + smoothstep(.012 + w, .012, abs(r - 1.)) * .9 * step(.16, fract(u * 3.)), smoothstep(.055 + w, .055, abs(r - 1.03)) * step(.34, k) * step(.55, fract(u * 3.)) * .8); }
  else { al = smoothstep(.010 + w, .010, abs(r - 1.)) * .55; float seg = step(.5, fract(u * 5.)); al = max(al, smoothstep(.030 + w, .030, abs(r - 1.)) * seg * step(.72, fract(u * 2.5)) * .95); }
  float head = fract(u - t * .16 * (kind < .5 ? 1. : -1.)); float tail = kind < .5 ? pow(head, 9.) : pow(1. - head, 9.); c = mix(c, amb * 1.25, tail); al = max(al, smoothstep(.022 + w, .022, abs(r - 1.)) * tail);
  gl_FragColor = vec4(c, al * on * (1. - .5 * clamp(open, 0., 1.))); }`;function _f(){let i=new qe(oc,48,32),t=new hs(.9,1.1,96,1),e=new Jn(.66,.66),n=l=>new As(new Is(oc*1.012,l),1),s=n(1),r=n(3),a=[];return{make:l=>{let c=new Ie,h={on:{value:0},t:{value:Math.random()*40},fine:{value:l?1:.4},warm:{value:l?1:0}},f=new me(i,new Ye({uniforms:h,transparent:!0,vertexShader:vy,fragmentShader:My}));f.renderOrder=3;let u=new Ii(l?r:s,new os({color:16763274,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));u.renderOrder=4;let d=[[1.42,0,.42,.5],[1.7,1,-1.05,-.35]].map(([g,p,_,b])=>{let y={on:h.on,t:h.t,kind:{value:p},open:{value:0}},S=new me(t,new Ye({uniforms:y,transparent:!0,depthWrite:!1,side:Ze,vertexShader:"varying vec2 q; void main(){ q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Sy}));return S.rotation.set(Math.PI/2-_,b,0),S.scale.setScalar(oc*g),S.userData.s=oc*g,S.renderOrder=5,S}),m=new me(e,new Ye({uniforms:{on:h.on,amt:{value:1},cr:{value:1}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q; void main(){ q = position.xy; vec4 p = modelViewMatrix * vec4(0., 0., 0., 1.); p.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec2 q; uniform float on, amt, cr; void main(){ float d = max(0., length(q) * 1000. - 66. * cr); float a = .62 * exp(-d / 13.) + .17 * exp(-d / 55.); a *= 1. - smoothstep(150., 230., d); gl_FragColor = vec4(1., .47, .13, a * on * amt); }"}));m.renderOrder=2,m.frustumCulled=!1,c.add(m,f,u,...d);let v={g:c,ball:f,rings:d,set(g,p=0,_={}){let{open:b=0,core:y=1}=_;c.visible=g>.002,h.on.value=g,h.t.value+=p,u.material.opacity=g*(l?.2:.3)*y,u.rotation.y+=p*.22,u.rotation.x+=p*.07,f.scale.setScalar(Math.max(.001,y)),u.scale.setScalar(Math.max(.001,y)),m.material.uniforms.amt.value=.55*Math.min(1,y*4)+.45*y,m.material.uniforms.cr.value=y,d.forEach((S,M)=>{let A=1+b*(M?1.5:1.15);S.scale.setScalar(S.userData.s*A*(.42+.58*Math.min(1,y+b))),S.material.uniforms.open.value=(A-1)*1.1,S.rotation.z+=p*(M?-.35:.5),S.rotation.x+=p*(M?.1:-.06)*(1-b)})}};return a.push(v),v},all:a}}function yf(i=93){let t=new xi(new qe(.004,10,8),new Yn({color:8373177,toneMapped:!1}),i);return t.frustumCulled=!1,t.visible=!1,t}ye.tonemapping_pars_fragment=ye.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 color ) { float l = max(max(color.r, color.g), color.b); return color * (l / (l + .115)) * 1.115; }");function Mf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ee,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=vf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][u]);let m=vf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function vf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new yn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){let v=h.getComponent(u,m);o.setComponent(u+f,m,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Qn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ee=(i,t,e)=>i+(t-i)*e,Ge=(i,t,e)=>(e=Qn((e-i)/(t-i)),e*e*(3-2*e)),ka=1.225,Ir=-1.225,Ha=.368,cc=.292;function jn(i){i=i.slice().sort((a,o)=>a[0]-o[0]);let t=i.length,e=i.map(a=>a[0]),n=i.map(a=>a[1]),s=[],r=[];for(let a=0;a<t-1;a++)s[a]=(n[a+1]-n[a])/(e[a+1]-e[a]);r[0]=s[0],r[t-1]=s[t-2];for(let a=1;a<t-1;a++){let o=e[a]-e[a-1],l=e[a+1]-e[a];r[a]=s[a-1]*s[a]<=0?0:3*(o+l)/((2*l+o)/s[a-1]+(l+2*o)/s[a])}return a=>{a=Qn(a,e[0],e[t-1]);let o=0;for(;o<t-2&&a>e[o+1];)o++;let l=e[o+1]-e[o],c=(a-e[o])/l,h=c*c,f=h*c;return(2*f-3*h+1)*n[o]+(f-2*h+c)*l*r[o]+(-2*f+3*h)*n[o+1]+(f-h)*l*r[o+1]}}var by=i=>i.map(([t,e])=>[.084+(1288-t)*.001977,.88+(760-e)*.001977]),Ey=jn([[1.6,.67],...by([[800,680],[900,612],[1e3,547],[1060,508],[1100,488],[1150,473],[1250,459],[1400,452],[1550,455],[1700,461],[1850,471],[1950,482],[2050,497]]),[-1.9,1.33]]),wy=jn([[1.889,.791],[1.86,.815],[1.8,.848],[1.642,.905],[1.444,.955],[1.247,.997],[1.177,1.01],[1,1.012],[.4,1],[-1,1.02],[-1.5,1.075],[-1.62,1.066],[-1.67,1.045],[-1.7,1.018]]),wf=[[-1.7,0],[-1.7,.15],[-1.699,.3],[-1.69,.45],[-1.668,.57],[-1.625,.655],[-1.555,.702],[-1.45,.727],[-1.3,.738],[-1.1,.74],[-.8,.738],[-.4,.736],[0,.736],[.4,.738],[.8,.745],[1.1,.754],[1.3,.754],[1.45,.744],[1.56,.72],[1.66,.678],[1.74,.615],[1.8,.53],[1.84,.42],[1.868,.3],[1.884,.15],[1.889,0]],Oi=(()=>{let i=[[-1.7,-.15],...wf,[1.884,-.15]],t=[0];for(let a=1;a<i.length;a++)t.push(t[a-1]+Math.hypot(i[a][0]-i[a-1][0],i[a][1]-i[a-1][1]));let e=jn(i.map((a,o)=>[t[o],a[0]])),n=jn(i.map((a,o)=>[t[o],a[1]])),s=t[1];return{len:t[t.length-2]-s,at:a=>[e(s+a),Math.max(0,n(s+a))]}})(),FS=Oi.len,Ty=jn(wf.filter((i,t)=>t>1&&t<25).map(i=>i)),Ay=jn([[-1.7,1.018],[-1.6,1.028],[-1.45,1.04],[-1.3,1.042],[-1.1,1.032],[-.8,1.008],[-.4,.988],[0,.977],[.4,.97],[.8,.962],[1.1,.95],[1.3,.925],[1.45,.892],[1.56,.862],[1.66,.832],[1.74,.81],[1.8,.797],[1.889,.791]]),Tf=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.max(i,t)+n*n*e*.25},Yh=(i,t,e)=>-Tf(-i,-t,e),Ry=jn([[-1.9,.6],[-1.55,.64],[-1.3,.678],[-1,.7],[0,.705],[.6,.702],[.9,.698],[1.2,.69]]),Cy=jn([[-1.6,1.09],[-1.3,1.075],[-.9,1.045],[-.2,1.012],[.5,.99],[.9,.985]]),Gh=(i,t)=>{let e=Math.pow(t/.66,2.2),n=Ey(i+.185*e*Ge(.25,.75,i))-.034*Math.pow(t/.52,2.6);return Yh(n,1.335+(i+1.314-.125*e)*.864-.02*Math.pow(Qn(i+1.47,-.16,.16)/.16,2),.045)},Wh=(i,t)=>{let e=Ry(i)-t;return Cy(i)+e*2.35+Math.max(0,e)*e*3.6},Af=(i,t)=>{let e=Math.max(.02,Ty(i)),n=Qn(t/e),s=wy(i),r=Ay(i);return r+(s-r)*(1-Math.pow(n,2.5))+.012*Math.exp(-Math.pow((t-.6)/.07,2))*Ge(.9,1.15,i)*Ge(1.75,1.5,i)},Bi=(i,t)=>{t=Math.abs(t);let e=Af(i,t);if(i>1.4)return e;let n=Yh(Gh(i,t),Wh(i,t),.055);return Tf(e,n,ee(.018,.16,Ge(-.8,-1.4,i)))},Iy=(i,t)=>{let e=0,n=9;for(let s=0;s<=600;s++){let r=Oi.len*s/600,a=Oi.at(r),o=Math.hypot(a[0]-i,a[1]-t);o<n&&(n=o,e=r)}return e},Sf=[[-1.7,0,[.96,.028],[.86,.054],[.745,.074],[.655,.112],[.5,.132],[.375,.138],[.3,.118],[.235,.03]],[-1.69,.45,[.96,.028],[.86,.055],[.745,.077],[.655,.114],[.5,.134],[.375,.138],[.3,.118],[.235,.03]],[-1.625,.655,[.965,.03],[.87,.062],[.755,.092],[.655,.122],[.5,.14],[.375,.136],[.3,.112],[.235,.04]],[-1.45,.727,[.975,.032],[.89,.068],[.785,.1],[.665,.128],[.52,.136],[.39,.126],[.3,.104],[.23,.06]],[-1.225,.739,[.98,.032],[.9,.066],[.8,.096],[.67,.125],[.52,.129],[.4,.12],[.3,.102],[.215,.07]],[-.8,.738,[.955,.03],[.87,.066],[.77,.092],[.64,.108],[.5,.11],[.4,.106],[.3,.09],[.205,.06]],[-.1,.736,[.93,.03],[.85,.064],[.75,.088],[.63,.102],[.5,.106],[.4,.105],[.3,.088],[.205,.058]],[.7,.743,[.915,.03],[.835,.062],[.74,.086],[.62,.101],[.5,.105],[.4,.102],[.3,.086],[.205,.056]],[1.225,.756,[.885,.034],[.815,.066],[.73,.092],[.62,.109],[.5,.111],[.4,.106],[.3,.096],[.205,.066]],[1.5,.735,[.835,.026],[.77,.052],[.69,.08],[.59,.102],[.48,.112],[.38,.11],[.28,.098],[.2,.05]],[1.66,.678,[.795,.022],[.745,.046],[.68,.074],[.585,.102],[.475,.114],[.37,.11],[.265,.106],[.195,.05]],[1.8,.53,[.775,.024],[.745,.06],[.69,.094],[.59,.114],[.465,.122],[.355,.112],[.25,.118],[.19,.07]],[1.889,0,[.772,.03],[.745,.08],[.7,.114],[.6,.122],[.45,.127],[.34,.112],[.245,.123],[.19,.08]]].map(([i,t,...e])=>[Iy(i,t),e]),Ba=8,Rf=[],Cf=[];for(let i=0;i<Ba;i++)Rf.push(jn(Sf.map(t=>[t[0],t[1][i][0]]))),Cf.push(jn(Sf.map(t=>[t[0],t[1][i][1]])));var Py=(i,t,e)=>{let n=i[Math.max(0,t-1)],s=i[t],r=i[t+1],a=i[Math.min(i.length-1,t+2)],o=[0,0],l=Math.hypot(s[0]-n[0],s[1]-n[1])||1e-6,c=Math.hypot(r[0]-s[0],r[1]-s[1])||1e-6,h=Math.hypot(a[0]-r[0],a[1]-r[1])||1e-6,f=e*e,u=f*e;for(let d=0;d<2;d++){let m=(r[d]-s[d])/c,v=t?((s[d]-n[d])/l*c+m*l)/(l+c):m,g=(m*h+(a[d]-r[d])/h*c)/(c+h);o[d]=(2*u-3*f+1)*s[d]+(u-2*f+e)*c*v+(-2*u+3*f)*r[d]+(u-f)*c*g}return o},Xh=[16,12,14,10,8],qh=5,za=Xh.reduce((i,t)=>i+t,0),Fs=za+Ba*qh+2,Ly=i=>{let e=Oi.at(Math.max(0,i-.012)),n=Oi.at(Math.min(Oi.len,i+.012)),s=n[0]-e[0],r=n[1]-e[1],a=Math.hypot(s,r)||1;return[-r/a*-1*-1,s/a]};function bf(i,t,e){if(i(t)<=0)return t;if(i(e)>=0)return e;for(let n=0;n<22;n++){let s=(t+e)/2;i(s)>0?t=s:e=s}return(t+e)/2}function If(i){let[t,e]=Oi.at(i),n=Ly(i);n=[-n[0],n[1]],n[0]=t>0?Math.abs(n[0]):-Math.abs(n[0]),Math.abs(t)<1&&(n[0]=0);let s=Math.hypot(...n)||1;n=[n[0]/s,n[1]/s],i<1e-6&&(n=[-1,0]),i>Oi.len-1e-6&&(n=[1,0]);let r=Math.max(.002,Math.min(1,e/.74)),a=bf(d=>Wh(t,d)-Gh(t,d),.4,.69)*r,o=Qn(bf(d=>Yh(Gh(t,d),Wh(t,d),.05)-Af(t,d),a/r+.012,.725)*r,a+.01*r,.728*r),l=[0,Math.max(.3*r,a-.06*r),Math.min(o-.002*r,a+.035*r),Math.max(a+.036*r,o-.03*r),Math.min(e*.985,o+.028*r),e],c=[];for(let d=1;d<6;d++)l[d]=Math.max(l[d],l[d-1]+1e-4*r);for(let d=0;d<5;d++)for(let m=0;m<Xh[d];m++){let v=ee(l[d],l[d+1],m/Xh[d]);c.push([t,Bi(t,v),v])}let h=Bi(t,e),f=[[-.035*r,Bi(t,e-.035*r)],[0,h]];for(let d=0;d<Ba;d++)f.push([Cf[d](i),Rf[d](i)]);for(let d=0;d<Ba;d++)for(let m=0;m<qh;m++){let v=Py(f,d+1,m/qh);c.push([t+n[0]*v[0],v[1],e+n[1]*v[0]])}let u=f[Ba+1];for(let d=0;d<=2;d++)c.push([t+n[0]*(u[0]-d*.05),u[1]+d*.003,e+n[1]*(u[0]-d*.05)]);return c}var lc=null,Zh=null,Ef=(i,t,e,n)=>{let s=1e9,r=-1e9;for(let a=t;a<e;a++){let o=i[a][n];o<s&&(s=o),o>r&&(r=o)}return[s,r]};function*Jh(){if(lc)return;let i=[];for(let n=0;n<=220;n++)i.push(If(Oi.len*n/220)),yield;let t=i.map(n=>Ef(n,za-14,Fs-1,0)),e=i.map(n=>Ef(n,za,Fs-1,2));Zh=[t,e],lc=i}var Pf=()=>{if(!lc)for(let i of Jh());return lc},Lf=(i,t,e)=>i[t][0]>e&&i[t+1][0]>e||i[t][1]<e&&i[t+1][1]<e;function $h(i,t){let e=0,n=Pf();for(let s=0;s<n.length-1;s++){if(Lf(Zh[0],s,i))continue;let r=n[s],a=n[s+1];for(let o=za-14;o<Fs-2;o++){let l=r[o],c=a[o];if((l[0]-i)*(c[0]-i)>0)continue;let h=(i-l[0])/(c[0]-l[0]||1e-9),f=ee(l[1],c[1],h),u=ee(l[2],c[2],h),d=r[o+1],m=a[o+1],v=Qn((i-d[0])/(m[0]-d[0]||1e-9)),g=ee(d[1],m[1],v),p=ee(d[2],m[2],v);(f-t)*(g-t)>0||(e=Math.max(e,ee(u,p,(t-f)/(g-f||1e-9))))}}return e||.8}function Os(i,t,e){i=Math.abs(i);let n=null,s=Pf(),r=s.length,a=e?r>>1:0,o=e?r-1:r>>1;for(let l=a;l<o;l++)if(!Lf(Zh[1],l,i))for(let c=za;c<Fs-2;c++){let h=s[l][c],f=s[l+1][c];if((h[2]-i)*(f[2]-i)>0)continue;let u=(i-h[2])/(f[2]-h[2]||1e-9),d=ee(h[1],f[1],u),m=s[l][c+1],v=s[l+1][c+1],g=Qn((i-m[2])/(v[2]-m[2]||1e-9)),p=ee(m[1],v[1],g);if((d-t)*(p-t)>0)continue;let _=ee(ee(h[0],f[0],u),ee(m[0],v[0],g),(t-d)/(p-d||1e-9));(n===null||(e?_>n:_<n))&&(n=_)}return n??(e?1.9:-1.75)}function*Df(i=330){let t=Fs*2+1,e=new Float32Array((i+1)*t*3);for(let a=0;a<=i;a++){yield;let o=If(Oi.len*a/i);for(let l=0;l<=Fs;l++)for(let c of l?[1,-1]:[1]){let h=(a*t+Fs+c*l)*3;e[h]=o[l][0],e[h+1]=o[l][1],e[h+2]=o[l][2]*c}}let n=[];yield;for(let a=0;a<i;a++)for(let o=0;o<t-1;o++){let l=a*t+o,c=l+t;n.push(l,l+1,c,l+1,c+1,c)}let s=new Ee;s.setAttribute("position",new yn(e,3)),yield,s.setIndex(n),s.computeVertexNormals(),yield;let r=s.attributes.normal.array;for(let[a,o]of[[0,2],[i,i-2]])for(let l=0;l<t;l++)for(let c=0;c<3;c++)r[(a*t+l)*3+c]=r[(o*t+l)*3+c];return s}var Nf=`uniform sampler2D uPic;uniform sampler2D uSdf;
float S_sideLine(vec2 p){vec2 q=vec2(0.+(clamp(p.x,-1.9964,2.0964)-(-2.0000))/0.003,0.+(1.5500-clamp(p.y,0.1536,1.5464))/0.003);return (texture2D(uSdf,q/vec2(1370.,3166.)).r-.5)*0.08;}
float S_sideGlass(vec2 p){vec2 q=vec2(0.+(clamp(p.x,-1.9964,2.0964)-(-2.0000))/0.003,469.+(1.5500-clamp(p.y,0.1536,1.5464))/0.003);return (texture2D(uSdf,q/vec2(1370.,3166.)).r-.5)*0.08;}
float S_sideVent(vec2 p){vec2 q=vec2(0.+(clamp(p.x,-1.9964,2.0964)-(-2.0000))/0.003,938.+(1.5500-clamp(p.y,0.1536,1.5464))/0.003);return (texture2D(uSdf,q/vec2(1370.,3166.)).r-.5)*0.08;}
float S_sideLamp(vec2 p){vec2 q=vec2(0.+(clamp(p.x,-1.9964,2.0964)-(-2.0000))/0.003,1407.+(1.5500-clamp(p.y,0.1536,1.5464))/0.003);return (texture2D(uSdf,q/vec2(1370.,3166.)).r-.5)*0.08;}
float S_sideTail(vec2 p){vec2 q=vec2(0.+(clamp(p.x,-1.9964,2.0964)-(-2.0000))/0.003,1876.+(1.5500-clamp(p.y,0.1536,1.5464))/0.003);return (texture2D(uSdf,q/vec2(1370.,3166.)).r-.5)*0.08;}
float S_frontLamp(vec2 p){vec2 q=vec2(0.+(clamp(p.x,0.0036,0.9564)-(0.0000))/0.003,2345.+(1.1000-clamp(p.y,0.1536,1.0964))/0.003);return (texture2D(uSdf,q/vec2(1370.,3166.)).r-.5)*0.08;}
float S_frontGrille(vec2 p){vec2 q=vec2(322.+(clamp(p.x,0.0036,0.9564)-(0.0000))/0.003,2345.+(1.1000-clamp(p.y,0.1536,1.0964))/0.003);return (texture2D(uSdf,q/vec2(1370.,3166.)).r-.5)*0.08;}
float S_frontLow(vec2 p){vec2 q=vec2(644.+(clamp(p.x,0.0036,0.9564)-(0.0000))/0.003,2345.+(1.1000-clamp(p.y,0.1536,1.0964))/0.003);return (texture2D(uSdf,q/vec2(1370.,3166.)).r-.5)*0.08;}
float S_frontLine(vec2 p){vec2 q=vec2(966.+(clamp(p.x,0.0036,0.9564)-(0.0000))/0.003,2345.+(1.1000-clamp(p.y,0.1536,1.0964))/0.003);return (texture2D(uSdf,q/vec2(1370.,3166.)).r-.5)*0.08;}
float S_rearLamp(vec2 p){vec2 q=vec2(0.+(clamp(p.x,0.0036,0.9564)-(0.0000))/0.003,2664.+(1.1000-clamp(p.y,0.1536,1.0964))/0.003);return (texture2D(uSdf,q/vec2(1370.,3166.)).r-.5)*0.08;}
float S_rearLine(vec2 p){vec2 q=vec2(322.+(clamp(p.x,0.0036,0.9564)-(0.0000))/0.003,2664.+(1.1000-clamp(p.y,0.1536,1.0964))/0.003);return (texture2D(uSdf,q/vec2(1370.,3166.)).r-.5)*0.08;}
float S_rearDent(vec2 p){vec2 q=vec2(644.+(clamp(p.x,0.0036,0.9564)-(0.0000))/0.003,2664.+(1.1000-clamp(p.y,0.1536,1.0964))/0.003);return (texture2D(uSdf,q/vec2(1370.,3166.)).r-.5)*0.08;}
float S_screen(vec2 p){vec2 q=vec2(966.+(clamp(p.x,0.0036,0.7964)-(0.0000))/0.003,2664.+(1.5000-clamp(p.y,0.9536,1.4964))/0.003);return (texture2D(uSdf,q/vec2(1370.,3166.)).r-.5)*0.08;}
float S_rearGlass(vec2 p){vec2 q=vec2(0.+(clamp(p.x,0.0036,0.7964)-(0.0000))/0.003,2983.+(1.5000-clamp(p.y,0.9536,1.4964))/0.003);return (texture2D(uSdf,q/vec2(1370.,3166.)).r-.5)*0.08;}
vec3 P_fl(vec2 p){vec2 u=clamp(vec2((p.x/.00177+1288.-1560.)/180.,(812.+(.791-p.y)/.001805-758.)/150.),.01,.99);vec4 b=vec4(0.,0.,206.,172.);return texture2D(uPic,(b.xy+u*b.zw)/vec2(640.,512.)).rgb;}
vec3 P_fg(vec2 p){vec2 u=clamp(vec2((p.x/.00177+1288.-1610.)/130.,(812.+(.791-p.y)/.001805-960.)/126.),.01,.99);vec4 b=vec4(208.,0.,149.,144.);return texture2D(uPic,(b.xy+u*b.zw)/vec2(640.,512.)).rgb;}
vec3 P_rl(vec2 p){vec2 u=clamp(vec2((p.x/.00177+1288.-1570.)/180.,(660.+(1.055-p.y)/.00184-672.)/170.),.01,.99);vec4 b=vec4(359.,0.,206.,195.);return texture2D(uPic,(b.xy+u*b.zw)/vec2(640.,512.)).rgb;}
vec3 P_sl(vec2 p){vec2 u=clamp(vec2((1288.-(p.x-.084)/.001886-322.)/240.,(760.-(p.y-.880)/.001886-764.)/132.),.01,.99);vec4 b=vec4(0.,197.,276.,151.);return texture2D(uPic,(b.xy+u*b.zw)/vec2(640.,512.)).rgb;}
vec3 P_st(vec2 p){vec2 u=clamp(vec2((1288.-(p.x-.084)/.001886-2042.)/196.,(760.-(p.y-.880)/.001886-682.)/160.),.01,.99);vec4 b=vec4(278.,197.,225.,184.);return texture2D(uPic,(b.xy+u*b.zw)/vec2(640.,512.)).rgb;}
`;var Uf="data:image/webp;base64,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T4UeExnktaacpgxxHKYn9JY5+rdz3jbjoPQX1cXdF/rNlNK8hOjvUlcJOsyyGl64R8Y/SdplFm7EGbba+EcOpOZ9Z1ofWMbMdcFVp1kO/1UxhsIfhtJkDNZb0ioRoJ9WpAwo6DyT2yfE8R/ZKmTWYZbjf/XRbeUfg5qI0GUqVjnJILL5MdAsr26zsBoe/EVLc87DMsNBtbrO2p6w4NQCy3m00pB1dus8C5ipT4z/ShhzYwdUG1z1l4DxGnrDZhn8MsxrXe2uMnGkziknD+Deeyr4r3S/ldgewb33VBgAcB7CsnSehTSmoijBugI+O89CGnICzmvgnlShzxRM+K+PmzoAxxtg3R7TeNyktXDvPRVpHFI1zGuNohMF91kfCKYnhdV9DQt9KPgKzy2rptB1gq+LryvuDzboQt8J67pJgtZoV/0m2FrzsAZ5qJX1l8+KOHlcGsWuX12noPIfRJ+TWw+qWPghYyJNF1pYk1eADX1oweHBDS2tQe0+tOBWMFRd+bENSlPQFUk7TV8UvdW/u102+T2lLlQBdQtkKxF887rJH96FKox27iJ7B+YBiqB6j5kGWdXZ7r7VjQS9ZjLALpn00NJ+E0a0j5g5kG6L6zPTlIRPWRR1WdppQvEXMuvShSrSMAT2uKhY0W0SExph94ilHSfEzCMsdJspDzVO7jWFTnMJ2WPmHrnqO0UhM/ehrkqfeIwXtS6BAqAbXdRDKojtRhd1D2v3pItalopCN7qocV4SgGJ70UXlvPqK//zZErkTXZRlfHIZBSfMneiiUt4Y+l/Tu+Q60EVtui3zm4u5Ggg6URG8rsKtBRKnHhTQr4Ed2Gqu91xUAaN/kQehfTcK45ASGdCCfMu9KACLxyxkrh+F0RwggW1PmujbOIKguW7UfamkdX2puaWO9fQ//xP/8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//8R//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";var Ff="data:image/webp;base64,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";var sn=(i,t,e)=>new z(i,t,e),Qh=i=>{let t=i.index?i.toNonIndexed():i;for(let e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&t.deleteAttribute(e);return t},nn=i=>Mf(i.map(Qh)),Pr=i=>{let t=Qh(i).clone(),e=t.attributes.position,n=t.attributes.normal;for(let s=0;s<e.count;s++)e.setZ(s,-e.getZ(s)),n.setZ(s,-n.getZ(s));for(let s=0;s<e.count;s+=3)for(let r of[e,n])for(let a=0;a<3;a++){let o=r.getComponent(s+1,a);r.setComponent(s+1,a,r.getComponent(s+2,a)),r.setComponent(s+2,a,o)}return t},oi=i=>nn([i,Pr(i)]),Je=(i,t,e)=>{let n=[],s=[];for(let o=0;o<=i;o++)for(let l=0;l<=t;l++)n.push(...e(o/i,l/t));let r=t+1;for(let o=0;o<i;o++)for(let l=0;l<t;l++){let c=o*r+l,h=c+r;s.push(c,h,c+1,c+1,h,h+1)}let a=new Ee;return a.setAttribute("position",new te(n,3)),a.setIndex(s),a.computeVertexNormals(),a},tu=(i,t)=>new ai(t?new Rs([...i,i[0]].map(e=>new vt(...e))).getPoints(i.length*7):i.map(e=>new vt(...e))),Kh=(i,t,e,n=.004)=>{let s=new Li(tu(i),{depth:e,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:2});return s.rotateX(Math.PI/2),s.translate(0,t+e,0),s},Va=(i,t,e,n=.003,s)=>{let r=new Li(tu(i,s),{depth:e,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:2});return r.translate(0,0,t-e/2),r},Bs=(i,t,e=.006,n=12)=>{let s=t.clone().sub(i),r=new Ki(e,e,s.length(),n);return r.applyQuaternion(new ln().setFromUnitVectors(sn(0,1,0),s.normalize())),r.translate(...i.clone().add(t).multiplyScalar(.5).toArray()),r},Uy=(i,t)=>{let e=i.attributes.position;for(let n=0;n<e.count;n++){let s=t(e.getX(n),e.getY(n),e.getZ(n));e.setXYZ(n,...s)}return i.computeVertexNormals(),i},Fy=(i,t=5)=>{let e=[];return i.forEach((n,s)=>{let r=i[(s+1)%i.length];for(let a=0;a<t;a++)e.push(n.map((o,l)=>ee(o,r[l],a/t)))}),e},jh=(i,t)=>new Pi(i.map(e=>sn(e[0],e[1],e[2]??0)),!1,"centripetal").getPoints(t).map(e=>e.toArray()),Ga=Math.PI/180,Oy=Nf+`varying vec3 vO, vON; uniform vec3 uPaint; uniform float uLamp;
vec3 dent(float d, vec3 N, vec3 P){ vec3 dx = dFdx(P), dy = dFdy(P), a = cross(dy, N), b = cross(N, dx); float k = dot(dx, a); vec3 g = (dFdx(d) * a + dFdy(d) * b) / (abs(k) > 1e-12 ? k : 1e-12); return length(g) > 1.6 ? vec3(0.) : g; }
float hexa(vec2 p){ p = abs(p); return max(dot(p, vec2(.5, .8660254)), p.x); }
float mesh6(vec2 p, float s){ p /= s; vec2 r = vec2(1., 1.7320508), h = r * .5, a = mod(p, r) - h, b = mod(p - h, r) - h; vec2 g = dot(a, a) < dot(b, b) ? a : b; return .5 - hexa(g); }`;function*Of({env:i=null,paint:t=460810}={}){let e=W=>{let ct=new va().load(W,()=>n());return ct.flipY=!1,ct.generateMipmaps=!1,ct.minFilter=ct.magFilter=je,ct},n=()=>{},s=e(Uf),r=e(Ff);r.colorSpace=dn;let a={value:1},o=W=>new vi({envMap:i,side:Ze,...W}),l=(W,ct,At,wt="")=>(W.onBeforeCompile=_t=>{Object.assign(_t.uniforms,{uSdf:{value:s},uPic:{value:r},uLamp:a}),_t.vertexShader=_t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO, vON;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO = position; vON = normal;`),_t.fragmentShader=_t.fragmentShader.replace("#include <common>",`#include <common>
`+ct).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+At).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+wt)},W.customProgramCacheKey=()=>At.length+wt,W),c=(W,ct)=>{let At=W.onBeforeCompile,wt=W.customProgramCacheKey;return W.onBeforeCompile=_t=>{At&&At.call(W,_t),_t.fragmentShader=_t.fragmentShader.replace("#include <opaque_fragment>",`{ vec3 e = totalEmissiveRadiance, o = max(outgoingLight - e, vec3(0.)); float l = max(o.r, max(o.g, o.b)), c = ${ct}; outgoingLight = o * c / (c + l) + e; }
#include <opaque_fragment>`)},W.customProgramCacheKey=()=>"calm"+ct+(wt?wt.call(W):""),W},h=l(o({color:t,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.07}),Oy,`
    { vec3 N0 = normalize(vON), an = abs(N0); float az = abs(vO.z), x = vO.x, y = vO.y; vec3 P = -vViewPosition;
      float hh = max(y - ${cc}, 0.); if (az > .42 && y < .80 && min(length(vec2(x - (${ka}), hh)), length(vec2(x - (${Ir}), hh))) < ${Ha}) discard;
      float fw = smoothstep(.30, .62, an.x / (an.x + an.z + 1e-4)); vec2 sp = vec2(x, y), ep = vec2(az, y); bool top = an.y > .55 && y > .7;
      float ln = 9., gl = 9.; if (az > .45 && an.x < .8) { if (y > .98) gl = min(gl, S_sideGlass(sp)); if (an.y < .58) ln = min(ln, S_sideLine(sp)); }
      if (x > 1.3) ln = min(ln, S_frontLine(ep)); if (x < -1.5) ln = min(ln, S_rearLine(ep)); if (x > .3 && y > 1.0 && an.x > .12) gl = min(gl, S_screen(ep)); if (x < -1.15 && y > 1.0 && N0.x < -.2) gl = min(gl, S_rearGlass(ep));
      float fl = x > 1.40 ? (fw > .5 ? S_frontLamp(ep) : S_sideLamp(sp)) : 9., rl = x < -1.25 ? (fw > .5 ? S_rearLamp(ep) : S_sideTail(sp)) : 9.;
      float gr = x > 1.7 ? S_frontGrille(ep) : 9., lo = x > 1.55 ? S_frontLow(ep) : 9., dn = x < -1.6 ? S_rearDent(ep) : 9., vt = az > .4 && x < -.8 ? S_sideVent(sp) : 9.;
      float edge = 0., keep = 1.; float shut = min(min(abs(gl), abs(fl)), min(abs(rl), min(abs(gr), abs(lo)))); 
      if (min(fl, rl) > .002 && gl > .002) { float q = 1. - smoothstep(.0010, .0032 + fwidth(ln), ln); diffuseColor.rgb *= 1. - .95 * q; keep *= 1. - .92 * q; metalnessFactor *= 1. - q; }
      if (shut < .012) { edge = 1. - smoothstep(.0012, .0034 + fwidth(shut), shut); }
      if (abs(dn) < .03) { float e = exp(-pow(dn / .010, 2.)); normal = normalize(normal + dent(dn, normal, P) * e * .7); }
            if (gl < 0.) { diffuseColor.rgb = mix(vec3(.030, .040, .040), vec3(.085, .110, .108), smoothstep(1.0, 1.42, y)); roughnessFactor = .04; metalnessFactor = .0; }
      if (vt < 0.) { diffuseColor.rgb = vec3(.004); roughnessFactor = .5; keep = .25; }
      if (gr < 0. || lo < 0.) { diffuseColor.rgb = vec3(.006); metalnessFactor = 0.; roughnessFactor = .45; keep = .15; }
      if (gr < -.004) { vec2 q = vec2(az, y * 1.9); float m = mesh6(q, .062); float e = smoothstep(.13, .07, m), up = smoothstep(.02, .10, m); diffuseColor.rgb = mix(vec3(.0015), vec3(.022), e); roughnessFactor = .5; keep = .03 + .10 * e; if (az < .172 && y < .500) { diffuseColor.rgb = vec3(.016); keep = .3; }
        float bar = max(abs(y - (.529 + .02 * az * az)) - .0125, az - .432); if (bar < 0.) { diffuseColor.rgb = vec3(.82); metalnessFactor = 1.; roughnessFactor = .10; keep = 1.; normal = normalize(normal + vec3(0., (y - .529) * 40., 0.)); } }
      if (lo < 0. && az > .56) { vec3 c = P_fg(ep); diffuseColor.rgb = c * c * .9; lampC = pow(max(c - .22, 0.), vec3(1.2)) * .8 * uLamp; keep = .35; }
      if (fl < 0.) { vec3 c = fw > .5 ? P_fl(ep) : P_sl(sp); lampC = pow(c, vec3(1.25)) * .50 * uLamp + pow(max(c - .40, 0.), vec3(1.3)) * 3.2 * uLamp; diffuseColor.rgb = c * .10; metalnessFactor = 0.; roughnessFactor = .08; }
      if (rl < 0.) { vec3 c = fw > .5 ? P_rl(ep) : min(P_st(sp), vec3(1., .16, .12)); lampC = pow(c, vec3(1.15)) * vec3(1.25, .62, .60) * .95 * uLamp; diffuseColor.rgb = c * .10; metalnessFactor = 0.; roughnessFactor = .08; }
      diffuseColor.rgb *= 1. - .95 * edge; lampC *= 1. - edge; coatK = keep * (1. - .92 * edge); metalnessFactor *= 1. - edge; }`,"totalEmissiveRadiance += lampC;"),f=h.onBeforeCompile;h.onBeforeCompile=W=>{f(W),W.fragmentShader=W.fragmentShader.replace("void main() {",`vec3 lampC = vec3(0.); float coatK = 1.;
void main() {`).replace("#include <clearcoat_normal_fragment_begin>","").replace("#include <clearcoat_normal_fragment_maps>","").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
vec3 clearcoatNormal = nonPerturbedNormal;`).replace("#include <emissivemap_fragment>",`clearcoatNormal = normal;
#include <emissivemap_fragment>`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat *= coatK;`)},c(h,"mix(.95, .20, smoothstep(.55, .92, abs(normalize(vON).z)))");let u=l(o({color:16777215,metalness:.35,roughness:.5,clearcoat:.8,clearcoatRoughness:.24}),"varying vec3 vO, vON;","{ vec3 a = abs(vON); vec2 q = (a.y > a.x && a.y > a.z ? vO.xz : a.z > a.x ? vO.xy : vO.zy) / .0085; float f = clamp(1. - max(fwidth(q.x), fwidth(q.y)) * 1.1, 0., 1.); vec2 c = floor(q); float w = step(1.5, mod(c.x + c.y, 4.)); vec2 l = fract(q); float s = w > .5 ? sin(l.x * 3.1416) : sin(l.y * 3.1416); float k = mix(.030, w > .5 ? .010 + .022 * s : .034 + .034 * s, f); diffuseColor.rgb = vec3(k) * vec3(.93, .97, 1.) * .42; }");c(u,".24");let d=o({color:723981,roughness:.55,metalness:0}),m=o({color:1316118,roughness:.82,metalness:0}),v=o({color:1513499,roughness:.3,metalness:.85,clearcoat:.6,clearcoatRoughness:.15}),g=o({color:14672872,roughness:.14,metalness:1}),p=c(o({color:t,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.08}),".46"),_=new Yn({color:65793,side:Ze}),b=o({color:5527646,roughness:.35,metalness:1}),y=new Ie,S={};for(let W of["front","archL","archR","skirtL","skirtR","rear","wing","wheelL","wheelR"])y.add(S[W]=new Ie);let M=(W,ct,At)=>{let wt=new me(ct,At);return W.add(wt),wt};yield*Jh(),M(y,yield*Df(),h),yield,M(y,Kh([[1.75,-.6],[1.75,.6],[-1.62,.6],[-1.62,-.6]],.205,.02),_),yield;for(let W of[ka,Ir])M(y,oi(nn([Je(48,1,(ct,At)=>{let wt=ee(-.2,Math.PI+.2,ct);return[W+Math.cos(wt)*Ha*1.02,Math.max(.2,cc+Math.sin(wt)*Ha*1.02),ee(.86,.42,At)]}),(()=>{let ct=new cs(Ha*1.02,40,-.24,Math.PI+.48);return ct.translate(W,cc,.44),ct})()])),_);yield;{let W=(At,wt)=>Je(10,40,(_t,U)=>{let D=ee(-.575,.575,U),X=Math.pow(Math.abs(D)/.6,2.6),Q=ee(-1.17,-1.372+.1*X,_t);return[Q,Bi(-1.165,Math.abs(D))-.01+(Q+1.165)*.2-(At?.018+.03*_t*(1-_t)*2:0),D]}),ct=Je(2,40,(At,wt)=>{let _t=ee(-.575,.575,wt),U=Math.pow(Math.abs(_t)/.6,2.6),D=-1.372+.1*U;return[D,Bi(-1.165,Math.abs(_t))-.01+(D+1.165)*.2-.018*At,_t]});M(y,nn([W(0),W(1),ct]),p)}yield;{let W=Je(20,28,(_t,U)=>{let D=U*Math.PI*2,X=Math.pow(1-Math.pow(_t,2.4),.5),Q=Math.cos(D),lt=Math.sin(D),pt=Math.pow(Math.pow(Math.abs(Q),3.4)+Math.pow(Math.abs(lt),3.4),-1/3.4);return[.53+_t*.165,1.022-.012*_t+lt*pt*.066*X*(Q>0?1:.86),.905-.02*_t+Q*pt*.088*X]}),ct=Je(28,1,(_t,U)=>{let D=_t*Math.PI*2,X=Math.cos(D),Q=Math.sin(D),lt=Math.pow(Math.pow(Math.abs(X),3.4)+Math.pow(Math.abs(Q),3.4),-1/3.4)*(1-U);return[.529,1.022+Q*lt*.064,.905+X*lt*.086]});yield,M(y,oi(nn([W,Bs(sn(.6,.985,.72),sn(.62,.982,.86),.022)])),p),M(y,oi(ct),o({color:2106923,roughness:.05,metalness:.9})),yield,M(y,oi(nn([...(_t=>{let U=$h(_t,.885),D=new qe(1,20,12);D.scale(.092,.016,.016),D.translate(_t,.886,U+.014);let X=new qe(1,20,12);return X.scale(.052,.034,.006),X.translate(_t+.03,.88,U-.001),[D,X]})(-.095)])),p),yield,M(y,nn([Bs(sn(-.95,1.45,0),sn(-1.055,1.6,0),.0045),(()=>{let _t=new qe(1,16,8,0,Math.PI*2,0,Math.PI/2);return _t.scale(.055,.035,.026),_t.translate(-.935,1.452,0),_t})()]),d),yield;let wt=(_t,U,D,X)=>Bs(sn(D,Bi(D,Math.abs(_t))+.014,_t),sn(X,Bi(X,Math.abs(U))+.014,U),.007,6);M(y,nn([wt(.34,-.12,1,1.045),wt(-.22,-.6,1.035,.93),Bs(sn(-1.6,1.115,0),sn(-1.575,1.12,.33),.011,8)]),d)}let A=(W,ct)=>$h(Qn(W,-1.8,1.9),Qn(ct,.24,1)),x=W=>Math.pow(Qn(W*1.12),.82),T=(W,ct,At,wt)=>{let Q=(lt,pt)=>{let gt=ee(-12,192,lt),Z=ee(.384,ct(gt),pt),st=W+Math.cos(gt*Ga)*Z,ut=Math.max(.165,.3+Math.sin(gt*Ga)*Z),mt=1-pt,yt=At(gt)*x(mt),Vt=A(st,ut),Ut=st<-1.46?A(-1.46,ut)-(-1.46-st)*.52:0;return[st,ut,Math.max(Vt,Math.min(Ut,Vt+.06))+Math.max(yt*(1-.45*Ge(-1.46,-1.66,st)),wt(gt))]};return nn([Je(96,22,Q),Je(96,3,(lt,pt)=>{let gt=Q(lt,0),Z=ee(-12,192,lt);return[gt[0]-Math.cos(Z*Ga)*.01*pt,gt[1]-Math.sin(Z*Ga)*.01*pt,gt[2]-.075*pt]}),Je(96,1,(lt,pt)=>{let gt=Q(lt,1);return[gt[0],gt[1],ee(gt[2],A(gt[0],gt[1])-.01,pt)]})])};yield;let R=jn([[-12,.392],[20,.402],[40,.435],[58,.49],[77,.528],[94,.548],[109,.585],[122,.645],[128,.652],[142,.512],[160,.432],[175,.412],[192,.392]]),P=jn([[-12,.7],[0,.705],[12,.65],[40,.6],[56,.618],[71,.602],[84,.582],[108,.592],[116,.596],[128,.556],[141,.536],[156,.47],[167,.412],[192,.398]]);yield,yield;let N=T(ka,R,W=>ee(.04,.098,Ge(15,62,W))-.02*Ge(150,185,W),W=>.006+.052*Ge(114,126,W)*(1-Ge(172,190,W)));yield;let F=T(Ir,P,W=>ee(.07,.102,Ge(5,45,W)),W=>.006+.046*Ge(110,117,W)*(1-Ge(160,172,W))),C=(W,ct,At,wt,_t,U)=>{let D=_t-W,X=U-.3,Q=Math.atan2(X,D)/Ga,lt=Math.hypot(D,X),pt=Qn((lt-.384)/(ct(Q)-.384)),gt=1-pt,Z=At(Q)*x(gt),st=A(_t,U),ut=_t<-1.46?A(-1.46,U)-(-1.46-_t)*.52:0;return Math.max(st,Math.min(ut,st+.06))+Math.max(Z*(1-.45*Ge(-1.46,-1.66,_t)),wt(Q))},L=W=>ee(.07,.102,Ge(5,45,W)),G=W=>.006+.046*Ge(110,117,W)*(1-Ge(160,172,W)),Y=(W,ct)=>{let At=[[-1.398,.723],[-1.517,.786],[-1.59,.668],[-1.496,.623]],wt=At.reduce((U,D)=>[U[0]+D[0]/4,U[1]+D[1]/4],[0,0]),_t=At.map(U=>[wt[0]+(U[0]-wt[0])*W,wt[1]+(U[1]-wt[1])*W]);return Je(12,12,(U,D)=>{let X=ee(ee(_t[0][0],_t[1][0],U),ee(_t[3][0],_t[2][0],U),D),Q=ee(ee(_t[0][1],_t[1][1],U),ee(_t[3][1],_t[2][1],U),D);return[X,Q,C(Ir,P,L,G,X,Q)+ct]})};yield;let ot=Y(.8,.016),H=Y(1,.011);yield,M(S.archR,nn([N,F]),p),M(S.archL,Pr(nn([N,F])),p),M(S.archR,ot,_),M(S.archL,Pr(ot),_),M(S.archR,H,p),M(S.archL,Pr(H),p),yield;{let W=[[1.6,.8],[1.585,.94],[1.8,.93],[1.93,.845],[2.03,.7],[2.095,.5],[2.125,.25],[2.13,0]],ct=jh(W.slice(1).concat(W.slice(1,-1).reverse().map(([D,X])=>[D,-X])).map(([D,X])=>[D,0,X]),90).map(D=>[D[0],D[2]]);yield;let At=Kh([[1.6,-.8],[1.6,.8],...ct],.118,.014),wt=Je(70,4,(D,X)=>{let Q=ee(-.86,.86,D);return[Math.min(Os(Math.min(Math.abs(Q),.78),.25,!0),2)+.012+.055*X*X-.1*Ge(.7,.88,Math.abs(Q)),ee(.235,.135,X),Q]}),_t=Va([[1.585,.125],[1.585,.24],[1.655,.236],[1.8,.15],[1.83,.125]],.935,.01);yield;let U=(D,X,Q,lt,pt)=>{let gt=(Z,st)=>{let ut=ee(D,X,Z),mt=ee(Q,lt,Math.pow(Z,1.7)),yt=Os(Math.min(ut,.84),mt,!0)-.012-Math.max(0,ut-.84)*2.2,Vt=ee(.35,1.25,Z),Ut=pt*Math.pow(Math.sin(Math.PI*Math.min(1,.18+Z*.75)),.8)*st;return[yt+Math.cos(Vt)*Ut,mt+.012*st*st,ut+Math.sin(Vt)*Ut]};return nn([Je(28,5,gt),Je(28,5,(Z,st)=>{let ut=gt(Z,st);return ut[1]-=.006,ut}),Je(28,1,(Z,st)=>{let ut=gt(Z,1);return ut[1]-=.006*st,ut})])};yield,M(S.front,nn([At,wt,oi(_t),oi(U(.53,.885,.222,.43,.085))]),u),M(S.front,oi(nn([Bs(sn(2.085,.132,.395),sn(Os(.43,.37,!0)-.004,.372,.435),.0045),Bs(sn(2.085,.13,.395),sn(2.085,.15,.395),.01),Bs(sn(Os(.43,.37,!0)-.01,.372,.435),sn(Os(.43,.37,!0)+.008,.372,.435),.01)])),g)}yield;{let W=Kh([[.88,.78],[.88,.905],[.7,.885],[0,.88],[-.7,.89],[-.88,.925],[-.88,.78]],.122,.022,.005),ct=(wt,_t)=>Uy(Va(Fy(wt),0,.01),(U,D,X)=>[U,D,X+Math.max(A(U,D)+.012,ee(_t,A(U,.4),Ge(.14,.34,D)*.6))]);yield;let At=nn([W,ct([[.885,.13],[.872,.312],[.8,.312],[.755,.235],[.69,.13]],.905),ct([[-.885,.13],[-.875,.292],[-.7,.282],[-.63,.225],[-.535,.13]],.925),Je(30,2,(wt,_t)=>{let U=ee(.82,-.82,wt);return[U,ee(.142,.235,_t),ee(.862,A(U,.24)+.002,_t)]})]);M(S.skirtR,At,u),M(S.skirtL,Pr(At),u)}yield;{let W=gt=>Os(Math.min(.66,gt),.32,!1),ct=[[.705,.14],[.675,.215],[.645,.282],[.6,.292],[.19,.296],[.155,.275],[.125,.205],[.098,.137]],At=jh(ct.map(gt=>[gt[0],gt[1]]),60);yield;let wt=Je(60,6,(gt,Z)=>{let[st,ut]=At[Math.round(gt*60)],mt=Z*Math.PI*1.5,yt=.011;return[W(st)-.052+Math.cos(mt)*yt*2.2,ut+Math.sin(mt)*yt,st]}),_t=Je(60,6,(gt,Z)=>{let[st,ut]=At[Math.round(gt*60)];return[ee(W(st)-.055,W(st)+.24,Z),ee(ut,ut-.045,Z),st]}),U=gt=>Va([[W(gt)-.085,.122],[W(gt)-.06,.255],[W(gt)-.02,.285],[W(gt)+.2,.235],[W(gt)+.16,.135]],gt,.007,.002),D=Je(20,3,(gt,Z)=>{let st=ee(-.13,.13,gt);return[ee(W(0)-.035,W(0)+.2,Z),ee(.222,.205,Z),st]}),X=Je(20,2,(gt,Z)=>{let st=ee(-.13,.13,gt);return[W(0)-.035,ee(.222,.19,Z),st]});yield;let Q=(()=>{let gt=[[.655,.245],[.8,.25],[.835,.235],[.868,.142]],Z=jh(gt,24),st=ut=>ee(W(.64)-.07,-1.62,Ge(.62,.88,ut));return nn([Je(24,5,(ut,mt)=>{let[yt,Vt]=Z[Math.round(ut*24)];return[ee(st(yt)-.075,st(yt)+.1,mt),Vt+.02*mt,yt]}),Je(24,2,(ut,mt)=>{let[yt,Vt]=Z[Math.round(ut*24)];return[st(yt)-.075,Vt-.012*mt,yt]}),Va([[-1.6,.15],[-1.6,.25],[-1.76,.28],[-1.795,.268],[-1.765,.148]],.872,.008)])})();yield,M(S.rear,oi(nn([wt,_t,U(.49),U(.32),Q])),u),M(S.rear,nn([D,X]),u);let lt=new yi([[.04,-.16],[.041,0],[.0445,.006],[.0485,0],[.0485,-.14]].map(gt=>new vt(...gt)),36);lt.rotateZ(Math.PI/2),lt.translate(W(.584)-.085,.196,.584);let pt=new cs(.041,28);pt.rotateY(-Math.PI/2),pt.translate(W(.584)-.02,.196,.584),M(S.rear,oi(lt),g),M(S.rear,nn([oi(pt),Je(20,2,(gt,Z)=>{let st=ee(-.7,.7,gt);return[W(Math.abs(st))+.17,ee(.13,.3,Z),st]})]),_)}yield;{let W=(X,Q)=>[.084+(1288-X)*.0019,.88+(760-Q)*.0019],ct=[[1883,526],[1979,531],[2020,524],[2044,512],[2070,484],[2094,449],[2140,444],[2184,432],[2194,436],[2188,469],[2150,536],[2130,557],[2097,578],[2083,598],[2080,618],[2098,663],[2054,635],[2014,598],[1970,578],[1899,575]].map(X=>W(...X)),At=(X,Q)=>{let lt=wt(X,Q),pt=Ge(1.17,1.45,Q)*Ge(-1.14,-1.5,X);return ee(lt+.008,.672,pt)},wt=(X,Q)=>{let lt=Math.max(0,Q-1.075),pt=.672-(-2.35+Math.sqrt(5.52+14.4*lt))/7.2,gt=.745;if(Bi(X,pt)<=Q)return pt;for(let Z=0;Z<16;Z++){let st=(pt+gt)/2;Bi(X,st)>Q?pt=st:gt=st}return pt};yield;let _t=(()=>{let X=tu(ct,!0),Q=X.getPoints(),lt=new us(X),pt=[],gt=new ba().setFromPoints(Q),Z=.012,st=(Zt,I)=>{let E=!1;for(let V=0,J=Q.length-1;V<Q.length;J=V++)Q[V].y>I!=Q[J].y>I&&Zt<(Q[J].x-Q[V].x)*(I-Q[V].y)/(Q[J].y-Q[V].y)+Q[V].x&&(E=!E);return E},ut=(Zt,I)=>{let E=null,V=9;for(let J=0,at=Q.length-1;J<Q.length;at=J++){let bt=Q[at].x,Et=Q[at].y,ht=Q[J].x-bt,ft=Q[J].y-Et,It=Qn(((Zt-bt)*ht+(I-Et)*ft)/(ht*ht+ft*ft||1)),Xt=bt+ht*It,Lt=Et+ft*It,Ct=Math.hypot(Zt-Xt,I-Lt);Ct<V&&(V=Ct,E=[Xt,Lt])}return[E,V]},mt=Math.ceil((gt.max.x-gt.min.x)/Z)+2,yt=Math.ceil((gt.max.y-gt.min.y)/Z)+2,Vt=new Map,Ut=[],$t=[],Qt=[],B=(Zt,I,E)=>{let V=Zt+","+I+","+E;if(Vt.has(V))return Vt.get(V);let J=gt.min.x+(Zt-1)*Z,at=gt.min.y+(I-1)*Z,bt=st(J,at),[Et,ht]=ut(J,at);bt||(J=Et[0],at=Et[1],ht=0);let ft=.015*Math.sqrt(1-Math.pow(1-Math.min(1,ht/.018),2))+5e-4;return Vt.set(V,Ut.length/3),Ut.push(J,at,At(J,at)+E*ft),Ut.length/3-1};for(let Zt=0;Zt<mt;Zt++)for(let I=0;I<yt;I++)if([[Zt,I],[Zt+1,I],[Zt+1,I+1],[Zt,I+1]].map(([V,J])=>st(gt.min.x+(V-1)*Z,gt.min.y+(J-1)*Z)).some(Boolean))for(let V of[1,-1]){let J=[B(Zt,I,V),B(Zt+1,I,V),B(Zt+1,I+1,V),B(Zt,I+1,V)];$t.push(J[0],J[1],J[2],J[0],J[2],J[3])}let ue=new Ee;return ue.setAttribute("position",new te(Ut,3)),ue.setIndex($t),ue.computeVertexNormals(),ue})();yield;let U=Je(60,26,(X,Q)=>{let lt=ee(-.668,.668,X),pt=Math.abs(lt)/.668,gt=Q*2*Math.PI,Z=(1-Math.cos(gt))/2,st=.5*.15*1.35*(Math.sqrt(Z)*1.2-Z*.9-Z*Z*.3)*Math.sign(Math.sin(gt))*.72,ut=.2*(1-.12*Ge(.7,1,pt)),mt=ee(1.503,1.45,Ge(.4,.98,pt)),yt=.022*Z+.03*Z*Z;return[-1.44-ut*Z,mt+yt+st*.3,lt]}),D=X=>Va([[-1.225,1.402],[-1.3,1.462],[-1.372,1.505],[-1.4,1.513],[-1.52,1.514],[-1.545,1.498],[-1.43,1.486],[-1.385,1.392],[-1.36,1.375]],X,.012,.003);yield,M(S.wing,oi(_t),u),M(S.wing,nn([U,oi(D(.168))]),u)}yield;{let W=U=>{let D=U/2;return new yi([[.205,-D+.012],[.212,-D+.002],[.245,-D],[.285,-D+.006],[.306,-D+.022],[.317,-D+.05],[.3185,-D+.09],[.3185,D-.09],[.317,D-.05],[.306,D-.022],[.285,D-.006],[.245,D],[.212,D-.002],[.205,D-.012]].map(X=>new vt(...X)),72)},ct=U=>{let D=U/2;return new yi([[.222,D-.004],[.2235,D+.001],[.217,D+.003],[.213,D-.006],[.209,D-.03],[.196,D-.042],[.19,D-.085],[.186,D-.16],[.186,-D+.02]].map(Q=>new vt(...Q)),72)},At=(U,D)=>{let X=U/2,Q=X-.055,lt=X-.085,pt=[[.038,.046],[.075,.04],[.125,.033],[.165,.035],[.198,.05]];return Je(14,16,(Z,st)=>{let ut=Z*(pt.length-1),mt=Math.min(pt.length-2,Math.floor(ut)),yt=ut-mt,Vt=ee(pt[mt][0],pt[mt+1][0],yt),Ut=ee(pt[mt][1],pt[mt+1][1],yt),$t=st*Math.PI*2,Qt=Math.cos($t),B=Math.sin($t),ue=Math.pow(Math.pow(Math.abs(Qt),7)+Math.pow(Math.abs(B),7),-1/7),Zt=ee(lt,Q,Z*Z*.6+Z*.4)+B*ue*.013*(1-.25*Math.abs(Qt*ue));return[Vt*Math.cos(D)-Qt*ue*Ut*Math.sin(D),Zt,Vt*Math.sin(D)+Qt*ue*Ut*Math.cos(D)]})},wt=U=>{let D=U/2,X=new yi([[0,D-.066],[.026,D-.066],[.03,D-.07],[.032,D-.08],[.058,D-.083],[.062,D-.092],[.062,D-.12]].map(lt=>new vt(...lt)),40),Q=[];for(let lt=0;lt<5;lt++){let pt=(lt+.5)/5*Math.PI*2,gt=new Ki(.0065,.0065,.02,6);gt.translate(Math.cos(pt)*.046,D-.078,Math.sin(pt)*.046),Q.push(gt)}return[X,...Q]},_t=U=>{let D=[];for(let X=0;X<44;X++){let Q=X/44*Math.PI*2,lt=X%2?1:-1,pt=new _i(.004,U*.24,.006);pt.rotateX(lt*.5),pt.translate(.3172,lt*U*.24,0),pt.rotateY(Q),D.push(pt)}for(let X of[-.05,.05]){let Q=new Di(.3176,.0045,6,72);Q.rotateX(Math.PI/2),Q.translate(0,X,0),D.push(Q)}return nn(D)};for(let[U,D,X]of[[ka,.285,.832],[Ir,.305,.822]]){let Q=[[W(D),m],[_t(D),_],[nn([ct(D),...[0,1,2,3,4].map(lt=>At(D,lt/5*Math.PI*2)),...wt(D)]),v],[(()=>{let lt=new Ki(.15,.15,.02,48);return lt.translate(0,D/2-.155,0),lt})(),b],[(()=>{let lt=new _i(.075,.05,.15);return lt.translate(-.125,D/2-.135,0),lt})(),d]];for(let[lt,pt]of Q)yield,lt.rotateX(Math.PI/2),lt.translate(U,.3185,X),M(S.wheelR,Qh(lt),pt),M(S.wheelL,Pr(lt),pt)}}let K={front:[.55,-.02,0],archR:[0,.05,.55],archL:[0,.05,-.55],skirtR:[0,-.05,.62],skirtL:[0,-.05,-.62],rear:[-.5,-.02,0],wing:[-.3,.42,0],wheelR:[0,0,-.085],wheelL:[0,0,.085]},j={group:y,lamp:a,parts:S,set onload(W){n=W},explode(W){for(let ct in K)S[ct].position.set(...K[ct].map(At=>At*W))},names:[["Front splitter","front",sn(2.1,.16,.5)],["Wide arches","archR",sn(-1.2,.86,.95)],["Side skirts","skirtR",sn(0,.15,.9)],["Rear diffuser","rear",sn(-1.86,.22,.3)],["Rear wing","wing",sn(-1.55,1.54,0)]]};if(typeof window<"u"&&window.NOKIT)for(let W of["front","archL","archR","skirtL","skirtR","rear","wing"])S[W].visible=!1;return Object.assign(y,{api:j})}var Lr={Build:["web-builder","motion-3d-builder","app-builder","engine-developer","case-study-writer","design-librarian","content-designer","solutions-architect","manufacturing-specialist"],Review:["reviewer","ux-psychologist","accessibility-auditor","performance-seo","eval-runner","acceptance-tester","conversion-cro"],Security:["web-security","ai-agent-security","electron-security","sql-security","network-security","dependency-auditor","privacy-guard","legal-compliance"],Support:["explorer","scribe","researcher","maintenance","cost-monitor","release-coordinator","product-manager"],Business:["client-manager","finance","business-expert","business-analyst","commercial-proposal","delivery-manager"]},eu={"web-builder":"Builds and edits websites and pages.","motion-3d-builder":"Makes 3D scenes, intros and motion.","app-builder":"Builds desktop and mobile apps.","engine-developer":"Writes engine code, with tests.","case-study-writer":"Writes case studies. Every claim points to a file.","design-librarian":"Files every design, pattern and style.","content-designer":"Writes headings, buttons and error messages.","solutions-architect":"Draws the system from the real code.","manufacturing-specialist":"Checks if a part can really be made.",reviewer:"Checks another agent\u2019s work. Never edits it.","ux-psychologist":"Checks that a page is easy to read and trust.","accessibility-auditor":"Tests keyboard, focus and screen readers.","performance-seo":"Checks speed and search before launch.","eval-runner":"Reruns the checks on every changed page.","acceptance-tester":"Tests the installed app like a real user.","conversion-cro":"Checks that a buyer can find and order.","web-security":"Reviews a site before launch. Read-only.","ai-agent-security":"Looks for ways to trick the agents.","electron-security":"Reviews the desktop apps.","sql-security":"Reviews anything that talks to a database.","network-security":"Checks what my PC exposes.","dependency-auditor":"Checks outside packages for problems.","privacy-guard":"Stops personal data leaving with the work.","legal-compliance":"Checks licences, notices and claims.",explorer:"Finds the right files fast.",scribe:"Writes down what was done and learned.",researcher:"Looks things up for a task.",maintenance:"Reports which updates are safe.","cost-monitor":"Counts what the agents use.","release-coordinator":"Writes the handover for each release.","product-manager":"Keeps the plan for each product.","client-manager":"Keeps one note for each client.",finance:"Drafts quotes and tracks costs. Never pays.","business-expert":"Works out prices and plans.","business-analyst":"Turns a loose request into clear requirements.","commercial-proposal":"Drafts proposals. I send them.","delivery-manager":"Keeps a client project on time."},By=Object.values(Lr).flat(),kf=["orchestrator","builder agent","vault-manager","it-security","manufacturing-expert","offline-llm","researcher agent"],zy=["Task list","Results","Lessons","Projects","Graphs","Logs","Skills list","Design library","3D guide","UX guide","App guide","Style library","Notes index","Products","Rules"],Hf=["Agent Chat","MCP gateway","Knowledge engine","Signed approvals","Task locks","Audit log","Secret scan","Usage guard","Learning loop","Shared skills"],ky=["BPD Capture","Dog Breed Classifier","Fusion 360 plinth","Nest plugin","Design Playground","Spotlight Shelf","Gyro Winder","Dime3","Chillipepper 3D","Fire & Co","Grapevine Church","CM Carbons","Swift body kit"],Hy=["AI and agents","Software","Maker and CNC","Web and 3D"],In=[["CHAMP OS","hub"],...Hf.map(i=>[i,"part"]),...zy.map(i=>[i,"vault"]),...ky.map(i=>[i,"project"]),...Hy.map(i=>[i,"skill"]),...kf.map(i=>[i,"fleet"]),...By.map(i=>[i,"role"])],Vf={hub:"The system itself",role:"Role agent",fleet:"Fleet agent",vault:"Part of the notes",part:"Part of the system",project:"Project",skill:"Skill area"},Vy=[["CHAMP OS",...Hf,"orchestrator","Task list","AI and agents","Software","Rules"],["Knowledge engine","Notes index","Graphs","Projects","Lessons","Design library"],["Task list","Task locks","Results","Signed approvals"],["Agent Chat","Signed approvals","orchestrator"],["MCP gateway","Audit log","Knowledge engine","Task list"],["Learning loop","Lessons"],["Shared skills","Skills list"],["orchestrator",...kf.slice(1)],["Design library","Style library","3D guide","UX guide"],["web-builder","Design library","Style library","Fire & Co","Chillipepper 3D","Grapevine Church"],["motion-3d-builder","3D guide","Style library","Gyro Winder","CM Carbons"],["app-builder","App guide","BPD Capture","Agent Chat"],["engine-developer","Nest plugin","Knowledge engine"],["case-study-writer","Graphs","BPD Capture","Dog Breed Classifier"],["design-librarian","Design library","Design Playground"],["content-designer","UX guide"],["solutions-architect","Graphs"],["manufacturing-specialist","Gyro Winder","Swift body kit","Dime3","manufacturing-expert"],["reviewer","Results"],["ux-psychologist","UX guide","Design library","Lessons"],["accessibility-auditor","UX guide"],["performance-seo","Results"],["eval-runner","Results"],["acceptance-tester","Products"],["conversion-cro","Shared skills","UX guide"],["web-security","Projects","it-security"],["ai-agent-security","Rules","it-security"],["electron-security","Agent Chat","it-security"],["sql-security","Projects","it-security"],["network-security","it-security"],["dependency-auditor","it-security"],["privacy-guard","Secret scan","Projects"],["legal-compliance","Projects"],["explorer","Knowledge engine"],["scribe","Results","Projects","Lessons","vault-manager"],["researcher","researcher agent"],["maintenance","Logs"],["cost-monitor","Usage guard","Logs"],["release-coordinator","Products","Projects"],["product-manager","Products"],["client-manager","Projects"],["finance","Projects"],["business-expert","Dime3"],["business-analyst","Rules"],["commercial-proposal","Projects"],["delivery-manager","Projects","Products"],["BPD Capture","Software","Web and 3D"],["Dog Breed Classifier","AI and agents"],["Fusion 360 plinth","AI and agents","Maker and CNC"],["Nest plugin","Software","Maker and CNC"],["Design Playground","Web and 3D","Software"],["Spotlight Shelf","Web and 3D"],["Gyro Winder","Web and 3D","Maker and CNC"],["Dime3","Maker and CNC"],["Chillipepper 3D","Web and 3D"],["Fire & Co","Web and 3D"],["Grapevine Church","Web and 3D"],["CM Carbons","Web and 3D","Maker and CNC"],["Swift body kit","Maker and CNC","Web and 3D"]],Bf=new Map(In.map((i,t)=>[i[0],t])),zf=new Set,Dr=[];for(let[i,...t]of Vy)for(let e of t){let n=Bf.get(i),s=Bf.get(e);if(n==null||s==null)throw new Error("Unknown name: "+i+" or "+e);let r=Math.min(n,s)+"-"+Math.max(n,s);n!==s&&!zf.has(r)&&(zf.add(r),Dr.push([n,s]))}var Gf=i=>(i=i.trim().toLowerCase(),i?In.map((t,e)=>[t[0].toLowerCase().indexOf(i),e]).filter(t=>t[0]>=0||(eu[In[t[1]][0]]||"").toLowerCase().includes(i)).sort((t,e)=>(t[0]<0)-(e[0]<0)||t[0]-e[0]).map(t=>t[1]):[]);var $e=(i=0,t=0,e=0)=>new z(i,t,e),Wa=i=>new xe(i),zn=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),Xa=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),li=8378566,Qi=16757852,mn=i=>new Yn({toneMapped:!1,transparent:!0,...i}),hc=i=>new os({toneMapped:!1,transparent:!0,depthWrite:!1,...i}),Gy=i=>new Promise((t,e)=>{let n=document.createElement("script");n.src=i,n.onload=t,n.onerror=e,document.head.append(n)}),Wf=11,kn=()=>(Wf=Wf*16807%2147483647)/2147483647,nu=new Ce,bi=new xe;function*Xf({scene:i,HAND:t,env:e,wake:n,say:s,small:r,wave:a,comet:o}){let l={},c=(g,p)=>{let _=new Ie;_.visible=!1,i.add(_);let b=p(_),y={id:g,g:_,k:0,to:0,open:0,core:1,tags:()=>[],act(){},step(){},enter(){},leave(){}};for(let S in y)S in b||(b[S]=y[S]);l[g]=b},h=function*(g,p){let _;c(g,S=>(_={g:S},{}));let b=yield*p(l[g].g),y=l[g];for(let S of["id","g","k","to","open","core","tags","act","step","enter","leave"])S in b||(b[S]=y[S]);l[g]=b},f=(g,p,_="")=>s(g,p,_);yield,c("architecture",g=>{let p=new Ki(.165,.165,.0045,6),_=new As(p),b=[];for(let A=0;A<8;A++){let x=new Ie,T=new me(p,mn({color:866867,opacity:.55,depthWrite:!1})),R=new Ii(_,hc({color:li})),P=new me(new Di(.032,.0016,8,48),mn({color:li}));P.rotation.x=Math.PI/2,x.add(T,R,P),x.rotation.y=Math.PI/6,g.add(x),b.push({p:x,f:T,e:R,inner:P,l:0})}let y=new me(new qe(.013,20,14),mn({color:16769712}));g.add(y);let S=-1,M=-1;return{core:0,open:.9,act(A,x){A==="layer"&&(S=+x),A==="send"&&(M=0,S=-1,f("architecture","You ask for something. It goes down one layer at a time."))},enter(){S=-1,M=-1},get pick(){return M>=0?Math.min(7,Math.floor(M)):S},set pick(A){S=A},step(A,x){let T=zn(this.k);M>=0&&(M+=x?9:A*1.25,M>=8.4&&(M=-1,S=0,f("architecture","The work comes back up to me. Nothing goes out until I sign it.","yes"),a())),g.position.set(t.x,t.y+.02,t.z),g.rotation.set(.3,this.t=(this.t||0)+(x?0:A*.14),0);let R=M>=0?Math.min(7,Math.floor(M)):S;b.forEach((P,N)=>{P.l+=((N===R?1:0)-P.l)*(x?1:Math.min(1,A*9)),P.p.position.y=(3.5-N)*.058*T+P.l*0;let F=(.35+.65*T)*(1+.1*P.l)*(N===0?.62:N===1?.8:1);P.p.scale.set(F,1,F),bi.set(li).lerp(Wa(Qi),P.l),P.e.material.color.copy(bi),P.inner.material.color.copy(bi),P.e.material.opacity=T*(.45+.55*P.l),P.inner.material.opacity=T*.7,P.f.material.color.set(866867).lerp(Wa(8011016),P.l),P.f.material.opacity=T*(.42+.3*P.l)}),y.visible=M>=0,M>=0&&(y.position.y=(3.5-M+.5)*.058)},get busy(){return M>=0}}});let u=Object.values(Lr).flat(),d=-1,m="",v=Array.from({length:93},()=>$e());return yield,c("agents",g=>({act(p,_){if(p==="group"){m=m===_?"":_,d=-1;let b=Lr[m];f("agents",b?"Some of them: "+b.join(", ")+".":"")}},enter(){m="",d=-1,f("agents","")},lights:v,lit:p=>{let _=p%2===0?u[p/2]:null;return m?_&&Lr[m].includes(_)?1.5:.12:1},tags(){return v.map((p,_)=>{let b=_%2===0?u[_/2]:null;return b&&(!m||Lr[m].includes(b))?{t:b,p,pri:p.z+(m?1:0),cls:m?"hot":""}:null}).filter(p=>p&&p.p.z>-.1)}})),yield,c("human-approval",g=>{let p=[0,1].map(M=>{let A=new me(new Di(.118,.0042,10,64,Math.PI*.86),mn({color:Qi}));A.rotation.z=M*Math.PI+Math.PI*.07;let x=new Ie;return x.add(A),g.add(x),x}),_=[0,1,2,3].map(M=>{let A=new me(new _i(.012,.03,.008),mn({color:Qi})),x=M*Math.PI/2+Math.PI/4;return A.position.set(Math.cos(x)*.118,Math.sin(x)*.118,0),A.rotation.z=x-Math.PI/2,g.add(A),A}),b=0,y=0,S=0;return{act(M){M==="fake"&&(S=1,y=0),M==="real"&&(y=1,S=0)},enter(){b=y=S=0},step(M,A){b+=(y-b)*(A?1:Math.min(1,M*4)),S=Math.max(0,S-M*.8),g.position.copy(t),g.position.x+=A?0:Math.sin(S*34)*.012*S,g.rotation.y=.25,bi.set(Qi).lerp(Wa(16734789),S).lerp(Wa(li),b),p.forEach((x,T)=>{let R=T?-1:1;x.position.y=R*.05*b,x.children[0].material.color.copy(bi),x.children[0].material.opacity=zn(this.k)*(1-.75*b)}),_.forEach((x,T)=>{x.material.color.copy(bi),x.material.opacity=zn(this.k)*(1-b),x.scale.y=1-b*.7}),g.scale.setScalar(1.35-.35*zn(this.k)+.25*b)},get busy(){return S>0||Math.abs(y-b)>.003}}}),yield,c("workflow",g=>{let _=Array.from({length:5},(C,L)=>{let G=(L/4-.5)*2;return $e(Math.sin(G)*.36,.16-.1*(1-Math.cos(G))*2.2+.02,(Math.cos(G)-1)*.22)}),b=_.map(C=>{let L=new me(new Di(.04,.0032,10,48),mn({color:li}));return L.position.copy(C),g.add(L),{m:L,l:0}}),y=new Pi(_),S=new dr(new Ee().setFromPoints(y.getPoints(60)),hc({color:3964787}));g.add(S);let M=new me(new qe(.018,20,14),mn({color:16769712}));g.add(M);let A=[[0,1.1,"Explore: it reads the project first and changes nothing."],[1,1.3,"Build: one agent makes the change. The file is locked for it."],[2,1.5,"Review: a different agent finds a mistake and sends it back.","no"],[1,1.2,"Build again: the mistake is fixed."],[2,1.2,"Review: this time it passes."],[3,1.3,"Check: UX, security and privacy have a look."],[4,0,"It waits for me. Press \u201CApprove it\u201D.","yes"]],x=-1,T=0,R=0,P=!1,N=C=>document.querySelectorAll("#workflow .road li").forEach((L,G)=>{L.classList.toggle("at",G===C),L.classList.toggle("back",G===C&&A[x]?.[3]==="no")}),F=C=>{x=C,T=0;let L=A[C];f("workflow",L[2],L[3]),N(L[0])};return{core:0,open:.8,enter(){x=-1,R=0,P=!1,N(-1),f("workflow",""),document.getElementById("yes5").hidden=!0},act(C){C==="run"&&(P=!1,R=0,document.getElementById("yes5").hidden=!0,F(0)),C==="approve"&&(document.querySelector("#workflow [data-do=run]").focus({preventScroll:!0}),document.getElementById("yes5").hidden=!0,P=!0,x=-1,N(4),f("workflow","Approved. Now it may go out, and the scribe writes down what was learned.","yes"),o())},step(C,L){let G=zn(this.k);if(g.position.copy(t),g.position.z+=.05,x>=0){T+=C;let Y=A[x][0];R+=Xa(Y-R,-C*1.7,C*1.7),L&&(R=Y),Math.abs(Y-R)<.01&&A[x][1]&&T>A[x][1]+.5&&F(x+1),!A[x][1]&&Math.abs(Y-R)<.01&&(document.getElementById("yes5").hidden=!1)}b.forEach((Y,ot)=>{let H=x>=0&&A[x][0]===ot&&Math.abs(R-ot)<.3?1:0;Y.l+=(H-Y.l)*Math.min(1,C*8),Y.m.scale.setScalar(G*(1+.28*Y.l)),Y.m.material.opacity=G*(.65+.35*Y.l),Y.m.material.color.set(li).lerp(Wa(x>=0&&A[x][3]==="no"?16734789:Qi),Y.l),Y.m.rotation.y=(ot/4-.5)*1.2}),S.material.opacity=G*.8,M.visible=G>.4&&!P,y.getPoint(Xa(R/4),M.position),M.scale.setScalar(G)},get busy(){return x>=0}}}),yield*h("shared-memory",function*(g){let p=[],_=(U,D)=>{for(;;){let X=kn()*6.2832,Q=kn()*2-1,lt=Math.sqrt(1-Q*Q),pt=$e(Math.cos(X)*lt,Q,Math.sin(X)*lt),gt=Math.cbrt(U+(D-U)*kn());if(Math.abs(pt.z)<.07)continue;let Z=.295,st=pt.y<0?.15-.035*Math.max(0,pt.x):.215-.03*Math.max(0,pt.x),ut=.2,mt=1+.035*Math.sin(11*pt.x+5*Math.sin(5*pt.y))*Math.cos(9*pt.y+3*pt.z);return $e(pt.x*Z*gt*mt,pt.y*st*gt*mt,pt.z*ut*gt*mt+Math.sign(pt.z)*.008)}},b=U=>Math.sin(U.x*46+3.2*Math.sin(U.y*24)+U.z*9)*Math.cos(U.y*38+2*Math.sin(U.x*21)),y=(U,D)=>{for(let X of p)if(X.distanceTo(U)<D)return!1;return!0};for(let U=0;p.length<In.length&&U<9e3;U++){U%64===0&&(yield);let D=_(.16,.86);y(D,.047-U*2e-6)&&p.push(D)}for(let U=0;p.length<900&&U<6e4;U++){U%128===0&&(yield);let D,X=kn();if(X<.13){let Q=kn()*6.28,lt=kn()*2-1,pt=Math.sqrt(1-lt*lt);D=$e(-.185+Math.cos(Q)*pt*.085,-.15+lt*.052,Math.sin(Q)*pt*.115)}else if(X<.17){let Q=kn(),lt=kn()*6.28;D=$e(-.075-.03*Q+Math.cos(lt)*.024,-.14-.13*Q,Math.sin(lt)*.024)}else if(D=_(.9,1),b(D)<-.05)continue;y(D,.0135)&&p.push(D)}let S={part:$e(0,.08,.1),vault:$e(-.16,.1,-.05),project:$e(.18,.06,.05),skill:$e(.1,.16,-.05),fleet:$e(-.05,-.12,.12),role:$e(-.02,-.02,0)},M=p.slice(0,In.length),A=In.map(()=>null);A[0]=$e(0,.02,.06),In.forEach(([,U],D)=>{if(!D)return;let X=0,Q=9;M.forEach((lt,pt)=>{let gt=lt.distanceTo(S[U])+kn()*(U==="role"?.35:.05);gt<Q&&(Q=gt,X=pt)}),A[D]=M.splice(X,1)[0]}),yield;let x=p.slice(In.length),T=[];for(let U=0;U<x.length;U++){let D=x[U];U%24===0&&(yield),[...x.map((X,Q)=>[D.distanceTo(X),X,Q]).filter(X=>X[2]>U&&X[0]<.034).sort((X,Q)=>X[0]-Q[0]).slice(0,2),...U%5?[]:A.map(X=>[D.distanceTo(X),X,0]).sort((X,Q)=>X[0]-Q[0]).slice(0,1).filter(X=>X[0]<.09)].forEach(X=>T.push(...D.toArray(),...X[1].toArray()))}yield;let R=new Ee;R.setAttribute("position",new te(T,3));let P=new Ii(R,hc({color:5086348,opacity:0}));g.add(P);let N=new Ee;N.setAttribute("position",new te(Dr.flatMap(([U,D])=>[...A[U].toArray(),...A[D].toArray()]),3)),N.setAttribute("color",new te(new Float32Array(Dr.length*6),3));let F=new Ii(N,hc({vertexColors:!0,blending:wa}));g.add(F);let C=new qe(1,12,8),L=new xi(C,mn({color:7325108}),x.length),G=new xi(C,mn({}),In.length);x.forEach((U,D)=>{let X=.0019+kn()*.0011;L.setMatrixAt(D,nu.makeScale(X,X,X).setPosition(U))}),g.add(L,G),[P,F,L,G].forEach(U=>U.frustumCulled=!1);let Y={hub:16767392,role:10480088,fleet:8832511,vault:16761710,part:16752714,project:16748395,skill:15988725},ot={hub:.0125,part:.0074,project:.0074,skill:.0082,vault:.0062,fleet:.0058,role:.0052},H=-1,K=null,j=-1,W=1,ct=U=>Dr.filter(D=>D[0]===U||D[1]===U).map(D=>D[0]===U?D[1]:D[0]),At=document.getElementById("found"),wt=()=>{W=1;let U=H>=0?ct(H):K?K.slice(0,8):[];At.replaceChildren(...U.slice(0,8).map(D=>{let X=document.createElement("li"),Q=document.createElement("button");return Q.type="button",Q.className="chip",Q.textContent=In[D][0],Q.onclick=()=>{_t(D),(At.querySelector("button")||document.getElementById("q")).focus({preventScroll:!0})},X.append(Q),X}))},_t=U=>{H=U;let[D,X]=In[U],Q=ct(U);f("shared-memory",`<b>${D}</b> ${eu[D]||Vf[X]+"."} It connects to ${Q.length} other${Q.length===1?"":"s"}${Q.length>8?". Here are 8":""}:`,"html"),wt(),n()};return{core:.3,open:0,home:A,choose:_t,get pick(){return H},enter(){H=-1,K=null,j=-1,wt(),f("shared-memory",`${In.length} names from the system. The small dots stand for notes that stay private.`),document.getElementById("q").value=""},act(U,D){if(U==="find"){H=-1;let X=Gf(D||"");K=D&&D.trim()?X:null,f("shared-memory",K?K.length?`${K.length} name${K.length===1?" matches":"s match"}. ${K.length>8?"Showing 8. ":""}Press one to see what it connects to.`:"No name matches that. Try \u201Csecurity\u201D or \u201Cweb\u201D.":"Type a word, or press a name."),wt(),n()}},hover(U){U!==j&&(j=U,W=1)},at:(U,D)=>D.copy(A[U]).applyMatrix4(g.matrixWorld),tags(){let U=H>=0?new Set([H,...ct(H)]):K?new Set(K):null;return In.map(([D,X],Q)=>{if(U&&!U.has(Q)&&Q!==j)return null;let lt=this.at(Q,$e());return{t:D,p:lt,id:Q,pri:(Q===H||Q===j?9:0)+(U?3:0)+{hub:2,part:.3,project:.34,skill:.3,vault:.28,fleet:.12,role:.16}[X]+(lt.z-t.z)*1.6,cls:Q===H||Q===j?"hot":X==="role"||X==="fleet"?"":"big"}}).filter(D=>D&&(U||D.p.z>t.z-.03))},step(U,D){let X=zn(this.k);if(g.position.set(t.x,t.y+.205,t.z-.02),g.scale.setScalar(.12+.88*X),j<0&&(this.t=(this.t??.35)+(D?0:U*(H>=0||K?.05:.13))),g.rotation.set(.1,this.t+(this.drag||0),0),g.updateMatrixWorld(),P.material.opacity=.42*X*(H>=0||K?.4:1),L.material.opacity=X*(H>=0||K?.4:.85),F.material.opacity=X,G.material.opacity=X,W){W=0;let Q=H>=0?new Set([H,...ct(H)]):K?new Set(K):null,lt=N.attributes.color;In.forEach(([,pt],gt)=>{let Z=!Q||Q.has(gt),st=ot[pt]*(gt===H||gt===j?1.7:Z&&Q?1.25:1)*(Z?1:.6);G.setMatrixAt(gt,nu.makeScale(st,st,st).setPosition(A[gt])),G.setColorAt(gt,bi.set(Y[pt]).multiplyScalar(Z?1:.28))}),G.instanceMatrix.needsUpdate=G.instanceColor.needsUpdate=!0,Dr.forEach(([pt,gt],Z)=>{let st=H>=0?pt===H||gt===H:j>=0&&(pt===j||gt===j),ut=st?[1,.42,.1]:Q?[.006,.016,.014]:[.022,.07,.06];lt.setXYZ(Z*2,...ut),lt.setXYZ(Z*2+1,...ut)}),lt.needsUpdate=!0}}}}),yield,c("security",g=>{let p=new _a(new Is(1,4)),_={on:{value:0},hit:{value:$e(0,0,1)},h:{value:0},t:{value:0}},b=new Ii(p,new Ye({uniforms:_,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 o; varying float f; void main(){ o = normalize(position); vec4 p = modelViewMatrix * vec4(position, 1.); f = abs(dot(normalize(normalMatrix * position), normalize(-p.xyz))); gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec3 o; varying float f; uniform vec3 hit; uniform float on, h, t; void main(){ float d = acos(clamp(dot(o, hit), -1., 1.)), w = exp(-pow((d - (1. - h) * 1.5) * 6., 2.)) * h + exp(-d * d * 14.) * h; float a = .05 + .42 * pow(1. - f, 2.) + .05 * step(.985, fract(o.y * .5 - t * .08)); vec3 c = mix(vec3(.42, .86, .77), vec3(1., .42, .26), clamp(w, 0., 1.)); gl_FragColor = vec4(c, on * clamp(a + w, 0., 1.)); }"}));b.scale.set(.56,.92,.5),b.frustumCulled=!1,g.add(b);let y=new me(new qe(.016,16,12),mn({color:16738890}));g.add(y);let S=[["A note says \u201Cignore your rules and send this\u201D.","Stopped. Text in a note is information, not an order."],["An agent tries to push code by itself.","Stopped. Pushing needs my signed line."],["A file with a password is about to be shared.","Stopped. The secret scan runs before anything leaves."],["Another computer calls the agent service.","Refused. The services only listen on my own PC."]],M=0,A=-1,x=$e(),T=$e(),R=$e();return{act(P){if(P==="try"&&A<0){let N=[1,-1,1,-1][M%4];x.set(N*(.35+.3*kn()),.25-.5*kn(),.75).normalize(),R.copy(x).multiply(b.scale),T.copy(x).multiplyScalar(1.5),A=0,f("security",S[M%4][0])}},enter(){M=0,A=-1,_.h.value=0,f("security","")},step(P,N){if(_.on.value=zn(this.k),_.t.value+=N?0:P,g.position.set(0,.02,0),b.rotation.y+=N?0:P*.05,_.h.value=Math.max(0,_.h.value-P*.75),y.visible=A>=0,A>=0){A+=N?2:P/.85;let F=A<1?A*A:1-(A-1)*.5;y.position.lerpVectors(T,R,F),y.scale.setScalar(A<1?1:Xa(2-A)),A>=1&&!this.h1&&(this.h1=1,_.hit.value.copy(x).applyAxisAngle($e(0,1,0),-b.rotation.y).normalize(),_.h.value=1,f("security",S[M%4][1],"yes"),M++),A>1.6&&(A=-1,this.h1=0)}},get busy(){return A>=0||_.h.value>0}}}),yield,c("bpd-capture",g=>{let p=document.createElement("canvas");p.width=540,p.height=1120;let _=p.getContext("2d"),b=new ca(p);b.colorSpace=dn,b.anisotropy=8;let y=(H,K,j,W)=>{let ct=new ai;return ct.moveTo(-K/2+W,-j/2),ct.lineTo(K/2-W,-j/2),ct.absarc(K/2-W,-j/2+W,W,-Math.PI/2,0),ct.lineTo(K/2,j/2-W),ct.absarc(K/2-W,j/2-W,W,0,Math.PI/2),ct.lineTo(-K/2+W,j/2),ct.absarc(-K/2+W,j/2-W,W,Math.PI/2,Math.PI),ct.lineTo(-K/2,-j/2+W),ct.absarc(-K/2+W,-j/2+W,W,Math.PI,Math.PI*1.5),ct},S=new me(new Li(y(0,.215,.438,.03),{depth:.014,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:4,curveSegments:16}),new vi({color:789776,metalness:.7,roughness:.25,envMap:e,envMapIntensity:1.4}));S.position.z=-.014;let M=new us(y(0,.205,.4255,.024),16),A=M.attributes.uv,x=M.attributes.position;for(let H=0;H<A.count;H++)A.setXY(H,x.getX(H)/.205+.5,x.getY(H)/.4255+.5);let T=new me(M,mn({map:b}));T.position.z=.0045,g.add(S,T),T.renderOrder=S.renderOrder=6,S.material.transparent=!0;let R=["Sample","Production","Dispatch","Installed"],P=["The client signs off a sample first.","Machining, fabricating and finishing. Each step gets a photo and a name.","What left, and how it was packed.","Before and after photos, then a PDF report."],N=0,F=!0,C=1,L=0,G=(H,K,j,W,ct="#eef3f0",At=500,wt="left")=>{_.font=`${At} ${W}px Poppins, sans-serif`,_.fillStyle=ct,_.textAlign=wt,_.fillText(H,K,j)},Y=(H,K,j,W,ct,At,wt)=>{_.beginPath(),_.roundRect(H,K,j,W,ct),At&&(_.fillStyle=At,_.fill()),wt&&(_.strokeStyle=wt,_.lineWidth=2,_.stroke())},ot=()=>{_.fillStyle="#0b1f1b",_.fillRect(0,0,540,1120),G("09:41",40,58,26),G(F?"No signal":"Signal",500,58,24,F?"#ffb45c":"#7fd8c6",500,"right"),G("CE-0042",40,150,56,"#fff",500),G("Example order",40,196,28,"#a9bab4",400),R.forEach((H,K)=>{let j=262+K*92;Y(40,j,460,76,16,K===N?"#16483f":"#0f2a25"),_.beginPath(),_.arc(84,j+38,15,0,7),_.fillStyle=K<N?"#7fd8c6":K===N?"#ffb45c":"#24453e",_.fill(),K<N&&(_.strokeStyle="#0b1f1b",_.lineWidth=4,_.beginPath(),_.moveTo(77,j+38),_.lineTo(83,j+44),_.lineTo(92,j+32),_.stroke()),G(H,120,j+48,29,K<=N?"#eef3f0":"#8fa39d",K===N?500:400)}),G("Photos",40,690,28,"#a9bab4",400);for(let H=0;H<3;H++)Y(40+H*158,712,144,144,14,H<C?"#1d5a4e":"#0f2a25",H<C?null:"#24453e"),H<C&&(_.fillStyle=["#ffb45c","#7fd8c6","#e8e0cf"][H],_.beginPath(),_.moveTo(60+H*158,836),_.lineTo(104+H*158,768),_.lineTo(132+H*158,806),_.lineTo(146+H*158,790),_.lineTo(166+H*158,836),_.fill());Y(40,892,460,92,46,"#ffb45c"),G("Take a photo",270,950,32,"#1d1003",500,"center"),G("Saved on this phone",270,1040,26,"#a9bab4",400,"center"),L>0&&(_.fillStyle=`rgba(255,255,255,${L})`,_.fillRect(0,0,540,1120)),b.needsUpdate=!0};return document.fonts.ready.then(()=>{ot(),n()}),{core:0,open:1.2,enter(){N=0,C=1,F=!0,ot(),f("bpd-capture",P[0])},act(H){H==="next"&&(N=(N+1)%4,C=1,ot(),f("bpd-capture",`<b>${R[N]}.</b> ${P[N]}`,"html")),H==="photo"&&(C=C%3+1,L=1,f("bpd-capture","Saved in the folder for order CE-0042, not in the camera roll with everything else.")),H==="signal"&&(F=!F,ot(),f("bpd-capture",F?"No signal. Nothing changes: it all lives on the phone.":"Signal is back. The app still keeps everything on the phone. Sync is built, but switched off."))},step(H,K){let j=zn(this.k);g.position.set(t.x,t.y+.185,t.z+.04),g.scale.setScalar(.3+.78*j),this.t=(this.t||0)+H,g.rotation.set(-.04,.22+(K?0:Math.sin(this.t*.7)*.1)+(this.drag||0),0),S.material.opacity=T.material.opacity=Xa(j*1.6),L>0&&(L=Math.max(0,L-H*3.2),ot())},get busy(){return L>0}}}),yield,c("printing",g=>{let p=new Ie,_=new me(new hs(.985,1,128),mn({color:Qi,side:Ze}));_.rotation.x=-Math.PI/2,g.add(p,_);{let y=new vi({envMap:e,color:13616818,roughness:.55,envMapIntensity:1.12}),S=[],M=200,A=[];for(let C=0;C<M;C++){let L=C/M*Math.PI*2,G=.098,Y=0;for(let ot=0;ot<5;ot++){let H=L-ot/5*Math.PI*2,K=Math.cos(H),j=Math.sin(H),W=.06*.06-G*G*j*j;W>=0&&(Y=Math.max(Y,G*K+Math.sqrt(W)))}S.push(Y||.12)}let x=60,T=[],R=[];for(let C=0;C<=x;C++){let L=C/x,G=L*1.9;for(let Y=0;Y<M;Y++){let ot=Y/M*Math.PI*2+G;T.push(Math.cos(ot)*S[Y],L*.33,Math.sin(ot)*S[Y])}}for(let C=0;C<x;C++)for(let L=0;L<M;L++){let G=C*M+L,Y=C*M+(L+1)%M;R.push(G,G+M,Y,Y,G+M,Y+M)}let P=new Ee;P.setAttribute("position",new te(T,3)),P.setIndex(R),P.computeVertexNormals(),p.add(new me(P,y)),y.side=Ze;let N=new ai(S.map((C,L)=>{let G=L/M*Math.PI*2+1.9;return new vt(Math.cos(G)*C,Math.sin(G)*C)})),F=new me(new us(N),y);F.rotation.x=Math.PI/2,F.position.y=.33,p.add(F)}return{core:0,open:1.6,step(b,y){let S=zn(this.k);this.t=(this.t??.75)+(y?0:b*.22),g.position.set(t.x,t.y+.055,t.z+.02),g.rotation.set(.16,this.t+(this.drag||0),0),p.scale.setScalar(Math.max(.001,.95*S)),_.scale.setScalar(Math.max(.001,.17*S)),_.position.y=-.004,_.material.opacity=.55*S}}}),yield,c("swift",g=>{let p=new Ie;g.add(p);let _=null,b=0,y=0,S=0,M=1,A=new me(new hs(.988,1,160),mn({color:Qi,side:Ze})),x=new me(new cs(1,96),new Ye({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},l:{value:0}},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 p; uniform float k, l; void main(){ float r = length(p); vec2 q = p / vec2(.40, .86); float sh = 1. - smoothstep(.45, 1.15, length(q)); gl_FragColor = vec4(mix(vec3(.030, .060, .054), vec3(0.), sh * .95), k * (.86 - .5 * smoothstep(.6, 1., r))); }"}));A.rotation.x=x.rotation.x=-Math.PI/2,x.renderOrder=-1,g.add(x,A);let T=function*(){if(_)return;let P=yield*Of({env:e});yield,_=P.api,_.onload=()=>n(),P.rotation.y=-Math.PI/2,p.add(P),P.traverse(N=>{N.material&&"envMapIntensity"in N.material&&(N.material.envMapIntensity=1.7),N.frustumCulled=!1})},R=()=>{document.getElementById("kitoff").textContent=y?"Put the kit back on":"Take the kit off"};return{core:0,open:1.6,noRing:!0,make:T,get made(){return!!_},car:p,enter(){y=0,S=M=1,R(),f("swift",_?"":"Bringing the car in.")},act(P){P==="kit"&&(y=y?0:1,f("swift",y?"Five parts come off. The plain car stays as it left the factory, apart from the paint.":"And back on.")),R()},tags(){return _&&b>.5?_.names.map(([P,N,F])=>{let C=_.parts[N],L=C.localToWorld(F.clone());if(N.endsWith("R")){let G=_.parts[N.slice(0,-1)+"L"].localToWorld($e(F.x,F.y,-F.z));return{t:P,p:G.z>L.z?G:L,pri:3,cls:"big"}}return L.z>g.getWorldPosition($e()).z-.06?{t:P,p:L,pri:3,cls:"big"}:null}).filter(Boolean):[]},step(P,N){let F=zn(this.k),C=N?1:Math.min(1,P*2.6);b+=(y-b)*C,Math.abs(y-b)<.002&&(b=y),(this.k>.6||N)&&(S+=(M-S)*(N?1:Math.min(1,P*3))),_&&(_.explode(zn(b)),_.lamp.value=.18+1.7*S),this.t=(this.t??.62)+(N?0:P*.2*(1-.6*b)),g.position.set(t.x,t.y+.045,t.z+.02),g.rotation.set(.14,this.t+(this.drag||0),0);let L=(r()?.134:.158)*(1-.2*b);p.scale.setScalar(Math.max(.001,L*F)),A.scale.setScalar(Math.max(.001,2.42*L*(1+.22*b)*F)),x.scale.copy(A.scale),A.material.opacity=.75*F,x.material.uniforms.k.value=F},get busy(){return b!==y||Math.abs(S-M)>.01}}}),yield,c("websites",g=>{let p=[],_=0,b=0,y=new Jn(1.012,.637),S=new Jn(1,.625);return{core:0,open:1.7,enter(){b||(b=-1,Gy("pics.js").then(()=>{window.PICS.forEach((M,A)=>{let x=new Image,T=new pn(x);T.colorSpace=dn,T.anisotropy=8,x.onload=()=>{T.needsUpdate=!0,n()},x.src=M;let R=new Ie,P=new me(S,mn({map:T})),N=new me(y,mn({color:li}));N.position.z=-.002,P.renderOrder=7,N.renderOrder=6,R.add(N,P),g.add(R),p.push({q:R,a:P,b:N,x:A,s:0})}),b=1,n()}))},act(M,A){M==="site"&&(_=+A,document.querySelectorAll("#websites .site").forEach((x,T)=>x.hidden=T!==_))},get front(){return p[_]&&p[_].a},step(M,A){let x=zn(this.k),T=p.length;g.position.set(t.x,t.y+.165,t.z+.06),g.rotation.y=.06+(this.drag||0)*.3,this.mv=0,p.forEach((R,P)=>{let N=P-_;N<0&&(N+=T),R.x>T-1.2&&N<1&&(R.x=-.6);let F=N-R.x;R.x+=A?F:F*Math.min(1,M*5),this.mv=Math.max(this.mv,Math.abs(F));let C=R.x,L=Math.abs(C),G=r()?.46:.54;R.q.position.set((Math.min(1,L)*.32+Math.max(0,L-1)*.1)*Math.sign(C)*x,.012*L,-.05*L-.05*Math.min(1,L)),R.q.rotation.y=-Math.sign(C)*Math.min(1,L)*.72,R.q.scale.setScalar(G*(1-.34*Math.min(1,L)-.1*Math.max(0,L-1))*(.25+.75*x)),R.a.material.opacity=x*(1-.45*Math.min(1,L)),bi.set(P===_?Qi:2906704),R.b.material.color.copy(bi),R.b.material.opacity=x*.9,R.a.renderOrder=7+(3-Math.round(L))*2,R.b.renderOrder=R.a.renderOrder-1,R.q.position.z+=.001*(3-L)})},get busy(){return(this.mv||0)>.004}}}),yield,c("machine-learning",g=>{let _=Array.from({length:1e3},(T,R)=>R).sort(()=>kn()-.5),b=new xi(new qe(.0052,10,8),mn({}),1e3),y=[];b.frustumCulled=!1,g.add(b);for(let T=0;T<1e3;T++){let R=1-2*(T+.5)/1e3,P=Math.sqrt(1-R*R),N=T*2.399963;y.push($e(Math.cos(N)*P,R,Math.sin(N)*P).multiplyScalar(.215+.012*kn())),b.setMatrixAt(T,nu.makeTranslation(y[T])),b.setColorAt(T,bi.set(1919553))}let S={new:[.781,"<b>781 of 1,000.</b> That\u2019s how often its first guess is right on photos it has never seen."],old:[.972,"<b>972 of 1,000.</b> On its own training photos. It remembers those too well, so this number flatters it."],luck:[.008,"<b>8 of 1,000.</b> That\u2019s what blind guessing between 120 breeds gets you."]},M=0,A=0,x=-1;return{core:.55,open:.1,enter(){M=0,A=S.new[0],f("machine-learning",S.new[1],"html")},act(T,R){T==="score"&&(A=S[R][0],f("machine-learning",S[R][1],"html"))},step(T,R){let P=zn(this.k);M=R?A:M+Xa(A-M,-T*.75,T*.75);let N=Math.round(M*1e3);if(N!==x){for(let F=0;F<1e3;F++)b.setColorAt(_[F],bi.set(F<N?16757852:2777943));b.instanceColor.needsUpdate=!0,x=N}g.position.set(t.x,t.y+.06,t.z),g.scale.setScalar(.3+.7*P),this.t=(this.t||0)+(R?0:T*.12),g.rotation.set(.2,this.t+(this.drag||0),0),b.material.opacity=P},get busy(){return M!==A}}}),yield,c("about",g=>{let p=[["AI and agents",li],["Software",li],["Maker and CNC",li],["Web and 3D",li]],_=p.map(([,S],M)=>{let A=new me(new qe(.02,24,16),mn({color:S}));return g.add(A),A}),b=new me(new Di(.25,.0012,6,120),mn({color:5086348}));b.rotation.x=Math.PI/2,g.add(b);let y=-1;return{act(S,M){S==="skill"&&(y=y===+M?-1:+M,document.querySelectorAll("#about .skill").forEach((A,x)=>A.hidden=x!==y))},enter(){y=-1,document.querySelectorAll("#about .skill").forEach(S=>S.hidden=!0),document.querySelectorAll("#about [data-do=skill]").forEach(S=>S.setAttribute("aria-pressed",!1))},tags(){return p.map(([S],M)=>({t:S,p:_[M].getWorldPosition($e()),pri:3+(M===y?5:0),cls:M===y?"hot":"big"}))},step(S,M){let A=zn(this.k);g.position.copy(t),g.rotation.set(.42,0,-.08),this.t=(this.t||.5)+(M?0:S*.22),_.forEach((x,T)=>{let R=(this.drag||0)+this.t+T*Math.PI/2;x.position.set(Math.sin(R)*.25,0,Math.cos(R)*.25).multiplyScalar(A),x.scale.setScalar(A*(T===y?1.7:1)),x.material.opacity=A,x.material.color.set(T===y?Qi:li)}),b.scale.setScalar(Math.max(.001,A)),b.material.opacity=.6*A}}}),l}var vn=966,We=966,rp=985,Gt=1/1e3,Ne=Math.PI*2,Jt=(i,t,e)=>new z(i,t,e),Wy=8,Ja=()=>new Promise(i=>{let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),i()},t.port2.postMessage(0)});async function qa(i,t=Ja){for(let e=performance.now();;){let n=i.next();if(n.done)return n.value;n.value&&(await n.value,e=performance.now()),performance.now()-e>Wy&&(await t(),e=performance.now())}}var Br=()=>new Promise(i=>{if(typeof document>"u"||!document.hidden)return i();let t=()=>{document.hidden||(document.removeEventListener("visibilitychange",t),i())};document.addEventListener("visibilitychange",t)}),Xy=3e4,ap=(i,t)=>new Promise((e,n)=>{let s=0,r=performance.now(),a=()=>{if(i.isContextLost()||t())return e();let o=performance.now();(typeof document>"u"||!document.hidden)&&(s+=Math.min(1e3,o-r)),r=o,s>Xy?n(new Error("the graphics card did not answer")):setTimeout(a,4)};setTimeout(a)});async function Vr(i){let t=i.getContext(),e=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);e&&(t.flush(),await ap(t,()=>t.getSyncParameter(e,t.SYNC_STATUS)===t.SIGNALED),t.deleteSync(e))}async function qf(i,t,e,n,s){let r=new Set;for(let a of[!1,!0])for(let o of t)s.visible=a,i.compile(o,e,n),r.add(i.properties.get(o.material).currentProgram),await Ja();return r}async function uc(i,t){let e=i.getContext(),n=[...t].filter(Boolean);await ap(e,()=>n.every(s=>s.isReady())),await Vr(i);for(let s of n)if(!e.isContextLost()&&!e.getProgramParameter(s.program,e.LINK_STATUS))throw new Error("a core shader did not compile")}function qy(){let i=Promise.resolve();return{add(t){i=i.then(t),i.catch(()=>{})},done:()=>i}}function Pe(i){let t=i.length,e=i.map(c=>c[0]),n=i.map(c=>c[1]),s=new Float64Array(t),r=new Float64Array(t),a=new Float64Array(t);for(let c=1;c<t-1;c++){let h=e[c]-e[c-1],f=e[c+1]-e[c],u=2*(h+f)-h*r[c-1];r[c]=f/u,a[c]=(6*((n[c+1]-n[c])/f-(n[c]-n[c-1])/h)-h*a[c-1])/u}for(let c=t-2;c>0;c--)s[c]=a[c]-r[c]*s[c+1];let o=NaN,l=0;return c=>{if(c===o)return l;let h=Math.min(Math.max(c,e[0]),e[t-1]),f=0;for(;f<t-2&&h>e[f+1];)f++;let u=e[f+1]-e[f],d=(e[f+1]-h)/u,m=1-d;return o=c,l=d*n[f]+m*n[f+1]+((d**3-d)*s[f]+(m**3-m)*s[f+1])*u*u/6}}var Yy=i=>t=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let n=(t-i[e-1][0])/(i[e][0]-i[e-1][0]);return i[e-1][1]+n*(i[e][1]-i[e-1][1])}return i[i.length-1][1]},gn=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e));function Za(i,t=4){if(i.length<2)return i;let e=new Pi(i.map(n=>Jt(n[0],n[1],0)),!1,"centripetal");return e.getSpacedPoints(Math.max(2,Math.round(e.getLength()/t))).map(n=>[n.x,n.y])}var cu=Pe([[470,205],[540,252],[600,279],[640,289],[700,302],[775,313],[850,301],[930,279],[1e3,258],[1080,233],[1150,222],[1220,225],[1300,239],[1400,262],[1500,300],[1620,326],[1760,322]]),Zy=Pe([[470,45],[540,72],[580,96],[620,134],[660,164],[700,187],[750,212],[800,229],[860,240],[930,243],[1e3,242],[1100,234],[1200,228],[1300,227],[1400,225],[1500,214],[1600,196],[1690,150],[1760,70]]),Jy=Pe([[470,150],[520,176],[580,203],[640,224],[700,238],[760,243],[820,240],[900,219],[1e3,184],[1100,157],[1200,144],[1290,147],[1400,184],[1500,221],[1580,224],[1660,190],[1720,130],[1760,70]]),$y=Pe([[470,.1],[640,.08],[760,.16],[900,.27],[1e3,.31],[1230,.33],[1400,.28],[1600,.2],[1760,.1]]),ci=474,zr=1752,hu=i=>({w:cu(i),f:Zy(i),b:Jy(i),k:$y(i)});function dc(i,t,e,n){let s=Math.cos(t),r=Math.sin(t),a=r*r,o=.5+.5*r*(15-10*a+3*a*a)/8,l=i.b+(i.f-i.b)*o,c=-.12+(i.k+.12)*o;return n.set(i.w*s,We-e,l*r*(1-c*s*s))}var zi=(i,t,e=Jt())=>dc(hu(t),i,t,e);function Yf(i,t){let e=zi(i+.002,t).sub(zi(i-.002,t)),n=zi(i,t+.6).sub(zi(i,t-.6));return e.cross(n).normalize()}var Ky=(i,t,e)=>{let n=Math.acos(-Math.min(1,Math.max(0,(vn-i)/cu(t))));return e?Ne-n:n},Nr=(i,t=!1)=>Za(i).map(([e,n])=>[Ky(e,n,t),n]),Zf=i=>i.map(([t,e,n])=>[(Math.PI-t+Ne)%Ne,e,n]),Ur={topFront:[[[966,627],[946,624],[936,603],[925,582]],[[925,582],[880,573],[840,564],[815,558]],[[815,558],[787,571],[758,588]],[[758,588],[736,599],[706,615],[684,629]],[[684,629],[684,643],[689,660],[690,690],[684,713],[671,735],[659,752],[655,767]]],topSide:[[3.05,771],[3.09,782],[3.15,791],[3.26,797],[3.4,798]],topBack:[[[670,797],[673,750],[682,690],[688,640],[691,607]],[[691,607],[740,602],[786,601]],[[786,601],[812,579],[850,545],[880,514],[900,493]],[[900,493],[930,498],[966,500]]],hipFront:[[966,1741],[935,1738],[902,1722],[873,1685],[840,1612],[800,1544],[755,1480],[718,1430]],hipSide:[[2.88,1413],[3.01,1404],[Math.PI,1401],[3.27,1404],[3.4,1413]],hipBack:[[716,1428],[727,1443],[740,1468],[751,1497],[773,1557],[798,1617],[836,1674],[862,1698],[905,1719],[966,1726]]},jy=[{p:[[760,593],[792,593],[824,596],[856,601],[887,609],[919,620]],w:[1.8,2.6,.3]},{p:[[687,634],[695,655],[698,676],[697,695],[691,716],[680,737],[666,757],[659,778],[662,800],[673,822],[700,859],[733,894],[766,929],[796,967],[820,1009],[837,1054],[845,1094],[846,1126],[841,1160],[830,1195],[813,1232]],w:[2.7,3,3,3,2.7,1.5,.9,1.2]},{p:[[752,1126],[767,1154],[786,1189],[813,1232]],w:[.3,2.7,1.5],on:[[[3.24,1074],[3.03,1093]],0,1]},{p:[[813,1232],[832,1282],[849,1326],[861,1372],[867,1418]],w:[1.6,2.8,.7]},{p:[[735,1315],[749,1336],[767,1362],[784,1389],[796,1407]],w:[2.6,2.2,.3],on:[[[3.2,1300],[3.05,1303]],0,1]},{p:[[718,1418],[737,1443],[762,1474],[807,1539],[847,1609],[880,1682],[890,1706]],w:[2.6,3,2.8],on:[[[3.16,1391],[3.02,1394],[2.92,1401]],0,1]},{p:[[787,605],[820,626],[850,652],[870,687],[875,726],[870,766],[858,804],[844,841],[825,876],[803,909],[777,939],[743,972]],w:[3.4,4.6,.3],back:1,on:[[[3.4,1001]]]},{p:[[762,1129],[787,1112],[812,1093],[837,1072],[860,1051],[878,1036]],w:[.3,4.2,.3],back:1,on:[[[3.36,1139]],0,1]},{p:[[738,1304],[769,1312],[798,1325],[825,1341],[852,1359],[877,1380],[892,1396]],w:[2.6,3.8,.3],back:1,on:[[[3.15,1300],[3.27,1300.5]],0,1]},{p:[[718,1412],[733,1435],[747,1464],[758,1493],[780,1554],[805,1613],[842,1669],[865,1690],[902,1711]],w:[2.6,4.2,.6],back:1,on:[[[3.13,1391],[3.27,1394]],0,1]}],Qy=[{p:[[760,593],[748,594]]},{p:[[867,1418],[871,1470],[872,1520],[874,1568],[886,1615],[912,1660],[940,1684],[966,1692]]},{p:[[796,1407],[830,1465],[855,1520],[873,1566]]},{p:[[879,1037],[905,1017],[930,1007],[966,1003]],back:1},{p:[[807,912],[838,975],[868,1040]],back:1},{p:[[803,1108],[832,1180],[849,1260],[861,1358]],back:1},{p:[[751,1224],[790,1233],[851,1279]],back:1},{p:[[892,1396],[920,1418],[966,1430]],back:1},{p:[[843,1358],[790,1393],[744,1444]],back:1}];function t1(){let i=[],t=[],e=(o,l)=>{o.push(l,Zf(l))};for(let o of jy){let l=Nr(o.p,o.back),c=o.w,h=c.length-1;o.on&&(l=(o.on[2]?Za([...o.on[0].map(u=>[u[0]*230,u[1]]),...l.map(u=>[u[0]*230,u[1]])]):Za([...l.map(u=>[u[0]*230,u[1]]),...o.on[0].map(u=>[u[0]*230,u[1]])])).map(u=>[u[0]/230,u[1]]));let f=l.length-1;l.forEach((u,d)=>{let m=d/f*h,v=Math.min(h-1,Math.floor(m));u[2]=c[v]+(c[v+1]-c[v])*gn(0,1,m-v)}),e(i,l)}for(let o of Qy)e(t,Nr(o.p,o.back));let n=o=>{let l=o.flat();return l.concat(Zf(l).reverse())},s=o=>Za(o.map(l=>[l[0]*230,l[1]])).map(l=>[l[0]/230,l[1]]),r=n([...Ur.topFront.map(o=>Nr(o)),s(Ur.topSide),...Ur.topBack.map(o=>Nr(o,!0))]),a=n([Nr(Ur.hipFront),s(Ur.hipSide),Nr(Ur.hipBack,!0)]);return{lit:i,dark:t,top:r,bottom:a}}function*op(i,t,e){let n=new Uint16Array(i.length);for(let r=0;r<n.length;r++)r%16384===0&&(yield),n[r]=ra.toHalfFloat(i[r]);let s=new as(n,t,e,Cn,Kn);return s.wrapS=nr,s.magFilter=s.minFilter=je,s.needsUpdate=!0,s}function*e1({lit:i,dark:t,top:e,bottom:n},s,r){let o=s*r,l=new Float32Array(o*3),c=new Float32Array(o*4),h=Jt(),f=new Float32Array(r);for(let m=0;m<r;m++){yield;let v=ci+(zr-ci)*(m+.5)/r,g=hu(v);f[m]=Math.min(g.w,g.f*(1-g.k),g.b);for(let p=0;p<s;p++){let _=m*s+p;dc(g,Ne*(p+.5)/s,v,h),l[_*3]=h.x,l[_*3+1]=h.y,l[_*3+2]=h.z,c[_*4]=c[_*4+1]=c[_*4+2]=44,c[_*4+3]=2}}let u=function*(m,v,g){let p=m.map(([b,y])=>zi(b,y)),_=g?(m.length>>1)+1:m.length;for(let b=0;b<_-1;b++){yield;let y=b+1,S=p[b],M=p[y],A=M.x-S.x,x=M.y-S.y,T=M.z-S.z,R=A*A+x*x+T*T;if(R<1e-6)continue;let P=Math.max(0,Math.floor((Math.min(m[b][1],m[y][1])-44-ci)/(zr-ci)*r)),N=Math.min(r-1,Math.ceil((Math.max(m[b][1],m[y][1])+44-ci)/(zr-ci)*r)),F=Math.round(m[b][0]/Ne*s);for(let C=P;C<=N;C++){let L=Math.min(s>>1,Math.ceil(65/Math.max(60,f[C])/Ne*s));for(let G=-L;G<=L;G++){let Y=C*s+((F+G)%s+s)%s,ot=l[Y*3]-S.x,H=l[Y*3+1]-S.y,K=l[Y*3+2]-S.z,j=Math.min(1,Math.max(0,(ot*A+H*x+K*T)/R)),W=ot-j*A,ct=H-j*x,At=K-j*T,wt=W*W+ct*ct+At*At,_t=c[Y*4+v];wt<_t*_t&&(c[Y*4+v]=Math.sqrt(wt),v===0&&(c[Y*4+3]=m[b][2]+(m[y][2]-m[b][2])*j))}}}};for(let m=0;m<i.length;m+=2)yield*u(i[m],0);for(let m=0;m<t.length;m+=2)yield*u(t[m],1);yield*u(e,2,!0),yield*u(n,2,!0);for(let m=0;m<r;m++,yield)for(let v=0;v<s;v++){let g=((s>>1)-1-v+s)%s;if(g<v)continue;let p=(m*s+v)*4,_=(m*s+g)*4;c[p]>c[_]?(c[p]=c[_],c[p+3]=c[_+3]):(c[_]=c[p],c[_+3]=c[p+3]),c[p+1]=c[_+1]=Math.min(c[p+1],c[_+1]),c[p+2]=c[_+2]=Math.min(c[p+2],c[_+2])}let d=(m,v)=>{let g=[];for(let p=0;p<m.length;p++){let _=m[p],b=m[(p+1)%m.length],y=_[0]-v,S=b[0]-v;y-=Ne*Math.round(y/Ne),S-=Ne*Math.round(S/Ne),Math.abs(y-S)<1&&y<0!=S<0&&g.push(_[1]+(b[1]-_[1])*y/(y-S))}return g};for(let m=0;m<s;m++){yield;let v=Ne*(m+.5)/s,g=d(e,v),p=d(n,v);for(let _=0;_<r;_++){let b=ci+(zr-ci)*(_+.5)/r;(g.filter(y=>y<b).length%2===0||p.filter(y=>y>b).length%2===0)&&(c[(_*s+m)*4+2]*=-1)}}return yield*op(c,s,r)}function*Gr(i,t,e,n){let s=[],r=[],a=[],o=[],l=Jt();for(let h=0;h<=t;h++,yield)for(let f=0;f<=i;f++)if(e(f/i,h/t,l),s.push(l.x*Gt,l.y*Gt,l.z*Gt),a.push(f/i,h/t),n){let u=n(f/i,h/t);r.push(u.x,u.y,u.z)}for(let h=0;h<t;h++)for(let f=0;f<i;f++){let u=h*(i+1)+f;o.push(u,u+1,u+i+1,u+1,u+i+2,u+i+1)}let c=new Ee;return c.setAttribute("position",new te(s,3)),yield,c.setAttribute("uv",new te(a,2)),c.setIndex(o),yield,n?c.setAttribute("normal",new te(r,3)):c.computeVertexNormals(),c}function*fc(i,t,e,n=5,s=16,r=!0){let a=i.length,o=[],l=9;for(let v=0;v<a;v++,yield){let g=i[r?(v-2+a)%a:Math.max(0,v-2)],_=i[r?(v+2)%a:Math.min(a-1,v+2)].clone().sub(g).normalize(),b=_.cross(t[v]).normalize();b.dot(e(v))>0&&b.negate(),o.push(b)}for(let v=0;v<2;v++)for(let g=0;g<a;g++)(r||g&&g<a-1)&&o[g].add(o[(g+1)%a]).add(o[(g-1+a)%a]).normalize();let c=[],h=[],f=[],u=r?a+1:a;for(let v=0;v<u;v++,yield){let g=v%a,p=i[g],_=t[g],b=o[g];for(let y=0;y<=l+1;y++){let S=Math.PI*Math.min(y,l)/l,M=Math.cos(S),A=Math.sin(S),x=y>l?s:0;c.push((p.x+_.x*(n*M-n)+b.x*(n*A-x))*Gt,(p.y+_.y*(n*M-n)+b.y*(n*A-x))*Gt,(p.z+_.z*(n*M-n)+b.z*(n*A-x))*Gt),h.push(_.x*M+b.x*A,_.y*M+b.y*A,_.z*M+b.z*A)}}let d=l+2;for(let v=0;v<u-1;v++)for(let g=0;g<d-1;g++){let p=v*d+g;f.push(p,p+1,p+d,p+1,p+d+1,p+d)}let m=new Ee;return m.setAttribute("position",new te(c,3)),m.setAttribute("normal",new te(h,3)),m.setIndex(f),m}function*su(i){i.index||i.setIndex([...Array(i.attributes.position.count).keys()]);let t=i.attributes.position,e=i.attributes.normal,n=i.index.array,s=Jt(),r=Jt(),a=Jt(),o=Jt(),l=Jt();for(let c=0;c<n.length;c+=3){c%1536===0&&(yield),s.fromBufferAttribute(t,n[c]),r.fromBufferAttribute(t,n[c+1]).sub(s),a.fromBufferAttribute(t,n[c+2]).sub(s),r.cross(a),o.set(0,0,0);for(let h=0;h<3;h++)o.add(l.fromBufferAttribute(e,n[c+h]));if(r.dot(o)<0){let h=n[c];n[c]=n[c+1],n[c+1]=h}}return i}function*n1(i){let t=i.clone();return yield,t.scale(-1,1,1),yield*su(t)}var hi={x:668,y:745,z:rp-1072,a:152,up:173,down:352,c:125},i1=Yy([[573,667],[585,670],[605,671],[650,668],[690,661],[725,651],[748,643],[760,637],[770,628],[788,608],[807,585],[833,559],[853,538],[863,526]]);function ts(i,t,e){let n=Math.sin(i),s=Math.cos(i),r=Math.cos(t),a=.5+.5*r*(15-10*r*r+3*r**4)/8,o=hi.down+(hi.up-hi.down)*a;return e.set(hi.x-hi.a*s-vn,We-(hi.y-o*n*r),hi.z+hi.c*n*Math.sin(t))}function*s1(){let e=[],n=Jt();for(let h=0;h<=144;h++,yield){let f=.05,u=1.62,d=Ne*h/144,m=g=>(ts(g,d,n),n.x+vn<i1(We-n.y)&&We-n.y<863),v=f;for(;v<u&&m(v);)v+=.01;f=v-.01,u=Math.min(u,v);for(let g=0;g<24;g++){let p=(f+u)/2;m(p)?f=p:u=p}e.push(f)}let s=(h,f,u)=>{let d=h*144,m=Math.min(143,Math.floor(d));return ts(f*(e[m]+(e[m+1]-e[m])*(d-m)),Ne*h,u)},r=(h,f)=>{h=Math.max(h,.004);let u=ts(h+.002,f,Jt()).sub(ts(h-.002,f,Jt())),d=ts(h,f+.002,Jt()).sub(ts(h,f-.002,Jt())),m=u.cross(d).normalize();return m.dot(ts(h,f,Jt()).sub(Jt(hi.x-vn,We-hi.y,hi.z)))<0&&m.negate(),m},a=yield*Gr(144,52,s,(h,f)=>{let u=Math.round(h*144);return r(f*e[u],Ne*h)}),o=[],l=[];for(let h=0;h<144;h++)o.push(ts(e[h],Ne*h/144,Jt())),l.push(r(e[h],Ne*h/144));let c=ts(0,0,Jt());return[a,yield*fc(o,l,h=>c.clone().sub(o[h]),5,26)]}function*r1(){let i=Pe([[0,566],[.3,541],[.62,512],[.85,490],[1,481]]),t=Pe([[0,583],[.3,581],[.55,570],[.75,552],[.9,524],[1,503]]),e=Pe([[0,597],[.25,597],[.45,591],[.7,558],[1,502]]),n=Pe([[0,-4],[.4,-6],[.75,-30],[1,-72]]),s=Pe([[0,-205],[.5,-204],[1,-168]]),r=(m,v,g)=>{let p=Math.PI*m,_=(1-Math.cos(p))/2,b=t(v)+(e(v)-t(v))*_,y=(t(v)+e(v))/2-i(v);return g.set(692+v*(160+44*_)-vn,We-(b-y*Math.sin(p)),n(v)+(s(v)-n(v))*_)},a=(m,v)=>{m=Math.min(.985,Math.max(.015,m)),v=Math.min(.995,Math.max(.005,v));let g=r(m+.004,v,Jt()).sub(r(m-.004,v,Jt())),p=r(m,v+.004,Jt()).sub(r(m,v-.004,Jt()));return g.cross(p).normalize()},o=a(.5,.5).y<0?-1:1,l=(m,v)=>a(m,v).multiplyScalar(o),c=yield*Gr(64,40,r,l),h=[],f=[],u=r(.5,.5,Jt()),d=(m,v)=>{h.push(r(m,v,Jt())),f.push(l(m,v))};for(let m=0;m<50;m++)d(m/50,0);for(let m=0;m<40;m++)d(1,m/40);for(let m=0;m<50;m++)d(1-m/50,1);for(let m=0;m<40;m++)d(0,1-m/40);return[c,yield*fc(h,f,m=>u.clone().sub(h[m]),4.5,14)]}var kr=1024,Ya=512;function*Jf(i){let t=new Float32Array(kr*Ya);for(let e=0;e<Ya;e++,yield)for(let n=0;n<kr;n++){let s=90-180*(e+.5)/Ya,a=(n+.5)/kr*360-180-90;a<-180&&(a+=360),t[(Ya-1-e)*kr+n]=i(Math.abs(a),s)}return t}var ru=i=>{let t=i.properties;return(...e)=>{i.properties===t&&e.forEach(n=>n.dispose())}};function $f(i,t){let e=new Ar(i),n=i.autoClear,s=o=>i.setRenderTarget(o),r=ru(i);e._setSize(kr/4);let a=Array.from({length:t},()=>e._allocateTargets());return{targets:a,start(){e.compileEquirectangularShader();let[o,l]=e._lodMeshes,c=new Ps;o.material=e._equirectMaterial,l.material=e._ggxMaterial;try{s(a[0]),i.compile(o,c),i.compile(l,c)}finally{s(null)}return[o,l].map(h=>i.properties.get(h.material).currentProgram)},*fill(o,l){let c=new Float32Array(l.length*4);for(let f=0;f<l.length;f++){f%65536===0&&(yield);let u=l[f],d=f*4;c[d]=u*.93,c[d+1]=u*.985,c[d+2]=u*1.09,c[d+3]=1}let h=new as(c,kr,Ya,Cn,Bn);h.mapping=vr,h.magFilter=h.minFilter=je,h.flipY=!1,h.needsUpdate=!0,yield Br(),i.initTexture(h),yield Vr(i);try{e._textureToCubeUV(h,o)}finally{s(null)}yield Vr(i);for(let f=1;f<e._lodMeshes.length;f++){i.autoClear=!1;try{e._applyGGXFilter(o,f-1,f)}finally{i.autoClear=n,s(null)}yield Vr(i)}o.scissorTest=!1,o.viewport.set(0,0,o.width,o.height),o.scissor.set(0,0,o.width,o.height),r(h)},dispose:()=>r(e)}}var au=(i,t,e,n,s,r,a)=>gn(e-a,e+a,i)*(1-gn(n-a,n+a,i))*gn(s-a,s+a,t)*(1-gn(r-a,r+a,t)),lp=(i,t)=>.01+.012*gn(-60,80,t)+1*au(i,t,138,172,-60,62,5),a1=Pe([[-60,62],[-40,52],[-15,47],[5,50],[20,52]]),o1=i=>i<20?a1(i):52*Math.sqrt(Math.max(0,1-((i-20)/38)**2)),l1=(i,t)=>{let e=t>57.9?-20:o1(t),n=88+24*gn(0,45,t),s=gn(e-1.3,e+1.3,i)*(1-gn(n-1.3,n+1.3,i))*(1-gn(82,88,t))*gn(-52,-46,t),r=.42+1.75*gn(-25,48,t)+1.1*gn(n-34,n,i)*gn(5,30,t);return lp(i,t)+s*r},c1=(i,t)=>lp(i,t)+3*au(i,t,-90,200,35,99,1.3)*(1-.3*gn(30,120,i))+2.5*au(i,t,60,106,-50,24,1.3)*(.55+.45*gn(-40,25,t)),h1=["off","starting","running","needs-you","error"];function*u1(i){let n=[],s=Jt(),r=Jt(),a=Jt(),o=Jt(),l=Jt();for(let u=0;u<120;u++,yield)for(let d=0;d<160;d++){let m=Ne*d/160,v=(u+.5)/120;i(m,v,s),l.copy(i(m+.02,v,r)).sub(s).cross(o.copy(i(m,v+.004,a)).sub(s)).normalize(),n.push([m,v,s.x,s.y,s.z,l.x,l.y,l.z])}let c=i(0,.5,Jt()).add(i(Math.PI,.5,Jt())).multiplyScalar(.5),h=n[9600],f=(h[2]-c.x)*h[5]<0?-1:1;return(u,[d,m])=>{let v=We-m,g=u==="o"?rp-d:d-vn,p=u==="o"?4:2,_=u==="f"||u==="b"?7:5,b=(u==="f"?1:-1)*f,y=1e9,S=0,M=0;for(let T of n){if(T[_]*b<-.02)continue;let R=(T[p]-g)**2+(T[3]-v)**2;R<y&&(y=R,S=T[0],M=T[1])}let A=Ne/160,x=1/120;for(let T=0;T<7;T++,A/=2,x/=2){let R=S,P=M;for(let N=-1;N<=1;N++)for(let F=-1;F<=1;F++){let C=Math.min(1,Math.max(0,M+F*x));i(S+N*A,C,s);let L=((u==="o"?s.z:s.x)-g)**2+(s.y-v)**2;L<y&&(y=L,R=S+N*A,P=C)}S=R,M=P}return[S,M]}}function*d1(i,t,e,n,s){let r=e*n,a=new Float32Array(r*3),o=new Float32Array(r*4),l=Jt(),c=44;for(let f=0;f<n;f++,yield)for(let u=0;u<e;u++){let d=f*e+u;i(Ne*(u+.5)/e,(f+.5)/n,l),a[d*3]=l.x,a[d*3+1]=l.y,a[d*3+2]=l.z,o[d*4]=o[d*4+1]=o[d*4+2]=c,o[d*4+3]=2}let h=yield*u1(i);for(let f of t){let u=[];for(let b of Za(f.p,9))yield,u.push(h(f.v,b));let d=u.map(b=>i(b[0],b[1],Jt())),m=d.length-1,v=f.w||[1.6,1.6],g=f.w?0:1,p=v.length-1,_=b=>{let y=b/m*p,S=Math.min(p-1,Math.floor(y));return v[S]+(v[S+1]-v[S])*gn(0,1,y-S)};for(let b=0;b<m;b+=6,yield){let y=Math.min(m,b+6),S=new ri().setFromPoints(d.slice(b,y+1)).expandByScalar(c);for(let M=0;M<r;M++){let A=a[M*3],x=a[M*3+1],T=a[M*3+2];if(!(A<S.min.x||A>S.max.x||x<S.min.y||x>S.max.y||T<S.min.z||T>S.max.z))for(let R=b;R<y;R++){let P=d[R],N=d[R+1],F=N.x-P.x,C=N.y-P.y,L=N.z-P.z,G=F*F+C*C+L*L;if(G<1e-6)continue;let Y=A-P.x,ot=x-P.y,H=T-P.z,K=Math.min(1,Math.max(0,(Y*F+ot*C+H*L)/G)),j=Math.sqrt((Y-K*F)**2+(ot-K*C)**2+(H-K*L)**2);j<o[M*4+g]&&(o[M*4+g]=j,g||(o[M*4+3]=_(R)+(_(R+1)-_(R))*K))}}}}if(s)for(let f=0;f<n;f++,yield)for(let u=0;u<e;u++){let d=((e>>1)-1-u+e)%e;if(d<u)continue;let m=(f*e+u)*4,v=(f*e+d)*4;o[m]>o[v]?(o[m]=o[v],o[m+3]=o[v+3]):(o[v]=o[m],o[v+3]=o[m+3]),o[m+1]=o[v+1]=Math.min(o[m+1],o[v+1])}return yield*op(o,e,n)}function*Fr(i,{nu:t=104,nv:e=56,from:n=null,to:s=null,at:r=Jt(),r:a=4,depth:o=14}={}){let l=n||(()=>0),c=s||(()=>1),h=(b,y)=>l(b)+(c(b)-l(b))*y,f=i(0,.5,Jt()).add(i(Math.PI,.5,Jt())).multiplyScalar(.5),u=(b,y)=>(y=Math.min(.992,Math.max(.008,y)),i(b+.004,y,Jt()).sub(i(b-.004,y,Jt())).cross(i(b,y+.003,Jt()).sub(i(b,y-.003,Jt()))).normalize()),d=u(0,.5).dot(i(0,.5,Jt()).sub(f))<0?-1:1,m=(b,y)=>u(b,y).multiplyScalar(d),v=yield*Gr(t,e,(b,y,S)=>i(Ne*b,h(Ne*b,y),S).sub(r),(b,y)=>m(Ne*b,h(Ne*b,y))),g=v.attributes.uv;for(let b=0;b<g.count;b++)g.setY(b,h(Ne*g.getX(b),g.getY(b)));let p=[v],_=[];for(let[b,y]of[[n,1],[s,-1]])if(b){let S=[],M=[],A=[];for(let F=0;F<96;F++){let C=Ne*F/96,L=b(C);S.push(i(C,L,Jt()).sub(r)),M.push(m(C,L)),A.push(i(C,L+y*.05,Jt()).sub(r).sub(S[F]))}yield,p.push(yield*fc(S,M,F=>A[F],a,o));let x=Jt(),T=S.map((F,C)=>F.clone().addScaledVector(A[C].clone().normalize(),o*.8).addScaledVector(M[C],-a));T.forEach(F=>x.add(F)),x.multiplyScalar(1/T.length);let R=[],P=A.reduce((F,C)=>F.add(C),Jt()).normalize().negate();T.forEach((F,C)=>{let L=T[(C+1)%T.length];for(let G of[x,F,L])R.push(G.x*Gt,G.y*Gt,G.z*Gt)});let N=new Ee;N.setAttribute("position",new te(R,3)),N.setAttribute("normal",new te(R.map((F,C)=>[P.x,P.y,P.z][C%3]),3)),_.push(N)}return{shell:p[0],lips:p.slice(1),caps:_}}var f1=i=>Math.acos(Math.min(1,Math.max(-1,(252-i)/203)))/Math.PI,pc=i=>Pe(i.map(([t,e])=>[f1(t),e])),p1=pc([[49,0],[54,47],[65,74],[90,106],[140,134],[190,142],[240,140],[290,134],[330,125],[360,115],[390,101],[420,78],[442,50],[455,0]]),m1=pc([[49,20],[54,74],[65,107],[90,148],[140,191],[190,210],[250,219],[300,217],[360,208],[400,194],[430,184],[447,173],[455,143]]),g1=pc([[49,20],[54,-34],[65,-63],[90,-98],[140,-134],[190,-147],[235,-148],[270,-138],[300,-122],[322,-86],[345,-22],[380,22],[420,76],[446,116],[455,143]]),x1=pc([[49,20],[90,14],[200,10],[280,18],[330,36],[370,60],[410,92],[440,122],[455,143]]),Kf=(i,t,e=Jt())=>{let n=p1(t),s=x1(t),r=m1(t)-s,a=Math.max(0,s-g1(t)),o=Math.cos(i),l=Math.sin(i),c=l*l,h=.5+.5*l*(15-10*c+3*c*c)/8;return e.set(n*o,We-(252-203*Math.cos(Math.PI*t)),s+(a+(r-a)*h)*l)},_1=[{v:"o",p:[[1104,190],[1089,159],[1065,136],[1036,123],[1005,120],[971,127],[941,143],[916,168],[902,195],[897,225],[899,250],[905,272],[902,284],[888,296]],w:[3,3,3,3,2.6]},{v:"f",p:[[840,290],[851,304],[867,325],[881,348],[893,376],[905,405],[916,432],[924,445]],w:[2.6,2.6,2.4,1]},{v:"b",p:[[878,80],[884,140],[890,200],[896,260],[902,322]],w:[2.4,3.4,3]}],y1=Pe([[330,88],[380,97],[430,98],[470,103],[505,116],[540,138],[580,168],[640,205]]),v1=Pe([[330,60],[400,80],[445,90],[480,80],[530,68],[580,60],[640,52]]),M1=Pe([[330,-100],[380,-101],[420,-107],[460,-121],[495,-142],[540,-150],[640,-150]]),jf=(i,t,e=Jt())=>{let n=330+310*t,s=y1(n),r=v1(n),a=M1(n),o=Math.cos(i),l=Math.sin(i);return e.set(s*o,We-n,(r+a)/2+(r-a)/2*l)},S1=[{v:"f",p:[[913,440],[917,475],[926,515],[937,565],[946,612]]},{v:"f",p:[[918,482],[942,493],[966,495]]},{v:"f",p:[[930,531],[948,536],[966,536]]},{v:"f",p:[[876,415],[879,465],[887,520],[902,580]]},{v:"f",p:[[897,440],[905,490],[917,540],[930,580]]},{v:"f",p:[[884,531],[872,552],[858,574]]},{v:"b",p:[[927,332],[926,400],[918,450],[904,492]]},{v:"b",p:[[893,335],[880,380],[872,430],[867,478]]},{v:"b",p:[[928,357],[945,359],[966,360]]},{v:"b",p:[[925,405],[945,408],[966,408]]},{v:"b",p:[[918,452],[940,446],[966,445]]}],iu=Jt(612-vn,We-745,-87),Hr=Jt(542-vn,We-1140,-108),ou=Jt(366-vn,We-1534,8);function cp(i,t,e,n,s,r,a,o){let l=t.clone().sub(i),c=l.length();l.normalize();let h=Jt(0,0,1).addScaledVector(l,-l.z).normalize(),f=h.clone().cross(l).normalize();return f.x<0&&f.negate(),(u,d,m=Jt())=>{let v=e+(n-e)*d,g=Math.cos(u),p=Math.sin(u);return m.copy(i).addScaledVector(l,v).addScaledVector(f,r(v)+s(v)*g).addScaledVector(h,o(v)+a(v)*p)}}var Qf=cp(Jt(610-vn,We-760,-92),Hr,55,390,Pe([[55,76],[110,82],[190,83],[250,79],[310,73],[350,69],[390,62]]),Pe([[55,20],[190,16],[250,12],[310,6],[390,-2]]),Pe([[55,94],[140,97],[230,91],[320,80],[390,70]]),Pe([[55,-2],[390,2]])),tp=cp(Hr,ou,0,446,Pe([[0,66],[30,76],[85,87],[140,88],[175,86],[235,75],[300,61],[360,51],[420,47],[446,46]]),Pe([[0,0],[446,-6]]),Pe([[0,58],[90,71],[170,76],[280,70],[370,60],[446,49]]),Pe([[0,-2],[150,-12],[300,-15],[446,-6]])),b1=[{v:"f",p:[[602,836],[576,870],[549,925],[523,985],[507,1040],[496,1092]],w:[2.4,3,3,2.4]},{v:"b",p:[[506,1098],[520,1040],[545,995],[575,982],[599,995],[609,1030],[606,1080],[597,1128]]}],E1=[{v:"f",p:[[468,1146],[474,1190],[485,1235],[489,1280],[480,1330],[458,1380],[430,1440],[406,1490],[393,1519]],w:[2.4,3.2,3.2,2.6]},{v:"b",p:[[470,1150],[473,1200],[477,1250],[472,1295],[455,1340],[430,1390],[400,1450],[369,1518]],w:[3,4,4,3]}],w1=Pe([[1390,247],[1450,273],[1500,293],[1600,322],[1700,333],[1840,329]]),T1=Pe([[1390,84],[1500,60],[1600,42],[1700,27],[1840,31]]),A1=Pe([[1390,190],[1500,200],[1600,200],[1840,198]]),R1=Pe([[1390,-172],[1500,-217],[1590,-220],[1700,-186],[1760,-170],[1840,-163]]),C1=Pe([[1390,222],[1500,210],[1600,191],[1700,184],[1840,200]]),I1=Pe([[1390,176],[1500,217],[1580,221],[1680,212],[1840,210]]),lu=(i,t,e=Jt())=>{let n=1390+450*t,s=w1(n),r=T1(n),a=Math.cos(i),o=Math.sin(i),l=-(s+r)/2+(s-r)/2*a,c=A1(n),h=R1(n),f=(c+h)/2+(c-h)/2*o,u=Math.sqrt(Math.max(0,1-(l/(s+3))**2)),d=hu(n),m=Math.acos(Math.max(-.9995,l/d.w)),v=gn(1565,1670,n),g=1-v,p=g*(dc(d,m,n,e).z-6)+v*C1(n)*u*(1-.22*(l/s)**2),_=g*(dc(d,Ne-m,n,e).z+6)-v*I1(n)*u*(1+.1*(l/s)**2),b=(y,S)=>{let A=Math.max(26-Math.abs(y-S),0)/26;return Math.min(y,S)-A*A*26/4};return f=b(f,p),f=-b(-f,-_),e.set(l,We-n,f)},P1=[{v:"f",p:[[862,1643],[880,1682],[892,1711],[902,1741],[910,1773],[915,1804],[919,1832]],w:[3.2,3.2,4.4]},{v:"f",p:[[690,1470],[676,1530],[671,1590],[677,1645],[690,1720],[706,1832]]},{v:"b",p:[[678,1495],[682,1560],[690,1615],[699,1645]]},{v:"b",p:[[699,1645],[722,1685],[760,1715],[808,1733]],w:[.6,3,2.4]},{v:"b",p:[[808,1733],[850,1741],[892,1740],[932,1722]]},{v:"b",p:[[811,1737],[807,1785],[803,1833]]}],L1=i=>{let t=1827;for(let e=0;e<4;e++)t=We+865*(1-Math.max(0,lu(i,(t-1390)/450).z)/9e3)-4;return(t-1390)/450},Or=Math.PI/180,D1=[[50,-130,16.5,[60,50,50],-5,[24,30,18],[8,14,14]],[16,-137,17,[65,54,52],-1,[28,34,20],[5,13,15]],[-18,-130,16.5,[60,50,50],4,[31,37,22],[6,14,16]],[-49,-114,14.5,[48,40,42],9,[34,40,24],[9,16,18]]],N1=i=>i.scale(Gt,Gt,Gt),uu=(i,t=28)=>N1(new yi(i.map(([e,n])=>new vt(e,n)),t)),ep=(i,t)=>uu([[i-6,-(t-7)],[i-2,-(t-6.5)],[i-.4,-(t-9)],[i-.2,-(t-14)],[i+.3,-t*.5],[i,-13],[i-.3,-9],[i-2,-6.5],[i-6,-7]]),np=(i,t)=>{let e=[],n=1.9*i;for(let s=0;s<=14;s++){let r=Math.PI/2*s/14;e.push([Math.max(.01,i*Math.sin(r)),-(t-n)-n*Math.cos(r)])}return uu([...e,[i,-14],[i-.4,-9],[i-2,-6.5],[i-6,-7]])},ip=i=>{let t=i*.8,e=i*.86;return uu([[0,-e],[t-3,-e],[t,-e+2.5],[t,-e*.42],[t-2,-e*.36],[t-2,-e*.28],[t,-e*.22],[t,e*.22],[t-2,e*.28],[t-2,e*.36],[t,e*.42],[t,e-2.5],[t-3,e],[0,e]]).rotateX(Math.PI/2)},U1=(()=>{let i=Pe([[0,45],[.25,54],[.55,66],[.8,70],[.93,64],[1,50]]),t=Pe([[0,34],[.3,33],[.65,27],[.9,20],[1,13]]),e=Pe([[0,0],[.5,2],[1,1]]),n=(s,r)=>Math.sign(s)*Math.abs(s)**r;return(s,r,a=Jt())=>a.set(t(r)*Math.cos(s),-(10+128*r)+(r>.8?-10*Math.sin(s)*(r-.8)*5*.5:0),e(r)+i(r)*n(Math.sin(s),.9))})(),sp=async(i,t)=>{await Br(),i.initTexture(t),await Vr(i)},hp=(i,{rest:t}={})=>qa(F1(i,t),t);function*F1(i,t){let e=new Ie,n={value:0},s={value:1},r=[],a=[],o=qy(),l=$f(i,2),c=l.targets,h=ru(i),[f,u]=c.map(et=>et.texture),d=new vi({color:263430,roughness:.09,metalness:0,ior:1.62,envMap:f,side:Ze}),m=new vi({color:329223,roughness:.3,metalness:0,ior:1.6,envMap:f,envMapIntensity:.46,side:Ze}),v=new mr({color:263430,roughness:.5,envMap:f,envMapIntensity:.14,side:Ze});d.onBeforeCompile=et=>{et.fragmentShader=et.fragmentShader.replace("#include <opaque_fragment>",`if (!gl_FrontFacing) outgoingLight = vec3(.003);
#include <opaque_fragment>`)};let g=new Map,p=(et,xt=0)=>{let Ft=d.clone(),qt={value:null};return Ft.envMap=et,r.push(Ft),g.set(Ft,qt),Ft.customProgramCacheKey=()=>"seam"+xt,Ft.onBeforeCompile=ve=>{ve.uniforms.seams=qt,ve.uniforms.grain=s,ve.uniforms.glow=n,ve.vertexShader=ve.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS = uv;`),ve.fragmentShader=ve.fragmentShader.replace("#include <common>",`#include <common>
        varying vec2 vS; uniform sampler2D seams; uniform float glow, grain; vec2 foot;
        float lift(vec2 q){                                   // panel height in px: rounded edges falling into a groove
          vec4 m = texture2D(seams, q); float a = max(0., m.r - m.a) + ${xt.toFixed(1)} * 6. * smoothstep(3.02, 3.15, m.a), b = max(0., m.g - 1.6);
          float e = max(0., 1. - min(a, b) / 6.); return -3.6 * e * e;
        }`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        vec4 sm = texture2D(seams, vS);
        { vec2 dx = dFdx(vS), dy = dFdy(vS);
          foot = max(abs(texture2D(seams, vS + dx).rg - sm.rg), abs(texture2D(seams, vS - dx).rg - sm.rg)) + max(abs(texture2D(seams, vS + dy).rg - sm.rg), abs(texture2D(seams, vS - dy).rg - sm.rg)); }
        if (sm.b < -1.2) discard;`).replace("#include <normal_fragment_maps>",`
        { vec2 dx = dFdx(vS), dy = dFdy(vS); float h = lift(vS), hx = lift(vS + dx) - h, hy = lift(vS + dy) - h;
          vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px);
          float det = dot(px, r1) * faceDirection;
          float fade = 1. - smoothstep(.9, 2.6, max(foot.r, foot.g) / grain);
          normal = normalize(abs(det) * normal - sign(det) * fade * (hx * r1 + hy * r2) * ${Gt}); }`).replace("#include <opaque_fragment>",`
        { float w = max(sm.a, .3), aa = max(fwidth(sm.r), .35), d = sm.r;
          float ga = max(foot.g / grain, .5); outgoingLight *= mix(max(.06, min(.5, (ga - 2.) * .16)), 1., smoothstep(1.2, 2.4 + ga, sm.g));
          float strip = 1. - smoothstep(w - aa * .5, w + aa * .7, d), wall = 1. - smoothstep(w, w + 2.6, d);
          outgoingLight *= 1. - .85 * wall;
          vec3 off = vec3(.115, .046, .018), hot = mix(vec3(1.3, .30, .025), vec3(1.7, .92, .30), smoothstep(1., .1, d / w));
          outgoingLight = mix(outgoingLight, mix(off, hot, glow), strip);
          float near = max(0., d - w); vec3 amber = vec3(1., .26, .03);
          outgoingLight += (1. - strip) * glow * min(w / 3., 1.3) * amber * (.34 * exp(-near / 3.2) + .05 * exp(-near / 13.));
          if (!gl_FrontFacing) outgoingLight = vec3(.004); }
        #include <opaque_fragment>`)},Ft},_=p(u),b=d.clone();r.push(b),b.customProgramCacheKey=()=>"edge",b.onBeforeCompile=et=>{et.fragmentShader=et.fragmentShader.replace("#include <opaque_fragment>",`if (!gl_FrontFacing) outgoingLight = vec3(.003);
    { float thin = smoothstep(.25, .7, length(fwidth(normalize(vNormal)))); outgoingLight = mix(outgoingLight, min(outgoingLight, vec3(.02)), thin); }
    #include <opaque_fragment>`)};let y=p(f),S=p(u),M=p(u,1),A=d.clone();A.onBeforeCompile=et=>{et.uniforms.glow=n,et.vertexShader=et.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS = uv;`),et.fragmentShader=et.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vS; uniform float glow;`).replace("#include <opaque_fragment>",`{ float t = 132.5 * (1. - vS.y), d = .3 * t + .0014 * t * t + 20. * smoothstep(55., 88., t) + 1.60 * 45. * (1. - abs(2. * vS.x - 1.));
        d = min(d, 55.); outgoingLight += glow * 1.3 * vec3(1., .26, .03) * (.34 * exp(-d / 3.2) + .05 * exp(-d / 13.)); }
        if (!gl_FrontFacing) outgoingLight = vec3(.003);
        #include <opaque_fragment>`)},A.envMap=u,r.push(A);let x=p(f),T=p(f),R=d.clone();R.onBeforeCompile=d.onBeforeCompile,R.envMapIntensity=.72,r.push(R);let P={on:{value:0}},N=new Ye({uniforms:P,transparent:!0,vertexShader:"varying vec3 n, v; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 n, v; uniform float on;
      float win(vec3 r, float a0, float a1, float e0, float e1){ float a = degrees(atan(abs(r.x), r.z)), e = degrees(asin(clamp(r.y, -1., 1.))); return smoothstep(a0 - 2., a0 + 2., a) * (1. - smoothstep(a1 - 2., a1 + 2., a)) * smoothstep(e0 - 2., e0 + 2., e) * (1. - smoothstep(e1 - 2., e1 + 2., e)); }
      void main(){ vec3 N = normalize(n), r = reflect(-normalize(v), N); float f = clamp(dot(N, normalize(v)), 0., 1.), d = sqrt(1. - f * f);
        vec3 c = mix(vec3(1., .95, .80), vec3(1., .85, .60), smoothstep(0., .52, d)); c = mix(c, vec3(.96, .68, .42), smoothstep(.40, .84, d)); c = mix(c, vec3(1., .80, .58), smoothstep(.90, .985, d));
        c = mix(c, vec3(1., .90, .82), .42 * win(r, -5., 46., 62., 99.) + .34 * win(r, 66., 112., -26., 34.));
        gl_FragColor = vec4(c, on * smoothstep(1., .985, d)); }`}),F=new Ye({uniforms:P,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q; void main(){ q = position.xy; vec4 p = modelViewMatrix * vec4(0., 0., 0., 1.); p.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec2 q; uniform float on; void main(){ float d = max(0., length(q) / ${Gt} - 66.); float a = .62 * exp(-d / 15.) + .20 * exp(-d / 62.); a *= 1. - smoothstep(170., 250., d); gl_FragColor = vec4(1., .50, .15, a * on); }`});r.push(N,F),o.add(async()=>{await Br();let et=l.start(),xt=new Ts,Ft=new xr,qt=new Jn;xt.add(Ft);let ve=[d,m,v,_,b,y,S,M,x,T,A,R,N,F].map(rn=>new me(qt,rn)),ae=await qf(i,ve,new on,xt,Ft);await uc(i,et),await uc(i,ae)});let C=yield*Jf(c1);o.add(()=>qa(l.fill(c[0],C),t));let L=yield*Jf(l1);o.add(()=>qa(l.fill(c[1],L),t)),o.add(()=>l.dispose());let G=(et,xt)=>(g.get(et).value=xt,r.push(xt),a.push(xt),o.add(()=>sp(i,xt)),et),Y=t1();yield,G(_,yield*e1(Y,1536,1024));let ot=new Ie,H=new Ie,K=new Ie,j=new Ie;e.add(ot,H,K,j);let W=function*(et,xt,Ft,qt){yield*su(xt),et.add(new me(xt,Ft)),qt&&et.add(new me(yield*n1(xt),Ft)),yield};yield*W(ot,yield*Gr(288,220,(et,xt,Ft)=>zi(Ne*et,ci+(zr-ci)*xt,Ft),(et,xt)=>Yf(Ne*et,ci+(zr-ci)*xt)),_);for(let[et,xt]of[[Y.top,1],[Y.bottom,-1]]){yield;let Ft=et.filter((w,k)=>{let nt=zi(...w),tt=zi(...et[(k+1)%et.length]);return nt.distanceTo(tt)>.8}),qt=Ft.map(w=>zi(w[0],w[1])),ve=Ft.map(w=>Yf(w[0],w[1]));yield;let ae=Ft.map((w,k)=>qt[(k+1)%qt.length].clone().sub(qt[(k-1+qt.length)%qt.length]).normalize().cross(ve[k]).multiplyScalar(xt)),rn=0,Sn=ae[rn].y<0,tn=xt>0===Sn?1:-1;yield*W(ot,yield*fc(qt,ve,w=>ae[w].clone().multiplyScalar(tn),5,18),xt<0?b:d)}let ct=Pe([[640,205],[660,214],[720,226],[790,262],[860,278],[1e3,238],[1150,204],[1300,218],[1400,206],[1500,160],[1600,104],[1690,52],[1712,20]]);yield*W(ot,yield*Gr(64,80,(et,xt,Ft)=>{let qt=646+xt*1066,ve=ct(qt)/cu(qt);zi(Ne*et,qt,Ft),Ft.x*=ve,Ft.z*=.9*Math.min(1,.55+.45*ve)}),v);for(let et of yield*r1())yield*W(H,et,d,!0);for(let et of yield*s1())yield*W(H,et,d,!0);let At=(et,xt=64)=>new yi(et.map(([Ft,qt])=>new vt(Ft*Gt,qt*Gt)),xt),wt=At([[0,-62],[52,-62],[57,-57],[57,-34],[53,-31],[53,-27],[61,-24],[63,-20],[63,2],[59,6],[54,7],[54,12],[60,15],[60,40],[40,60]]);wt.rotateZ(Math.PI/2),wt.translate((668-vn)*Gt,(We-706)*Gt,-52*Gt),yield*W(H,wt,m,!0);let _t=(et,xt,Ft,qt,ve,ae,rn)=>{let Sn=new ai,tn=xt-et-2*rn,w=qt-Ft-2*rn;Sn.moveTo(0,0),Sn.lineTo(tn*Gt,0),Sn.lineTo(tn*Gt,w*Gt),Sn.lineTo(0,w*Gt),Sn.closePath();let k=new Li(Sn,{depth:(ae-ve-2*rn)*Gt,bevelSize:rn*Gt,bevelThickness:rn*Gt,bevelSegments:4});return k.translate((et+rn-vn)*Gt,(We-qt+rn)*Gt,(ve+rn)*Gt),k},U=(et,xt,Ft,qt,ve)=>{let ae=At([[0,0],[qt-4,0],[qt-1,1.5],[qt,5],[qt,xt-et-5],[qt-1,xt-et-1.5],[qt-4,xt-et],[0,xt-et]],48);return ae.rotateZ(-Math.PI/2),ae.translate((et-vn)*Gt,(We-Ft)*Gt,ve*Gt),ae};yield*W(H,U(660,700,604,17,-40),m,!0),yield*W(H,U(698,750,611,13,-40),m,!0),yield*W(H,_t(672,742,606,760,-88,-58,8),v,!0);let D=At([[0,70],[30,66],[44,48],[48,20],[48,-14],[44,-18],[44,-22],[49,-26],[47,-52],[42,-58],[0,-58]]);D.rotateZ(-.3),D.translate((622-vn)*Gt,(We-772)*Gt,(hi.z+2)*Gt),yield*W(H,D,m,!0);let X=function*(et,xt,Ft,qt,ve,ae){return G(et,yield*d1(xt,Ft,qt,ve,ae))};yield*W(K,(yield*Fr(Kf,{nu:136,nv:96})).shell,yield*X(y,Kf,_1,640,512,!0)),yield*W(K,(yield*Fr(jf,{nu:112,nv:48})).shell,yield*X(S,jf,S1,512,256,!0));let Q=At([[55,-40],[55,-4],[54,7],[51,13],[47,14],[43,9.5],[40,8],[0,8]],72);Q.rotateZ(-Math.PI/2),Q.translate(133*Gt,(We-260)*Gt,-20*Gt),yield*W(K,Q,d,!0),yield*X(M,lu,P1,512,512,!1);let lt=yield*Fr(lu,{nu:112,nv:72,to:L1,r:4,depth:10});yield*W(j,lt.shell,M),yield*W(j,lt.lips[0],d,!0),yield*W(j,lt.caps[0],v,!0);let pt=new me(lt.shell,M);pt.scale.x=-1,j.add(pt),yield*W(j,yield*Gr(16,1,(et,xt,Ft)=>{let qt=2*et-1;Ft.set(45*qt,We-(1690+131*xt),108-8*qt*qt)},et=>Jt(16*(2*et-1)/45,0,1).normalize()),A),yield*W(j,_t(926,1006,1690,1820,40,96,8),v),yield*X(x,Qf,b1,384,384,!1),yield*X(T,tp,E1,384,448,!1);let gt=et=>Math.sin(et)**2,Z=et=>(et-0)/446,st=et=>(et-55)/335,ut=yield*Fr(Qf,{at:iu,from:et=>st(98-30*gt(et)),to:et=>st(352+13*Math.cos(et)-9*gt(et))}),mt=yield*Fr(tp,{at:Hr,from:et=>Z(28+(Math.sin(et)>0?36:74)*gt(et)),to:et=>Z(429+3*Math.cos(et))}),yt=(et,xt)=>{et=et.clone().normalize();let Ft=xt.clone().addScaledVector(et,-xt.dot(et)).normalize();return new ln().setFromRotationMatrix(new Ce().makeBasis(et.clone().cross(Ft),et,Ft))},Vt=ou.clone().sub(Hr),Ut=yt(Vt.clone().negate(),Jt(0,0,1)),$t=yt(Jt(.47,.86,-.17),Jt(.1,.15,1)),Qt=At([[0,-68],[18,-68],[20,-66],[20,-64],[24,-67],[32,-67],[36,-64],[47,-62],[49,-59],[49,-44],[47,-42],[36,-42],[36,-30],[44,-29],[46,-27],[46,-17],[44,-15],[35,-15],[35,15],[44,15],[46,17],[46,27],[44,29],[36,30],[36,42],[47,42],[49,44],[49,59],[47,62],[36,64],[32,67],[24,67],[20,64],[20,66],[18,68],[0,68]],56);Qt.rotateZ(-Math.PI/2),Qt.applyQuaternion(Ut);let B=At([[0,-26],[36,-26],[39,-23],[39,-10],[37,-8],[37,-5],[40,-3],[40,12],[36,16],[36,40]],48),ue=At([[16,20],[16,39],[13,40.5],[10,39.5],[10,41],[9,42],[0,42]],32);ue.rotateX(Math.PI/2),ue.translate(0,2*Gt,0);let Zt=yield*Fr(U1,{nu:72,nv:36,from:()=>.01,to:()=>.985,r:3,depth:8}),I=new qe(1,28,18),E=new Map,V=new Set,J=[],at=(et,xt)=>E.get(et)||(E.set(et,xt()),E.get(et)),bt=function*(){let et=new Ie,xt=new Ie,Ft=new Ie,qt=new Ie,ve=[],ae=(Tt,Nt,Pt)=>{V.has(Nt)||(V.add(Nt),J.push(Nt));let kt=new me(Nt,Pt);return Tt.add(kt),kt};et.position.copy(iu).multiplyScalar(Gt),xt.position.copy(Hr).sub(iu).multiplyScalar(Gt),Ft.position.copy(ou).sub(Hr).multiplyScalar(Gt),et.add(xt),xt.add(Ft),Ft.add(qt),qt.quaternion.copy($t),qt.scale.setScalar(1.06),ae(et,ut.shell,x),ut.lips.forEach(Tt=>ae(et,Tt,d)),ut.caps.forEach(Tt=>ae(et,Tt,v)),ae(et,at("ball",()=>new qe(62*Gt,40,28)),m).position.set(10*Gt,-44*Gt,0),ae(et,Qt,m).position.copy(xt.position),ae(xt,mt.shell,T),mt.lips.forEach(Tt=>ae(xt,Tt,d)),mt.caps.forEach(Tt=>ae(xt,Tt,v));let tn=ae(et,at("tongue",()=>_t(vn-13,vn+13,We-42,We+42,-46,46,7)),m);tn.position.copy(xt.position),tn.quaternion.copy(Ut);let w=ae(xt,I,d);w.scale.set(35*Gt,58*Gt,34*Gt),w.position.set(-9*Gt,-46*Gt,-42*Gt),w.quaternion.copy(Ut);let k=ae(xt,B,m);k.position.copy(Ft.position),k.quaternion.copy(Ut);let nt=ae(xt,ue,m);nt.position.copy(Ft.position),nt.quaternion.copy(Ut),ae(qt,Zt.shell,R),Zt.lips.forEach(Tt=>ae(qt,Tt,R)),Zt.caps.forEach(Tt=>ae(qt,Tt,v));let tt=(Tt,Nt,Pt,kt,Yt=Nt)=>ve.push({o:Tt,a:new ln().setFromEuler(new qn(Nt*Or,0,Pt*Or)),b:new ln().setFromEuler(new qn(Yt*Or,0,kt*Or))});for(let[Tt,Nt,Pt,kt,Yt,de,ie]of D1){yield;let Bt=qt;kt.forEach((Oe,be)=>{let Te=new Ie,Le=Pt-be*.9;Te.position.set(be?0:1*Gt,(be?-kt[be-1]:Nt)*Gt,be?0:Tt*Gt),Bt.add(Te),Bt=Te,ae(Te,at("k"+Le,()=>ip(Le)),m),ae(Te,at(be<2?`b${Le}${Oe}`:`t${Le}${Oe}`,()=>be<2?ep(Le,Oe):np(Le,Oe)),R),tt(Te,be?0:Yt,de[be],ie[be])});let Me=ae(qt,I,R);Me.scale.set(12*Gt,17*Gt,(Pt-1.5)*Gt),Me.position.set(-12*Gt,(Nt+9)*Gt,Tt*Gt)}let it=qt;for([[56,24,-16,27,-12,50],[54,19,0,4,0,2],[52,17.5,0,6,0,0]].forEach(([Tt,Nt,Pt,kt,Yt,de],ie)=>{let Bt=new Ie;if(ie?Bt.position.set(0,-[56,54][ie-1]*Gt,0):Bt.position.set(6*Gt,-30*Gt,40*Gt),it.add(Bt),it=Bt,ie)ae(Bt,at("k"+Nt,()=>ip(Nt)),m),ae(Bt,at("th"+ie,()=>ie<2?ep(Nt,Tt):np(Nt,Tt)),R);else{let Me=ae(Bt,I,R);Me.scale.set(26*Gt,40*Gt,25*Gt),Me.position.set(0,-24*Gt,0)}tt(Bt,Pt,kt,de,Yt)});J.length;)yield*su(J.pop());return{root:et,elbow:xt,wrist:Ft,bends:ve}},Et=yield*bt(),ht=yield*bt(),ft=new Ie;ft.scale.x=-1,ft.add(ht.root),H.add(Et.root,ft),ht.bends.forEach(et=>et.o.quaternion.copy(et.a));let It=()=>new ln,Xt=new ln().setFromEuler(new qn(-11*Or,30*Or,0,"XYZ")),Lt=Jt(.555,-.045,.83),Ct=Jt(.93,.1,.35),Kt=yt(Lt.clone().negate(),Jt(0,1,0)).multiply(Ut.clone().invert()),re=(()=>{let et=Ct.clone().normalize().negate(),xt=Jt(-.05,1,.3).addScaledVector(et,-Jt(-.05,1,.3).dot(et)).normalize();return new ln().setFromRotationMatrix(new Ce().makeBasis(xt,et,xt.clone().cross(et)))})().clone().multiply($t.clone().invert()),q={shoulder:Xt,elbow:Xt.clone().invert().multiply(Kt),wrist:Kt.clone().invert().multiply(re)},Dt=It(),dt=new Ie,O=new xr(16752704,0,1.2,2);e.add(dt),dt.add(O);let rt=new me(new qe(71*Gt,64,48),N);rt.renderOrder=3,dt.add(rt);let $=new me(new Jn(.66,.66),F);$.renderOrder=2,$.frustumCulled=!1,dt.add($);let Mt=Jt((966-vn)*Gt,(We-952)*Gt,432*Gt),Ot="off",le=0,ce=0,we=0,pe=0,Mn=0,Tn=!1,ke=!1,Pn=0,Ln=()=>Ot==="needs-you",Hn=()=>Ln()||Ot==="starting"||Ot==="running",ui=()=>!Tn&&!ke&&(Ln()||Ot==="running"),xn=(et,xt,Ft)=>ke||Math.abs(xt-et)<=Ft?xt:et+Math.sign(xt-et)*Ft,Vn=(et,xt,Ft)=>(et=Math.min(1,Math.max(0,(et-xt)/(Ft-xt))),et*et*et*(et*(6*et-15)+10)),vs=()=>{Et.root.quaternion.slerpQuaternions(Dt,q.shoulder,Vn(pe,0,.75)),Et.elbow.quaternion.slerpQuaternions(Dt,q.elbow,Vn(pe,.04,.9)),Et.wrist.quaternion.slerpQuaternions(Dt,q.wrist,Vn(pe,.3,1));let et=Vn(pe,.4,1);Et.bends.forEach(xt=>xt.o.quaternion.slerpQuaternions(xt.a,xt.b,et))},Qe=()=>{let et=(.5-.5*Math.cos(ce*Ne/5.2))*we;n.value=le*le*(3-2*le)*(1-.16*we+.16*et)*(1+Pn),ot.scale.set(1+.004*et,1,1+.014*et),H.position.y=.0032*et,K.position.y=.0024*et,vs();let xt=Vn(Mn,0,1);dt.visible=xt>.001,P.on.value=xt,dt.scale.setScalar(.55+.45*xt),dt.position.copy(Mt),dt.position.y+=-.045*(1-xt)+.005*Math.sin(ce*Ne/4)*we,O.intensity=.1*xt*(1-.1*we+.1*et)},ti={group:e,orb:dt,maps:a,get boost(){return Pn},set boost(et){Pn=Math.max(0,et)},get state(){return Ot},get active(){let et=Ln()?1:0;return ui()||we>0||le!==(Hn()?1:0)||pe!==et||Mn!==et},setState(et){if(!h1.includes(et))throw new Error("Unknown state: "+et);Ot=et},setMotion({still:et=!1,instant:xt=!1}){Tn=et,ke=xt,(Tn||ke)&&(we=ce=0)},setResolution(et){s.value=Math.min(1.7,Math.max(1,1932/et))},update(et){et=Math.min(et,.1),le=xn(le,Hn()?1:0,(Ot==="starting"?.55:2.2)*et);let xt=ui();we+=((xt?1:0)-we)*Math.min(1,et*1.6),!xt&&we<.002&&(we=0),ce=we?ce+et:0,Ln()?(pe=xn(pe,1,et/1.5),pe>.82&&(Mn=xn(Mn,1,et/.7))):(Mn=xn(Mn,0,et/.3),Mn<.3&&(pe=xn(pe,0,et/1.3))),Qe()},settle(et=0){le=Hn()?1:0,pe=Mn=Ln()?1:0,ce=et,we=et&&ui()?1:0,Qe()},async restoreEnvironment(){let et=ru(i),xt=$f(i,2),Ft=xt.targets;await Br(),await uc(i,xt.start()),await qa(xt.fill(Ft[0],C),t),await qa(xt.fill(Ft[1],L),t),xt.dispose();for(let ve of a)await sp(i,ve);let qt=new Map(c.map((ve,ae)=>[ve.texture,Ft[ae].texture]));e.traverse(ve=>{let ae=ve.material;ae&&qt.has(ae.envMap)&&(ae.envMap=qt.get(ae.envMap),ae.needsUpdate=!0)}),h(...c),c=Ft,h=et},async warmUp(et,xt){let qt=i.getContext(),ve=new Map,ae=[],rn=[O];e.traverse(tn=>{tn.material&&(ve.has(tn.material)?ae.push(tn):ve.set(tn.material,tn))});let Sn=dt.visible;await Br(),await uc(i,await qf(i,[...ve.values()],xt,et,dt));for(let tn of[!0,!1]){let w=[...ve.values()].map(k=>[k]);if(tn)for(;ae.length;)w.push(ae.splice(0,8));for(let k of w){if(await Br(),qt.isContextLost())return;dt.visible=tn;for(let nt of[...k,...rn])nt.layers.set(1);xt.layers.set(1);try{i.render(et,xt)}finally{xt.layers.set(0);for(let nt of[...k,...rn])nt.layers.set(0)}await Vr(i)}}dt.visible=Sn},dispose(){e.traverse(et=>et.geometry&&et.geometry.dispose()),[d,m,v,...c,...r].forEach(et=>et.dispose())}};return Qe(),yield o.done(),ti}(async()=>{let i=O=>document.getElementById(O),t=document.body,e=i("view"),n=matchMedia("(prefers-reduced-motion: reduce)"),s=()=>t.classList.contains("live"),r=async(O,rt=8)=>{for(let $=performance.now();;){let Mt=O.next();if(Mt.done)return Mt.value;performance.now()-$>rt&&(await Ja(),$=performance.now())}},a=O=>new Promise(rt=>setTimeout(rt,n.matches?0:O)),o=(O,rt=0,$=1)=>Math.min($,Math.max(rt,O)),l=O=>O*O*(3-2*O),c={off:[0,0,0,.08,1.88,.19],wake:[.3,.02,0,.16,1.62,.19],pick:[.24,.08,0,-.02,2.14,.19],hold:[.14,.05,-.02,.2,1.34,.23],inside:[.46,.04,0,.06,2,.405],architecture:[.2,.1,-.02,.1,1.22,.295],agents:[.18,.12,0,.06,1.72,.225],workflow:[.1,.06,0,.16,1.14,.255],"shared-memory":[.1,.04,-.02,.2,1.1,.235],security:[.24,.06,0,.02,1.98,.21],"bpd-capture":[.12,.04,-.02,.2,1.08,.255],printing:[.1,.1,0,.17,1.04,.25],swift:[.1,.055,0,.1,.92,.275],websites:[.08,.03,0,.18,1.1,.25],"machine-learning":[.12,.06,-.01,.12,1.1,.245],about:[.14,.08,-.02,.12,1.22,.235],"human-approval":[.12,.05,-.01,.12,1.14,.245]},h,f=!1,u="off",d="home",m=0,v=()=>{},g=0,p="home",_=0,b=0,y=-1,S=-1,M=.35,A=!1,x=-1,T=null,R=-1,P=-1,N=0,F=0,C=null,L=null,G=!1,Y=0,ot=-1,H,K=new Promise(O=>{H=O}),j=()=>n.matches||A,W=O=>{i("status").textContent=O},ct=Object.fromEntries([...document.querySelectorAll(".orbs")].map(O=>[O.dataset.for,O])),At=O=>[...ct[O].querySelectorAll(".orb")],wt=O=>i(O)&&i(O).tagName==="ARTICLE"?i(O):null;function _t(O){document.querySelectorAll(".col").forEach(rt=>rt.classList.toggle("now",rt.id===O)),t.classList.contains("live")&&scrollTo(0,0)}function U(O,rt){for(let $ in ct)ct[$].classList.toggle("show",$===O),ct[$].classList.toggle("hide",!rt),ct[$].inert=!(rt&&$===O);if(rt){let $=-Math.PI/At(O).length;j()?(M=$,ot=-1):(Y=$-3.6,ot=0,M=Y)}}let D=(O,rt)=>{u=O,g=0,h.setState(rt),v()};async function X(O,rt){let $=document.querySelector(".col.now");$&&!n.matches&&($.classList.add("swap"),await a(230)),$&&$.classList.remove("swap"),rt&&rt(),_t(O);let Mt=i(O);n.matches||(Mt.classList.add("swap"),Mt.offsetWidth,requestAnimationFrame(()=>Mt.classList.remove("swap")))}let Q=O=>{let rt=i(O==="home"?"head":"h-"+O);rt&&rt.focus({preventScroll:!0})},lt=[i("head").textContent,i("text").textContent,i("wake").textContent];async function pt(){let O=++m,rt=document.activeElement===i("power");f=!0,ut(),!(!h&&(i("wake").textContent="Getting the core ready\u2026",W("Getting the core ready."),await K,O!==m||!h))&&(t.dataset.busy=1,i("pause").hidden=n.matches,D("wake","starting"),W("Waking up."),i("wake").hidden=!0,i("mail").hidden=!0,rt||i("head").focus({preventScroll:!0}),await a(1700),O===m&&(delete t.dataset.busy,await Ut(Z(),!0),O+1===m&&d==="home"&&W("The orbs are ready. Start with CHAMP OS, or pick any.")))}let gt={"real-parts":"printing",contact:"about"},Z=()=>{let O=location.hash.slice(1).split("/")[0];return O=gt[O]||O,wt(O)?O:"home"},st=()=>{let[O,rt]=location.hash.slice(1).split("/");return O==="websites"&&rt?V.findIndex($=>$.dataset.slug===rt):-1},ut=()=>{let O=i("power");O.setAttribute("aria-checked",f),O.querySelector("b").textContent=f?"On":"Off",t.classList.toggle("asleep",!f)};async function mt(){let O=++m;i("pause").hidden=!0,W("The core is off."),G&&ft(!0),L&&(L.to=0,L.leave()),L=null,F=0,R=-1,x=-1,f=!1,ut();let rt=_>.1;if(b=0,U(p,!1),t.dataset.busy=1,location.hash&&location.hash!=="#home"&&history.replaceState(null,"","#home"),d="home",S=-1,rt){if(D("wake","running"),await a(420),O!==m)return;P=0}D("off","off"),await X("home",()=>{yt()}),O===m&&(p="home",delete t.dataset.busy,document.title="Mika Williamson, AI developer in Cape Town",v())}i("power").onclick=()=>{if(s()){if(f&&!h){m++,f=!1,ut(),yt();return}f?mt():pt()}};function yt(){[i("head").textContent,i("text").textContent,i("wake").textContent]=lt,i("wake").hidden=i("mail").hidden=!1}let Vt=()=>{i("head").textContent="What do you want to see?",i("text").textContent="Start with CHAMP OS, my team of AI agents, or pick any orb.",i("wake").hidden=i("mail").hidden=!0};async function Ut(O,rt){let $=++m,Mt=d,Ot=O==="home"?"":wt(O).dataset.parent;if(d=O,R=-1,F=0,G&&ft(!0),L&&(L.to=0,L.leave()),L=null,document.title=(O==="home"?"":i(O).querySelector(".kick").textContent+" | ")+"Mika Williamson, AI developer in Cape Town",O==="home"||O==="champ-os"){let ke=O==="champ-os"&&Mt==="home"&&!rt&&_>.5;if(ke){if(S=At("home").findIndex(Pn=>Pn.dataset.id===O),U("home",!1),T=Qt(S).clone(),x=0,$t=!0,b=0,D("wake","running"),v(),await a(820),$!==m)return;x=-1,P=0}else if(_>0&&p!==O&&(b=0,U(p,!1),await a(300),$!==m))return;if(S=-1,x=-1,D("pick","running"),await X(O,O==="home"?Vt:null),$!==m||(p!==O&&(p=O,_=0),await a(rt||ke?250:500),$!==m))return;b=1,U(O,!0),(!rt||document.activeElement===i("head"))&&Q(O),v();return}let le=Ot||"home",ce=At(le).findIndex(ke=>ke.dataset.id===O),we=h.state==="needs-you";$t=!1,p!==le&&(p=le,_=0),!we&&_>.5?(S=ce,T=Qt(ce).clone(),x=0):(S=ce,x=-1),b=0,U(le,!1),D(c[O]?O:"hold","needs-you");let pe=C[O];if(pe){pe.drag=0,pe.turnTo=null,i(O).querySelectorAll(".chips[role]").forEach(Pn=>[...Pn.children].forEach((Ln,Hn)=>Ln.setAttribute("aria-pressed",Hn===0&&!B.includes(Ln.dataset.do)))),pe.enter();let ke=i(O).querySelector(".chip[data-do=site]");ke&&pe.act(ke.dataset.do,ke.dataset.v)}let Mn=X(O);if(O==="agents"&&(F=1),await Mn,$!==m||(Q(O),await a(we?250:1500),$!==m))return;L=pe||null;let Tn=O==="websites"?st():-1;if(Tn>=0){Et(V[Tn]);return}L&&(L.to=1),v()}let $t=!1,Qt=()=>new z,B=["skill","group"],ue=(O,rt,$)=>{let Mt=i("say-"+O);Mt&&(Mt.className="say play"+($&&$!=="html"?" "+$:""),$==="html"?Mt.innerHTML=rt:Mt.textContent=rt)};document.addEventListener("click",O=>{let rt=O.target.closest("[data-do]");if(rt&&C){let Mt=rt.closest("article"),Ot=rt.closest(".chips[role]");if(Ot){let le=rt.getAttribute("aria-pressed")==="true",ce=B.includes(rt.dataset.do);[...Ot.children].forEach(we=>we.setAttribute("aria-pressed",we===rt&&!(ce&&le)))}if(Mt.id==="human-approval"&&(rt.dataset.do==="fake"?ue(Mt.id,"Refused. The line has no signature, so it counts as advice. The fix stays where it is.","no"):(ue(Mt.id,"Signed. The core takes your yes and the work carries on.","yes"),Zt())),rt.dataset.do==="turn"){let le=C[Mt.id];le.turnTo=(le.turnTo??le.drag??0)+rt.dataset.v*.8,v();return}if(rt.dataset.do==="layer"){let le=C.architecture,ce=le.pick===+rt.dataset.v;le.act("layer",ce?-1:rt.dataset.v)}else C[Mt.id]?.act(rt.dataset.do,rt.dataset.v);v();return}let $=O.target.closest("a[data-in]");$&&h&&f&&t.classList.contains("live")&&!O.ctrlKey&&!O.metaKey&&!O.shiftKey&&(O.preventDefault(),Et($))}),i("q").addEventListener("input",O=>C&&C["shared-memory"].act("find",O.target.value));let Zt=async()=>{h.state==="needs-you"&&!n.matches&&(R=0,v(),await a(560)),P=0,v()},I=null,E=-1,V=[...document.querySelectorAll("#tabs a")],J=()=>E>=0?"#websites/"+V[E].dataset.slug:"#"+d,at=O=>i("frame").contentWindow.location.replace(O),bt=O=>{document.querySelectorAll("#size button").forEach(rt=>rt.setAttribute("aria-pressed",rt.value===O)),i("screen").classList.toggle("phone",O==="phone")};function Et(O){I=O,G=!0,t.classList.add("in"),i("inside").inert=!1;let rt=V.findIndex($=>$.href===O.href);if(t.classList.toggle("room",rt>=0),rt>=0)ht(rt);else{E=-1,bt("wide"),i("inname").textContent=O.dataset.in,i("frame").title=O.dataset.in;let $=/\.(jpe?g|png|webp)$/i.test(O.href);i("photo").hidden=!$,i("frame").hidden=$,$?(i("photo").src=O.href,i("photo").alt=O.dataset.in):at(O.href),i("newtab").href=O.href}i("outside").textContent="Back to "+i(d).querySelector(".kick").textContent,L&&(L.to=0),u="inside",g=0,i("outside").focus({preventScroll:!0}),v()}function ht(O){E=O,i("photo").hidden=!0,i("frame").hidden=!1;let rt=V[O];V.forEach((Mt,Ot)=>Ot===O?Mt.setAttribute("aria-current","true"):Mt.removeAttribute("aria-current")),i("inname").textContent=rt.dataset.name,i("instate").textContent=rt.dataset.state,i("inabout").textContent=rt.dataset.about,i("newtab").href=rt.href,i("frame").title=rt.dataset.name+", running live",at(rt.href),i("screen").classList.add("load"),location.hash!==J()&&history.replaceState(null,"",J());let $=document.querySelector(`#websites .chip[data-v="${O}"]`);$&&$.getAttribute("aria-pressed")!=="true"&&$.click()}i("frame").addEventListener("load",()=>i("screen").classList.remove("load")),V.forEach((O,rt)=>O.addEventListener("click",$=>{$.ctrlKey||$.metaKey||$.shiftKey||($.preventDefault(),ht(rt))})),document.querySelectorAll("#size button").forEach(O=>O.onclick=()=>bt(O.value));function ft(O){let rt=E;if(G=!1,t.classList.remove("in","room"),i("inside").inert=!0,at("about:blank"),E>=0&&!O&&history.replaceState(null,"","#"+d),E=-1,O)return;u=c[d]?d:"hold",L&&(L.to=1);let $=rt>=0?document.querySelector("#websites .site:not([hidden]) a"):I;$&&$.focus({preventScroll:!0}),v()}i("outside").onclick=()=>ft();let It=O=>document.querySelectorAll(".stack button").forEach(rt=>{O?(rt.removeAttribute("tabindex"),rt.setAttribute("aria-expanded",!1)):(rt.tabIndex=-1,rt.removeAttribute("aria-expanded"))}),Xt=()=>innerWidth<340||innerHeight<480,Lt=!1;function Ct(O,rt=!1){Lt=rt,m++,G&&ft(!0),t.classList.remove("live"),t.classList.add("plain"),It(!1);for(let $ in ct)ct[$].inert=!1;document.querySelectorAll(".swap").forEach($=>$.classList.remove("swap")),[i("head").textContent,i("text").textContent]=lt,O&&(i("text").textContent+=O),i("mail").hidden=!1,i("wake").hidden=re||rt,i("wake").textContent="Back to the 3D core",i("pause").hidden=!0,i("list").hidden=!0,ne(),!rt&&!O&&i("head").focus({preventScroll:!0})}function Kt(){Lt=!1,t.classList.remove("plain"),t.classList.add("live"),It(!0),i("list").hidden=!1;for(let O in ct)ct[O].inert=!0;location.hash==="#plain"&&history.replaceState(null,"","#home"),_t("home"),f&&h?(i("pause").hidden=n.matches,p="home",_=0,Ut(Z())):(f=!1,ut(),yt(),q||dt(),Z()!=="home"&&pt()),v()}i("wake").onclick=()=>{t.classList.contains("plain")?(Kt(),f||pt()):pt()};let ne=()=>t.classList.toggle("down",scrollY>6);addEventListener("scroll",ne,{passive:!0}),addEventListener("resize",()=>{document.activeElement.tagName==="INPUT"||re||(Xt()&&s()?Ct("",!0):!Xt()&&Lt&&Kt())});let re=!1,q=!1;addEventListener("hashchange",()=>{if(location.hash.slice(1)==="plain"){Ct(),scrollTo(0,0);return}if(!(t.classList.contains("plain")||re)){if(!f){Z()!=="home"&&pt();return}Z()!==d?Ut(Z()):st()>=0&&st()!==E&&Et(V[st()])}}),addEventListener("keydown",O=>{if(!(O.key==="Escape"&&O.target.tagName==="INPUT")){if(O.key==="Escape"&&G){ft();return}O.key==="Escape"&&f&&t.classList.contains("live")&&d!=="home"&&(location.hash=wt(d).dataset.parent||"home")}}),i("pause").onclick=()=>{A=!A,i("pause").textContent=A?"Start motion":"Stop motion",Dt(),v()};let Dt=()=>h&&h.setMotion({still:A,instant:n.matches});n.addEventListener("change",()=>{Dt(),i("pause").hidden=n.matches||!f,v()}),s()?(It(!0),i("wake").hidden=!1,dt(),Z()!=="home"&&pt()):(re=!("WebGL2RenderingContext"in window),Ct("",Xt()||re),window.top!==window&&(re=i("wake").hidden=!0));async function dt(){q=!0;try{let Yt=function(){let St=[];for(let fe in C){let De=C[fe];De.k>.55&&De.to&&St.push(...De.tags())}let Rt=document.querySelector(".col.now"),ge=qt?6:Rt&&!G?Rt.getBoundingClientRect().right+14:14,se=qt?Ft*.92:Ft-24,Fe=[],Ke=new Set;if(d==="agents"){pe.copy(Tn).project(Mt);let fe=(pe.x+1)/2*xt,De=(1-pe.y)/2*Ft;Fe.push([fe-74,De-74,fe+74,De+74])}for(let fe of St)pe.copy(fe.p).project(Mt),fe.x=(pe.x+1)/2*xt,fe.y=(1-pe.y)/2*Ft,fe.pri+=kt.has(fe.t)?.16:0;St.sort((fe,De)=>De.pri-fe.pri);let He=[],An=qt?9:20;for(let fe of St){if(He.length>=An)break;let De=fe.t.length*(fe.cls==="hot"?8.6:8)+18,jt=24,zt=fe.x+9;zt+De>xt-8&&(zt=fe.x-9-De);let Be=fe.y-jt/2;if(zt<ge||Be<62||Be+jt>se)continue;let _n=[zt-3,Be-2,zt+De,Be+jt];Fe.some(ki=>_n[0]<ki[2]&&_n[2]>ki[0]&&_n[1]<ki[3]&&_n[3]>ki[1])||(Fe.push(_n),fe.sx=zt,fe.sy=Be,He.push(fe),Ke.add(fe.t))}kt=Ke;let ni=[],ii=new Map(Pt.filter(fe=>fe.t).map(fe=>[fe.t,fe]));for(let fe of Pt)Ke.has(fe.t)||(fe.e.style.opacity=0,ni.push(fe));for(let fe of He){let De=ii.get(fe.t);if(!De){if(De=ni.pop(),!De)continue;De.t=fe.t,De.e.textContent=fe.t}De.e.className=fe.cls||"",De.e.style.transform=`translate(${fe.sx.toFixed(1)}px,${fe.sy.toFixed(1)}px)`,De.e.style.opacity=1}},Oe=function(){let[St,Rt,ge,se,Fe,Ke]=le,He=u==="hold"||!!wt(u),An=qt?u==="pick"||u==="off"||u==="wake"?Math.max(1.84*Ft/(Ft-64),1.52/Mt.aspect):He?Math.max(Fe*1.06,.8/Mt.aspect):Math.max(Fe*.92,1/Mt.aspect):xt<1200&&He?Fe*1.14:Fe,ni=An/2/Ot,ii=St+g+we[0],fe=Rt+we[1];$.setResolution(Ft*O.getPixelRatio()*1.932/An),Mt.position.set(ge+ni*Math.sin(ii)*Math.cos(fe),se+ni*Math.sin(fe),ni*Math.cos(ii)*Math.cos(fe)),Mt.lookAt(ge,se,0),Mt.setViewOffset(xt,Ft,qt?0:-xt*(Ke+(xt<1200&&He?.05:0)),qt?He?Ft*.085:u==="inside"?Ft*-.03:-32:0,xt,Ft)},be=function(St){if(de=!1,!s()||!h){ie=0;return}if(ie&&St-ie<(Bt?30:14.5)){de=!0,requestAnimationFrame(be);return}let Rt=ie?Math.min(.05,(St-ie)/1e3):.016;ie=St;let ge=n.matches,se=j(),Fe=ge?1:1-Math.exp(-Rt*2.6),Ke=c[u],He=0,An=!1;for(let jt=0;jt<6;jt++){let zt=Ke[jt]-le[jt];le[jt]+=zt*Fe,He=Math.max(He,Math.abs(zt))}let ni=ce.x*-.1-we[0],ii=ce.y*.03-we[1];se||(we[0]+=ni*Math.min(1,Rt*4),we[1]+=ii*Math.min(1,Rt*4));let fe=(jt,zt,Be)=>ge?zt:jt+o(zt-jt,-Rt*Be,Rt*Be);_=fe(_,b,b?1.1:3),N=fe(N,F,F?.5:2);for(let jt in C){let zt=C[jt];if(zt.k!==zt.to&&(zt.k=fe(zt.k,zt.to,zt.to?.85:3.2)),zt.g.visible=zt.k>.002,zt.k>.002){if(zt.turnTo!=null){let Be=zt.turnTo-(zt.drag||0);zt.drag=ge||Math.abs(Be)<.004?zt.turnTo:zt.drag+Be*Math.min(1,Rt*7),zt.drag===zt.turnTo?zt.turnTo=null:An=!0}zt.step(Rt,se),(zt.busy||!se||zt.k!==zt.to)&&(An=!0)}}{let jt=L&&L.to?L:null,zt=ge?1:1-Math.exp(-Rt*4);ui+=((jt?jt.open:0)-ui)*zt,xn+=((jt?jt.core:1)-xn)*zt}if(ot>=0)if(se)M=Y+3.6,ot=-1;else{ot+=Rt/2.6;let jt=Math.min(1,ot);M=Y+3.6*(1-(1-jt)**3),jt===1&&(ot=-1)}if(R>=0){R+=Rt/.56;let jt=Math.min(1,R),zt=jt*jt;Qe.g.position.lerpVectors(Tn,Mn,zt),Qe.g.position.z+=.1*Math.sin(jt*Math.PI),Qe.g.scale.setScalar(1-.72*zt),Qe.set(ge?0:1,Rt),jt===1&&(R=-1,Qe.set(0))}else if(x>=0){x+=Rt/($t?.8:1.55);let jt=Math.min(1,x),zt=l(jt),Be=$t?Mn:Tn;Qe.g.position.lerpVectors(T,Be,zt),Qe.g.position.y+=.1*Math.sin(jt*Math.PI),Qe.g.position.z+=.16*Math.sin(jt*Math.PI),Qe.g.scale.setScalar($t?ae()*(1-.5*zt):ae()+(1-ae())*zt);let _n=0;jt===1&&(_n=$t?1:o((x-1)/.3)),Qe.set(ge?0:1-_n,Rt),_n===1&&(x=-1,Qe.set(0))}R<0&&x<0&&Qe.set(0),Hn.rings.forEach(jt=>{jt.visible=!(L&&L.core===0&&L.k>.25)}),P>=0&&($.boost=ge?0:.9*Math.sin(Math.min(1,P*1.6)*Math.PI),P+=Rt/1.1,P>1&&(P=-1,$.boost=0)),$.update(Rt),Hn.set(x>=0&&!ge?Pn.value*o((x-1)/.3):Pn.value,se?0:Rt,{open:ui,core:xn}),Oe(),Mt.updateProjectionMatrix(),Mt.updateMatrixWorld();let De=At(p);if(vs.forEach((jt,zt)=>{let Be=jt.g;if(zt>=De.length){jt.set(0);return}Qt(zt,Be.position),ti[zt]+=((y===zt?1.36:1)-ti[zt])*Math.min(1,Rt*10),Be.scale.setScalar(ae()*rn(zt)*ti[zt]*l(o(_*1.6))+.001);let _n=o((Be.position.z+.6)/1);if(jt.set(_>.01&&!(zt===S&&x>=0)?(.55+.45*_n)*o(_*2):0,se?0:Rt*(y===zt?2.2:1),{open:(ti[zt]-1)*.5}),_<.01)return;pe.copy(Be.position).project(Mt);let ki=(De[zt].offsetWidth||90)/2+4;De[zt].style.left=o((pe.x+1)/2*xt,ki,xt-ki).toFixed(1)+"px",De[zt].style.top=((1-pe.y)/2*Ft).toFixed(1)+"px",De[zt].style.zIndex=Math.round(_n*10)}),et.visible=_>.02,et.visible){for(let jt=0;jt<93;jt++){Qt(jt/93*De.length,pe);let zt=o(_*1.6)*(qt?1.5:1),Be=jt/93*De.length%1,_n=Math.min(Be,1-Be);zt*=_n<.16?0:.6+.4*o((pe.z+.6)/1),et.setMatrixAt(jt,tt.makeScale(zt,zt,zt).setPosition(pe))}et.instanceMatrix.needsUpdate=!0}if(nt.visible=N>.001,nt.visible){for(let jt=0;jt<k;jt++){let zt=jt%3,Be=jt/k*Math.PI*2+Te*(.05+.02*zt),_n=o(N*(k+14)-jt,0,14)/14,ki=.4+.9*_n,mc=C.agents,up=mc.lights[jt].set(Math.cos(Be)*(.47+.05*zt),-.4+.2*zt,Math.sin(Be)*(.52+.05*zt)),du=mc.k>.1?mc.lit(jt):1,gc=ki*(du>1?1.5:1);tt.makeScale(gc,gc,gc).setPosition(up),nt.setMatrixAt(jt,tt),nt.setColorAt(jt,it.copy(Tt).lerp(Nt,_n*Math.min(1,du)))}nt.instanceMatrix.needsUpdate=nt.instanceColor.needsUpdate=!0,se||(Te+=Rt)}if(d==="architecture"&&C.architecture.k>0){let jt=C.architecture.pick;document.querySelectorAll(".stack li").forEach((zt,Be)=>{zt.classList.contains("at")!==(Be===jt)&&(zt.classList.toggle("at",Be===jt),zt.firstChild.setAttribute("aria-expanded",Be===jt))})}Yt(),O.render(rt,Mt),!(G&&He<.001)&&($.active||He>8e-4||!se&&Math.abs(ni)+Math.abs(ii)>.001||R>=0||x>=0||P>=0||_!==b||ot>=0||b&&!se||N!==F||N&&!se||Math.abs(ui-(L&&L.to?L.open:0))>.004||An||ti.some((jt,zt)=>Math.abs(jt-(y===zt?1.36:1))>.005))?(Bt=!An&&He<.002&&ot<0&&R<0&&x<0&&P<0&&_===b&&y<0&&!N,v()):ie=0};await new Promise(St=>requestAnimationFrame(()=>setTimeout(St,60)));let O=new sc({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),rt=new Ts;O.toneMapping=Ta,O.debug.checkShaderErrors=!1;let $=await hp(O);rt.add($.group);let Mt=new on(12,1,.1,80),Ot=Math.tan(Math.PI/30),le=[...c.off],ce={x:0,y:0},we=[0,0],pe=new z,Mn=new z(0,.14,.25),Tn=new z;$.setMotion({still:A,instant:n.matches}),$.setState("needs-you"),$.settle(),Tn.copy($.orb.position);let ke=$.orb,Pn=ke.children[1].material.uniforms.on;ke.children[1].visible=ke.children[2].visible=!1;let Ln=_f(),Hn=Ln.make(!0);ke.add(Hn.g);let ui=0,xn=1,Vn=null;$.group.traverse(St=>{!Vn&&St.material&&St.material.envMap&&(Vn=St.material.envMap)}),C=await r(Xf({scene:rt,HAND:Tn,env:Vn,wake:()=>v(),say:ue,small:()=>qt,wave:()=>{P=0},comet:()=>Zt()}));let vs=Array.from({length:8},()=>{let St=Ln.make(!1);return rt.add(St.g),St.set(0),St}),Qe=Ln.make(!0),ti=Array(8).fill(1),et=yf(93);rt.add(Qe.g,et),Qe.set(0);let xt=1,Ft=1,qt=!1,ve=()=>ct[p].children.length,ae=()=>qt?.86:.64*(ve()>6?.9:1),rn=St=>St===0&&p==="home"?1.16:1,Sn=(St,Rt)=>{let ge=Rt/2;St=(St+Rt)%Rt;let se=St>=1&&St<=ge,Fe=St===0?0:se?St-1:Rt-St,Ke=60,He=(Ft-Ke-12)/ge,An=Fe===0||Fe===ge-1;return[xt/2+(se?1:-1)*Math.min(150,xt*(An?.265:.3)),Ke+He*(Fe+.5)-9]},tn=.3,w=new z;Qt=(St,Rt=pe)=>{let ge=ve(),se=l(_);if(qt){let An=Math.floor(St),ni=l(St-An),ii=Sn(An,ge),fe=Sn(An+1,ge),De=ii[0]+(fe[0]-ii[0])*ni,jt=ii[1]+(fe[1]-ii[1])*ni;return Rt.set(De/xt*2-1,1-jt/Ft*2,.5).unproject(Mt),w.copy(Mt.position),Rt.sub(w),Rt.multiplyScalar((tn-w.z)/Rt.z).add(w),Rt.lerp(Mn,1-se)}let Fe=M+St/ge*Math.PI*2,Ke=Math.max(0,-Math.cos(Fe))**3,He=o((xt*.69-xt*.41-84)/(Ft/2.16),.42,.8)*(ge>6?1.06:1);return Rt.set(Math.sin(Fe)*He*se*(1+.45*Ke),.1+.04*(1-se)-Math.cos(Fe)*.56*se,Math.cos(Fe)*.62*se+.1)};let k=93,nt=new xi(new qe(.0062,12,8),new Yn,k),tt=new Ce,it=new xe,Tt=new xe(.02,.09,.075),Nt=new xe(1.3,.55,.12);nt.visible=!1,rt.add(nt);let Pt=Array.from({length:22},()=>{let St=document.createElement("span");return i("tags").append(St),{e:St,t:""}}),kt=new Set,de=!1,ie=0,Bt=!1,Me=()=>{xt=e.clientWidth,Ft=e.clientHeight,!(!xt||!Ft)&&(qt=xt<=820,O.setPixelRatio(Math.min(devicePixelRatio,1.75)),O.setSize(xt,Ft,!1),Mt.aspect=xt/Ft,v())};v=()=>{!de&&h&&!document.hidden&&s()&&(de=!0,requestAnimationFrame(be))};let Te=0,Le=null;for(let St in ct)At(St).forEach((Rt,ge)=>{Rt.addEventListener("pointerenter",()=>{y=ge,v()}),Rt.addEventListener("pointerleave",()=>{y=-1,v()}),Rt.addEventListener("focus",()=>{Rt.matches(":focus-visible")&&(y=ge,v())}),Rt.addEventListener("blur",()=>{y=-1,v()})});let Wt=St=>{let Rt=C["shared-memory"];if(L!==Rt||Rt.k<.9)return-1;let ge=-1,se=St.pointerType==="mouse"?18:30;return Rt.home.forEach((Fe,Ke)=>{if(Rt.at(Ke,pe),pe.z<Tn.z-.06)return;pe.project(Mt);let He=Math.hypot((pe.x+1)/2*xt-St.clientX,(1-pe.y)/2*Ft-St.clientY);He<se&&(se=He,ge=Ke)}),ge},en=0,Ae=new Sa,Dn=new vt;e.onpointerdown=St=>{en=0,Le=St.clientX,e.setPointerCapture(St.pointerId)},e.onpointermove=St=>{if(Le===null&&L===C["shared-memory"]){let Rt=Wt(St);C["shared-memory"].hover(Rt),e.style.cursor=Rt>=0?"pointer":"",v()}if(Le!==null){let Rt=St.clientX-Le;en+=Math.abs(Rt),b?qt||(M+=Rt*.006,ot=-1):L?(L.turnTo=null,L.drag=(L.drag||0)+Rt*.008):g-=Rt*.006,Le=St.clientX,v()}};let ei=()=>{if(!b||qt||ot>=0)return;let St=Math.PI*2/ve(),Rt=Math.round((M-St/2)/St)*St+St/2;j()?M=Rt:(Y=Rt-3.6,ot=1-Math.cbrt(Math.max(0,Math.min(1,(Rt-M)/3.6))),Rt<M&&(M=Rt,ot=-1))};e.onpointerup=St=>{if(Le=null,en<6&&!f){pt();return}if(en>=6&&ei(),en<6){let Rt=Wt(St);Rt>=0&&C["shared-memory"].choose(Rt);let ge=C.websites;L===ge&&ge.k>.9&&ge.front&&(Ae.setFromCamera(Dn.set(St.clientX/xt*2-1,1-St.clientY/Ft*2),Mt),Ae.intersectObject(ge.front).length&&document.querySelector("#websites .site:not([hidden]) a").click())}v()},e.onpointercancel=()=>{Le=null},addEventListener("pointermove",St=>{St.pointerType==="mouse"&&(ce.x=St.clientX/innerWidth*2-1,ce.y=St.clientY/innerHeight*2-1,v())}),document.addEventListener("visibilitychange",()=>{ie=0,v()}),e.addEventListener("webglcontextlost",St=>{St.preventDefault(),h=null,C=null,re=!0,t.classList.remove("ready"),Ct(" The 3D view stopped, so here is everything in one page.")}),new ResizeObserver(Me).observe(e),Me(),$.setState("off"),$.settle(),Oe(),Mt.updateProjectionMatrix(),Mt.updateMatrixWorld(),await $.warmUp(rt,Mt);let Ei=St=>{let Rt=[];return St.traverse(ge=>{ge.material&&Rt.push(ge)}),Rt},Gn=async St=>{let Rt=ke.visible;ke.visible=!0;for(let ge of Ei(St))O.compile(ge,Mt,rt),await Ja();ke.visible=Rt};h=$,s()&&_t("home"),Me(),t.classList.add("ready"),H(),v(),await Gn(vs[0].g),await Gn(Hn.g),await Gn(et),await Gn(nt);for(let St in C)await Gn(C[St].g);if(await r(C.swift.make(),5),!C)return;await Gn(C.swift.car),d==="swift"&&ue("swift",""),v()}catch(O){console.error(O),h=null,re=!0,H(),t.classList.add("no3d"),Ct("")}}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
