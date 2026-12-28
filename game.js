var Ff=Object.defineProperty;var Of=(i,t)=>{for(var e in t)Ff(i,e,{get:t[e],enumerable:!0})};function hh(i){let e=(typeof atob=="function"?Uint8Array.from(atob(i.bin),h=>h.charCodeAt(0)):new Uint8Array(Buffer.from(i.bin,"base64"))).buffer,n=i.joints.length,s={};for(let[h,c]of Object.entries(i.meshes))s[h]={...c,name:h,P:new Int16Array(e,c.p,c.n*4),N:new Int8Array(e,c.nor,c.n*4),O:new Int8Array(e,c.out,c.n*4),U:new Uint16Array(e,c.uv,c.n*2),J:c.j!=null?new Uint8Array(e,c.j,c.n*4):null,W:c.w!=null?new Uint8Array(e,c.w,c.n*4):null,I:new Uint16Array(e,c.i,c.ni),L:c.lo!=null?new Uint16Array(e,c.lo,c.nlo):null};let r=i.inverse,a=i.parent,l={};for(let[h,c]of Object.entries(i.clips)){let f=new Int16Array(e,c.r,c.f*n*4),o=new Int16Array(e,c.m,c.f*n*3),u=new Float32Array(c.f*n*12),p=new Float32Array(c.f*24),v=new Float32Array(n*12);for(let M=0;M<c.f;M++)for(let m=0;m<n;m++){let d=(M*n+m)*4,b=(M*n+m)*3,I=f[d]/32767,w=f[d+1]/32767,L=f[d+2]/32767,D=f[d+3]/32767,_=[1-2*(w*w+L*L),2*(I*w-L*D),2*(I*L+w*D),o[b]/8e3,2*(I*w+L*D),1-2*(I*I+L*L),2*(w*L-I*D),o[b+1]/8e3,2*(I*L-w*D),2*(w*L+I*D),1-2*(I*I+w*w),o[b+2]/8e3],E=a[m];if(E<0)v.set(_,m*12);else for(let G=0;G<3;G++)for(let V=0;V<4;V++)v[m*12+G*4+V]=v[E*12+G*4]*_[V]+v[E*12+G*4+1]*_[4+V]+v[E*12+G*4+2]*_[8+V]+(V===3?v[E*12+G*4+3]:0);let W=r[m],H=(M*n+m)*12;for(let G=0;G<3;G++)for(let V=0;V<4;V++)u[H+G*4+V]=v[m*12+G*4]*W[V*4]+v[m*12+G*4+1]*W[V*4+1]+v[m*12+G*4+2]*W[V*4+2]+(V===3?v[m*12+G*4+3]:0);i.joints[m]==="handslot.r"&&p.set(v.subarray(m*12,m*12+12),M*24),i.joints[m]==="handslot.l"&&p.set(v.subarray(m*12,m*12+12),M*24+12)}l[h]={name:h,frames:c.f,time:c.t,M:u,grip:p}}return{meshes:s,clips:l,pictures:i.pictures,joints:i.joints,J:n}}var Nh=0,Ll=1,Uh=2;var ur=1,Fh=2,bs=3,Mi=0,Ve=1,sn=2,Xi=0,ws=1,Si=2,Dl=3,Nl=4,fr=5;var qi=100,Oh=101,zh=102,kh=103,Bh=104,Hh=200,Ga=201,Gh=202,Vh=203,dr=204,As=205,Wh=206,Xh=207,qh=208,$h=209,Yh=210,Kh=211,Zh=212,Jh=213,jh=214,fa=0,da=1,pa=2,ps=3,ma=4,ga=5,xa=6,_a=7,Ul=0,Qh=1,tu=2,zn=0,Fl=1,Ol=2,zl=3,kl=4,Bl=5,Hl=6,Gl=7;var Vl=300,$i=301,Es=302,Va=303,Wa=304,ms=1e3,Nn=1001,va=1002,ke=1003,eu=1004;var pr=1005;var Be=1006,Xa=1007;var mn=1008;var gn=1009,Wl=1010,Xl=1011,Ts=1012,qa=1013,Cn=1014,xn=1015,In=1016,$a=1017,Ya=1018,Yi=1020,ql=35902,$l=35899,Yl=1021,Kl=1022,rn=1023,ti=1026,si=1027,mr=1028,Ka=1029,bi=1030,Za=1031;var Ja=1033,gr=33776,xr=33777,_r=33778,vr=33779,ja=35840,Qa=35841,to=35842,eo=35843,no=36196,io=37492,so=37496,ro=37488,ao=37489,yr=37490,oo=37491,lo=37808,co=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,xo=37816,_o=37817,vo=37818,yo=37819,Mo=37820,So=37821,bo=36492,wo=36494,Ao=36495,Eo=36283,To=36284,Mr=36285,Ro=36286;var $s=2300,ya=2301,ha=2302,Al=2303,El=2400,Tl=2401,Rl=2402;var nu=3200;var Zl=0,iu=1,ri="",Qe="srgb",Hi="srgb-linear",Ys="linear",pe="srgb";var ua=7680;var Jl=7682;var jl=514;var su=519,ru=512,au=513,ou=514,Ql=515,lu=516,cu=517,tc=518,ec=519,hu=35044,Sr=35048;var nc="300 es",vn=2e3,Ks=2001;function zf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uu(){let i=Zs("canvas");return i.style.display="block",i}var uh={},gs=null;function ic(...i){let t="THREE."+i.shift();gs?gs("log",t,...i):console.log(t,...i)}function fu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=fu(i);let t="THREE."+i.shift();if(gs)gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=fu(i);let t="THREE."+i.shift();if(gs)gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qs(...i){let t=i.join(" ");t in uh||(uh[t]=!0,qt(...i))}function du(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pu={[fa]:fa,[pa]:xa,[ma]:ma,[ps]:ga,[da]:da,[xa]:pa,[_a]:_a,[ga]:ps},Un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sl=Math.PI/180,Ma=180/Math.PI;function br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function Bf(i,t){return(i%t+t)%t}function rl(i,t,e){return(1-e)*i+e*t}function mu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hf(i,t){if(t.constructor===Float32Array)return i;let e=sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gf(i,t){if(t.constructor===Float32Array)return i;let e=sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var cc=class cc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cc.prototype.isVector2=!0;var ue=cc,Fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let h=n[s+0],c=n[s+1],f=n[s+2],o=n[s+3],u=r[a+0],p=r[a+1],v=r[a+2],M=r[a+3];if(o!==M||h!==u||c!==p||f!==v){let m=h*u+c*p+f*v+o*M;m<0&&(u=-u,p=-p,v=-v,M=-M,m=-m);let d=1-l;if(m<.9995){let b=Math.acos(m),I=Math.sin(b);d=Math.sin(d*b)/I,l=Math.sin(l*b)/I,h=h*d+u*l,c=c*d+p*l,f=f*d+v*l,o=o*d+M*l}else{h=h*d+u*l,c=c*d+p*l,f=f*d+v*l,o=o*d+M*l;let b=1/Math.sqrt(h*h+c*c+f*f+o*o);h*=b,c*=b,f*=b,o*=b}}t[e]=h,t[e+1]=c,t[e+2]=f,t[e+3]=o}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],h=n[s+1],c=n[s+2],f=n[s+3],o=r[a],u=r[a+1],p=r[a+2],v=r[a+3];return t[e]=l*v+f*o+h*p-c*u,t[e+1]=h*v+f*u+c*o-l*p,t[e+2]=c*v+f*p+l*u-h*o,t[e+3]=f*v-l*o-h*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,h=Math.sin,c=l(n/2),f=l(s/2),o=l(r/2),u=h(n/2),p=h(s/2),v=h(r/2);switch(a){case"XYZ":this._x=u*f*o+c*p*v,this._y=c*p*o-u*f*v,this._z=c*f*v+u*p*o,this._w=c*f*o-u*p*v;break;case"YXZ":this._x=u*f*o+c*p*v,this._y=c*p*o-u*f*v,this._z=c*f*v-u*p*o,this._w=c*f*o+u*p*v;break;case"ZXY":this._x=u*f*o-c*p*v,this._y=c*p*o+u*f*v,this._z=c*f*v+u*p*o,this._w=c*f*o-u*p*v;break;case"ZYX":this._x=u*f*o-c*p*v,this._y=c*p*o+u*f*v,this._z=c*f*v-u*p*o,this._w=c*f*o+u*p*v;break;case"YZX":this._x=u*f*o+c*p*v,this._y=c*p*o+u*f*v,this._z=c*f*v-u*p*o,this._w=c*f*o-u*p*v;break;case"XZY":this._x=u*f*o-c*p*v,this._y=c*p*o-u*f*v,this._z=c*f*v+u*p*o,this._w=c*f*o+u*p*v;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],h=e[9],c=e[2],f=e[6],o=e[10],u=n+l+o;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-h)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>l&&n>o){let p=2*Math.sqrt(1+n-l-o);this._w=(f-h)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>o){let p=2*Math.sqrt(1+l-n-o);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(h+f)/p}else{let p=2*Math.sqrt(1+o-n-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(h+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,h=e._y,c=e._z,f=e._w;return this._x=n*f+a*l+s*c-r*h,this._y=s*f+a*h+r*l-n*c,this._z=r*f+a*c+n*h-s*l,this._w=a*f-n*l-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-e;if(l<.9995){let c=Math.acos(l),f=Math.sin(c);h=Math.sin(h*c)/f,e=Math.sin(e*c)/f,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hc=class hc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,h=t.w,c=2*(a*s-l*n),f=2*(l*e-r*s),o=2*(r*n-a*e);return this.x=e+h*c+a*o-l*f,this.y=n+h*f+l*c-r*o,this.z=s+h*o+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hc.prototype.isVector3=!0;var ct=hc,al=new ct,fh=new Fn,uc=class uc{constructor(t,e,n,s,r,a,l,h,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,c)}set(t,e,n,s,r,a,l,h,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=h,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],h=n[6],c=n[1],f=n[4],o=n[7],u=n[2],p=n[5],v=n[8],M=s[0],m=s[3],d=s[6],b=s[1],I=s[4],w=s[7],L=s[2],D=s[5],_=s[8];return r[0]=a*M+l*b+h*L,r[3]=a*m+l*I+h*D,r[6]=a*d+l*w+h*_,r[1]=c*M+f*b+o*L,r[4]=c*m+f*I+o*D,r[7]=c*d+f*w+o*_,r[2]=u*M+p*b+v*L,r[5]=u*m+p*I+v*D,r[8]=u*d+p*w+v*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],c=t[7],f=t[8];return e*a*f-e*l*c-n*r*f+n*l*h+s*r*c-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],c=t[7],f=t[8],o=f*a-l*c,u=l*h-f*r,p=c*r-a*h,v=e*o+n*u+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return t[0]=o*M,t[1]=(s*c-f*n)*M,t[2]=(l*n-s*a)*M,t[3]=u*M,t[4]=(f*e-s*h)*M,t[5]=(s*r-l*e)*M,t[6]=p*M,t[7]=(n*h-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*a+c*l)+a+t,-s*c,s*h,-s*(-c*a+h*l)+l+e,0,0,1),this}scale(t,e){return qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ol.makeScale(t,e)),this}rotate(t){return qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ol.makeRotation(-t)),this}translate(t,e){return qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uc.prototype.isMatrix3=!0;var Yt=uc,ol=new Yt,dh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vf(){let i={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?Ys:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hi]:{primaries:t,whitePoint:n,transfer:Ys,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var oe=Vf();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,Sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ts===void 0&&(ts=Zs("canvas")),ts.width=t.width,ts.height=t.height;let s=ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wf=0,xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(ll(s[a].image)):r.push(ll(s[a]))}else r=ll(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Xf=0,cl=new ct,Ge=class i extends Un{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=Be,a=mn,l=rn,h=gn,c=i.DEFAULT_ANISOTROPY,f=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=br(),this.name="",this.source=new xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=h,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ms:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ms:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Vl;Ge.DEFAULT_ANISOTROPY=1;var fc=class fc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,c=h[0],f=h[4],o=h[8],u=h[1],p=h[5],v=h[9],M=h[2],m=h[6],d=h[10];if(Math.abs(f-u)<.01&&Math.abs(o-M)<.01&&Math.abs(v-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(o+M)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,w=(p+1)/2,L=(d+1)/2,D=(f+u)/4,_=(o+M)/4,E=(v+m)/4;return I>w&&I>L?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=D/n,r=_/n):w>L?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=D/s,r=E/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=_/r,s=E/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-v)*(m-v)+(o-M)*(o-M)+(u-f)*(u-f));return Math.abs(b)<.001&&(b=1),this.x=(m-v)/b,this.y=(o-M)/b,this.z=(u-f)/b,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fc.prototype.isVector4=!0;var we=fc,ba=class extends Un{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ge({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Js=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ha=class Ha{constructor(t,e,n,s,r,a,l,h,c,f,o,u,p,v,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,c,f,o,u,p,v,M,m)}set(t,e,n,s,r,a,l,h,c,f,o,u,p,v,M,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=l,d[13]=h,d[2]=c,d[6]=f,d[10]=o,d[14]=u,d[3]=p,d[7]=v,d[11]=M,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ha().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),a=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),c=Math.sin(s),f=Math.cos(r),o=Math.sin(r);if(t.order==="XYZ"){let u=a*f,p=a*o,v=l*f,M=l*o;e[0]=h*f,e[4]=-h*o,e[8]=c,e[1]=p+v*c,e[5]=u-M*c,e[9]=-l*h,e[2]=M-u*c,e[6]=v+p*c,e[10]=a*h}else if(t.order==="YXZ"){let u=h*f,p=h*o,v=c*f,M=c*o;e[0]=u+M*l,e[4]=v*l-p,e[8]=a*c,e[1]=a*o,e[5]=a*f,e[9]=-l,e[2]=p*l-v,e[6]=M+u*l,e[10]=a*h}else if(t.order==="ZXY"){let u=h*f,p=h*o,v=c*f,M=c*o;e[0]=u-M*l,e[4]=-a*o,e[8]=v+p*l,e[1]=p+v*l,e[5]=a*f,e[9]=M-u*l,e[2]=-a*c,e[6]=l,e[10]=a*h}else if(t.order==="ZYX"){let u=a*f,p=a*o,v=l*f,M=l*o;e[0]=h*f,e[4]=v*c-p,e[8]=u*c+M,e[1]=h*o,e[5]=M*c+u,e[9]=p*c-v,e[2]=-c,e[6]=l*h,e[10]=a*h}else if(t.order==="YZX"){let u=a*h,p=a*c,v=l*h,M=l*c;e[0]=h*f,e[4]=M-u*o,e[8]=v*o+p,e[1]=o,e[5]=a*f,e[9]=-l*f,e[2]=-c*f,e[6]=p*o+v,e[10]=u-M*o}else if(t.order==="XZY"){let u=a*h,p=a*c,v=l*h,M=l*c;e[0]=h*f,e[4]=-o,e[8]=c*f,e[1]=u*o+M,e[5]=a*f,e[9]=p*o-v,e[2]=v*o-p,e[6]=l*f,e[10]=M*o+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qf,t,$f)}lookAt(t,e,n){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),hi.crossVectors(n,hn),hi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),hi.crossVectors(n,hn)),hi.normalize(),Wr.crossVectors(hn,hi),s[0]=hi.x,s[4]=Wr.x,s[8]=hn.x,s[1]=hi.y,s[5]=Wr.y,s[9]=hn.y,s[2]=hi.z,s[6]=Wr.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],h=n[8],c=n[12],f=n[1],o=n[5],u=n[9],p=n[13],v=n[2],M=n[6],m=n[10],d=n[14],b=n[3],I=n[7],w=n[11],L=n[15],D=s[0],_=s[4],E=s[8],W=s[12],H=s[1],G=s[5],V=s[9],B=s[13],S=s[2],O=s[6],$=s[10],A=s[14],N=s[3],q=s[7],nt=s[11],P=s[15];return r[0]=a*D+l*H+h*S+c*N,r[4]=a*_+l*G+h*O+c*q,r[8]=a*E+l*V+h*$+c*nt,r[12]=a*W+l*B+h*A+c*P,r[1]=f*D+o*H+u*S+p*N,r[5]=f*_+o*G+u*O+p*q,r[9]=f*E+o*V+u*$+p*nt,r[13]=f*W+o*B+u*A+p*P,r[2]=v*D+M*H+m*S+d*N,r[6]=v*_+M*G+m*O+d*q,r[10]=v*E+M*V+m*$+d*nt,r[14]=v*W+M*B+m*A+d*P,r[3]=b*D+I*H+w*S+L*N,r[7]=b*_+I*G+w*O+L*q,r[11]=b*E+I*V+w*$+L*nt,r[15]=b*W+I*B+w*A+L*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],h=t[9],c=t[13],f=t[2],o=t[6],u=t[10],p=t[14],v=t[3],M=t[7],m=t[11],d=t[15],b=h*p-c*u,I=l*p-c*o,w=l*u-h*o,L=a*p-c*f,D=a*u-h*f,_=a*o-l*f;return e*(M*b-m*I+d*w)-n*(v*b-m*L+d*D)+s*(v*I-M*L+d*_)-r*(v*w-M*D+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],c=t[6],f=t[10];return e*(a*f-l*c)-n*(r*f-l*h)+s*(r*c-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],c=t[7],f=t[8],o=t[9],u=t[10],p=t[11],v=t[12],M=t[13],m=t[14],d=t[15],b=e*l-n*a,I=e*h-s*a,w=e*c-r*a,L=n*h-s*l,D=n*c-r*l,_=s*c-r*h,E=f*M-o*v,W=f*m-u*v,H=f*d-p*v,G=o*m-u*M,V=o*d-p*M,B=u*d-p*m,S=b*B-I*V+w*G+L*H-D*W+_*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/S;return t[0]=(l*B-h*V+c*G)*O,t[1]=(s*V-n*B-r*G)*O,t[2]=(M*_-m*D+d*L)*O,t[3]=(u*D-o*_-p*L)*O,t[4]=(h*H-a*B-c*W)*O,t[5]=(e*B-s*H+r*W)*O,t[6]=(m*w-v*_-d*I)*O,t[7]=(f*_-u*w+p*I)*O,t[8]=(a*V-l*H+c*E)*O,t[9]=(n*H-e*V-r*E)*O,t[10]=(v*D-M*w+d*b)*O,t[11]=(o*w-f*D-p*b)*O,t[12]=(l*W-a*G-h*E)*O,t[13]=(e*G-n*W+s*E)*O,t[14]=(M*I-v*L-m*b)*O,t[15]=(f*L-o*I+u*b)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,h=t.z,c=r*a,f=r*l;return this.set(c*a+n,c*l-s*h,c*h+s*l,0,c*l+s*h,f*l+n,f*h-s*a,0,c*h-s*l,f*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,h=e._w,c=r+r,f=a+a,o=l+l,u=r*c,p=r*f,v=r*o,M=a*f,m=a*o,d=l*o,b=h*c,I=h*f,w=h*o,L=n.x,D=n.y,_=n.z;return s[0]=(1-(M+d))*L,s[1]=(p+w)*L,s[2]=(v-I)*L,s[3]=0,s[4]=(p-w)*D,s[5]=(1-(u+d))*D,s[6]=(m+b)*D,s[7]=0,s[8]=(v+I)*_,s[9]=(m-b)*_,s[10]=(1-(u+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=es.set(s[0],s[1],s[2]).length(),l=es.set(s[4],s[5],s[6]).length(),h=es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),An.copy(this);let c=1/a,f=1/l,o=1/h;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=f,An.elements[5]*=f,An.elements[6]*=f,An.elements[8]*=o,An.elements[9]*=o,An.elements[10]*=o,e.setFromRotationMatrix(An),n.x=a,n.y=l,n.z=h,this}makePerspective(t,e,n,s,r,a,l=vn,h=!1){let c=this.elements,f=2*r/(e-t),o=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),v,M;if(h)v=r/(a-r),M=a*r/(a-r);else if(l===vn)v=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(l===Ks)v=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=o,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=vn,h=!1){let c=this.elements,f=2/(e-t),o=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),v,M;if(h)v=1/(a-r),M=a/(a-r);else if(l===vn)v=-2/(a-r),M=-(a+r)/(a-r);else if(l===Ks)v=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=o,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ha.prototype.isMatrix4=!0;var Re=Ha,es=new ct,An=new Re,qf=new ct(0,0,0),$f=new ct(1,1,1),hi=new ct,Wr=new ct,hn=new ct,mh=new Re,gh=new Fn,gi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],h=s[1],c=s[5],f=s[9],o=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-o,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-o,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-o,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gh.setFromEuler(this),this.setFromQuaternion(gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yf=0,xh=new ct,ns=new Fn,Yn=new Re,Xr=new ct,Gs=new ct,Kf=new ct,Zf=new Fn,_h=new ct(1,0,0),vh=new ct(0,1,0),yh=new ct(0,0,1),Mh={type:"added"},Jf={type:"removed"},is={type:"childadded",child:null},hl={type:"childremoved",child:null},yn=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ct,e=new gi,n=new Fn,s=new ct(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new Yt}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(vh,t)}rotateZ(t){return this.rotateOnAxis(yh,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(vh,t)}translateZ(t){return this.translateOnAxis(yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xr.copy(t):Xr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Gs,Xr,this.up):Yn.lookAt(Xr,Gs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(Yn),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mh),is.child=t,this.dispatchEvent(is),is.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jf),hl.child=t,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mh),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,Kf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,Zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let c=0,f=h.length;c<f;c++){let o=h[c];r(t.shapes,o)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,c=this.material.length;h<c;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=a(t.geometries),h=a(t.materials),c=a(t.textures),f=a(t.images),o=a(t.shapes),u=a(t.skeletons),p=a(t.animations),v=a(t.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),o.length>0&&(n.shapes=o),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(l){let h=[];for(let c in l){let f=l[c];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yn.DEFAULT_UP=new ct(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jf={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),d=this._getHandJoint(c,M);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let f=c.joints["index-finger-tip"],o=c.joints["thumb-tip"],u=f.position.distanceTo(o.position),p=.02,v=.005;c.inputState.pinching&&u>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},qr={h:0,s:0,l:0};function ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Bf(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ul(a,r,t+1/3),this.g=ul(a,r,t),this.b=ul(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return oe.workingToColorSpace(Ke.copy(this),t),Math.round(le(Ke.r*255,0,255))*65536+Math.round(le(Ke.g*255,0,255))*256+Math.round(le(Ke.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,c,f=(l+a)/2;if(l===a)h=0,c=0;else{let o=a-l;switch(c=f<=.5?o/(a+l):o/(2-a-l),a){case n:h=(s-r)/o+(s<r?6:0);break;case s:h=(r-n)/o+2;break;case r:h=(n-s)/o+4;break}h/=6}return t.h=h,t.s=c,t.l=f,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Qe){oe.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(qr);let n=rl(ui.h,qr.h,e),s=rl(ui.s,qr.s,e),r=rl(ui.l,qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new ne;ne.NAMES=gu;var js=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},En=new ct,Kn=new ct,fl=new ct,Zn=new ct,ss=new ct,rs=new ct,Sh=new ct,dl=new ct,pl=new ct,ml=new ct,gl=new we,xl=new we,_l=new we,mi=class i{constructor(t=new ct,e=new ct,n=new ct){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),Kn.subVectors(n,e),fl.subVectors(t,e);let a=En.dot(En),l=En.dot(Kn),h=En.dot(fl),c=Kn.dot(Kn),f=Kn.dot(fl),o=a*c-l*l;if(o===0)return r.set(0,0,0),null;let u=1/o,p=(c*h-l*f)*u,v=(a*f-l*h)*u;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,r,a,l,h){return this.getBarycoord(t,e,n,s,Zn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Zn.x),h.addScaledVector(a,Zn.y),h.addScaledVector(l,Zn.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return gl.setScalar(0),xl.setScalar(0),_l.setScalar(0),gl.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,n),_l.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gl,r.x),a.addScaledVector(xl,r.y),a.addScaledVector(_l,r.z),a}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),Kn.subVectors(t,e),En.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),En.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;ss.subVectors(s,n),rs.subVectors(r,n),dl.subVectors(t,n);let h=ss.dot(dl),c=rs.dot(dl);if(h<=0&&c<=0)return e.copy(n);pl.subVectors(t,s);let f=ss.dot(pl),o=rs.dot(pl);if(f>=0&&o<=f)return e.copy(s);let u=h*o-f*c;if(u<=0&&h>=0&&f<=0&&h-f>0)return a=h/(h-f),e.copy(n).addScaledVector(ss,a);ml.subVectors(t,r);let p=ss.dot(ml),v=rs.dot(ml);if(v>=0&&p<=v)return e.copy(r);let M=p*c-h*v;if(M<=0&&c>=0&&v<=0)return l=c/(c-v),e.copy(n).addScaledVector(rs,l);let m=f*v-p*o;if(m<=0&&o-f>=0&&p-v>=0)return Sh.subVectors(r,s),l=(o-f)/(o-f+(p-v)),e.copy(s).addScaledVector(Sh,l);let d=1/(m+M+u);return a=M*d,l=u*d,e.copy(n).addScaledVector(ss,a).addScaledVector(rs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new ct(1/0,1/0,1/0),e=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vs),Yr.subVectors(this.max,Vs),as.subVectors(t.a,Vs),os.subVectors(t.b,Vs),ls.subVectors(t.c,Vs),fi.subVectors(os,as),di.subVectors(ls,os),Oi.subVectors(as,ls);let e=[0,-fi.z,fi.y,0,-di.z,di.y,0,-Oi.z,Oi.y,fi.z,0,-fi.x,di.z,0,-di.x,Oi.z,0,-Oi.x,-fi.y,fi.x,0,-di.y,di.x,0,-Oi.y,Oi.x,0];return!vl(e,as,os,ls,Yr)||(e=[1,0,0,0,1,0,0,0,1],!vl(e,as,os,ls,Yr))?!1:(Kr.crossVectors(fi,di),e=[Kr.x,Kr.y,Kr.z],vl(e,as,os,ls,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],Tn=new ct,$r=new xi,as=new ct,os=new ct,ls=new ct,fi=new ct,di=new ct,Oi=new ct,Vs=new ct,Yr=new ct,Kr=new ct,zi=new ct;function vl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zi.fromArray(i,r);let l=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),h=t.dot(zi),c=e.dot(zi),f=n.dot(zi);if(Math.max(-Math.max(h,c,f),Math.min(h,c,f))>l)return!1}return!0}var Le=new ct,Zr=new ue,Qf=0,fe=class extends Un{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=t!==void 0?sc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.array)}};var Qs=class extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var tr=class extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var en=class extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},td=new xi,Ws=new ct,yl=new ct,On=class{constructor(t=new ct,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):td.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);let e=Ws.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(yl)),this.expandByPoint(Ws.copy(t.center).sub(yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ed=0,_n=new Re,Ml=new yn,cs=new ct,un=new xi,Xs=new xi,ze=new ct,nn=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zf(t)?tr:Qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Ml.lookAt(t),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new en(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ct,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Xs.setFromBufferAttribute(l),this.morphTargetsRelative?(ze.addVectors(un.min,Xs.min),un.expandByPoint(ze),ze.addVectors(un.max,Xs.max),un.expandByPoint(ze)):(un.expandByPoint(Xs.min),un.expandByPoint(Xs.max))}un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],h=this.morphTargetsRelative;for(let c=0,f=l.count;c<f;c++)ze.fromBufferAttribute(l,c),h&&(cs.fromBufferAttribute(t,c),ze.add(cs)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],c=new Uint8Array(n.count);for(let W=0;W<n.count;W++)l[W]=new ct,h[W]=new ct;let f=new ct,o=new ct,u=new ct,p=new ue,v=new ue,M=new ue,m=new ct,d=new ct;function b(W,H,G){c[W]=c[H]=c[G]=1,f.fromBufferAttribute(n,W),o.fromBufferAttribute(n,H),u.fromBufferAttribute(n,G),p.fromBufferAttribute(r,W),v.fromBufferAttribute(r,H),M.fromBufferAttribute(r,G),o.sub(f),u.sub(f),v.sub(p),M.sub(p);let V=1/(v.x*M.y-M.x*v.y);isFinite(V)&&(m.copy(o).multiplyScalar(M.y).addScaledVector(u,-v.y).multiplyScalar(V),d.copy(u).multiplyScalar(v.x).addScaledVector(o,-M.x).multiplyScalar(V),l[W].add(m),l[H].add(m),l[G].add(m),h[W].add(d),h[H].add(d),h[G].add(d))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let W=0,H=I.length;W<H;++W){let G=I[W],V=G.start,B=G.count;for(let S=V,O=V+B;S<O;S+=3)b(t.getX(S+0),t.getX(S+1),t.getX(S+2))}let w=new ct,L=new ct,D=new ct,_=new ct;function E(W){D.fromBufferAttribute(s,W),_.copy(D);let H=l[W];w.copy(H),w.sub(D.multiplyScalar(D.dot(H))).normalize(),L.crossVectors(_,H);let V=L.dot(h[W])<0?-1:1;a.setXYZW(W,w.x,w.y,w.z,V)}for(let W=0,H=n.count;W<H;++W)c[W]&&E(W);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new ct,r=new ct,a=new ct,l=new ct,h=new ct,c=new ct,f=new ct,o=new ct;if(t)for(let u=0,p=t.count;u<p;u+=3){let v=t.getX(u+0),M=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),f.subVectors(a,r),o.subVectors(s,r),f.cross(o),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),l.add(f),h.add(f),c.add(f),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(M,h.x,h.y,h.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),o.subVectors(s,r),f.cross(o),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(l,h){let c=l.array,f=l.itemSize,o=l.normalized,u=new c.constructor(h.length*f),p=0,v=0;for(let M=0,m=h.length;M<m;M++){l.isInterleavedBufferAttribute?p=h[M]*l.data.stride+l.offset:p=h[M]*f;for(let d=0;d<f;d++)u[v++]=c[p++]}return new fe(u,f,o)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],c=t(h,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let h=[],c=r[l];for(let f=0,o=c.length;f<o;f++){let u=c[f],p=t(u,n);h.push(p)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let c=n[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],f=[];for(let o=0,u=c.length;o<u;o++){let p=c[o];f.push(p.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],o=r[c];for(let u=0,p=o.length;u<p;u++)f.push(o[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let o=a[c];this.addGroup(o.start,o.count,o.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sl=new ct,nd=new ct,id=new Yt,fn=class{constructor(t=new ct(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sl.subVectors(n,e).cross(nd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||id.getNormalMatrix(t),s=this.coplanarPoint(Sl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sd=0,Gi=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=br(),this.name="",this.type="Material",this.blending=ws,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dr,this.blendDst=As,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var jn=new ct,bl=new ct,Jr=new ct,jr=new ct,er=class{constructor(t=new ct,e=new ct(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bl.copy(t).add(e).multiplyScalar(.5),Jr.copy(e).sub(t).normalize(),jr.copy(this.origin).sub(bl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Jr),l=jr.dot(this.direction),h=-jr.dot(Jr),c=jr.lengthSq(),f=Math.abs(1-a*a),o,u,p,v;if(f>0)if(o=a*h-l,u=a*l-h,v=r*f,o>=0)if(u>=-v)if(u<=v){let M=1/f;o*=M,u*=M,p=o*(o+a*u+2*l)+u*(a*o+u+2*h)+c}else u=r,o=Math.max(0,-(a*u+l)),p=-o*o+u*(u+2*h)+c;else u=-r,o=Math.max(0,-(a*u+l)),p=-o*o+u*(u+2*h)+c;else u<=-v?(o=Math.max(0,-(-a*r+l)),u=o>0?-r:Math.min(Math.max(-r,-h),r),p=-o*o+u*(u+2*h)+c):u<=v?(o=0,u=Math.min(Math.max(-r,-h),r),p=u*(u+2*h)+c):(o=Math.max(0,-(a*r+l)),u=o>0?r:Math.min(Math.max(-r,-h),r),p=-o*o+u*(u+2*h)+c);else u=a>0?-r:r,o=Math.max(0,-(a*u+l)),p=-o*o+u*(u+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,o),s&&s.copy(bl).addScaledVector(Jr,u),p}intersectSphere(t,e){if(t.radius<0)return null;jn.subVectors(t.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,h,c=1/this.direction.x,f=1/this.direction.y,o=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),o>=0?(l=(t.min.z-u.z)*o,h=(t.max.z-u.z)*o):(l=(t.max.z-u.z)*o,h=(t.min.z-u.z)*o),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,h=l.x,c=l.y,f=l.z,o=t.x-a.x,u=t.y-a.y,p=t.z-a.z,v=e.x-a.x,M=e.y-a.y,m=e.z-a.z,d=n.x-a.x,b=n.y-a.y,I=n.z-a.z,w=Math.abs(h),L=Math.abs(c),D=Math.abs(f),_,E,W,H,G,V,B,S,O,$,A,N;if(w>=L&&w>=D?(W=h,V=o,O=v,N=d,h>=0?(_=c,E=f,H=u,G=p,B=M,S=m,$=b,A=I):(_=f,E=c,H=p,G=u,B=m,S=M,$=I,A=b)):L>=D?(W=c,V=u,O=M,N=b,c>=0?(_=f,E=h,H=p,G=o,B=m,S=v,$=I,A=d):(_=h,E=f,H=o,G=p,B=v,S=m,$=d,A=I)):(W=f,V=p,O=m,N=I,f>=0?(_=h,E=c,H=o,G=u,B=v,S=M,$=d,A=b):(_=c,E=h,H=u,G=o,B=M,S=v,$=b,A=d)),W===0)return null;let q=_/W,nt=E/W,P=1/W,z=H-q*V,J=G-nt*V,k=B-q*O,st=S-nt*O,j=$-q*N,lt=A-nt*N,_t=j*st-lt*k,At=z*lt-J*j,vt=k*J-st*z;if(s){if(_t<0||At<0||vt<0)return null}else if((_t<0||At<0||vt<0)&&(_t>0||At>0||vt>0))return null;let Et=_t+At+vt;if(Et===0)return null;let Ct=P*(_t*V+At*O+vt*N);return(Et>0?Ct<0:Ct>0)?null:this.at(Ct/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ys=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bh=new Re,ki=new er,Qr=new On,wh=new ct,ta=new ct,ea=new ct,na=new ct,wl=new ct,ia=new ct,Ah=new ct,sa=new ct,Ce=class extends yn{constructor(t=new nn,e=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){ia.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let f=l[h],o=r[h];f!==0&&(wl.fromBufferAttribute(o,t),a?ia.addScaledVector(wl,f):ia.addScaledVector(wl.sub(e),f))}e.add(ia)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(Qr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Qr,wh)===null||ki.origin.distanceToSquared(wh)>(t.far-t.near)**2))&&(bh.copy(r).invert(),ki.copy(t.ray).applyMatrix4(bh),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,o=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let v=0,M=u.length;v<M;v++){let m=u[v],d=a[m.materialIndex],b=Math.max(m.start,p.start),I=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=b,L=I;w<L;w+=3){let D=l.getX(w),_=l.getX(w+1),E=l.getX(w+2);s=ra(this,d,t,n,c,f,o,D,_,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=v,d=M;m<d;m+=3){let b=l.getX(m),I=l.getX(m+1),w=l.getX(m+2);s=ra(this,a,t,n,c,f,o,b,I,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let v=0,M=u.length;v<M;v++){let m=u[v],d=a[m.materialIndex],b=Math.max(m.start,p.start),I=Math.min(h.count,Math.min(m.start+m.count,p.start+p.count));for(let w=b,L=I;w<L;w+=3){let D=w,_=w+1,E=w+2;s=ra(this,d,t,n,c,f,o,D,_,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),M=Math.min(h.count,p.start+p.count);for(let m=v,d=M;m<d;m+=3){let b=m,I=m+1,w=m+2;s=ra(this,a,t,n,c,f,o,b,I,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function rd(i,t,e,n,s,r,a,l){let h;if(t.side===Ve?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,t.side===Mi,l),h===null)return null;sa.copy(l),sa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(sa);return c<e.near||c>e.far?null:{distance:c,point:sa.clone(),object:i}}function ra(i,t,e,n,s,r,a,l,h,c){i.getVertexPosition(l,ta),i.getVertexPosition(h,ea),i.getVertexPosition(c,na);let f=rd(i,t,e,n,ta,ea,na,Ah);if(f){let o=new ct;mi.getBarycoord(Ah,ta,ea,na,o),s&&(f.uv=mi.getInterpolatedAttribute(s,l,h,c,o,new ue)),r&&(f.uv1=mi.getInterpolatedAttribute(r,l,h,c,o,new ue)),a&&(f.normal=mi.getInterpolatedAttribute(a,l,h,c,o,new ct),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:l,b:h,c,normal:new ct,materialIndex:0};mi.getNormal(ta,ea,na,u.normal),f.face=u,f.barycoord=o}return f}var ei=class extends Ge{constructor(t=null,e=1,n=1,s,r,a,l,h,c=ke,f=ke,o,u){super(null,a,l,h,c,f,s,r,o,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class extends fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Bi=new On,ad=new ue(.5,.5),aa=new ct,Vi=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],c=r[3],f=r[4],o=r[5],u=r[6],p=r[7],v=r[8],M=r[9],m=r[10],d=r[11],b=r[12],I=r[13],w=r[14],L=r[15];if(s[0].setComponents(c-a,p-f,d-v,L-b).normalize(),s[1].setComponents(c+a,p+f,d+v,L+b).normalize(),s[2].setComponents(c+l,p+o,d+M,L+I).normalize(),s[3].setComponents(c-l,p-o,d-M,L-I).normalize(),n)s[4].setComponents(h,u,m,w).normalize(),s[5].setComponents(c-h,p-u,d-m,L-w).normalize();else if(s[4].setComponents(c-h,p-u,d-m,L-w).normalize(),e===vn)s[5].setComponents(c+h,p+u,d+m,L+w).normalize();else if(e===Ks)s[5].setComponents(h,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);let e=ad.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(aa.x=s.normal.x>0?t.max.x:t.min.x,aa.y=s.normal.y>0?t.max.y:t.min.y,aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eh=new Re,Aa=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Eh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vi),n[s].setFromProjectionMatrix(Eh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var nr=class extends Ge{constructor(t=[],e=$i,n,s,r,a,l,h,c,f){super(t,e,n,s,r,a,l,h,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ir=class extends Ge{constructor(t,e,n,s,r,a,l,h,c){super(t,e,n,s,r,a,l,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends Ge{constructor(t,e,n=Cn,s,r,a,l=ke,h=ke,c,f=ti,o=1){if(f!==ti&&f!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:o};super(u,s,r,a,l,h,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sr=class extends ii{constructor(t,e=Cn,n=$i,s,r,a=ke,l=ke,h,c=ti){let f={width:t,height:t,depth:1},o=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,l,h,c),this.image=o,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},rr=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ms=class i extends nn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],c=[],f=[],o=[],u=0,p=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(f,3)),this.setAttribute("uv",new en(o,2));function v(M,m,d,b,I,w,L,D,_,E,W){let H=w/_,G=L/E,V=w/2,B=L/2,S=D/2,O=_+1,$=E+1,A=0,N=0,q=new ct;for(let nt=0;nt<$;nt++){let P=nt*G-B;for(let z=0;z<O;z++){let J=z*H-V;q[M]=J*b,q[m]=P*I,q[d]=S,c.push(q.x,q.y,q.z),q[M]=0,q[m]=0,q[d]=D>0?1:-1,f.push(q.x,q.y,q.z),o.push(z/_),o.push(1-nt/E),A+=1}}for(let nt=0;nt<E;nt++)for(let P=0;P<_;P++){let z=u+P+O*nt,J=u+P+O*(nt+1),k=u+(P+1)+O*(nt+1),st=u+(P+1)+O*nt;h.push(z,J,st),h.push(J,k,st),N+=6}l.addGroup(p,N,W),p+=N,u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ar=class i extends nn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],o=[],u=[],p=[],v=0,M=[],m=n/2,d=0;b(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(f),this.setAttribute("position",new en(o,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(p,2));function b(){let w=new ct,L=new ct,D=0,_=(e-t)/n;for(let E=0;E<=r;E++){let W=[],H=E/r,G=H*(e-t)+t;for(let V=0;V<=s;V++){let B=V/s,S=B*h+l,O=Math.sin(S),$=Math.cos(S);L.x=G*O,L.y=-H*n+m,L.z=G*$,o.push(L.x,L.y,L.z),w.set(O,_,$).normalize(),u.push(w.x,w.y,w.z),p.push(B,1-H),W.push(v++)}M.push(W)}for(let E=0;E<s;E++)for(let W=0;W<r;W++){let H=M[W][E],G=M[W+1][E],V=M[W+1][E+1],B=M[W][E+1];(t>0||W!==0)&&(f.push(H,G,B),D+=3),(e>0||W!==r-1)&&(f.push(G,V,B),D+=3)}c.addGroup(d,D,0),d+=D}function I(w){let L=v,D=new ue,_=new ct,E=0,W=w===!0?t:e,H=w===!0?1:-1;for(let V=1;V<=s;V++)o.push(0,m*H,0),u.push(0,H,0),p.push(.5,.5),v++;let G=v;for(let V=0;V<=s;V++){let S=V/s*h+l,O=Math.cos(S),$=Math.sin(S);_.x=W*$,_.y=m*H,_.z=W*O,o.push(_.x,_.y,_.z),u.push(0,H,0),D.x=O*.5+.5,D.y=$*.5*H+.5,p.push(D.x,D.y),v++}for(let V=0;V<s;V++){let B=L+V,S=G+V;w===!0?f.push(S,S+1,B):f.push(S+1,S,B),E+=3}c.addGroup(d,E,w===!0?1:2),d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var or=class i extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),h=Math.floor(s),c=l+1,f=h+1,o=t/l,u=e/h,p=[],v=[],M=[],m=[];for(let d=0;d<f;d++){let b=d*u-a;for(let I=0;I<c;I++){let w=I*o-r;v.push(w,-b,0),M.push(0,0,1),m.push(I/l),m.push(1-d/h)}}for(let d=0;d<h;d++)for(let b=0;b<l;b++){let I=b+c*d,w=b+c*(d+1),L=b+1+c*(d+1),D=b+1+c*d;p.push(I,w,D),p.push(w,L,D)}this.setIndex(p),this.setAttribute("position",new en(v,3)),this.setAttribute("normal",new en(M,3)),this.setAttribute("uv",new en(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Th(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Th(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ze(i){let t={};for(let e=0;e<i.length;e++){let n=Ki(i[e]);for(let s in n)t[s]=n[s]}return t}function Th(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function od(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var xu={clone:Ki,merge:Ze},ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ld,this.fragmentShader=cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=od(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v4":this.uniforms[n].value=new we().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ea=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ta=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ca=class extends _i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Tl:r=t,l=2*e-n;break;case Rl:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Tl:a=t,h=2*n-e;break;case Rl:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(h-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,c=h-l,f=this._offsetPrev,o=this._offsetNext,u=this._weightPrev,p=this._weightNext,v=(n-e)/(s-e),M=v*v,m=M*v,d=-u*m+2*u*M-u*v,b=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*v+1,I=(-1-p)*m+(1.5+p)*M+.5*v,w=p*m-p*M;for(let L=0;L!==l;++L)r[L]=d*a[f+L]+b*a[c+L]+I*a[h+L]+w*a[o+L];return r}},Ia=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,c=h-l,f=(n-e)/(s-e),o=1-f;for(let u=0;u!==l;++u)r[u]=a[c+u]*o+a[h+u]*f;return r}},Pa=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},La=class extends _i{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,c=h-l,f=this.inTangents,o=this.outTangents;if(!f||!o){let v=(n-e)/(s-e),M=1-v;for(let m=0;m!==l;++m)r[m]=a[c+m]*M+a[h+m]*v;return r}let u=l*2,p=t-1;for(let v=0;v!==l;++v){let M=a[c+v],m=a[h+v],d=p*u+v*2,b=o[d],I=o[d+1],w=t*u+v*2,L=f[w],D=f[w+1],_=ud(n,e,b,L,s);r[v]=_u(_,M,I,D,m)}return r}};function _u(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function hd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ud(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=_u(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let h=hd(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hs(e,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hs(t.times,Array),values:hs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oa(t.settings)&&(n.settings={inTangents:hs(t.settings.inTangents,Array),outTangents:hs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new La(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $s:e=this.InterpolantFactoryMethodDiscrete;break;case ya:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break;case Al:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return Al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oa(this.settings)&&(Rh(this.settings.inTangents,t),Rh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oa(this.settings)&&(Ch(this.settings.inTangents,t),Ch(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){$t("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(a!==null&&a>h){$t("KeyframeTrack: Out of order keys.",this,l,h,a),t=!1;break}a=h}if(s!==void 0&&kf(s))for(let l=0,h=s.length;l!==h;++l){let c=s[l];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=t.length-1,a=1;for(let l=1;l<r;++l){let h=!1,c=t[l],f=t[l+1];if(c!==f&&(l!==1||c!==t[0]))if(s)h=!0;else{let o=l*n,u=o-n,p=o+n;for(let v=0;v!==n;++v){let M=e[o+v];if(M!==e[u+v]||M!==e[p+v]){h=!0;break}}}if(h){if(l!==a){t[a]=t[l];let o=l*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[o+p]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,h=a*n,c=0;c!==n;++c)e[h+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ch(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=ya;var vi=class extends pn{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=$s;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Da.prototype.ValueTypeName="color";var Na=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="number";var Ua=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-e)/(s-e),c=t*l;for(let f=c+l;c!==f;c+=4)Fn.slerpFlat(r,0,a,c-l,a,c,h);return r}},lr=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends pn{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=$s;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="vector";var Oa=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,l),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,o){return c.push(f,o),this},this.removeHandler=function(f){let o=c.indexOf(f);return o!==-1&&c.splice(o,2),this},this.getHandler=function(f){for(let o=0,u=c.length;o<u;o+=2){let p=c[o],v=c[o+1];if(p.global&&(p.lastIndex=0),p.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vu=new Oa,za=class{constructor(t){this.manager=t!==void 0?t:vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var la=new ct,ca=new Fn,Dn=new ct,cr=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ca,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(la,ca,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},pi=new ct,Ih=new ue,Ph=new ue,tn=class extends cr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,Ih,Ph),e.subVectors(Ph,Ih)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/c,s*=a.width/h,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ka=class extends cr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=f*this.view.offsetY,h=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Wi=class extends nn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var us=-90,fs=1,Ss=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(us,fs,t,e);s.layers=this.layers,this.add(s);let r=new tn(us,fs,t,e);r.layers=this.layers,this.add(r);let a=new tn(us,fs,t,e);a.layers=this.layers,this.add(a);let l=new tn(us,fs,t,e);l.layers=this.layers,this.add(l);let h=new tn(us,fs,t,e);h.layers=this.layers,this.add(h);let c=new tn(us,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,h]=e;for(let c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,c,f]=this.children,o=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(o,u,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ba=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ac="\\[\\]\\.:\\/",fd=new RegExp("["+ac+"]","g"),oc="[^"+ac+"]",dd="[^"+ac.replace("\\.","")+"]",pd=/((?:WC+[\/:])*)/.source.replace("WC",oc),md=/(WCOD+)?/.source.replace("WCOD",dd),gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oc),xd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oc),_d=new RegExp("^"+pd+md+gd+xd+"$"),vd=["material","materials","bones","map"],Cl=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fd,"")}static parseTrackName(t){let e=_d.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let h=n(l.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Cl;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vx=new Float32Array(1);var Lh=new Re,hr=class{constructor(t,e,n=0,s=1/0){this.ray=new er(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lh),this}intersectObject(t,e=!0,n=[]){return Il(t,this,n,e),n.sort(Dh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Il(t[s],this,n,e);return n.sort(Dh),n}};function Dh(i,t){return i.distance-t.distance}function Il(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Il(r[a],t,e,!0)}}var dc=class dc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};dc.prototype.isMatrix2=!0;var Pl=dc;function lc(i,t,e,n){let s=yd(n);switch(e){case Yl:return i*t;case mr:return i*t/s.components*s.byteLength;case Ka:return i*t/s.components*s.byteLength;case bi:return i*t*2/s.components*s.byteLength;case Za:return i*t*2/s.components*s.byteLength;case Kl:return i*t*3/s.components*s.byteLength;case rn:return i*t*4/s.components*s.byteLength;case Ja:return i*t*4/s.components*s.byteLength;case gr:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _r:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case eo:return Math.max(i,16)*Math.max(t,8)/4;case ja:case to:return Math.max(i,8)*Math.max(t,8)/2;case no:case io:case ro:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case yr:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bo:case wo:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Eo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mr:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yd(i){switch(i){case gn:case Wl:return{byteLength:1,components:1};case Ts:case Xl:case In:return{byteLength:2,components:1};case $a:case Ya:return{byteLength:2,components:4};case Cn:case qa:case xn:return{byteLength:4,components:1};case ql:case $l:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sd(i){let t=new WeakMap;function e(l,h){let c=l.array,f=l.usage,o=c.byteLength,u=i.createBuffer();i.bindBuffer(h,u),i.bufferData(h,c,f),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:o}}function n(l,h,c){let f=h.array,o=h.updateRanges;if(i.bindBuffer(c,l),o.length===0)i.bufferSubData(c,0,f);else{o.sort((p,v)=>p.start-v.start);let u=0;for(let p=1;p<o.length;p++){let v=o[u],M=o[p];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++u,o[u]=M)}o.length=u+1;for(let p=0,v=o.length;p<v;p++){let M=o[p];i.bufferSubData(c,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:s,remove:r,update:a}}var bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wd=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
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
#endif`,Id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pd=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fd=`#ifdef USE_IRIDESCENCE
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
#endif`,Od=`#ifdef USE_BUMPMAP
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qd=`#define PI 3.141592653589793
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
} // validated`,$d=`vec3 transformedNormal = objectNormal;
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
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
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
}`,hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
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
#endif`,yp=`uniform sampler2D dfgLUT;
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
}`,Mp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,om=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform float backgroundBlurriness;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Pm=`#define DISTANCE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,km=`#define LAMBERT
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
}`,Bm=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,$m=`#define STANDARD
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
}`,Ym=`#define TOON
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
}`,Km=`#define TOON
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
}`,Zm=`uniform float size;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,e0=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:bd,alphahash_pars_fragment:wd,alphamap_fragment:Ad,alphamap_pars_fragment:Ed,alphatest_fragment:Td,alphatest_pars_fragment:Rd,aomap_fragment:Cd,aomap_pars_fragment:Id,batching_pars_vertex:Pd,batching_vertex:Ld,begin_vertex:Dd,beginnormal_vertex:Nd,bsdfs:Ud,iridescence_fragment:Fd,bumpmap_pars_fragment:Od,clipping_planes_fragment:zd,clipping_planes_pars_fragment:kd,clipping_planes_pars_vertex:Bd,clipping_planes_vertex:Hd,color_fragment:Gd,color_pars_fragment:Vd,color_pars_vertex:Wd,color_vertex:Xd,common:qd,defaultnormal_vertex:$d,displacementmap_pars_vertex:Yd,displacementmap_vertex:Kd,emissivemap_fragment:Zd,emissivemap_pars_fragment:Jd,colorspace_fragment:jd,colorspace_pars_fragment:Qd,envmap_fragment:tp,envmap_common_pars_fragment:ep,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:sp,fog_vertex:rp,fog_pars_vertex:ap,fog_fragment:op,fog_pars_fragment:lp,gradientmap_pars_fragment:cp,lightmap_pars_fragment:hp,lights_lambert_fragment:up,lights_lambert_pars_fragment:fp,lights_pars_begin:dp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:xp,lights_phong_pars_fragment:_p,lights_physical_fragment:vp,lights_physical_pars_fragment:yp,lights_fragment_begin:Mp,lights_fragment_maps:Sp,lights_fragment_end:bp,lightprobes_pars_fragment:wp,logdepthbuf_fragment:Ap,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:Tp,logdepthbuf_vertex:Rp,map_fragment:Cp,map_pars_fragment:Ip,map_particle_fragment:Pp,map_particle_pars_fragment:Lp,metalnessmap_fragment:Dp,metalnessmap_pars_fragment:Np,morphinstance_vertex:Up,morphcolor_vertex:Fp,morphnormal_vertex:Op,morphtarget_pars_vertex:zp,morphtarget_vertex:kp,normal_fragment_begin:Bp,normal_fragment_maps:Hp,normal_pars_fragment:Gp,normal_pars_vertex:Vp,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:qp,clearcoat_normal_fragment_maps:$p,clearcoat_pars_fragment:Yp,iridescence_pars_fragment:Kp,opaque_fragment:Zp,packing:Jp,premultiplied_alpha_fragment:jp,project_vertex:Qp,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:am,shadowmask_pars_fragment:om,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:fm,specularmap_pars_fragment:dm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:xm,uv_pars_fragment:_m,uv_pars_vertex:vm,uv_vertex:ym,worldpos_vertex:Mm,background_vert:Sm,background_frag:bm,backgroundCube_vert:wm,backgroundCube_frag:Am,cube_vert:Em,cube_frag:Tm,depth_vert:Rm,depth_frag:Cm,distance_vert:Im,distance_frag:Pm,equirect_vert:Lm,equirect_frag:Dm,linedashed_vert:Nm,linedashed_frag:Um,meshbasic_vert:Fm,meshbasic_frag:Om,meshlambert_vert:zm,meshlambert_frag:km,meshmatcap_vert:Bm,meshmatcap_frag:Hm,meshnormal_vert:Gm,meshnormal_frag:Vm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:$m,meshtoon_vert:Ym,meshtoon_frag:Km,points_vert:Zm,points_frag:Jm,shadow_vert:jm,shadow_frag:Qm,sprite_vert:t0,sprite_frag:e0},Lt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Bn={basic:{uniforms:Ze([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Ze([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Ze([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Ze([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Ze([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ne(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Ze([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Ze([Lt.points,Lt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Ze([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Ze([Lt.common,Lt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Ze([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Ze([Lt.sprite,Lt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:Ze([Lt.common,Lt.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:Ze([Lt.lights,Lt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Bn.physical={uniforms:Ze([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Co={r:0,b:0,g:0},n0=new Re,Gu=new Yt;Gu.set(-1,0,0,0,1,0,0,0,1);function i0(i,t,e,n,s,r){let a=new ne(0),l=s===!0?0:1,h,c,f=null,o=0,u=null;function p(b){let I=b.isScene===!0?b.background:null;if(I&&I.isTexture){let w=b.backgroundBlurriness>0;I=t.get(I,w)}return I}function v(b){let I=!1,w=p(b);w===null?m(a,l):w&&w.isColor&&(m(w,1),I=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(b,I){let w=p(I);w&&w.isCubeTexture?(c===void 0&&(c=new Ce(new Ms(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Ki(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,D,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n0.makeRotationFromEuler(I.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gu),c.material.toneMapped=oe.getTransfer(w.colorSpace)!==pe,(f!==w||o!==w.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,o=w.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new Ce(new or(2,2),new Ae({name:"BackgroundMaterial",uniforms:Ki(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,h.material.toneMapped=oe.getTransfer(w.colorSpace)!==pe,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||o!==w.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=w,o=w.version,u=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function m(b,I){b.getRGB(Co,rc(i)),e.buffers.color.setClear(Co.r,Co.g,Co.b,I,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,I=1){a.set(b),l=I,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:v,addToRenderList:M,dispose:d}}function s0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(G,V,B,S,O){let $=!1,A=o(G,S,B,V);r!==A&&(r=A,c(r.object)),$=p(G,S,B,O),$&&v(G,S,B,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,w(G,V,B,S),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function h(){return i.createVertexArray()}function c(G){return i.bindVertexArray(G)}function f(G){return i.deleteVertexArray(G)}function o(G,V,B,S){let O=S.wireframe===!0,$=n[V.id];$===void 0&&($={},n[V.id]=$);let A=G.isInstancedMesh===!0?G.id:0,N=$[A];N===void 0&&(N={},$[A]=N);let q=N[B.id];q===void 0&&(q={},N[B.id]=q);let nt=q[O];return nt===void 0&&(nt=u(h()),q[O]=nt),nt}function u(G){let V=[],B=[],S=[];for(let O=0;O<e;O++)V[O]=0,B[O]=0,S[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:B,attributeDivisors:S,object:G,attributes:{},index:null}}function p(G,V,B,S){let O=r.attributes,$=V.attributes,A=0,N=B.getAttributes();for(let q in N)if(N[q].location>=0){let P=O[q],z=$[q];if(z===void 0&&(q==="instanceMatrix"&&G.instanceMatrix&&(z=G.instanceMatrix),q==="instanceColor"&&G.instanceColor&&(z=G.instanceColor)),P===void 0||P.attribute!==z||z&&P.data!==z.data)return!0;A++}return r.attributesNum!==A||r.index!==S}function v(G,V,B,S){let O={},$=V.attributes,A=0,N=B.getAttributes();for(let q in N)if(N[q].location>=0){let P=$[q];P===void 0&&(q==="instanceMatrix"&&G.instanceMatrix&&(P=G.instanceMatrix),q==="instanceColor"&&G.instanceColor&&(P=G.instanceColor));let z={};z.attribute=P,P&&P.data&&(z.data=P.data),O[q]=z,A++}r.attributes=O,r.attributesNum=A,r.index=S}function M(){let G=r.newAttributes;for(let V=0,B=G.length;V<B;V++)G[V]=0}function m(G){d(G,0)}function d(G,V){let B=r.newAttributes,S=r.enabledAttributes,O=r.attributeDivisors;B[G]=1,S[G]===0&&(i.enableVertexAttribArray(G),S[G]=1),O[G]!==V&&(i.vertexAttribDivisor(G,V),O[G]=V)}function b(){let G=r.newAttributes,V=r.enabledAttributes;for(let B=0,S=V.length;B<S;B++)V[B]!==G[B]&&(i.disableVertexAttribArray(B),V[B]=0)}function I(G,V,B,S,O,$,A){A===!0?i.vertexAttribIPointer(G,V,B,O,$):i.vertexAttribPointer(G,V,B,S,O,$)}function w(G,V,B,S){M();let O=S.attributes,$=B.getAttributes(),A=V.defaultAttributeValues;for(let N in $){let q=$[N];if(q.location>=0){let nt=O[N];if(nt===void 0&&(N==="instanceMatrix"&&G.instanceMatrix&&(nt=G.instanceMatrix),N==="instanceColor"&&G.instanceColor&&(nt=G.instanceColor)),nt!==void 0){let P=nt.normalized,z=nt.itemSize,J=t.get(nt);if(J===void 0)continue;let k=J.buffer,st=J.type,j=J.bytesPerElement,lt=st===i.INT||st===i.UNSIGNED_INT||nt.gpuType===qa;if(nt.isInterleavedBufferAttribute){let _t=nt.data,At=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,vt=nt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Et=0;Et<q.locationSize;Et++)d(q.location+Et,_t.meshPerAttribute);G.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Et=0;Et<q.locationSize;Et++)m(q.location+Et);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Et=0;Et<q.locationSize;Et++)I(q.location+Et,z/q.locationSize,st,P,At*j,(vt+z/q.locationSize*Et)*j,lt)}else{if(nt.isInstancedBufferAttribute){for(let _t=0;_t<q.locationSize;_t++)d(q.location+_t,nt.meshPerAttribute);G.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let _t=0;_t<q.locationSize;_t++)m(q.location+_t);i.bindBuffer(i.ARRAY_BUFFER,k);for(let _t=0;_t<q.locationSize;_t++)I(q.location+_t,z/q.locationSize,st,P,z*j,z/q.locationSize*_t*j,lt)}}else if(A!==void 0){let P=A[N];if(P!==void 0)switch(P.length){case 2:i.vertexAttrib2fv(q.location,P);break;case 3:i.vertexAttrib3fv(q.location,P);break;case 4:i.vertexAttrib4fv(q.location,P);break;default:i.vertexAttrib1fv(q.location,P)}}}}b()}function L(){W();for(let G in n){let V=n[G];for(let B in V){let S=V[B];for(let O in S){let $=S[O];for(let A in $)f($[A].object),delete $[A];delete S[O]}}delete n[G]}}function D(G){if(n[G.id]===void 0)return;let V=n[G.id];for(let B in V){let S=V[B];for(let O in S){let $=S[O];for(let A in $)f($[A].object),delete $[A];delete S[O]}}delete n[G.id]}function _(G){for(let V in n){let B=n[V];for(let S in B){let O=B[S];if(O[G.id]===void 0)continue;let $=O[G.id];for(let A in $)f($[A].object),delete $[A];delete O[G.id]}}}function E(G){for(let V in n){let B=n[V],S=G.isInstancedMesh===!0?G.id:0,O=B[S];if(O!==void 0){for(let $ in O){let A=O[$];for(let N in A)f(A[N].object),delete A[N];delete O[$]}delete B[S],Object.keys(B).length===0&&delete n[V]}}}function W(){H(),a=!0,r!==s&&(r=s,c(r.object))}function H(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:W,resetDefaultState:H,dispose:L,releaseStatesOfGeometry:D,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:m,disableUnusedAttributes:b}}function r0(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,f){f!==0&&(i.drawArraysInstanced(n,h,c,f),e.update(c,n,f))}function l(h,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function a0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==rn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let E=_===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==gn&&_!==xn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=h(c);f!==c&&(qt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let o=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&o===!1;e.reversedDepthBuffer===!0&&o===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&o===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:o,maxTextures:p,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:I,maxFragmentUniforms:w,maxSamples:L,samples:D}}function o0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fn,l=new Yt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(o,u){let p=o.length!==0||u||n!==0||s;return s=u,n=o.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(o,u){e=f(o,u,0)},this.setState=function(o,u,p){let v=o.clippingPlanes,M=o.clipIntersection,m=o.clipShadows,d=i.get(o);if(!s||v===null||v.length===0||r&&!m)r?f(null):c();else{let b=r?0:n,I=b*4,w=d.clippingState||null;h.value=w,w=f(v,u,I,p);for(let L=0;L!==I;++L)w[L]=e[L];d.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(o,u,p,v){let M=o!==null?o.length:0,m=null;if(M!==0){if(m=h.value,v!==!0||m===null){let d=p+M*4,b=u.matrixWorldInverse;l.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let I=0,w=p;I!==M;++I,w+=4)a.copy(o[I]).applyMatrix4(b,l),a.normal.toArray(m,w),m[w+3]=a.constant}h.value=m,h.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var Er=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new nr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ms(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Xi});r.uniforms.tEquirect.value=e;let a=new Ce(s,r),l=e.minFilter;return e.minFilter===mn&&(e.minFilter=Be),new Ss(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},yu=256,l0=3,c0=20,Vu=256,Wu=16,h0=3,u0=new ct,f0=new ne,Po=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ss(1,10,null),this._boxMesh=new Ce(new Ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=u0}=r,h=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let o=h.autoClear,u=h.autoClearColor,p=h.autoClearDepth,v=h.autoClearStencil,M=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,M===null&&(t.background=h.getClearColor(f0));let m=new Ss(n,s,f);return m.position.copy(l),m.update(h,t),h.autoClear=o,h.autoClearColor=u,h.autoClearDepth=p,h.autoClearStencil=v,t.background=M,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yu,mu(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===Es?this._setSize(t.image.length===0?yu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mu(t,!1,!1),n=Math.log2(t)-l0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===$i||t.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Su()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=d0(),this._integrationMaterial=p0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wu);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-h0)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(Vu*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=m0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Mu(i,t,e){return new Er(i,{minFilter:mn,generateMipmaps:t,type:In,colorSpace:Hi,depthBuffer:e})}function Tr(i,t,e){return new Ae({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:Ve,blending:Xi,depthTest:!1,depthWrite:!1})}function d0(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vu}u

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
	`)}function p0(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wu}},`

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
	`)}function m0(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c0}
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
	`)}function Su(){return Tr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bu(){return Tr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function g0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Va||p===Wa)if(t.has(u)){let v=t.get(u).texture;return l(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let M=new Er(v.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),l(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===Va||p===Wa,M=p===$i||p===Es;if(v||M){let m=e.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new Po(i)),m=v?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return v&&b&&b.height>0||M&&b&&h(b)?(n===null&&(n=new Po(i)),m=v?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function l(u,p){return p===Va?u.mapping=$i:p===Wa&&(u.mapping=Es),u}function h(u){let p=0,v=6;for(let M=0;M<v;M++)u[M]!==void 0&&p++;return p===v}function c(u){let p=u.target;p.removeEventListener("dispose",c);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function o(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:o}}function x0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qs("WebGLRenderer: "+n+" extension not supported."),s}}}function _0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function l(v){h(v.target)}function h(v){v.index!==null&&t.remove(v.index);for(let m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",l),delete s[v.id],a.unregister(v);let M=r.get(v);M&&(t.remove(M),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,M){return s[M.id]!==void 0||(M.addEventListener("dispose",l),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function f(v){let M=v.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function o(v){let M=v.index,m=v.attributes.position,d=0;if(m===void 0)return;let b=M!==null?M.array.length:m.array.length/3-1,I=m.count>=65535?tr:Qs,w=new I(Math.ceil(b/3)*6,1),L=w.array;if(M!==null){let _=M.array;d=M.version;for(let E=0,W=0;E<b;E+=3){let H=_[E+0],G=_[E+1],V=_[E+2];L[W++]=H,L[W++]=G,L[W++]=G,L[W++]=V,L[W++]=V,L[W++]=H}}else{d=m.version;for(let _=0,E=0;_<b;_+=3){let W=_+0,H=_+1,G=_+2;L[E++]=W,L[E++]=H,L[E++]=H,L[E++]=G,L[E++]=G,L[E++]=W}}w.version=d;let D=r.get(v);D&&t.remove(D),r.set(v,w)}function u(v){let M=r.get(v);if(M){let m=v.index;m!==null&&M.version<m.version&&o(v)}else o(v);return r.get(v)}function p(){for(let v in s){let M=s[v].deref();M!==void 0&&h(M)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function v0(i,t,e){let n;function s(o){n=o}let r,a;function l(o){r=o.type,a=o.bytesPerElement}function h(o,u){i.drawElements(n,u,r,o*a),e.update(u,n,1)}function c(o,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,o*a,p),e.update(u,n,p))}function f(o,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,o,0,p);let M=0;for(let m=0;m<p;m++)M+=u[m];e.update(M,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=c,this.renderMultiDraw=f}function y0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function M0(i,t,e){let n=new WeakMap,s=new we;function r(a,l,h){let c=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,o=f!==void 0?f.length:0,u=n.get(l);if(u===void 0||u.count!==o){let W=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",W)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],I=0;p===!0&&(I=1),v===!0&&(I=2),M===!0&&(I=3);let w=l.attributes.position.count*I,L=1;w>t.maxTextureSize&&(L=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let D=new Float32Array(w*L*4*o),_=new Js(D,w,L,o);_.type=xn,_.needsUpdate=!0;let E=I*4;for(let H=0;H<o;H++){let G=m[H],V=d[H],B=b[H],S=w*L*4*H;for(let O=0;O<G.count;O++){let $=O*E;p===!0&&(s.fromBufferAttribute(G,O),D[S+$+0]=s.x,D[S+$+1]=s.y,D[S+$+2]=s.z,D[S+$+3]=0),v===!0&&(s.fromBufferAttribute(V,O),D[S+$+4]=s.x,D[S+$+5]=s.y,D[S+$+6]=s.z,D[S+$+7]=0),M===!0&&(s.fromBufferAttribute(B,O),D[S+$+8]=s.x,D[S+$+9]=s.y,D[S+$+10]=s.z,D[S+$+11]=B.itemSize===4?s.w:1)}}u={count:o,texture:_,size:new ue(w,L)},n.set(l,u),l.addEventListener("dispose",W)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let v=l.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",v),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function S0(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,o=c.geometry,u=t.get(c,o);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function l(){r=new WeakMap}function h(c){let f=c.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}var b0={[Fl]:"LINEAR_TONE_MAPPING",[Ol]:"REINHARD_TONE_MAPPING",[zl]:"CINEON_TONE_MAPPING",[kl]:"ACES_FILMIC_TONE_MAPPING",[Hl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[Bl]:"CUSTOM_TONE_MAPPING"};function w0(i,t,e,n,s,r){let a=new dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,c=null,f=new nn;f.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new en([0,2,0,0,2,0],2));let o=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ce(f,o),p=new ka(-1,1,1,-1,0,1),v=null,M=null,m=!1,d,b=null,I=[],w=!1;this.setSize=function(L,D){a.setSize(L,D),l!==null&&l.setSize(L,D),h!==null&&h.setSize(L,D);for(let _=0;_<I.length;_++){let E=I[_];E.setSize&&E.setSize(L,D)}},this.setEffects=function(L){I=L,w=I.length>0&&I[0].isRenderPass===!0;let D=a.width,_=a.height;I.length>0&&l===null&&(l=new dn(D,_,{type:In,depthBuffer:!1,stencilBuffer:!1}),h=new dn(D,_,{type:In,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&I.some(W=>W.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new ii(D,_),r===!0&&(c.format=si,c.type=Yi)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let W=0;W<I.length;W++){let H=I[W];H.setSize&&H.setSize(D,_),E&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(L,D){if(m||L.toneMapping===zn&&I.length===0)return!1;if(b=D,D!==null){let _=D.width,E=D.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return w===!1&&L.setRenderTarget(a),d=L.toneMapping,L.toneMapping=zn,!0},this.hasRenderPass=function(){return w},this.end=function(L,D){L.toneMapping=d,m=!0;let _=a,E=l;for(let W=0;W<I.length;W++){let H=I[W];H.enabled!==!1&&(H.render(L,E,_,D),H.needsSwap!==!1&&(_=E,E=E===l?h:l))}if(v!==L.outputColorSpace||M!==L.toneMapping){v=L.outputColorSpace,M=L.toneMapping,o.defines={},oe.getTransfer(v)===pe&&(o.defines.SRGB_TRANSFER="");let W=b0[M];W&&(o.defines[W]=""),o.needsUpdate=!0}o.uniforms.tDiffuse.value=_.texture,L.setRenderTarget(b),L.render(u,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),o.dispose()}}var Xu=new Ge,qu=new ii(1,1),$u=new sr(1),Yu=new Js,Ku=new wa,Zu=new nr,wu=[],Au=[],Eu=new Float32Array(16),Tu=new Float32Array(9),Ru=new Float32Array(4);function Cs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Do(i,t){let e=Au[t];e===void 0&&(e=new Int32Array(t),Au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function A0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function C0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Ru.set(n),i.uniformMatrix2fv(this.addr,!1,Ru),Ne(e,n)}}function I0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),Ne(e,n)}}function P0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Eu.set(n),i.uniformMatrix4fv(this.addr,!1,Eu),Ne(e,n)}}function L0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function F0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function No(i){return i.version===0&&(i.compareFunction=ec,i.needsUpdate=!0),i}function B0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=No(qu):r=Xu,e.setTexture2D(t||r,s)}function H0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ku,s)}function G0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=No($u):r=Zu,e.setTextureCube(t||r,s)}function V0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yu,s)}function W0(i){switch(i){case 5126:return A0;case 35664:return E0;case 35665:return T0;case 35666:return R0;case 35674:return C0;case 35675:return I0;case 35676:return P0;case 5124:case 35670:return L0;case 35667:case 35671:return D0;case 35668:case 35672:return N0;case 35669:case 35673:return U0;case 5125:return F0;case 36294:return O0;case 36295:return z0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return V0}}function X0(i,t){i.uniform1fv(this.addr,t)}function q0(i,t){let e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function $0(i,t){let e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function Y0(i,t){let e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function K0(i,t){let e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z0(i,t){let e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J0(i,t){let e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function j0(i,t){i.uniform1iv(this.addr,t)}function Q0(i,t){i.uniform2iv(this.addr,t)}function tg(i,t){i.uniform3iv(this.addr,t)}function eg(i,t){i.uniform4iv(this.addr,t)}function ng(i,t){i.uniform1uiv(this.addr,t)}function ig(i,t){i.uniform2uiv(this.addr,t)}function sg(i,t){i.uniform3uiv(this.addr,t)}function rg(i,t){i.uniform4uiv(this.addr,t)}function ag(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=No(qu):a=Xu;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function og(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ku,r[a])}function lg(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=No($u):a=Zu;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function cg(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yu,r[a])}function hg(i){switch(i){case 5126:return X0;case 35664:return q0;case 35665:return $0;case 35666:return Y0;case 35674:return K0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return j0;case 35667:case 35671:return Q0;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}var gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=W0(e.type)}},xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hg(e.type)}},_c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Cu(i,t){i.seq.push(t),i.map[t.id]=t}function ug(i,t,e){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),a=pc.lastIndex,l=r[1],h=r[2]==="]",c=r[3];if(h&&(l=l|0),c===void 0||c==="["&&a+2===s){Cu(e,c===void 0?new gc(l,i,t):new xc(l,i,t));break}else{let o=e.map[l];o===void 0&&(o=new _c(l),Cu(e,o)),e=o}}}var Rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),h=t.getUniformLocation(e,l.name);ug(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Iu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fg=37297,dg=0;function pg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Pu=new Yt;function mg(i){oe._getMatrix(Pu,oe.workingColorSpace,i);let t=`mat3( ${Pu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Ys:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+pg(i.getShaderSource(t),l)}else return r}function gg(i,t){let e=mg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xg={[Fl]:"Linear",[Ol]:"Reinhard",[zl]:"Cineon",[kl]:"ACESFilmic",[Hl]:"AgX",[Gl]:"Neutral",[Bl]:"Custom"};function _g(i,t){let e=xg[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Io=new ct;function vg(){oe.getLuminanceCoefficients(Io);let i=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function Mg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Ar(i){return i!==""}function Du(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(bg,wg)}function wg(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vc(e)}var Ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(i){return i.replace(Ag,Eg)}function Eg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Tg={[ur]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function Rg(i){return Tg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cg={[Es]:"ENVMAP_MODE_REFRACTION"};function Ig(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pg={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[Qh]:"ENVMAP_BLENDING_MIX",[tu]:"ENVMAP_BLENDING_ADD"};function Lg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pg[i.combine]||"ENVMAP_BLENDING_NONE"}function Dg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,h=Rg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Ig(e),o=Lg(e),u=yg(e),p=Mg(r),v=s.createProgram(),M,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ar).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ar).join(`
`),m.length>0&&(m+=`
`)):(M=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),m=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+o:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?ie.tonemapping_pars_fragment:"",e.toneMapping!==zn?_g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,gg("linearToOutputTexel",e.outputColorSpace),vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),a=vc(a),a=Du(a,e),a=Nu(a,e),l=vc(l),l=Du(l,e),l=Nu(l,e),a=Uu(a),l=Uu(l),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=d+M+a,I=d+m+l,w=Iu(s,s.VERTEX_SHADER,b),L=Iu(s,s.FRAGMENT_SHADER,I);s.attachShader(v,w),s.attachShader(v,L),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function D(H){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(w)||"",B=s.getShaderInfoLog(L)||"",S=G.trim(),O=V.trim(),$=B.trim(),A=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,L);else{let q=Lu(s,w,"vertex"),nt=Lu(s,L,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+S+`
`+q+`
`+nt)}else S!==""?qt("WebGLProgram: Program Info Log:",S):(O===""||$==="")&&(N=!1);N&&(H.diagnostics={runnable:A,programLog:S,vertexShader:{log:O,prefix:M},fragmentShader:{log:$,prefix:m}})}s.deleteShader(w),s.deleteShader(L),_=new Rs(s,v),E=Sg(s,v)}let _;this.getUniforms=function(){return _===void 0&&D(this),_};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let W=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(v,fg)),W},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=L,this}var Ng=0,yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mc(t),e.set(t,n)),n}},Mc=class{constructor(t){this.id=Ng++,this.code=t,this.usedTimes=0}};function Ug(i){return i===bi||i===yr||i===Mr}function Fg(i,t,e,n,s,r){let a=new _s,l=new yc,h=new Set,c=[],f=new Map,o=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return h.add(_),_===0?"uv":`uv${_}`}function v(_,E,W,H,G,V){let B=H.fog,S=G.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?H.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,A=t.get(_.envMap||O,$),N=u[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&qt("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let nt=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,P=nt!==void 0?nt.length:0,z=0;S.morphAttributes.position!==void 0&&(z=1),S.morphAttributes.normal!==void 0&&(z=2),S.morphAttributes.color!==void 0&&(z=3);let J,k,st,j;if(N){let Pt=Bn[N];J=Pt.vertexShader,k=Pt.fragmentShader}else{J=_.vertexShader,k=_.fragmentShader;let Pt=l.getVertexShaderStage(_),ge=l.getFragmentShaderStage(_);l.update(_,Pt,ge),st=Pt.id,j=ge.id}let lt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),At=G.isInstancedMesh===!0,vt=G.isBatchedMesh===!0,Et=!!_.map,Ct=!!_.matcap,Bt=!!A,Ft=Bt&&A.isPMREMTexture===!0,ce=!!_.aoMap,te=!!_.lightMap,Vt=!!_.bumpMap&&_.wireframe===!1,Jt=!!_.normalMap,me=!!_.displacementMap,jt=!!_.emissiveMap,g=!!_.metalnessMap,Z=!!_.roughnessMap,K=_.anisotropy>0,U=_.clearcoat>0,ft=_.diffuseRoughness>0,y=_.dispersion>0,Q=_.retroreflectivity>0,Y=_.iridescence>0,R=_.sheen>0,X=_.transmission>0,at=K&&!!_.anisotropyMap,C=U&&!!_.clearcoatMap,x=U&&!!_.clearcoatNormalMap,tt=U&&!!_.clearcoatRoughnessMap,pt=ft&&!!_.diffuseRoughnessMap,ut=Y&&!!_.iridescenceMap,Mt=Y&&!!_.iridescenceThicknessMap,St=R&&!!_.sheenColorMap,dt=R&&!!_.sheenRoughnessMap,mt=!!_.specularMap,it=!!_.specularColorMap,F=!!_.specularIntensityMap,xt=X&&!!_.transmissionMap,ht=X&&!!_.thicknessMap,Tt=!!_.gradientMap,bt=!!_.alphaMap,yt=_.alphaTest>0,Ht=!!_.alphaHash,ee=!!_.extensions,wt=zn;_.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(wt=i.toneMapping);let Wt=Ft?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,Qt={shaderID:N,shaderType:_.type,shaderName:_.name,vertexShader:J,fragmentShader:k,defines:_.defines,customVertexShaderID:st,customFragmentShaderID:j,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:vt,batchingColor:vt&&G._colorsTexture!==null,instancing:At,instancingColor:At&&G.instanceColor!==null,instancingMorph:At&&G.morphTexture!==null,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Et,matcap:Ct,envMap:Bt,envMapMode:Bt&&A.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?Wt.length-1:null,envMapSize:Ft?Wt[0].width:null,aoMap:ce,lightMap:te,bumpMap:Vt,normalMap:Jt,displacementMap:me,emissiveMap:jt,normalMapObjectSpace:Jt&&_.normalMapType===iu,normalMapTangentSpace:Jt&&_.normalMapType===Zl,packedNormalMap:Jt&&_.normalMapType===Zl&&Ug(_.normalMap.format),metalnessMap:g,roughnessMap:Z,anisotropy:K,anisotropyMap:at,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:x,clearcoatRoughnessMap:tt,diffuseRoughness:ft,diffuseRoughnessMap:pt,dispersion:y,retroreflection:Q,iridescence:Y,iridescenceMap:ut,iridescenceThicknessMap:Mt,sheen:R,sheenColorMap:St,sheenRoughnessMap:dt,specularMap:mt,specularColorMap:it,specularIntensityMap:F,transmission:X,transmissionMap:xt,thicknessMap:ht,gradientMap:Tt,opaque:_.transparent===!1&&_.blending===ws&&_.alphaToCoverage===!1,alphaMap:bt,alphaTest:yt,alphaHash:Ht,combine:_.combine,mapUv:Et&&p(_.map.channel),aoMapUv:ce&&p(_.aoMap.channel),lightMapUv:te&&p(_.lightMap.channel),bumpMapUv:Vt&&p(_.bumpMap.channel),normalMapUv:Jt&&p(_.normalMap.channel),displacementMapUv:me&&p(_.displacementMap.channel),emissiveMapUv:jt&&p(_.emissiveMap.channel),metalnessMapUv:g&&p(_.metalnessMap.channel),roughnessMapUv:Z&&p(_.roughnessMap.channel),anisotropyMapUv:at&&p(_.anisotropyMap.channel),clearcoatMapUv:C&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:dt&&p(_.sheenRoughnessMap.channel),specularMapUv:mt&&p(_.specularMap.channel),specularColorMapUv:it&&p(_.specularColorMap.channel),specularIntensityMapUv:F&&p(_.specularIntensityMap.channel),transmissionMapUv:xt&&p(_.transmissionMap.channel),thicknessMapUv:ht&&p(_.thicknessMap.channel),alphaMapUv:bt&&p(_.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(Jt||K),vertexNormals:!!S.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!S.attributes.uv&&(Et||bt),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||S.attributes.normal===void 0&&Jt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:o,reversedDepthBuffer:_t,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:z,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:V.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:Et&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===pe,decodeVideoTextureEmissive:jt&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===sn,flipSided:_.side===Ve,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ee&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&_.extensions.multiDraw===!0||vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qt.vertexUv1s=h.has(1),Qt.vertexUv2s=h.has(2),Qt.vertexUv3s=h.has(3),h.clear(),Qt}function M(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let W in _.defines)E.push(W),E.push(_.defines[W]);return _.isRawShaderMaterial===!1&&(m(E,_),d(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function d(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let E=u[_.type],W;if(E){let H=Bn[E];W=xu.clone(H.uniforms)}else W=_.uniforms;return W}function I(_,E){let W=f.get(E);return W!==void 0?++W.usedTimes:(W=new Dg(i,E,_,s),c.push(W),f.set(E,W)),W}function w(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function L(_){l.remove(_)}function D(){l.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:b,acquireProgram:I,releaseProgram:w,releaseShaderCache:L,programs:c,dispose:D}}function Og(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function zg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,v,M,m,d){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:v,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:d},i[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=v,b.materialVariant=a(u),b.groupOrder=M,b.renderOrder=u.renderOrder,b.z=m,b.group=d),t++,b}function h(u,p,v,M,m,d,b){b.reversedDepth===!0&&(m=-m);let I=l(u,p,v,M,m,d);v.transmission>0?n.push(I):v.transparent===!0?s.push(I):e.push(I)}function c(u,p,v,M,m,d){let b=l(u,p,v,M,m,d);v.transmission>0?n.unshift(b):v.transparent===!0?s.unshift(b):e.unshift(b)}function f(u,p){e.length>1&&e.sort(u||zg),n.length>1&&n.sort(p||Ou),s.length>1&&s.sort(p||Ou)}function o(){for(let u=t,p=i.length;u<p;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:c,finish:o,sort:f}}function kg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new zu,i.set(n,[a])):s>=r.length?(a=new zu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new ct,color:new ne};break;case"SpotLight":e={position:new ct,direction:new ct,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ct,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ct,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return i[t.id]=e,e}}}function Hg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Gg=0;function Vg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wg(i){let t=new Bg,e=Hg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ct);let s=new ct,r=new Re,a=new Re;function l(c){let f=0,o=0,u=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let p=0,v=0,M=0,m=0,d=0,b=0,I=0,w=0,L=0,D=0,_=0,E=0,W=0,H=0;c.sort(Vg);for(let V=0,B=c.length;V<B;V++){let S=c[V],O=S.color,$=S.intensity,A=S.distance,N=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===bi?N=S.shadow.map.texture:N=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)f+=O.r*$,o+=O.g*$,u+=O.b*$;else if(S.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(S.sh.coefficients[q],$);H++}else if(S.isSunLight){let q=t.get(S);if(q.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let nt=S.shadow,P=e.get(S);P.shadowIntensity=nt.intensity,P.shadowBias=nt.bias,P.shadowNormalBias=nt.normalBias,P.shadowRadius=nt.radius,P.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[v]=P,n.sunShadowMap[v]=N;let z=nt.getViewportCount();for(let J=0;J<z;J++)n.sunShadowMatrix[M+J]=nt.getMatrix(J),n.sunShadowCascade[M+J]=nt._cascadeData[J];M+=z,v++}n.sun[p]=q,p++}else if(S.isDirectionalLight){let q=t.get(S);if(q.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let nt=S.shadow,P=e.get(S);P.shadowIntensity=nt.intensity,P.shadowBias=nt.bias,P.shadowNormalBias=nt.normalBias,P.shadowRadius=nt.radius,P.shadowMapSize=nt.mapSize,n.directionalShadow[m]=P,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=S.shadow.matrix,L++}n.directional[m]=q,m++}else if(S.isSpotLight){let q=t.get(S);q.position.setFromMatrixPosition(S.matrixWorld),q.color.copy(O).multiplyScalar($),q.distance=A,q.coneCos=Math.cos(S.angle),q.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),q.decay=S.decay,n.spot[b]=q;let nt=S.shadow;if(S.map&&(n.spotLightMap[E]=S.map,E++,nt.updateMatrices(S),S.castShadow&&W++),n.spotLightMatrix[b]=nt.matrix,S.castShadow){let P=e.get(S);P.shadowIntensity=nt.intensity,P.shadowBias=nt.bias,P.shadowNormalBias=nt.normalBias,P.shadowRadius=nt.radius,P.shadowMapSize=nt.mapSize,n.spotShadow[b]=P,n.spotShadowMap[b]=N,_++}b++}else if(S.isRectAreaLight){let q=t.get(S);q.color.copy(O).multiplyScalar($),q.halfWidth.set(S.width*.5,0,0),q.halfHeight.set(0,S.height*.5,0),n.rectArea[I]=q,I++}else if(S.isPointLight){let q=t.get(S);if(q.color.copy(S.color).multiplyScalar(S.intensity),q.distance=S.distance,q.decay=S.decay,S.castShadow){let nt=S.shadow,P=e.get(S);P.shadowIntensity=nt.intensity,P.shadowBias=nt.bias,P.shadowNormalBias=nt.normalBias,P.shadowRadius=nt.radius,P.shadowMapSize=nt.mapSize,P.shadowCameraNear=nt.camera.near,P.shadowCameraFar=nt.camera.far,n.pointShadow[d]=P,n.pointShadowMap[d]=N,n.pointShadowMatrix[d]=S.shadow.matrix,D++}n.point[d]=q,d++}else if(S.isHemisphereLight){let q=t.get(S);q.skyColor.copy(S.color).multiplyScalar($),q.groundColor.copy(S.groundColor).multiplyScalar($),n.hemi[w]=q,w++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=o,n.ambient[2]=u;let G=n.hash;(G.sunLength!==p||G.directionalLength!==m||G.pointLength!==d||G.spotLength!==b||G.rectAreaLength!==I||G.hemiLength!==w||G.numSunShadows!==v||G.numDirectionalShadows!==L||G.numPointShadows!==D||G.numSpotShadows!==_||G.numSpotMaps!==E||G.numLightProbes!==H)&&(n.sun.length=p,n.directional.length=m,n.spot.length=b,n.rectArea.length=I,n.point.length=d,n.hemi.length=w,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-W,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=W,n.numLightProbes=H,G.sunLength=p,G.directionalLength=m,G.pointLength=d,G.spotLength=b,G.rectAreaLength=I,G.hemiLength=w,G.numSunShadows=v,G.numDirectionalShadows=L,G.numPointShadows=D,G.numSpotShadows=_,G.numSpotMaps=E,G.numLightProbes=H,n.version=Gg++)}function h(c,f){let o=0,u=0,p=0,v=0,M=0,m=0,d=f.matrixWorldInverse;for(let b=0,I=c.length;b<I;b++){let w=c[b];if(w.isSunLight){let L=n.sun[o];L.direction.setFromMatrixPosition(w.matrixWorld),L.direction.transformDirection(d),o++}else if(w.isDirectionalLight){let L=n.directional[u];L.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(d),u++}else if(w.isSpotLight){let L=n.spot[v];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(d),L.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(d),v++}else if(w.isRectAreaLight){let L=n.rectArea[M];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(d),a.identity(),r.copy(w.matrixWorld),r.premultiply(d),a.extractRotation(r),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),M++}else if(w.isPointLight){let L=n.point[p];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(d),p++}else if(w.isHemisphereLight){let L=n.hemi[m];L.direction.setFromMatrixPosition(w.matrixWorld),L.direction.transformDirection(d),m++}}}return{setup:l,setupView:h,state:n}}function ku(i){let t=new Wg(i),e=[],n=[],s=[];function r(o){f.camera=o,e.length=0,n.length=0,s.length=0}function a(o){o.isLightProbeGrid?s.push(o):e.push(o)}function l(o){n.push(o)}function h(){t.setup(e),s.sort((o,u)=>o.priority-u.priority||o.id-u.id)}function c(o){t.setupView(e,o)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:c,pushLight:a,pushShadow:l}}function Xg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new ku(i),t.set(s,[l])):r>=a.length?(l=new ku(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$g=`uniform sampler2D shadow_pass;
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
}`,Yg=[new ct(1,0,0),new ct(-1,0,0),new ct(0,1,0),new ct(0,-1,0),new ct(0,0,1),new ct(0,0,-1)],Kg=[new ct(0,-1,0),new ct(0,-1,0),new ct(0,0,1),new ct(0,0,-1),new ct(0,-1,0),new ct(0,-1,0)],Bu=new Re,wr=new ct,mc=new ct;function Zg(i,t,e){let n=new Vi,s=new ue,r=new ue,a=new we,l=new Ta,h=new Ra,c={},f=e.maxTextureSize,o={[Mi]:Ve,[Ve]:Mi,[sn]:sn},u=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:qg,fragmentShader:$g}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new nn;v.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ce(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let d=this.type;this.render=function(D,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;this.type===Fh&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);let W=i.getRenderTarget(),H=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Xi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let B=d!==this.type;B&&_.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(O=>O.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,O=D.length;S<O;S++){let $=D[S],A=$.shadow;if(A===void 0){qt("WebGLShadowMap:",$,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let N=A.getFrameExtents();s.multiply(N),r.copy(A.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/N.x),s.x=r.x*N.x,A.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/N.y),s.y=r.y*N.y,A.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(A.camera._reversedDepth=q,A.map===null||B===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===bs){if($.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new dn(s.x,s.y,{format:bi,type:In,minFilter:Be,magFilter:Be,generateMipmaps:!1}),A.map.texture.name=$.name+".shadowMap",A.map.depthTexture=new ii(s.x,s.y,xn),A.map.depthTexture.name=$.name+".shadowMapDepth",A.map.depthTexture.format=ti,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=ke,A.map.depthTexture.magFilter=ke}else $.isPointLight?(A.map=new Er(s.x),A.map.depthTexture=new sr(s.x,Cn)):(A.map=new dn(s.x,s.y),A.map.depthTexture=new ii(s.x,s.y,Cn)),A.map.depthTexture.name=$.name+".shadowMap",A.map.depthTexture.format=ti,this.type===ur?(A.map.depthTexture.compareFunction=q?tc:Ql,A.map.depthTexture.minFilter=Be,A.map.depthTexture.magFilter=Be):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=ke,A.map.depthTexture.magFilter=ke);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let nt=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();$.isPointLight!==!0&&A.updateMatrices($,E);let P=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:E.layers;for(let z=0;z<nt;z++){let J=A.getCamera(z);if($.isPointLight){let k=A.camera,st=A.matrix,j=$.distance||k.far;j!==k.far&&(k.far=j,k.updateProjectionMatrix()),wr.setFromMatrixPosition($.matrixWorld),k.position.copy(wr),mc.copy(k.position),mc.add(Yg[z]),k.up.copy(Kg[z]),k.lookAt(mc),k.updateMatrixWorld(),st.makeTranslation(-wr.x,-wr.y,-wr.z),Bu.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),A._frustum.setFromProjectionMatrix(Bu,k.coordinateSystem,k.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)i.setRenderTarget(A.map,z),i.clear();else{z===0&&(i.setRenderTarget(A.map),i.clear());let k=A.getViewport(z);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),V.viewport(a)}n=A.getFrustum(z),w(_,E,J,$,P,this.type)}A.isPointLightShadow!==!0&&this.type===bs&&b(A,E),A.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(W,H,G)};function b(D,_){let E=t.update(M);u.defines.VSM_SAMPLES!==D.blurSamples&&(u.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),D.mapPass===null?D.mapPass=new dn(s.x,s.y,{format:bi,type:In}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),u.uniforms.shadow_pass.value=D.map.depthTexture,u.uniforms.resolution.value.set(D.map.width,D.map.height),u.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(_,null,E,u,M,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value.set(D.map.width,D.map.height),p.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(_,null,E,p,M,null)}function I(D,_,E,W){let H=null,G=E.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(G!==void 0)H=G;else if(H=E.isPointLight===!0?h:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let V=H.uuid,B=_.uuid,S=c[V];S===void 0&&(S={},c[V]=S);let O=S[B];O===void 0&&(O=H.clone(),S[B]=O,_.addEventListener("dispose",L)),H=O}if(H.visible=_.visible,H.wireframe=_.wireframe,W===bs?H.side=_.shadowSide!==null?_.shadowSide:_.side:H.side=_.shadowSide!==null?_.shadowSide:o[_.side],H.alphaMap=_.alphaMap,H.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,H.map=_.map,H.clipShadows=_.clipShadows,H.clippingPlanes=_.clippingPlanes,H.clipIntersection=_.clipIntersection,H.displacementMap=_.displacementMap,H.displacementScale=_.displacementScale,H.displacementBias=_.displacementBias,H.wireframeLinewidth=_.wireframeLinewidth,H.linewidth=_.linewidth,E.isPointLight===!0&&H.isMeshDistanceMaterial===!0){let V=i.properties.get(H);V.light=E}return H}function w(D,_,E,W,H,G){if(D.visible===!1)return;if(D.layers.test(H)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&G===bs)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,D.matrixWorld);let S=t.update(D),O=D.material;if(Array.isArray(O)){let $=S.groups;for(let A=0,N=$.length;A<N;A++){let q=$[A],nt=O[q.materialIndex];if(nt&&nt.visible){let P=I(D,nt,W,G);D.onBeforeShadow(i,D,_,E,S,P,q),i.renderBufferDirect(E,null,S,P,D,q),D.onAfterShadow(i,D,_,E,S,P,q)}}}else if(O.visible){let $=I(D,O,W,G);D.onBeforeShadow(i,D,_,E,S,$,null),i.renderBufferDirect(E,null,S,$,D,null),D.onAfterShadow(i,D,_,E,S,$,null)}}let B=D.children;for(let S=0,O=B.length;S<O;S++)w(B[S],_,E,W,H,G)}function L(D){D.target.removeEventListener("dispose",L);for(let E in c){let W=c[E],H=D.target.uuid;H in W&&(W[H].dispose(),delete W[H])}}}function Jg(i,t){function e(){let F=!1,xt=new we,ht=null,Tt=new we(0,0,0,0);return{setMask:function(bt){ht!==bt&&!F&&(i.colorMask(bt,bt,bt,bt),ht=bt)},setLocked:function(bt){F=bt},setClear:function(bt,yt,Ht,ee,wt){wt===!0&&(bt*=ee,yt*=ee,Ht*=ee),xt.set(bt,yt,Ht,ee),Tt.equals(xt)===!1&&(i.clearColor(bt,yt,Ht,ee),Tt.copy(xt))},reset:function(){F=!1,ht=null,Tt.set(-1,0,0,0)}}}function n(){let F=!1,xt=!1,ht=null,Tt=null,bt=null;return{setReversed:function(yt){if(xt!==yt){let Ht=t.get("EXT_clip_control");yt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),xt=yt;let ee=bt;bt=null,this.setClear(ee)}},getReversed:function(){return xt},setTest:function(yt){yt?_t(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(yt){ht!==yt&&!F&&(i.depthMask(yt),ht=yt)},setFunc:function(yt){if(xt&&(yt=pu[yt]),Tt!==yt){switch(yt){case fa:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=yt}},setLocked:function(yt){F=yt},setClear:function(yt){bt!==yt&&(bt=yt,xt&&(yt=1-yt),i.clearDepth(yt))},reset:function(){F=!1,ht=null,Tt=null,bt=null,xt=!1}}}function s(){let F=!1,xt=null,ht=null,Tt=null,bt=null,yt=null,Ht=null,ee=null,wt=null;return{setTest:function(Wt){F||(Wt?_t(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Wt){xt!==Wt&&!F&&(i.stencilMask(Wt),xt=Wt)},setFunc:function(Wt,Qt,Pt){(ht!==Wt||Tt!==Qt||bt!==Pt)&&(i.stencilFunc(Wt,Qt,Pt),ht=Wt,Tt=Qt,bt=Pt)},setOp:function(Wt,Qt,Pt){(yt!==Wt||Ht!==Qt||ee!==Pt)&&(i.stencilOp(Wt,Qt,Pt),yt=Wt,Ht=Qt,ee=Pt)},setLocked:function(Wt){F=Wt},setClear:function(Wt){wt!==Wt&&(i.clearStencil(Wt),wt=Wt)},reset:function(){F=!1,xt=null,ht=null,Tt=null,bt=null,yt=null,Ht=null,ee=null,wt=null}}}let r=new e,a=new n,l=new s,h={},c=new WeakMap,f={},o={},u={},p=new WeakMap,v=[],M=null,m=!1,d=null,b=null,I=null,w=null,L=null,D=null,_=null,E=new ne(0,0,0),W=0,H=!1,G=null,V=null,B=null,S=null,O=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,N=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(q)[1]),A=N>=1):q.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),A=N>=2);let nt=null,P={},z=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),k=new we().fromArray(z),st=new we().fromArray(J);function j(F,xt,ht,Tt){let bt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(F,yt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<ht;Ht++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(xt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return yt}let lt={};lt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),_t(i.DEPTH_TEST),a.setFunc(ps),Vt(!1),Jt(Ll),_t(i.CULL_FACE),ce(Xi);function _t(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function At(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function vt(F,xt){return u[F]!==xt?(i.bindFramebuffer(F,xt),u[F]=xt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function Et(F,xt){let ht=v,Tt=!1;if(F){ht=p.get(xt),ht===void 0&&(ht=[],p.set(xt,ht));let bt=F.textures;if(ht.length!==bt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ht=bt.length;yt<Ht;yt++)ht[yt]=i.COLOR_ATTACHMENT0+yt;ht.length=bt.length,Tt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(ht)}function Ct(F){return M!==F?(i.useProgram(F),M=F,!0):!1}let Bt={[qi]:i.FUNC_ADD,[Oh]:i.FUNC_SUBTRACT,[zh]:i.FUNC_REVERSE_SUBTRACT};Bt[kh]=i.MIN,Bt[Bh]=i.MAX;let Ft={[Hh]:i.ZERO,[Ga]:i.ONE,[Gh]:i.SRC_COLOR,[dr]:i.SRC_ALPHA,[Yh]:i.SRC_ALPHA_SATURATE,[qh]:i.DST_COLOR,[Wh]:i.DST_ALPHA,[Vh]:i.ONE_MINUS_SRC_COLOR,[As]:i.ONE_MINUS_SRC_ALPHA,[$h]:i.ONE_MINUS_DST_COLOR,[Xh]:i.ONE_MINUS_DST_ALPHA,[Kh]:i.CONSTANT_COLOR,[Zh]:i.ONE_MINUS_CONSTANT_COLOR,[Jh]:i.CONSTANT_ALPHA,[jh]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(F,xt,ht,Tt,bt,yt,Ht,ee,wt,Wt){if(F===Xi){m===!0&&(At(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),F!==fr){if(F!==d||Wt!==H){if((b!==qi||L!==qi)&&(i.blendEquation(i.FUNC_ADD),b=qi,L=qi),Wt)switch(F){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Si:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",F);break}else switch(F){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dl:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",F);break}I=null,w=null,D=null,_=null,E.set(0,0,0),W=0,d=F,H=Wt}return}bt=bt||xt,yt=yt||ht,Ht=Ht||Tt,(xt!==b||bt!==L)&&(i.blendEquationSeparate(Bt[xt],Bt[bt]),b=xt,L=bt),(ht!==I||Tt!==w||yt!==D||Ht!==_)&&(i.blendFuncSeparate(Ft[ht],Ft[Tt],Ft[yt],Ft[Ht]),I=ht,w=Tt,D=yt,_=Ht),(ee.equals(E)===!1||wt!==W)&&(i.blendColor(ee.r,ee.g,ee.b,wt),E.copy(ee),W=wt),d=F,H=!1}function te(F,xt){F.side===sn?At(i.CULL_FACE):_t(i.CULL_FACE);let ht=F.side===Ve;xt&&(ht=!ht),Vt(ht),F.blending===ws&&F.transparent===!1?ce(Xi):ce(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Tt=F.stencilWrite;l.setTest(Tt),Tt&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),jt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(F){G!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),G=F)}function Jt(F){F!==Nh?(_t(i.CULL_FACE),F!==V&&(F===Ll?i.cullFace(i.BACK):F===Uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),V=F}function me(F){F!==B&&(A&&i.lineWidth(F),B=F)}function jt(F,xt,ht){F?(_t(i.POLYGON_OFFSET_FILL),(S!==xt||O!==ht)&&(S=xt,O=ht,a.getReversed()&&(xt=-xt,ht=-ht),i.polygonOffset(xt,ht))):At(i.POLYGON_OFFSET_FILL)}function g(F){F?_t(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Z(F){F===void 0&&(F=i.TEXTURE0+$-1),nt!==F&&(i.activeTexture(F),nt=F)}function K(F,xt,ht){ht===void 0&&(nt===null?ht=i.TEXTURE0+$-1:ht=nt);let Tt=P[ht];Tt===void 0&&(Tt={type:void 0,texture:void 0},P[ht]=Tt),(Tt.type!==F||Tt.texture!==xt)&&(nt!==ht&&(i.activeTexture(ht),nt=ht),i.bindTexture(F,xt||lt[F]),Tt.type=F,Tt.texture=xt)}function U(){let F=P[nt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ft(){try{i.compressedTexImage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function y(){try{i.compressedTexImage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function Q(){try{i.texSubImage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function Y(){try{i.texSubImage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function R(){try{i.compressedTexSubImage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function at(){try{i.texStorage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function C(){try{i.texStorage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function x(){try{i.texImage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function tt(){try{i.texImage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function pt(F){return o[F]!==void 0?o[F]:i.getParameter(F)}function ut(F,xt){o[F]!==xt&&(i.pixelStorei(F,xt),o[F]=xt)}function Mt(F){k.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),k.copy(F))}function St(F){st.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),st.copy(F))}function dt(F,xt){let ht=c.get(xt);ht===void 0&&(ht=new WeakMap,c.set(xt,ht));let Tt=ht.get(F);Tt===void 0&&(Tt=i.getUniformBlockIndex(xt,F.name),i.uniformBlockBinding(xt,Tt,Tt),ht.set(F,Tt))}function mt(F,xt,ht){let bt=c.get(xt).get(F);h[bt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,ht),h[bt]=ht)}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},o={},nt=null,P={},u={},h={},p=new WeakMap,v=[],M=null,m=!1,d=null,b=null,I=null,w=null,L=null,D=null,_=null,E=new ne(0,0,0),W=0,H=!1,G=null,V=null,B=null,S=null,O=null,k.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:_t,disable:At,bindFramebuffer:vt,drawBuffers:Et,useProgram:Ct,setBlending:ce,setMaterial:te,setFlipSided:Vt,setCullFace:Jt,setLineWidth:me,setPolygonOffset:jt,setScissorTest:g,activeTexture:Z,bindTexture:K,unbindTexture:U,compressedTexImage2D:ft,compressedTexImage3D:y,texImage2D:x,texImage3D:tt,pixelStorei:ut,getParameter:pt,updateUBOMapping:dt,uniformBlockBinding:mt,texStorage2D:at,texStorage3D:C,texSubImage2D:Q,texSubImage3D:Y,compressedTexSubImage2D:R,compressedTexSubImage3D:X,scissor:Mt,viewport:St,reset:it}}function jg(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,f=new WeakMap,o=new Set,u,p=new WeakMap,v=new Set,M=new FinalizationRegistry(C=>v.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,x){return m?new OffscreenCanvas(C,x):Zs("canvas")}function b(C,x,tt){let pt=1,ut=at(C);if((ut.width>tt||ut.height>tt)&&(pt=tt/Math.max(ut.width,ut.height)),pt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Mt=Math.floor(pt*ut.width),St=Math.floor(pt*ut.height);u===void 0&&(u=d(Mt,St));let dt=x?d(Mt,St):u;return dt.width=Mt,dt.height=St,dt.getContext("2d").drawImage(C,0,0,Mt,St),qt("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Mt+"x"+St+")."),dt}else return"data"in C&&qt("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),C;return C}function I(C){return C.generateMipmaps}function w(C){i.generateMipmap(C)}function L(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(C,x,tt,pt,ut,Mt=!1){if(C!==null){if(i[C]!==void 0)return i[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let St;pt&&(St=t.get("EXT_texture_norm16"),St||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=x;if(x===i.RED&&(tt===i.FLOAT&&(dt=i.R32F),tt===i.HALF_FLOAT&&(dt=i.R16F),tt===i.UNSIGNED_BYTE&&(dt=i.R8),tt===i.UNSIGNED_SHORT&&St&&(dt=St.R16_EXT),tt===i.SHORT&&St&&(dt=St.R16_SNORM_EXT)),x===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(dt=i.R8UI),tt===i.UNSIGNED_SHORT&&(dt=i.R16UI),tt===i.UNSIGNED_INT&&(dt=i.R32UI),tt===i.BYTE&&(dt=i.R8I),tt===i.SHORT&&(dt=i.R16I),tt===i.INT&&(dt=i.R32I)),x===i.RG&&(tt===i.FLOAT&&(dt=i.RG32F),tt===i.HALF_FLOAT&&(dt=i.RG16F),tt===i.UNSIGNED_BYTE&&(dt=i.RG8),tt===i.UNSIGNED_SHORT&&St&&(dt=St.RG16_EXT),tt===i.SHORT&&St&&(dt=St.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(dt=i.RG8UI),tt===i.UNSIGNED_SHORT&&(dt=i.RG16UI),tt===i.UNSIGNED_INT&&(dt=i.RG32UI),tt===i.BYTE&&(dt=i.RG8I),tt===i.SHORT&&(dt=i.RG16I),tt===i.INT&&(dt=i.RG32I)),x===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),tt===i.UNSIGNED_INT&&(dt=i.RGB32UI),tt===i.BYTE&&(dt=i.RGB8I),tt===i.SHORT&&(dt=i.RGB16I),tt===i.INT&&(dt=i.RGB32I)),x===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),tt===i.UNSIGNED_INT&&(dt=i.RGBA32UI),tt===i.BYTE&&(dt=i.RGBA8I),tt===i.SHORT&&(dt=i.RGBA16I),tt===i.INT&&(dt=i.RGBA32I)),x===i.RGB&&(tt===i.UNSIGNED_SHORT&&St&&(dt=St.RGB16_EXT),tt===i.SHORT&&St&&(dt=St.RGB16_SNORM_EXT),tt===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),x===i.RGBA){let mt=Mt?Ys:oe.getTransfer(ut);tt===i.FLOAT&&(dt=i.RGBA32F),tt===i.HALF_FLOAT&&(dt=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(dt=mt===pe?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT&&St&&(dt=St.RGBA16_EXT),tt===i.SHORT&&St&&(dt=St.RGBA16_SNORM_EXT),tt===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function _(C,x){let tt;return C?x===null||x===Cn||x===Yi?tt=i.DEPTH24_STENCIL8:x===xn?tt=i.DEPTH32F_STENCIL8:x===Ts&&(tt=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Cn||x===Yi?tt=i.DEPTH_COMPONENT24:x===xn?tt=i.DEPTH_COMPONENT32F:x===Ts&&(tt=i.DEPTH_COMPONENT16),tt}function E(C,x){return I(C)===!0||C.isFramebufferTexture&&C.minFilter!==ke&&C.minFilter!==Be?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function W(C){let x=new WeakRef(C);n.get(C).__ref=x,v.add(x),M.register(C,x,x)}function H(C){let x=n.get(C).__ref;x!==void 0&&(v.delete(x),M.unregister(x))}function G(C){B(C.target)}function V(C){S(C.target)}function B(C){C.removeEventListener("dispose",G),H(C),$(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&o.delete(C)}function S(C){C.removeEventListener("dispose",V),H(C),N(C)}function O(){for(let C of v){let x=C.deref();x!==void 0&&(x.isRenderTarget===!0?S(x):B(x))}v.clear(),o.clear()}function $(C){let x=n.get(C);if(x.__webglInit===void 0)return;let tt=C.source,pt=p.get(tt);if(pt){let ut=pt[x.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&A(C),Object.keys(pt).length===0&&p.delete(tt)}n.remove(C)}function A(C){let x=n.get(C);i.deleteTexture(x.__webglTexture);let tt=C.source,pt=p.get(tt);delete pt[x.__cacheKey],a.memory.textures--}function N(C){let x=n.get(C);x.__depthDisposeCallback&&x.__depthDisposeCallback();let tt=C.depthTexture;if(tt&&tt.renderTarget===C&&B(tt),C.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(x.__webglFramebuffer[ut]))for(let Mt=0;Mt<x.__webglFramebuffer[ut].length;Mt++)i.deleteFramebuffer(x.__webglFramebuffer[ut][Mt]);else i.deleteFramebuffer(x.__webglFramebuffer[ut]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ut])}else{if(Array.isArray(x.__webglFramebuffer))for(let ut=0;ut<x.__webglFramebuffer.length;ut++)i.deleteFramebuffer(x.__webglFramebuffer[ut]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ut=0;ut<x.__webglColorRenderbuffer.length;ut++)x.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ut]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let pt=C.textures;for(let ut=0,Mt=pt.length;ut<Mt;ut++){let St=n.get(pt[ut]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(pt[ut])}n.remove(C)}let q=0;function nt(){q=0}function P(){return q}function z(C){q=C}function J(){let C=q;return C>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function k(C){let x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.mipmapsAutoUpdate),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function st(C,x){let tt=n.get(C);if(C.isVideoTexture&&R(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&tt.__version!==C.version){let pt=C.image;if(pt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{te(tt,C,x);return}}else C.isExternalTexture&&(tt.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+x)}function j(C,x){let tt=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&tt.__version!==C.version){te(tt,C,x);return}else C.isExternalTexture&&(tt.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+x)}function lt(C,x){let tt=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&tt.__version!==C.version){te(tt,C,x);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+x)}function _t(C,x){let tt=n.get(C);if(C.version>0&&tt.__version!==C.version){Vt(tt,C,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+x)}let At={[ms]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},vt={[ke]:i.NEAREST,[eu]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[mn]:i.LINEAR_MIPMAP_LINEAR},Et={[ru]:i.NEVER,[ec]:i.ALWAYS,[au]:i.LESS,[Ql]:i.LEQUAL,[ou]:i.EQUAL,[tc]:i.GEQUAL,[lu]:i.GREATER,[cu]:i.NOTEQUAL};function Ct(C,x){if(x.type===xn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Be||x.magFilter===Xa||x.magFilter===pr||x.magFilter===mn||x.minFilter===Be||x.minFilter===Xa||x.minFilter===pr||x.minFilter===mn)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,At[x.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,At[x.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,At[x.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,vt[x.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,vt[x.minFilter]),x.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Et[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ke||x.minFilter!==pr&&x.minFilter!==mn||x.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Bt(C,x){let tt=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",G),W(x));let pt=x.source,ut=p.get(pt);ut===void 0&&(ut={},p.set(pt,ut));let Mt=k(x);if(Mt!==C.__cacheKey){ut[Mt]===void 0&&(ut[Mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,tt=!0),ut[Mt].usedTimes++;let St=ut[C.__cacheKey];St!==void 0&&(ut[C.__cacheKey].usedTimes--,St.usedTimes===0&&A(x)),C.__cacheKey=Mt,C.__webglTexture=ut[Mt].texture}return tt}function Ft(C,x,tt){return Math.floor(Math.floor(C/tt)/x)}function ce(C,x,tt,pt){let Mt=C.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,tt,pt,x.data);else{Mt.sort((F,xt)=>F.start-xt.start);let St=0;for(let F=1;F<Mt.length;F++){let xt=Mt[St],ht=Mt[F],Tt=xt.start+xt.count,bt=Ft(ht.start,x.width,4),yt=Ft(xt.start,x.width,4);ht.start<=Tt+1&&bt===yt&&Ft(ht.start+ht.count-1,x.width,4)===bt?xt.count=Math.max(xt.count,ht.start+ht.count-xt.start):(++St,Mt[St]=ht)}Mt.length=St+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),it=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let F=0,xt=Mt.length;F<xt;F++){let ht=Mt[F],Tt=Math.floor(ht.start/4),bt=Math.ceil(ht.count/4),yt=Tt%x.width,Ht=Math.floor(Tt/x.width),ee=bt,wt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,yt,Ht,ee,wt,tt,pt,x.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,it)}}function te(C,x,tt){let pt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(pt=i.TEXTURE_3D);let ut=Bt(C,x),Mt=x.source;e.bindTexture(pt,C.__webglTexture,i.TEXTURE0+tt);let St=n.get(Mt);if(Mt.version!==St.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+tt),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let wt=oe.getPrimaries(oe.workingColorSpace),Wt=x.colorSpace===ri?null:oe.getPrimaries(x.colorSpace),Qt=x.colorSpace===ri||wt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let mt=b(x.image,!1,s.maxTextureSize);mt=X(x,mt);let it=r.convert(x.format,x.colorSpace),F=r.convert(x.type),xt=D(x.internalFormat,it,F,x.normalized,x.colorSpace,x.isVideoTexture);Ct(pt,x);let ht,Tt=x.mipmaps,bt=x.isVideoTexture!==!0,yt=St.__version===void 0||ut===!0,Ht=Mt.dataReady,ee=E(x,mt);if(x.isDepthTexture)xt=_(x.format===si,x.type),yt&&(bt?e.texStorage2D(i.TEXTURE_2D,1,xt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,xt,mt.width,mt.height,0,it,F,null));else if(x.isDataTexture)if(Tt.length>0){bt&&yt&&e.texStorage2D(i.TEXTURE_2D,ee,xt,Tt[0].width,Tt[0].height);for(let wt=0,Wt=Tt.length;wt<Wt;wt++)ht=Tt[wt],bt?Ht&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,ht.width,ht.height,it,F,ht.data):e.texImage2D(i.TEXTURE_2D,wt,xt,ht.width,ht.height,0,it,F,ht.data);x.generateMipmaps=!1}else bt?(yt&&e.texStorage2D(i.TEXTURE_2D,ee,xt,mt.width,mt.height),Ht&&ce(x,mt,it,F)):e.texImage2D(i.TEXTURE_2D,0,xt,mt.width,mt.height,0,it,F,mt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){bt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,xt,Tt[0].width,Tt[0].height,mt.depth);for(let wt=0,Wt=Tt.length;wt<Wt;wt++)if(ht=Tt[wt],x.format!==rn)if(it!==null)if(bt){if(Ht)if(x.layerUpdates.size>0){let Qt=lc(ht.width,ht.height,x.format,x.type);for(let Pt of x.layerUpdates){let ge=ht.data.subarray(Pt*Qt/ht.data.BYTES_PER_ELEMENT,(Pt+1)*Qt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,Pt,ht.width,ht.height,1,it,ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,ht.width,ht.height,mt.depth,it,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,xt,ht.width,ht.height,mt.depth,0,ht.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,ht.width,ht.height,mt.depth,it,F,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,xt,ht.width,ht.height,mt.depth,0,it,F,ht.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{bt&&yt&&e.texStorage2D(i.TEXTURE_2D,ee,xt,Tt[0].width,Tt[0].height);for(let wt=0,Wt=Tt.length;wt<Wt;wt++)ht=Tt[wt],x.format!==rn?it!==null?bt?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,ht.width,ht.height,it,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,xt,ht.width,ht.height,0,ht.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Ht&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,ht.width,ht.height,it,F,ht.data):e.texImage2D(i.TEXTURE_2D,wt,xt,ht.width,ht.height,0,it,F,ht.data)}else if(x.isDataArrayTexture)if(bt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,xt,mt.width,mt.height,mt.depth),Ht)if(x.layerUpdates.size>0){let wt=lc(mt.width,mt.height,x.format,x.type);for(let Wt of x.layerUpdates){let Qt=mt.data.subarray(Wt*wt/mt.data.BYTES_PER_ELEMENT,(Wt+1)*wt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,mt.width,mt.height,1,it,F,Qt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,it,F,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,mt.width,mt.height,mt.depth,0,it,F,mt.data);else if(x.isData3DTexture)bt?(yt&&e.texStorage3D(i.TEXTURE_3D,ee,xt,mt.width,mt.height,mt.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,it,F,mt.data)):e.texImage3D(i.TEXTURE_3D,0,xt,mt.width,mt.height,mt.depth,0,it,F,mt.data);else if(x.isFramebufferTexture){if(yt)if(bt)e.texStorage2D(i.TEXTURE_2D,ee,xt,mt.width,mt.height);else{let wt=mt.width,Wt=mt.height;for(let Qt=0;Qt<ee;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,xt,wt,Wt,0,it,F,null),wt>>=1,Wt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let wt=i.canvas;if(wt.hasAttribute("layoutsubtree")||wt.setAttribute("layoutsubtree","true"),mt.parentNode!==wt){wt.appendChild(mt),o.add(x),wt.onpaint=Wt=>{let Qt=Wt.changedElements;for(let Pt of o)Qt.includes(Pt.image)&&(Pt.needsUpdate=!0)},wt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,mt);else{let Qt=i.RGBA,Pt=i.RGBA,ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qt,Pt,ge,mt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(bt&&yt){let wt=at(Tt[0]);e.texStorage2D(i.TEXTURE_2D,ee,xt,wt.width,wt.height)}for(let wt=0,Wt=Tt.length;wt<Wt;wt++)ht=Tt[wt],bt?Ht&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,it,F,ht):e.texImage2D(i.TEXTURE_2D,wt,xt,it,F,ht);x.generateMipmaps=!1}else if(bt){if(yt){let wt=at(mt);e.texStorage2D(i.TEXTURE_2D,ee,xt,wt.width,wt.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it,F,mt)}else e.texImage2D(i.TEXTURE_2D,0,xt,it,F,mt);I(x)&&x.mipmapsAutoUpdate===!0&&w(pt),St.__version=Mt.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function Vt(C,x,tt){if(x.image.length!==6)return;let pt=Bt(C,x),ut=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+tt);let Mt=n.get(ut);if(ut.version!==Mt.__version||pt===!0){e.activeTexture(i.TEXTURE0+tt);let St=oe.getPrimaries(oe.workingColorSpace),dt=x.colorSpace===ri?null:oe.getPrimaries(x.colorSpace),mt=x.colorSpace===ri||St===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let it=x.isCompressedTexture||x.image[0].isCompressedTexture,F=x.image[0]&&x.image[0].isDataTexture,xt=[];for(let Pt=0;Pt<6;Pt++)!it&&!F?xt[Pt]=b(x.image[Pt],!0,s.maxCubemapSize):xt[Pt]=F?x.image[Pt].image:x.image[Pt],xt[Pt]=X(x,xt[Pt]);let ht=xt[0],Tt=r.convert(x.format,x.colorSpace),bt=r.convert(x.type),yt=D(x.internalFormat,Tt,bt,x.normalized,x.colorSpace),Ht=x.isVideoTexture!==!0,ee=Mt.__version===void 0||pt===!0,wt=ut.dataReady,Wt=E(x,ht);Ct(i.TEXTURE_CUBE_MAP,x);let Qt;if(x.isDepthTexture){if(yt=_(x.format===si,x.type),ee)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,ht.width,ht.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,yt,ht.width,ht.height,0,Tt,bt,null)}else if(it){Ht&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,yt,ht.width,ht.height);for(let Pt=0;Pt<6;Pt++){Qt=xt[Pt].mipmaps;for(let ge=0;ge<Qt.length;ge++){let Fe=Qt[ge];x.format!==rn?Tt!==null?Ht?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ge,0,0,Fe.width,Fe.height,Tt,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ge,yt,Fe.width,Fe.height,0,Fe.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ge,0,0,Fe.width,Fe.height,Tt,bt,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ge,yt,Fe.width,Fe.height,0,Tt,bt,Fe.data)}}}else{if(Qt=x.mipmaps,Ht&&ee){Qt.length>0&&Wt++;let Pt=at(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,yt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(F){Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,xt[Pt].width,xt[Pt].height,Tt,bt,xt[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,yt,xt[Pt].width,xt[Pt].height,0,Tt,bt,xt[Pt].data);for(let ge=0;ge<Qt.length;ge++){let li=Qt[ge].image[Pt].image;Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ge+1,0,0,li.width,li.height,Tt,bt,li.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ge+1,yt,li.width,li.height,0,Tt,bt,li.data)}}else{Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,Tt,bt,xt[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,yt,Tt,bt,xt[Pt]);for(let ge=0;ge<Qt.length;ge++){let Fe=Qt[ge];Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ge+1,0,0,Tt,bt,Fe.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ge+1,yt,Tt,bt,Fe.image[Pt])}}}I(x)&&x.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),Mt.__version=ut.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function Jt(C,x,tt,pt,ut,Mt){let St=r.convert(tt.format,tt.colorSpace),dt=r.convert(tt.type),mt=D(tt.internalFormat,St,dt,tt.normalized,tt.colorSpace),it=n.get(x),F=n.get(tt);if(F.__renderTarget=x,!it.__hasExternalTextures){let xt=Math.max(1,x.width>>Mt),ht=Math.max(1,x.height>>Mt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,Mt,mt,xt,ht,x.depth,0,St,dt,null):e.texImage2D(ut,Mt,mt,xt,ht,0,St,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Y(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,ut,F.__webglTexture,0,Q(x)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,ut,F.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(C,x,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,C),x.depthBuffer){let pt=x.depthTexture,ut=pt&&pt.isDepthTexture?pt.type:null,Mt=_(x.stencilBuffer,ut),St=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Y(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q(x),Mt,x.width,x.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q(x),Mt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,C)}else{let pt=x.textures;for(let ut=0;ut<pt.length;ut++){let Mt=pt[ut],St=r.convert(Mt.format,Mt.colorSpace),dt=r.convert(Mt.type),mt=D(Mt.internalFormat,St,dt,Mt.normalized,Mt.colorSpace);Y(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q(x),mt,x.width,x.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q(x),mt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,mt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function jt(C,x,tt){let pt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(x.depthTexture);ut.__renderTarget=x;let Mt=pt?x.depthTexture.image[0]:x.depthTexture.image;(!ut.__webglTexture||Mt.width!==x.width||Mt.height!==x.height)&&(Mt.width=x.width,Mt.height=x.height,x.depthTexture.needsUpdate=!0),pt?_t(x.depthTexture,0):st(x.depthTexture,0);let St=ut.__webglTexture,dt=Q(x),mt=pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+tt:i.TEXTURE_2D,it=x.depthTexture.format===si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===ti)Y(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,mt,St,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,it,mt,St,0);else if(x.depthTexture.format===si)Y(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,mt,St,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,it,mt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function g(C){let x=n.get(C),tt=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){let pt=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),pt){let ut=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,pt.removeEventListener("dispose",ut)};pt.addEventListener("dispose",ut),x.__depthDisposeCallback=ut}x.__boundDepthTexture=pt}if(C.depthTexture&&!x.__autoAllocateDepthBuffer)if(tt)for(let pt=0;pt<6;pt++)jt(x.__webglFramebuffer[pt],C,pt);else C.texture.mipmaps.length>0?jt(x.__webglFramebuffer[0],C,0):jt(x.__webglFramebuffer,C,0);else if(tt){x.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[pt]),x.__webglDepthbuffer[pt]===void 0)x.__webglDepthbuffer[pt]=i.createRenderbuffer(),me(x.__webglDepthbuffer[pt],C,!1);else{let ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=x.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),me(x.__webglDepthbuffer,C,!1);else{let ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(C,x,tt){let pt=n.get(C);x!==void 0&&Jt(pt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&g(C)}function K(C){let x=C.texture,tt=n.get(C),pt=n.get(x);C.addEventListener("dispose",V),W(C);let ut=C.textures,Mt=C.isWebGLCubeRenderTarget===!0,St=ut.length>1;if(St||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=x.version,a.memory.textures++),Mt){tt.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(x.mipmaps.length>0){tt.__webglFramebuffer[dt]=[];for(let mt=0;mt<x.mipmaps.length;mt++)tt.__webglFramebuffer[dt][mt]=i.createFramebuffer()}else tt.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(x.mipmaps.length>0){tt.__webglFramebuffer=[];for(let dt=0;dt<x.mipmaps.length;dt++)tt.__webglFramebuffer[dt]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(St)for(let dt=0,mt=ut.length;dt<mt;dt++){let it=n.get(ut[dt]);it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Y(C)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let dt=0;dt<ut.length;dt++){let mt=ut[dt];tt.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[dt]);let it=r.convert(mt.format,mt.colorSpace),F=r.convert(mt.type),xt=D(mt.internalFormat,it,F,mt.normalized,mt.colorSpace,C.isXRRenderTarget===!0),ht=Q(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,xt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,tt.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),me(tt.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,x);for(let dt=0;dt<6;dt++)if(x.mipmaps.length>0)for(let mt=0;mt<x.mipmaps.length;mt++)Jt(tt.__webglFramebuffer[dt][mt],C,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt);else Jt(tt.__webglFramebuffer[dt],C,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);I(x)?w(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(St){for(let dt=0,mt=ut.length;dt<mt;dt++){let it=ut[dt],F=n.get(it),xt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,F.__webglTexture),Ct(xt,it),Jt(tt.__webglFramebuffer,C,it,i.COLOR_ATTACHMENT0+dt,xt,0),I(it)&&w(xt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,pt.__webglTexture),Ct(dt,x),x.mipmaps.length>0)for(let mt=0;mt<x.mipmaps.length;mt++)Jt(tt.__webglFramebuffer[mt],C,x,i.COLOR_ATTACHMENT0,dt,mt);else Jt(tt.__webglFramebuffer,C,x,i.COLOR_ATTACHMENT0,dt,0);I(x)?w(dt):x.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&g(C)}function U(C){let x=C.textures;for(let tt=0,pt=x.length;tt<pt;tt++){let ut=x[tt];if(I(ut)&&ut.mipmapsAutoUpdate===!0){let Mt=L(C),St=n.get(ut).__webglTexture;e.bindTexture(Mt,St),w(Mt),e.unbindTexture()}}}let ft=[];function y(C){if(C.samples>0){if(Y(C)===!1){let x=C.textures,tt=C.width,pt=C.height,ut=i.COLOR_BUFFER_BIT,Mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(C),dt=x.length>1;if(dt)for(let it=0;it<x.length;it++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let it=0;it<x.length;it++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[it]);let F=n.get(x[it]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,tt,pt,0,0,tt,pt,ut,i.NEAREST),h===!0&&(ft.length=0,ft.push(i.COLOR_ATTACHMENT0+it),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ft.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let it=0;it<x.length;it++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,St.__webglColorRenderbuffer[it]);let F=n.get(x[it]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&h){let x=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Q(C){return Math.min(s.maxSamples,C.samples)}function Y(C){let x=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function R(C){let x=a.render.frame;f.get(C)!==x&&(f.set(C,x),C.update())}function X(C,x){let tt=C.colorSpace,pt=C.format,ut=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||tt!==Hi&&tt!==ri&&(oe.getTransfer(tt)===pe?(pt!==rn||ut!==gn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",tt)),x}function at(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=nt,this.getTextureUnits=P,this.setTextureUnits=z,this.setTexture2D=st,this.setTexture2DArray=j,this.setTexture3D=lt,this.setTextureCube=_t,this.rebindTextures=Z,this.setupRenderTarget=K,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=y,this.setupDepthRenderbuffer=g,this.setupFrameBufferTexture=Jt,this.useMultisampledRTT=Y,this.dispose=O}function Qg(i,t){function e(n,s=ri){let r,a=oe.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$l)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wl)return i.BYTE;if(n===Xl)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Yl)return i.ALPHA;if(n===Kl)return i.RGB;if(n===rn)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===si)return i.DEPTH_STENCIL;if(n===mr)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===bi)return i.RG;if(n===Za)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===gr||n===xr||n===_r||n===vr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Qa||n===to||n===eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===yr||n===oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===no||n===io)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ro)return r.COMPRESSED_R11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yr)return r.COMPRESSED_RG11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===vo||n===yo||n===Mo||n===So)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===co)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_o)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===wo||n===Ao)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bo)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eo||n===To||n===Mr||n===Ro)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ex=`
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

}`,Sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new rr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:tx,fragmentShader:ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new or(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bc=class extends Un{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,c=null,f=null,o=null,u=null,p=null,v=null,M=typeof XRWebGLBinding<"u",m=new Sc,d={},b=e.getContextAttributes(),I=null,w=null,L=[],D=[],_=new ue,E=null,W=null,H=new tn;H.viewport=new we;let G=new tn;G.viewport=new we;let V=[H,G],B=new Ba,S=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let st=L[k];return st===void 0&&(st=new vs,L[k]=st),st.getTargetRaySpace()},this.getControllerGrip=function(k){let st=L[k];return st===void 0&&(st=new vs,L[k]=st),st.getGripSpace()},this.getHand=function(k){let st=L[k];return st===void 0&&(st=new vs,L[k]=st),st.getHandSpace()};function $(k){let st=D.indexOf(k.inputSource);if(st===-1)return;let j=L[st];j!==void 0&&(j.update(k.inputSource,k.frame,c||a),j.dispatchEvent({type:k.type,data:k.inputSource}))}function A(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",N);for(let k=0;k<L.length;k++){let st=D[k];st!==null&&(D[k]=null,L[k].disconnect(st))}S=null,O=null,m.reset();for(let k in d)delete d[k];if(t.setRenderTarget(I),p=null,u=null,o=null,s=null,w=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),W!==null){let k=W.camera;k.fov=W.fov,k.zoom=W.zoom,k.updateProjectionMatrix(),W=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){l=k,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return o===null&&M&&(o=new XRWebGLBinding(s,e)),o},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",A),s.addEventListener("inputsourceschange",N),b.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,lt=null,_t=null;b.depth&&(_t=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=b.stencil?si:ti,lt=b.stencil?Yi:Cn);let At={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};o=this.getBinding(),u=o.createProjectionLayer(At),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new dn(u.textureWidth,u.textureHeight,{format:rn,type:gn,depthTexture:new ii(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new dn(p.framebufferWidth,p.framebufferHeight,{format:rn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await s.requestReferenceSpace(l),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(k){for(let st=0;st<k.removed.length;st++){let j=k.removed[st],lt=D.indexOf(j);lt>=0&&(D[lt]=null,L[lt].disconnect(j))}for(let st=0;st<k.added.length;st++){let j=k.added[st],lt=D.indexOf(j);if(lt===-1){for(let At=0;At<L.length;At++)if(At>=D.length){D.push(j),lt=At;break}else if(D[At]===null){D[At]=j,lt=At;break}if(lt===-1)break}let _t=L[lt];_t&&_t.connect(j)}}function q(k,st){st===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(st.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let st=k.near,j=k.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(j=m.depthFar)),B.near=G.near=H.near=st,B.far=G.far=H.far=j,(S!==B.near||O!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),S=B.near,O=B.far),B.layers.mask=k.layers.mask|6,H.layers.mask=B.layers.mask&-5,G.layers.mask=B.layers.mask&-3;let lt=k.parent,_t=B.cameras;q(B,lt);for(let At=0;At<_t.length;At++)q(_t[At],lt);B.projectionMatrix.copy(H.projectionMatrix),B.projectionMatrixInverse.copy(H.projectionMatrixInverse),W===null&&k.isPerspectiveCamera&&(W={camera:k,fov:k.fov,zoom:k.zoom}),nt(k,B,lt)};function nt(k,st,j){j===null?k.matrix.copy(st.matrixWorld):(k.matrix.copy(j.matrixWorld),k.matrix.invert(),k.matrix.multiply(st.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(st.projectionMatrix),k.projectionMatrixInverse.copy(st.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ma*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&p===null))return h},this.setFoveation=function(k){h=k,u!==null&&(u.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(k){return d[k]};let P=null;function z(k,st){if(f=st.getViewerPose(c||a),v=st,f!==null){let j=f.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let lt=!1;j.length!==B.cameras.length&&(B.cameras.length=0,lt=!0);for(let Et=0;Et<j.length;Et++){let Ct=j[Et],Bt=null;if(p!==null)Bt=p.getViewport(Ct);else{let ce=o.getViewSubImage(u,Ct);Bt=ce.viewport,Et===0&&(t.setRenderTargetTextures(w,ce.colorTexture,ce.depthStencilTexture),t.setRenderTarget(w))}let Ft=V[Et];Ft===void 0&&(Ft=new tn,Ft.layers.enable(Et),Ft.viewport=new we,V[Et]=Ft),Ft.matrix.fromArray(Ct.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Ct.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Et===0&&(B.matrix.copy(Ft.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),lt===!0&&B.cameras.push(Ft)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){o=n.getBinding();let Et=o.getDepthInformation(j[0]);Et&&Et.isValid&&Et.texture&&m.init(Et,s.renderState)}if(_t&&_t.includes("camera-access")&&M){t.state.unbindTexture(),o=n.getBinding();for(let Et=0;Et<j.length;Et++){let Ct=j[Et].camera;if(Ct){let Bt=d[Ct];Bt||(Bt=new rr,d[Ct]=Bt);let Ft=o.getCameraImage(Ct);Bt.sourceTexture=Ft}}}}for(let j=0;j<L.length;j++){let lt=D[j],_t=L[j];lt!==null&&_t!==void 0&&_t.update(lt,st,c||a)}P&&P(k,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),v=null}let J=new Hu;J.setAnimationLoop(z),this.setAnimationLoop=function(k){P=k},this.dispose=function(){}}},nx=new Re,Ju=new Yt;Ju.set(-1,0,0,0,1,0,0,0,1);function ix(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,rc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,I,w){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),o(m,d)):d.isMeshPhongMaterial?(r(m,d),f(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,w)):d.isMeshMatcapMaterial?(r(m,d),v(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),M(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&l(m,d)):d.isPointsMaterial?h(m,d,b,I):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ve&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ve&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=t.get(d),I=b.envMap,w=b.envMapRotation;I&&(m.envMap.value=I,m.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(w)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ju),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function l(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function h(m,d,b,I){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=I*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function o(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ve&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function M(m,d){let b=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sx(i,t,e,n){let s={},r={};function a(b,I){let w=I.program;n.uniformBlockBinding(b,w,s[b.id])}function l(b,I){let w=s[b.id];w===void 0&&(v(b),w=h(b),s[b.id]=w,b.addEventListener("dispose",m));let L=I.program;n.updateUBOMapping(b,L);let D=t.render.frame;r[b.id]!==D&&(c(b),r[b.id]=D)}function h(b){let I=i.createBuffer(),w=b.__size,L=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,w,L),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(b){let I=s[b.id],w=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let D=0,_=w.length;D<_;D++){let E=w[D];if(Array.isArray(E))for(let W=0,H=E.length;W<H;W++)f(E[W],D,W,L);else f(E,D,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,I,w,L){if(u(b,I,w,L)===!0){let D=b.__offset,_=b.value;if(Array.isArray(_)){let E=0;for(let W=0;W<_.length;W++){let H=_[W],G=M(H,!0);o(H,b.__data,E),E+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else o(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,b.__data)}}function o(b,I,w){typeof b=="number"||typeof b=="boolean"?I[w]=b:b.isMatrix3?(I[w]=b.elements[0],I[w+1]=b.elements[1],I[w+2]=b.elements[2],I[w+3]=0,I[w+4]=b.elements[3],I[w+5]=b.elements[4],I[w+6]=b.elements[5],I[w+7]=0,I[w+8]=b.elements[6],I[w+9]=b.elements[7],I[w+10]=b.elements[8],I[w+11]=0):ArrayBuffer.isView(b)?I.set(b.subarray(0,I.length-w),w):b.toArray(I,w)}function u(b,I,w,L){let D=b.value,_=I+"_"+w;if(Array.isArray(D)){L[_]===void 0&&(L[_]=[]);let E=L[_],W=!1;for(let H=0;H<D.length;H++)p(D[H],E,H)===!0&&(W=!0);return W}return p(D,L,_)}function p(b,I,w){if(I[w]===void 0)return typeof b=="number"||typeof b=="boolean"?I[w]=b:ArrayBuffer.isView(b)?I[w]=b.slice():I[w]=b.clone(),!0;{let L=I[w];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return I[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(L.equals(b)===!1)return L.copy(b),!0}}return!1}function v(b){let I=b.uniforms,w=0,L=16;for(let _=0,E=I.length;_<E;_++){let W=Array.isArray(I[_])?I[_]:[I[_]];for(let H=0,G=W.length;H<G;H++){let V=W[H],B=Array.isArray(V.value)?V.value:[V.value],S=Array.isArray(I[_])||Array.isArray(V.value),O=w;for(let A=0,N=B.length;A<N;A++){let q=B[A],nt=M(q,S),P=w%L,z=P%nt.boundary,J=P+z;w+=z,J!==0&&L-J<nt.storage&&(w+=L-J),A===0&&(O=w),w+=nt.storage}let $=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new $((w-O)/Float32Array.BYTES_PER_ELEMENT),V.__offset=O}}let D=w%L;return D>0&&(w+=L-D),b.__size=w,b.__cache={},this}function M(b,I){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",b),I===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(b){let I=b.target;I.removeEventListener("dispose",m),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:l,dispose:d}}var rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kn=null;function ax(){return kn===null&&(kn=new ei(rx,16,16,bi,In),kn.name="DFG_LUT",kn.minFilter=Be,kn.magFilter=Be,kn.wrapS=Nn,kn.wrapT=Nn,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}var Lo=class{constructor(t={}){let{canvas:e=uu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:o=!1,reversedDepthBuffer:u=!1,outputBufferType:p=gn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let M=p,m=new Set([Ja,Za,Ka]),d=new Set([gn,Cn,Ts,Yi,$a,Ya]),b=new Uint32Array(4),I=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},L=null,D=null,_=[],E=[],W=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let H=this,G=!1,V=null,B=null,S=null,O=null;this._outputColorSpace=Qe;let $=0,A=0,N=null,q=-1,nt=null,P=new we,z=new we,J=null,k=new ne(0),st=0,j=e.width,lt=e.height,_t=1,At=null,vt=null,Et=new we(0,0,j,lt),Ct=new we(0,0,j,lt),Bt=!1,Ft=new Vi,ce=new Aa,te=!1,Vt=!1,Jt=new Re,me=new ct,jt=new we,g={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function K(){return N===null?_t:1}let U=n;function ft(T,et){return e.getContext(T,et)}let y,Q,Y,R,X,at,C,x,tt,pt,ut,Mt,St,dt,mt,it,F,xt,ht,Tt,bt,yt,Ht;try{let T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:o};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),U===null){let et="webgl2";if(U=ft(et,T),U===null)throw ft(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(T){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),$t("WebGLRenderer: "+T.message),T}function ee(){y=new x0(U),y.init(),bt=new Qg(U,y),Q=new a0(U,y,t,bt),Y=new Jg(U,y),Q.reversedDepthBuffer&&u&&Y.buffers.depth.setReversed(!0),B=U.createFramebuffer(),S=U.createFramebuffer(),O=U.createFramebuffer(),R=new y0(U),X=new Og,at=new jg(U,y,Y,X,Q,bt,R),C=new g0(H),x=new Sd(U),yt=new s0(U,x),tt=new _0(U,x,R,yt),pt=new S0(U,tt,x,yt,R),xt=new M0(U,Q,at),mt=new o0(X),ut=new Fg(H,C,y,Q,yt,mt),Mt=new ix(H,X),St=new kg,dt=new Xg(y),F=new i0(H,C,Y,pt,v,h),it=new Zg(H,pt,Q),Ht=new sx(U,R,Q,Y),ht=new r0(U,y,R),Tt=new v0(U,y,R),R.programs=ut.programs,H.capabilities=Q,H.extensions=y,H.properties=X,H.renderLists=St,H.shadowMap=it,H.state=Y,H.info=R}M!==gn&&(W=new w0(M,e.width,e.height,l,s,r));let wt=new bc(H,U);this.xr=wt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=y.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=y.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(T){T!==void 0&&(_t=T,this.setSize(j,lt,!1))},this.getSize=function(T){return T.set(j,lt)},this.setSize=function(T,et,gt=!0){if(wt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}j=T,lt=et,e.width=Math.floor(T*_t),e.height=Math.floor(et*_t),gt===!0&&(e.style.width=T+"px",e.style.height=et+"px"),W!==null&&W.setSize(e.width,e.height),this.setViewport(0,0,T,et)},this.getDrawingBufferSize=function(T){return T.set(j*_t,lt*_t).floor()},this.setDrawingBufferSize=function(T,et,gt){j=T,lt=et,_t=gt,e.width=Math.floor(T*gt),e.height=Math.floor(et*gt),this.setViewport(0,0,T,et)},this.setEffects=function(T){if(M===gn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let et=0;et<T.length;et++)if(T[et].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(Et)},this.setViewport=function(T,et,gt,rt){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,et,gt,rt),Y.viewport(P.copy(Et).multiplyScalar(K()).round())},this.getScissor=function(T){return T.copy(Ct)},this.setScissor=function(T,et,gt,rt){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,et,gt,rt),Y.scissor(z.copy(Ct).multiplyScalar(K()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(T){Y.setScissorTest(Bt=T)},this.setOpaqueSort=function(T){At=T},this.setTransparentSort=function(T){vt=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,et=!0,gt=!0){let rt=0;if(T){let ot=!1;if(N!==null){let It=N.texture.format;ot=m.has(It)}if(ot){let It=N.texture.type,Ot=d.has(It),Rt=F.getClearColor(),Dt=F.getClearAlpha(),Gt=Rt.r,Zt=Rt.g,re=Rt.b;Ot?(b[0]=Gt,b[1]=Zt,b[2]=re,b[3]=Dt,U.clearBufferuiv(U.COLOR,0,b)):(I[0]=Gt,I[1]=Zt,I[2]=re,I[3]=Dt,U.clearBufferiv(U.COLOR,0,I))}else rt|=U.COLOR_BUFFER_BIT}et&&(rt|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(rt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&U.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),V=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),F.dispose(),St.dispose(),dt.dispose(),at.dispose(),X.dispose(),C.dispose(),pt.dispose(),tt.dispose(),yt.dispose(),Ht.dispose(),ut.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",th),wt.removeEventListener("sessionend",eh),Ni.stop()};function Wt(T){T.preventDefault(),ic("WebGLRenderer: Context Lost."),G=!0}function Qt(){ic("WebGLRenderer: Context Restored."),G=!1;let T=R.autoReset,et=it.enabled,gt=it.autoUpdate,rt=it.needsUpdate,ot=it.type;ee(),R.autoReset=T,it.enabled=et,it.autoUpdate=gt,it.needsUpdate=rt,it.type=ot}function Pt(T){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ge(T){let et=T.target;et.removeEventListener("dispose",ge),Fe(et)}function Fe(T){li(T),X.remove(T)}function li(T){let et=X.get(T).programs;et!==void 0&&(et.forEach(function(gt){ut.releaseProgram(gt)}),T.isShaderMaterial&&ut.releaseShaderCache(T))}this.renderBufferDirect=function(T,et,gt,rt,ot,It){et===null&&(et=g);let Ot=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Rt=Df(T,et,gt,rt,ot);Y.setMaterial(rt,Ot);let Dt=gt.index,Gt=1;if(rt.wireframe===!0){if(Dt=tt.getWireframeAttribute(gt),Dt===void 0)return;Gt=2}let Zt=gt.drawRange,re=gt.attributes.position,zt=Zt.start*Gt,ae=(Zt.start+Zt.count)*Gt;It!==null&&(zt=Math.max(zt,It.start*Gt),ae=Math.min(ae,(It.start+It.count)*Gt)),Dt!==null?(zt=Math.max(zt,0),ae=Math.min(ae,Dt.count)):re!=null&&(zt=Math.max(zt,0),ae=Math.min(ae,re.count));let Pe=ae-zt;if(Pe<0||Pe===1/0)return;yt.setup(ot,rt,Rt,gt,Dt);let _e,xe=ht;if(Dt!==null&&(_e=x.get(Dt),xe=Tt,xe.setIndex(_e)),ot.isMesh)rt.wireframe===!0?(Y.setLineWidth(rt.wireframeLinewidth*K()),xe.setMode(U.LINES)):xe.setMode(U.TRIANGLES);else if(ot.isLine){let qe=rt.linewidth;qe===void 0&&(qe=1),Y.setLineWidth(qe*K()),ot.isLineSegments?xe.setMode(U.LINES):ot.isLineLoop?xe.setMode(U.LINE_LOOP):xe.setMode(U.LINE_STRIP)}else ot.isPoints?xe.setMode(U.POINTS):ot.isSprite&&xe.setMode(U.TRIANGLES);if(ot.isBatchedMesh)if(y.get("WEBGL_multi_draw"))xe.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let qe=ot._multiDrawStarts,kt=ot._multiDrawCounts,je=ot._multiDrawCount,de=Dt?x.get(Dt).bytesPerElement:1,Ui=X.get(rt).currentProgram.getUniforms();for(let $e=0;$e<je;$e++)Ui.setValue(U,"_gl_DrawID",$e),xe.render(qe[$e]/de,kt[$e])}else if(ot.isInstancedMesh)xe.renderInstances(zt,Pe,ot.count);else if(gt.isInstancedBufferGeometry){let qe=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,kt=Math.min(gt.instanceCount,qe);xe.renderInstances(zt,Pe,kt)}else xe.render(zt,Pe)};function Qc(T,et,gt,rt){V!==null&&T.isNodeMaterial&&V.setObject(rt,T),te===!0&&mt.setState(T,gt,!1),T.transparent===!0&&T.side===sn&&T.forceSinglePass===!1?(T.side=Ve,T.needsUpdate=!0,Hs(T,et,rt),T.side=Mi,T.needsUpdate=!0,Hs(T,et,rt),T.side=sn):Hs(T,et,rt)}this.compile=function(T,et,gt=null){gt===null&&(gt=T),V!==null&&V.renderStart(T,et,gt),D=dt.get(gt),D.init(et),E.push(D),gt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(et.layers)&&(D.pushLight(ot),ot.castShadow&&D.pushShadow(ot))}),T!==gt&&T.traverseVisible(function(ot){ot.isLight&&ot.layers.test(et.layers)&&(D.pushLight(ot),ot.castShadow&&D.pushShadow(ot))}),D.setupLights(),V!==null&&V.updateLights(D.state.lightsArray),Vt=this.localClippingEnabled,te=mt.init(this.clippingPlanes,Vt),te===!0&&mt.setGlobalState(this.clippingPlanes,et),V!==null&&it.render(D.state.shadowsArray,gt,et);let rt=new Set;return T.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let It=ot.material;if(It)if(Array.isArray(It))for(let Ot=0;Ot<It.length;Ot++){let Rt=It[Ot];Qc(Rt,gt,et,ot),rt.add(Rt)}else Qc(It,gt,et,ot),rt.add(It)}),D=E.pop(),V!==null&&V.renderEnd(),rt},this.compileAsync=function(T,et,gt=null){let rt=this.compile(T,et,gt);return new Promise(ot=>{function It(){if(rt.forEach(function(Ot){let Dt=X.get(Ot).currentProgram;(Dt===void 0||Dt.isReady())&&rt.delete(Ot)}),rt.size===0){ot(T);return}setTimeout(It,10)}y.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let nl=null;function Pf(T){nl&&nl(T)}function th(){Ni.stop()}function eh(){Ni.start()}let Ni=new Hu;Ni.setAnimationLoop(Pf),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(T){nl=T,wt.setAnimationLoop(T),T===null?Ni.stop():Ni.start()},wt.addEventListener("sessionstart",th),wt.addEventListener("sessionend",eh),this.render=function(T,et){if(et!==void 0&&et.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;V!==null&&V.renderStart(T,et);let gt=wt.enabled===!0&&wt.isPresenting===!0,rt=W!==null&&(N===null||gt)&&W.begin(H,N);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(et),et=wt.getCamera()),T.isScene===!0&&T.onBeforeRender(H,T,et,N),D=dt.get(T,E.length),D.init(et),D.state.textureUnits=at.getTextureUnits(),E.push(D),Jt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?ce.setFromArrayCamera(et):Ft.setFromProjectionMatrix(Jt,vn,et.reversedDepth),Vt=this.localClippingEnabled,te=mt.init(this.clippingPlanes,Vt),L=St.get(T,_.length),L.init(),_.push(L),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let Ot=H.xr.getDepthSensingMesh();Ot!==null&&il(Ot,et,-1/0,H.sortObjects)}il(T,et,0,H.sortObjects),L.finish(),V!==null&&V.updateLights(D.state.lightsArray),H.sortObjects===!0&&L.sort(At,vt),Z=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,Z&&F.addToRenderList(L,T),this.info.autoReset===!0&&this.info.reset(),te===!0&&mt.beginShadows();let ot=D.state.shadowsArray;if(it.render(ot,T,et),te===!0&&mt.endShadows(),(rt&&W.hasRenderPass())===!1){let Ot=L.opaque,Rt=L.transmissive;if(D.setupLights(),et.isArrayCamera){let Dt=et.cameras;if(Rt.length>0)for(let Gt=0,Zt=Dt.length;Gt<Zt;Gt++){let re=Dt[Gt];ih(Ot,Rt,T,re)}Z&&F.render(T);for(let Gt=0,Zt=Dt.length;Gt<Zt;Gt++){let re=Dt[Gt];nh(L,T,re,re.viewport)}}else Rt.length>0&&ih(Ot,Rt,T,et),Z&&F.render(T),nh(L,T,et)}N!==null&&A===0&&(at.updateMultisampleRenderTarget(N),at.updateRenderTargetMipmap(N)),rt&&W.end(H),T.isScene===!0&&T.onAfterRender(H,T,et),yt.resetDefaultState(),q=-1,nt=null,E.pop(),E.length>0?(D=E[E.length-1],at.setTextureUnits(D.state.textureUnits),te===!0&&mt.setGlobalState(H.clippingPlanes,D.state.camera)):D=null,_.pop(),_.length>0?L=_[_.length-1]:L=null,V!==null&&V.renderEnd()};function il(T,et,gt,rt){if(T.visible===!1)return;if(T.layers.test(et.layers)){if(T.isGroup)gt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(et);else if(T.isLight)D.pushLight(T),T.castShadow&&D.pushShadow(T);else if(T.isSprite){let Ot=et.isArrayCamera?ce:Ft;if(!T.frustumCulled||T.intersectsFrustum(Ot)){rt&&jt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Jt);let Rt=pt.update(T),Dt=T.material;Dt.visible&&L.push(T,Rt,Dt,gt,jt.z,null,et)}}else if(T.isMesh||T.isLine||T.isPoints){let Ot=et.isArrayCamera?ce:Ft;if(!T.frustumCulled||T.intersectsFrustum(Ot)){let Rt=pt.update(T),Dt=T.material;if(rt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),jt.copy(T.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),jt.copy(Rt.boundingSphere.center)),jt.applyMatrix4(T.matrixWorld).applyMatrix4(Jt)),Array.isArray(Dt)){let Gt=Rt.groups;for(let Zt=0,re=Gt.length;Zt<re;Zt++){let zt=Gt[Zt],ae=Dt[zt.materialIndex];ae&&ae.visible&&L.push(T,Rt,ae,gt,jt.z,zt,et)}}else Dt.visible&&L.push(T,Rt,Dt,gt,jt.z,null,et)}}}let It=T.children;for(let Ot=0,Rt=It.length;Ot<Rt;Ot++)il(It[Ot],et,gt,rt)}function nh(T,et,gt,rt){let{opaque:ot,transmissive:It,transparent:Ot}=T;D.setupLightsView(gt),te===!0&&mt.setGlobalState(H.clippingPlanes,gt),rt&&Y.viewport(P.copy(rt)),ot.length>0&&Gr(ot,et,gt),It.length>0&&Gr(It,et,gt),Ot.length>0&&Gr(Ot,et,gt),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function ih(T,et,gt,rt){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[rt.id]===void 0){let zt=y.has("EXT_color_buffer_half_float")||y.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[rt.id]=new dn(1,1,{generateMipmaps:!0,type:zt?In:gn,minFilter:mn,samples:Math.max(4,Q.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let It=D.state.transmissionRenderTarget[rt.id],Ot=rt.viewport||P;It.setSize(Ot.z*H.transmissionResolutionScale,Ot.w*H.transmissionResolutionScale);let Rt=H.getRenderTarget(),Dt=H.getActiveCubeFace(),Gt=H.getActiveMipmapLevel();H.setRenderTarget(It),H.getClearColor(k),st=H.getClearAlpha(),st<1&&H.setClearColor(16777215,.5),H.clear(),Z&&F.render(gt);let Zt=H.toneMapping;H.toneMapping=zn;let re=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),D.setupLightsView(rt),te===!0&&mt.setGlobalState(H.clippingPlanes,rt),Gr(T,gt,rt),at.updateMultisampleRenderTarget(It),at.updateRenderTargetMipmap(It),y.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ae=0,Pe=et.length;ae<Pe;ae++){let _e=et[ae],{object:xe,geometry:qe,material:kt,group:je}=_e;if(kt.side===sn&&xe.layers.test(rt.layers)){let de=kt.side;kt.side=Ve,kt.needsUpdate=!0,sh(xe,gt,rt,qe,kt,je),kt.side=de,kt.needsUpdate=!0,zt=!0}}zt===!0&&(at.updateMultisampleRenderTarget(It),at.updateRenderTargetMipmap(It))}H.setRenderTarget(Rt,Dt,Gt),H.setClearColor(k,st),re!==void 0&&(rt.viewport=re),H.toneMapping=Zt}function Gr(T,et,gt){let rt=et.isScene===!0?et.overrideMaterial:null;for(let ot=0,It=T.length;ot<It;ot++){let Ot=T[ot],{object:Rt,geometry:Dt,group:Gt}=Ot,Zt=Ot.material;Zt.allowOverride===!0&&rt!==null&&(Zt=rt),Rt.layers.test(gt.layers)&&sh(Rt,et,gt,Dt,Zt,Gt)}}function sh(T,et,gt,rt,ot,It){V!==null&&ot.isNodeMaterial&&V.setObject(T,ot),T.onBeforeRender(H,et,gt,rt,ot,It),T.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ot.onBeforeRender(H,et,gt,rt,T,It),ot.transparent===!0&&ot.side===sn&&ot.forceSinglePass===!1?(ot.side=Ve,ot.needsUpdate=!0,H.renderBufferDirect(gt,et,rt,ot,T,It),ot.side=Mi,ot.needsUpdate=!0,H.renderBufferDirect(gt,et,rt,ot,T,It),ot.side=sn):H.renderBufferDirect(gt,et,rt,ot,T,It),T.onAfterRender(H,et,gt,rt,ot,It)}function rh(T){let et=0;for(let gt of T)gt.texture!==null&&et++;return et}function Hs(T,et,gt){et.isScene!==!0&&(et=g);let rt=X.get(T),ot=D.state.lights,It=D.state.shadowsArray,Ot=ot.state.version,Rt=ut.getParameters(T,ot.state,It,et,gt,D.state.lightProbeGridArray),Dt=ut.getProgramCacheKey(Rt),Gt=rt.programs;rt.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?et.environment:null,rt.fog=et.fog;let Zt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;rt.envMap=C.get(T.envMap||rt.environment,Zt),rt.envMapRotation=rt.environment!==null&&T.envMap===null?et.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",ge),Gt=new Map,rt.programs=Gt,rt.programVariants=new Map);let re=Gt.get(Dt);if(re!==void 0){if(rt.currentProgram===re&&rt.lightsStateVersion===Ot)return oh(T,Rt),re}else Rt.uniforms=ut.getUniforms(T),V!==null&&T.isNodeMaterial&&V.build(T,gt,Rt),T.onBeforeCompile(Rt,H),re=ut.acquireProgram(Rt,Dt),Gt.set(Dt,re),rt.uniforms=Rt.uniforms;let zt=rt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=mt.uniform),oh(T,Rt),rt.needsLights=Uf(T),rt.lightsStateVersion=Ot,rt.needsLights&&(zt.ambientLightColor.value=ot.state.ambient,zt.lightProbe.value=ot.state.probe,zt.sunLights.value=ot.state.sun,zt.sunLightShadows.value=ot.state.sunShadow,zt.directionalLights.value=ot.state.directional,zt.directionalLightShadows.value=ot.state.directionalShadow,zt.spotLights.value=ot.state.spot,zt.spotLightShadows.value=ot.state.spotShadow,zt.rectAreaLights.value=ot.state.rectArea,zt.ltc_1.value=ot.state.rectAreaLTC1,zt.ltc_2.value=ot.state.rectAreaLTC2,zt.pointLights.value=ot.state.point,zt.pointLightShadows.value=ot.state.pointShadow,zt.hemisphereLights.value=ot.state.hemi,zt.sunShadowMatrix.value=ot.state.sunShadowMatrix,zt.sunShadowCascade.value=ot.state.sunShadowCascade,zt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,zt.spotLightMatrix.value=ot.state.spotLightMatrix,zt.spotLightMap.value=ot.state.spotLightMap,zt.pointShadowMatrix.value=ot.state.pointShadowMatrix),rt.numLightProbeGrids=rh(D.state.lightProbeGridArray),rt.currentProgram=re,rt.uniformsList=null,re}function Lf(T,et,gt,rt,ot){let It=X.get(T),Ot=It.currentProgram.id+","+rt+","+ot,Rt=It.programVariants.get(Ot);return Rt===void 0?(Rt=Hs(T,et,gt),It.programVariants.set(Ot,Rt)):(It.currentProgram=Rt,It.uniformsList=null,It.outputColorSpace=rt,It.toneMapping=ot),Rt}function ah(T){if(T.uniformsList===null){let et=T.currentProgram.getUniforms();T.uniformsList=Rs.seqWithValue(et.seq,T.uniforms)}return T.uniformsList}function oh(T,et){let gt=X.get(T);gt.outputColorSpace=et.outputColorSpace,gt.batching=et.batching,gt.batchingColor=et.batchingColor,gt.instancing=et.instancing,gt.instancingColor=et.instancingColor,gt.instancingMorph=et.instancingMorph,gt.skinning=et.skinning,gt.morphTargets=et.morphTargets,gt.morphNormals=et.morphNormals,gt.morphColors=et.morphColors,gt.morphTargetsCount=et.morphTargetsCount,gt.numClippingPlanes=et.numClippingPlanes,gt.numIntersection=et.numClipIntersection,gt.vertexAlphas=et.vertexAlphas,gt.vertexTangents=et.vertexTangents,gt.toneMapping=et.toneMapping}function Df(T,et,gt,rt,ot){et.isScene!==!0&&(et=g),at.resetTextureUnits();let It=et.fog,Ot=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?et.environment:null,Rt=N===null?H.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:oe.workingColorSpace,Dt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,Gt=C.get(rt.envMap||Ot,Dt),Zt=rt.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,re=!!gt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),zt=!!gt.morphAttributes.position,ae=!!gt.morphAttributes.normal,Pe=!!gt.morphAttributes.color,_e=zn;rt.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(_e=H.toneMapping);let xe=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,qe=xe!==void 0?xe.length:0,kt=X.get(rt),je=D.state.lights;if(te===!0&&(Vt===!0||T!==nt)){let Te=T===nt&&rt.id===q;mt.setState(rt,T,Te)}let de=!1,Ui=!1;rt.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==je.state.version||ot.isBatchedMesh&&kt.batching===!1||!ot.isBatchedMesh&&kt.batching===!0||ot.isBatchedMesh&&kt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&kt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&kt.instancing===!1||!ot.isInstancedMesh&&kt.instancing===!0||ot.isSkinnedMesh&&kt.skinning===!1||!ot.isSkinnedMesh&&kt.skinning===!0||ot.isInstancedMesh&&kt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&kt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&kt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&kt.instancingMorph===!1&&ot.morphTexture!==null||kt.envMap!==Gt||rt.fog===!0&&kt.fog!==It||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==mt.numPlanes||kt.numIntersection!==mt.numIntersection)||kt.vertexAlphas!==Zt||kt.vertexTangents!==re||kt.morphTargets!==zt||kt.morphNormals!==ae||kt.morphColors!==Pe||kt.morphTargetsCount!==qe||kt.numLightProbeGrids!==rh(D.state.lightProbeGridArray)?de=!0:(kt.outputColorSpace!==Rt||kt.toneMapping!==_e)&&(Ui=!0):(de=!0,kt.__version=rt.version);let $e=kt.currentProgram;(de===!0||Ui===!0)&&($e=Ui===!0?Lf(rt,et,ot,Rt,_e):Hs(rt,et,ot),V&&rt.isNodeMaterial&&V.onUpdateProgram(rt,$e,kt));let Vr=!1,ci=!1,Fi=!1,he=$e.getUniforms(),He=kt.uniforms;if(Y.useProgram($e.program)&&(Vr=!0,ci=!0,Fi=!0),rt.id!==q&&(q=rt.id,ci=!0),Vr||nt!==T){Y.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),he.setValue(U,"projectionMatrix",T.projectionMatrix),he.setValue(U,"viewMatrix",T.matrixWorldInverse);let Oe=he.map.cameraPosition;Oe!==void 0&&Oe.setValue(U,me.setFromMatrixPosition(T.matrixWorld)),Q.logarithmicDepthBuffer&&he.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&he.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),nt!==T&&(nt=T,ci=!0,Fi=!0)}if(kt.needsLights&&(je.state.sunShadowMap.length>0&&he.setValue(U,"sunShadowMap",je.state.sunShadowMap,at),je.state.directionalShadowMap.length>0&&he.setValue(U,"directionalShadowMap",je.state.directionalShadowMap,at),je.state.spotShadowMap.length>0&&he.setValue(U,"spotShadowMap",je.state.spotShadowMap,at),je.state.pointShadowMap.length>0&&he.setValue(U,"pointShadowMap",je.state.pointShadowMap,at)),ot.isSkinnedMesh){he.setOptional(U,ot,"bindMatrix"),he.setOptional(U,ot,"bindMatrixInverse");let Te=ot.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),he.setValue(U,"boneTexture",Te.boneTexture,at))}ot.isBatchedMesh&&(he.setOptional(U,ot,"batchingTexture"),he.setValue(U,"batchingTexture",ot._matricesTexture,at),he.setOptional(U,ot,"batchingIdTexture"),he.setValue(U,"batchingIdTexture",ot._indirectTexture,at),he.setOptional(U,ot,"batchingColorTexture"),ot._colorsTexture!==null&&he.setValue(U,"batchingColorTexture",ot._colorsTexture,at));let wn=gt.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&xt.update(ot,gt,$e),(ci||kt.receiveShadow!==ot.receiveShadow)&&(kt.receiveShadow=ot.receiveShadow,he.setValue(U,"receiveShadow",ot.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&et.environment!==null&&(He.envMapIntensity.value=et.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=ax()),ci){if(he.setValue(U,"toneMappingExposure",H.toneMappingExposure),kt.needsLights&&Nf(He,Fi),It&&rt.fog===!0&&Mt.refreshFogUniforms(He,It),Mt.refreshMaterialUniforms(He,rt,_t,lt,D.state.transmissionRenderTarget[T.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Te=w,Oe=0;for(let $n of D.state.lightProbeGridArray)$n.texture!==null&&(Te.textures[Oe]=$n.texture,Te.min[Oe]=$n.boundingBox.min,Te.max[Oe]=$n.boundingBox.max,Te.resolution[Oe]=$n.resolution,Oe++);for(let $n in Te)Te[$n].length=Oe;He.probesSH.value=Te.textures,He.probesMin.value=Te.min,He.probesMax.value=Te.max,He.probesResolution.value=Te.resolution}Rs.upload(U,ah(kt),He,at)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Rs.upload(U,ah(kt),He,at),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&he.setValue(U,"center",ot.center),he.setValue(U,"modelViewMatrix",ot.modelViewMatrix),he.setValue(U,"normalMatrix",ot.normalMatrix),he.setValue(U,"modelMatrix",ot.matrixWorld),rt.uniformsGroups!==void 0){let Te=rt.uniformsGroups;for(let Oe=0,$n=Te.length;Oe<$n;Oe++){let ch=Te[Oe];Ht.update(ch,$e),Ht.bind(ch,$e)}}return $e}function Nf(T,et){T.ambientLightColor.needsUpdate=et,T.lightProbe.needsUpdate=et,T.sunLights.needsUpdate=et,T.sunLightShadows.needsUpdate=et,T.directionalLights.needsUpdate=et,T.directionalLightShadows.needsUpdate=et,T.pointLights.needsUpdate=et,T.pointLightShadows.needsUpdate=et,T.spotLights.needsUpdate=et,T.spotLightShadows.needsUpdate=et,T.rectAreaLights.needsUpdate=et,T.hemisphereLights.needsUpdate=et}function Uf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,et,gt){let rt=X.get(T);rt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),X.get(T.texture).__webglTexture=et,X.get(T.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:gt,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,et){let gt=X.get(T);gt.__webglFramebuffer=et,gt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(T,et=0,gt=0){N=T,$=et,A=gt;let rt=null,ot=!1,It=!1;if(T){let Rt=X.get(T);if(Rt.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(U.FRAMEBUFFER,Rt.__webglFramebuffer),P.copy(T.viewport),z.copy(T.scissor),J=T.scissorTest,Y.viewport(P),Y.scissor(z),Y.setScissorTest(J),q=-1;return}else if(Rt.__webglFramebuffer===void 0)at.setupRenderTarget(T);else if(Rt.__hasExternalTextures)at.rebindTextures(T,X.get(T.texture).__webglTexture,X.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Zt=T.depthTexture;if(Rt.__boundDepthTexture!==Zt){if(Zt!==null&&X.has(Zt)&&(T.width!==Zt.image.width||T.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(It=!0);let Gt=X.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[et])?rt=Gt[et][gt]:rt=Gt[et],ot=!0):T.samples>0&&at.useMultisampledRTT(T)===!1?rt=X.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?rt=Gt[gt]:rt=Gt,P.copy(T.viewport),z.copy(T.scissor),J=T.scissorTest}else P.copy(Et).multiplyScalar(_t).floor(),z.copy(Ct).multiplyScalar(_t).floor(),J=Bt;if(gt!==0&&(rt=B),Y.bindFramebuffer(U.FRAMEBUFFER,rt)&&Y.drawBuffers(T,rt),Y.viewport(P),Y.scissor(z),Y.setScissorTest(J),ot){let Rt=X.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt.__webglTexture,gt)}else if(It){let Rt=et;for(let Dt=0;Dt<T.textures.length;Dt++){let Gt=X.get(T.textures[Dt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Dt,Gt.__webglTexture,gt,Rt)}}else if(T!==null&&gt!==0){let Rt=X.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rt.__webglTexture,gt)}q=-1};function lh(T){let et=X.get(T);return(et.__readFormat!==T.format||et.__readType!==T.type)&&(et.__readFormat=T.format,et.__readType=T.type,et.__formatReadable=Q.textureFormatReadable(T.format),et.__typeReadable=Q.textureTypeReadable(T.type)),et}this.readRenderTargetPixels=function(T,et,gt,rt,ot,It,Ot,Rt=0){if(!(T&&T.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=X.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Dt=Dt[Ot],Array.isArray(Dt)&&(Dt=Dt[0])),Dt){Y.bindFramebuffer(U.FRAMEBUFFER,Dt);try{let Gt=T.textures[Rt],Zt=Gt.format,re=Gt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Rt);let zt=lh(Gt);if(zt.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=T.width-rt&&gt>=0&&gt<=T.height-ot&&U.readPixels(et,gt,rt,ot,bt.convert(Zt),bt.convert(re),It)}finally{let Gt=N!==null?X.get(N).__webglFramebuffer:null;Y.bindFramebuffer(U.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,et,gt,rt,ot,It,Ot,Rt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=X.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Dt=Dt[Ot],Array.isArray(Dt)&&(Dt=Dt[0])),Dt)if(et>=0&&et<=T.width-rt&&gt>=0&&gt<=T.height-ot){Y.bindFramebuffer(U.FRAMEBUFFER,Dt);let Gt=T.textures[Rt],Zt=Gt.format,re=Gt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Rt);let zt=lh(Gt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ae),U.bufferData(U.PIXEL_PACK_BUFFER,It.byteLength,U.STREAM_READ),U.readPixels(et,gt,rt,ot,bt.convert(Zt),bt.convert(re),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Pe=N!==null?X.get(N).__webglFramebuffer:null;Y.bindFramebuffer(U.FRAMEBUFFER,Pe);let _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await du(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ae),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,It),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ae),U.deleteSync(_e),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,et=null,gt=0){let rt=Math.pow(2,-gt),ot=Math.floor(T.image.width*rt),It=Math.floor(T.image.height*rt),Ot=et!==null?et.x:0,Rt=et!==null?et.y:0;at.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,gt,0,0,Ot,Rt,ot,It),Y.unbindTexture()},this.copyTextureToTexture=function(T,et,gt=null,rt=null,ot=0,It=0){let Ot,Rt,Dt,Gt,Zt,re,zt,ae,Pe,_e=T.isCompressedTexture?T.mipmaps[It]:T.image;if(gt!==null)Ot=gt.max.x-gt.min.x,Rt=gt.max.y-gt.min.y,Dt=gt.isBox3?gt.max.z-gt.min.z:1,Gt=gt.min.x,Zt=gt.min.y,re=gt.isBox3?gt.min.z:0;else{let he=Math.pow(2,-ot);Ot=Math.floor(_e.width*he),Rt=Math.floor(_e.height*he),T.isDataArrayTexture?Dt=_e.depth:T.isData3DTexture?Dt=Math.floor(_e.depth*he):Dt=1,Gt=0,Zt=0,re=0}rt!==null?(zt=rt.x,ae=rt.y,Pe=rt.z):(zt=0,ae=0,Pe=0);let xe=bt.convert(et.format),qe=bt.convert(et.type),kt;et.isData3DTexture?(at.setTexture3D(et,0),kt=U.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(at.setTexture2DArray(et,0),kt=U.TEXTURE_2D_ARRAY):(at.setTexture2D(et,0),kt=U.TEXTURE_2D),Y.activeTexture(U.TEXTURE0),Y.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,et.flipY),Y.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Y.pixelStorei(U.UNPACK_ALIGNMENT,et.unpackAlignment);let je=Y.getParameter(U.UNPACK_ROW_LENGTH),de=Y.getParameter(U.UNPACK_IMAGE_HEIGHT),Ui=Y.getParameter(U.UNPACK_SKIP_PIXELS),$e=Y.getParameter(U.UNPACK_SKIP_ROWS),Vr=Y.getParameter(U.UNPACK_SKIP_IMAGES);Y.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),Y.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),Y.pixelStorei(U.UNPACK_SKIP_PIXELS,Gt),Y.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),Y.pixelStorei(U.UNPACK_SKIP_IMAGES,re);let ci=T.isDataArrayTexture||T.isData3DTexture,Fi=et.isDataArrayTexture||et.isData3DTexture;if(T.isDepthTexture){let he=X.get(T),He=X.get(et),wn=X.get(he.__renderTarget),Te=X.get(He.__renderTarget);Y.bindFramebuffer(U.READ_FRAMEBUFFER,wn.__webglFramebuffer),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Oe=0;Oe<Dt;Oe++)ci&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,X.get(T).__webglTexture,ot,re+Oe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,X.get(et).__webglTexture,It,Pe+Oe)),U.blitFramebuffer(Gt,Zt,Gt+Ot,Zt+Rt,zt,ae,zt+Ot,ae+Rt,U.DEPTH_BUFFER_BIT,U.NEAREST);Y.bindFramebuffer(U.READ_FRAMEBUFFER,null),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ot!==0||T.isRenderTargetTexture||X.has(T)){let he=X.get(T),He=X.get(et);Y.bindFramebuffer(U.READ_FRAMEBUFFER,S),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,O);for(let wn=0;wn<Dt;wn++)ci?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.__webglTexture,ot,re+wn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,he.__webglTexture,ot),Fi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.__webglTexture,It,Pe+wn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,He.__webglTexture,It),ot!==0?U.blitFramebuffer(Gt,Zt,Gt+Ot,Zt+Rt,zt,ae,zt+Ot,ae+Rt,U.COLOR_BUFFER_BIT,U.NEAREST):Fi?U.copyTexSubImage3D(kt,It,zt,ae,Pe+wn,Gt,Zt,Ot,Rt):U.copyTexSubImage2D(kt,It,zt,ae,Gt,Zt,Ot,Rt);Y.bindFramebuffer(U.READ_FRAMEBUFFER,null),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Fi?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(kt,It,zt,ae,Pe,Ot,Rt,Dt,xe,qe,_e.data):et.isCompressedArrayTexture?U.compressedTexSubImage3D(kt,It,zt,ae,Pe,Ot,Rt,Dt,xe,_e.data):U.texSubImage3D(kt,It,zt,ae,Pe,Ot,Rt,Dt,xe,qe,_e):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,It,zt,ae,Ot,Rt,xe,qe,_e.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,It,zt,ae,_e.width,_e.height,xe,_e.data):U.texSubImage2D(U.TEXTURE_2D,It,zt,ae,Ot,Rt,xe,qe,_e);Y.pixelStorei(U.UNPACK_ROW_LENGTH,je),Y.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de),Y.pixelStorei(U.UNPACK_SKIP_PIXELS,Ui),Y.pixelStorei(U.UNPACK_SKIP_ROWS,$e),Y.pixelStorei(U.UNPACK_SKIP_IMAGES,Vr),It===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&U.generateMipmap(kt),Y.unbindTexture()},this.initRenderTarget=function(T){X.get(T).__webglFramebuffer===void 0&&at.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?at.setTextureCube(T,0):T.isData3DTexture?at.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?at.setTexture2DArray(T,0):at.setTexture2D(T,0),Y.unbindTexture()},this.resetState=function(){$=0,A=0,N=null,Y.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Ie={rules:{fps:60,life:100,lifeUp:10,xp0:100,xpBy:1.25,rageMax:100,potions:3,heal:.35,potionWait:60,heroR:.4,heroSpeed:5,accel:6,buffer:12,crit:.05,critBy:1.5,vuln:1.2,drCap:.85,drPer:50,thaw:60,upHp:1.15,upDmg:1.1,xpA:.2,xpB:1.4,calm:240,calmStep:60,calmLoss:5,skillCap:5,drop:{mob:{chance:.08,n:1,w:[50,35,13,2]},elite:{chance:1,n:2,w:[0,40,45,15],least:2},boss:{chance:1,n:4,w:[0,20,50,30],least:3}},dry:3600,score:[.6,.4],bag:30,potionDrop:{mob:.05,elite:1},price:{item:[1,3,8,20],low:1,high:3,ticket:10,potion:10},budget:10,per:5,cap:16,mix:3,respec:10,rift:{mob:1,elite:10,full:100},sight:10,wake:30},skills:{"SK-01":{id:"SK-01",name:"\u88C2\u9AA8\u5288",tags:["basic","physical"],unlock:1,text:"100%",grow:"\u500D\u7387 +10%",shape:"\u6247\u5F62 90\xB0\uFF0C\u534A\u5F84 2.5 m",gain:10,cost:0,cooldown:0,form:"sector",arc:90,r:2.5,mult:1,up:.1,wind:8,active:2,rest:12,cancel:6},"SK-02":{id:"SK-02",name:"\u88C2\u5730\u731B\u51FB",tags:["core","physical","area","control"],unlock:2,text:"180%\uFF0C\u51CF\u901F 30% \u6301\u7EED 2 \u79D2",grow:"\u500D\u7387 +15%",shape:"\u6247\u5F62 120\xB0\uFF0C\u534A\u5F84 4 m",gain:0,cost:30,cooldown:0,form:"sector",arc:120,r:4,mult:1.8,up:.15,wind:15,active:2,rest:20,cancel:10,slow:{by:.3,frames:120}},"SK-03":{id:"SK-03",name:"\u65CB\u98CE\u65A9",tags:["core","channel","physical","area"],unlock:5,text:"\u6BCF 0.25 \u79D2\u4E00\u6BB5 40%\uFF0C\u5F15\u5BFC\u65F6\u79FB\u901F \u221230%",grow:"\u6BCF\u6BB5 +6%",shape:"\u4EE5\u81EA\u8EAB\u4E3A\u5706\u5FC3\uFF0C\u534A\u5F84 3 m",gain:0,cost:5,cooldown:0,form:"circle",r:3,mult:.4,up:.06,wind:6,active:0,rest:8,cancel:0,tick:15,moveBy:.7},"SK-04":{id:"SK-04",name:"\u8DC3\u51FB",tags:["move","physical","area","control"],unlock:3,text:"150%\uFF0C\u7729\u6655 0.5 \u79D2",grow:"\u500D\u7387 +15%",shape:"\u8DF3\u5411\u76EE\u6807\u70B9\uFF0C\u6700\u8FDC 8 m\uFF0C\u843D\u5730\u5706\u534A\u5F84 2.5 m",gain:15,cost:0,cooldown:480,form:"circle",r:2.5,range:8,mult:1.5,up:.15,wind:6,active:2,rest:14,cancel:6,air:30,stun:30},"SK-05":{id:"SK-05",name:"\u6218\u543C",tags:["buff"],unlock:4,text:"\u4F24\u5BB3 \xD71.2\uFF08\u72EC\u7ACB\u4E58\u533A\uFF09\uFF0C\u6301\u7EED 6 \u79D2",grow:"\u6301\u7EED +1 \u79D2",shape:"\u81EA\u8EAB",gain:20,cost:0,cooldown:900,up:0,wind:6,active:1,rest:10,cancel:0,buff:{by:1.2,frames:360,up:60}},"SK-06":{id:"SK-06",name:"\u9707\u5730",tags:["ultimate","physical","area","control"],unlock:10,text:"600%\uFF0C\u51FB\u9000 3 m",grow:"\u500D\u7387 +20%",shape:"\u4EE5\u81EA\u8EAB\u4E3A\u5706\u5FC3\uFF0C\u534A\u5F84 6 m",gain:0,cost:0,cooldown:2700,form:"circle",r:6,mult:6,up:.2,wind:24,active:2,rest:24,cancel:12,push:3},"EV-01":{id:"EV-01",name:"\u95EA\u907F",tags:[],unlock:1,text:"\u524D 9 \u5E27\u514D\u75AB\u4F24\u5BB3\uFF0C\u65E0\u89C6\u5B9E\u4F53\u78B0\u649E",grow:"\u4E0D\u53EF\u5347\u7EA7",shape:"\u5411\u8F93\u5165\u65B9\u5411\u51B2\u523A 3 m\uFF0C\u7528\u65F6 0.2 \u79D2",gain:0,cost:0,cooldown:300,up:0,wind:0,active:0,rest:0,cancel:0,dash:3,frames:12,immune:9}},mobs:{"MO-01":{id:"MO-01",name:"\u9AB7\u9AC5\u6B65\u5175",r:.5,hp:30,dmg:5,speed:3,threat:1,xp:10,wind:36,every:90,hit:{form:"sector",arc:90,r:1.5}},"MO-02":{id:"MO-02",name:"\u9AB7\u9AC5\u5F13\u624B",r:.45,hp:20,dmg:6,speed:3,threat:1.2,xp:12,wind:48,every:120,shot:{speed:8,range:10},keep:{near:6,far:10,shy:4,flee:120}},"MO-03":{id:"MO-03",name:"\u98DF\u5C38\u9B3C",r:.35,hp:15,dmg:3,speed:5.5,threat:.5,xp:6,wind:24,every:60,hit:{form:"circle",r:1},pack:[5,8]}},elite:{hp:8,dmg:1.5,r:1.3,xp:8,threat:6,affixes:{"EA-01":{id:"EA-01",name:"\u8FC5\u6377",text:"\u79FB\u901F +40%\uFF0C\u653B\u51FB\u95F4\u9694 \u221225%",speed:1.4,every:.75},"EA-02":{id:"EA-02",name:"\u51B0\u73AF",text:"\u6BCF 6 \u79D2\u5728\u73A9\u5BB6\u811A\u4E0B\u751F\u6210\u534A\u5F84 2.5 m \u7684\u51B0\u73AF\uFF0C1.2 \u79D2\u540E\u7206\u70B8\uFF0C\u9020\u6210\u8BE5\u7CBE\u82F1 2 \u500D\u4F24\u5BB3\uFF08\u51B0\u51B7\uFF09\u5E76\u51BB\u7ED3 1 \u79D2",every:360,r:2.5,wait:72,dmg:2,freeze:60},"EA-03":{id:"EA-03",name:"\u62A4\u76FE",text:"\u6BCF 10 \u79D2\u83B7\u5F97\u76F8\u5F53\u4E8E 30% \u6700\u5927\u751F\u547D\u7684\u62A4\u76FE\uFF0C\u6301\u7EED 4 \u79D2",every:600,part:.3,frames:240},"EA-04":{id:"EA-04",name:"\u53EC\u5524",text:"\u751F\u547D\u9996\u6B21\u964D\u5230 50% \u65F6\u53EC\u5524 4 \u53EA MO-03",at:.5,n:4,who:"MO-03"}}},boss:{id:"BO-01",name:"\u5893\u7A74\u9886\u4E3B",r:1.2,hp:1500,dmg:15,speed:3.5,xp:300,shift:90,at:[.6,.25],sweep:{form:"sector",arc:150,r:5,wind:48,mult:1},every:150,charge:{form:"lane",len:10,w:2,wind:60,mult:1.5},summon:{every:900,n:4,id:"MO-01"},tomb:{every:720,n:[3,5],r:3,wait:90,part:.4},hurry:.7},slots:{weapon:{id:"weapon",name:"\u6B66\u5668",powers:["PW-01","PW-02","PW-05"],dmg:10,by:1.12},chest:{id:"chest",name:"\u80F8\u7532",powers:["PW-03","PW-04"],armor:6},head:{id:"head",name:"\u5934\u76D4",powers:["PW-04"],armor:4},hands:{id:"hands",name:"\u624B\u5957",powers:["PW-01","PW-05"],armor:3},feet:{id:"feet",name:"\u978B",powers:["PW-03"],armor:3},neck:{id:"neck",name:"\u9879\u94FE",powers:["PW-02","PW-04"]},ring:{id:"ring",name:"\u6212\u6307",powers:["PW-01","PW-03"]}},affixes:{"AF-01":{id:"AF-01",text:"\u6700\u5927\u751F\u547D +N",stat:"life",kind:"P",slots:["head","chest","neck","ring"],pct:!1,lo:8,hi:80},"AF-02":{id:"AF-02",text:"\u62A4\u7532 +N",stat:"armor",kind:"P",slots:["head","chest","hands","feet"],pct:!1,lo:2,hi:40},"AF-03":{id:"AF-03",text:"\u66B4\u51FB\u7387 +%",stat:"crit",kind:"P",slots:["hands","neck","ring"],pct:!0,lo:.02,hi:.08},"AF-04":{id:"AF-04",text:"\u66B4\u51FB\u4F24\u5BB3 +%",stat:"critDmg",kind:"P",slots:["weapon","ring"],pct:!0,lo:.1,hi:.4},"AF-05":{id:"AF-05",text:"\u653B\u51FB\u901F\u5EA6 +%",stat:"haste",kind:"P",slots:["weapon","hands"],pct:!0,lo:.03,hi:.1},"AF-06":{id:"AF-06",text:"[\u6838\u5FC3] \u6280\u80FD\u4F24\u5BB3 +%",stat:"tag:core",kind:"A",slots:["weapon","neck"],pct:!0,lo:.08,hi:.3},"AF-07":{id:"AF-07",text:"[\u5F15\u5BFC] \u6280\u80FD\u4F24\u5BB3 +%",stat:"tag:channel",kind:"A",slots:["weapon","hands"],pct:!0,lo:.08,hi:.3},"AF-08":{id:"AF-08",text:"[\u8303\u56F4] \u6280\u80FD\u4F24\u5BB3 +%",stat:"tag:area",kind:"A",slots:["weapon","neck"],pct:!0,lo:.06,hi:.24},"AF-09":{id:"AF-09",text:"[\u7EC8\u6781] \u6280\u80FD\u4F24\u5BB3 +%",stat:"tag:ultimate",kind:"A",slots:["weapon","head"],pct:!0,lo:.1,hi:.4},"AF-10":{id:"AF-10",text:"\u5BF9\u7CBE\u82F1\u4F24\u5BB3 +%",stat:"elite",kind:"A",slots:["weapon","ring"],pct:!0,lo:.08,hi:.3},"AF-11":{id:"AF-11",text:"\u5BF9\u6613\u4F24\u76EE\u6807\u4F24\u5BB3 +%",stat:"vuln",kind:"X",slots:["weapon","neck","ring"],pct:!0,lo:.05,hi:.15},"AF-12":{id:"AF-12",text:"\u5BF9\u51CF\u901F\u76EE\u6807\u4F24\u5BB3 +%",stat:"slowed",kind:"A",slots:["hands","ring"],pct:!0,lo:.08,hi:.3},"AF-13":{id:"AF-13",text:"\u51B7\u5374\u7F29\u51CF %",stat:"cdr",kind:"P",slots:["head","neck"],pct:!0,lo:.03,hi:.12},"AF-14":{id:"AF-14",text:"\u6012\u6C14\u4E0A\u9650 +N",stat:"rageMax",kind:"P",slots:["head","chest"],pct:!1,lo:5,hi:20},"AF-15":{id:"AF-15",text:"\u6012\u6C14\u751F\u6210 +%",stat:"rageGen",kind:"P",slots:["hands","ring"],pct:!0,lo:.05,hi:.2},"AF-16":{id:"AF-16",text:"\u51FB\u6740\u56DE\u590D\u751F\u547D +N",stat:"onKill",kind:"P",slots:["weapon","ring"],pct:!1,lo:1,hi:12},"AF-17":{id:"AF-17",text:"\u79FB\u52A8\u901F\u5EA6 +%",stat:"speed",kind:"P",slots:["feet"],pct:!0,lo:.04,hi:.12},"AF-18":{id:"AF-18",text:"\u95EA\u907F\u51B7\u5374 \u2212%",stat:"dodgeCdr",kind:"P",slots:["feet"],pct:!0,lo:.05,hi:.15},"AF-19":{id:"AF-19",text:"\u63A7\u5236\u6548\u679C\u65F6\u957F +%",stat:"control",kind:"P",slots:["hands","neck"],pct:!0,lo:.05,hi:.2},"AF-20":{id:"AF-20",text:"\u53D7\u5230\u8FD1\u6218\u4F24\u5BB3 \u2212%",stat:"melee",kind:"X",slots:["chest"],pct:!0,lo:.03,hi:.1},"AF-21":{id:"AF-21",text:"\u53D7\u5230\u8FDC\u7A0B\u4F24\u5BB3 \u2212%",stat:"ranged",kind:"X",slots:["chest","feet"],pct:!0,lo:.03,hi:.1},"AF-22":{id:"AF-22",text:"\u6307\u5B9A\u6280\u80FD\u7B49\u7EA7 +N",stat:"skill",kind:"P",slots:["head","chest","hands"],pct:!1,lo:1,hi:2}},powers:{"PW-01":{id:"PW-01",name:"\u88C2\u5730\u56DE\u54CD",on:"SK-02",text:"\u9996\u6B21\u5224\u5B9A 0.5 \u79D2\u540E\uFF0C\u5728\u540C\u4E00\u4F4D\u7F6E\u4EE5\u76F8\u540C\u5F62\u72B6\u518D\u5224\u5B9A\u4E00\u6B21\uFF0C\u500D\u7387\u4E3A\u539F\u500D\u7387\u7684 50%",skill:"SK-02",wait:30,part:.5},"PW-02":{id:"PW-02",name:"\u6F29\u6DA1\u4E4B\u5FC3",on:"SK-03",text:"\u5F15\u5BFC\u671F\u95F4\u6BCF\u79D2\u628A 5 m \u5185\u7684\u654C\u4EBA\u5411\u4F60\u62C9\u8FD1 1 m",skill:"SK-03",r:5,pull:1},"PW-03":{id:"PW-03",name:"\u788E\u9AA8\u8DC3\u51FB",on:"SK-04",text:"\u843D\u5730\u540E\u7559\u4E0B\u534A\u5F84 3 m \u7684\u9707\u8361\u533A\uFF0C\u6301\u7EED 3 \u79D2\uFF0C\u533A\u5185\u654C\u4EBA\u6301\u7EED\u5904\u4E8E\u6613\u4F24",skill:"SK-04",r:3,frames:180},"PW-04":{id:"PW-04",name:"\u6012\u706B\u5FAA\u73AF",on:"[\u4F4D\u79FB]\u3001[\u589E\u76CA]",text:"\u6BCF\u7D2F\u8BA1\u6D88\u8017 100 \u6012\u6C14\uFF0C\u6240\u6709 [\u4F4D\u79FB] \u548C [\u589E\u76CA] \u6280\u80FD\u7684\u5269\u4F59\u51B7\u5374 \u22122 \u79D2",skill:null,per:100,less:120},"PW-05":{id:"PW-05",name:"\u5206\u88C2\u5288\u780D",on:"SK-01",text:"\u989D\u5916\u5411\u5DE6\u53F3 \xB130\xB0 \u5404\u53D1\u5C04 1 \u9053\u51B2\u51FB\u6CE2\u3000\u6295\u5C04\u7269\uFF0C\u5C04\u7A0B 6 m\uFF0C\u901F\u5EA6 15 m/s\uFF0C\u500D\u7387 60%\uFF0C\u65E0\u9650\u7A7F\u900F",skill:"SK-01",turn:30,range:6,speed:15,part:.6}},feel:{"F-HIT-01":{name:"\u666E\u901A\u547D\u4E2D",stop:2,flash:2,shake:null,push:.15,size:1},"F-HIT-02":{name:"\u66B4\u51FB",stop:4,flash:2,shake:[.1,6],push:.25,size:1.4},"F-HIT-03":{name:"\u51FB\u6740",stop:3,flash:0,shake:[.05,4],push:0,size:1},"F-HIT-04":{name:"\u7EC8\u6781\u6280\u80FD\u547D\u4E2D",stop:6,flash:3,shake:[.3,12],push:0,size:1.6},"F-HIT-05":{name:"\u73A9\u5BB6\u53D7\u51FB",stop:0,flash:3,shake:null,push:0,size:1},"F-HIT-06":{name:"\u73A9\u5BB6\u751F\u547D\u4F4E\u4E8E 30%",stop:0,flash:0,shake:null,push:0,size:1}},builds:{A:{skills:["SK-03","SK-01","SK-04","SK-05"],power:"PW-02",slot:"neck",affixes:[{id:"AF-07",slot:"weapon"},{id:"AF-14",slot:"head"},{id:"AF-15",slot:"hands"}],how:"\u8FD1\u8EAB\u805A\u602A\uFF0C\u6218\u543C\u53EF\u7528\u5373\u5F00\uFF0C\u65CB\u98CE\u7F3A\u6012\u65F6\u7528\u57FA\u7840\u6280"},B:{skills:["SK-02","SK-01","SK-05","SK-06"],power:"PW-01",slot:"ring",affixes:[{id:"AF-06",slot:"weapon"},{id:"AF-08",slot:"neck"},{id:"AF-12",slot:"hands"}],how:"\u6218\u543C\u540E\u9707\u5730\uFF0C\u6B63\u5BF9\u76EE\u6807\u731B\u51FB\uFF0C\u4FDD\u7559\u56DE\u54CD\u547D\u4E2D\u89D2\u5EA6"},C:{skills:["SK-04","SK-01","SK-05","SK-02"],power:"PW-03",slot:"feet",affixes:[{id:"AF-11",slot:"weapon"},{id:"AF-13",slot:"head"},{id:"AF-15",slot:"hands"}],how:"\u8DC3\u51FB\u843D\u5730\u5F00\u6218\u543C\uFF0C\u533A\u5185\u731B\u51FB\uFF0C\u7F3A\u6012\u8865\u57FA\u7840\u6280"}},takes:[{id:"M01-01",name:"\u70B9\u51FB\u3001\u8DDF\u968F\u4E0E\u6025\u505C",kind:"\u6838\u5FC3"},{id:"M01-02",name:"\u7ED5\u969C\u4E0E\u4E0D\u53EF\u8FBE\u76EE\u6807",kind:"\u6838\u5FC3"},{id:"M01-03",name:"\u62E5\u6324\u4E0E\u8131\u56F4",kind:"\u6838\u5FC3"},{id:"M01-04",name:"\u95EA\u907F\u8DDD\u79BB\u4E0E\u514D\u4F24\u7A97\u53E3",kind:"\u6838\u5FC3"},{id:"M01-06",name:"\u62FE\u53D6\u4E0E\u653B\u51FB\u4F18\u5148\u7EA7",kind:"\u6838\u5FC3"},{id:"M01-07",name:"\u955C\u5934\u3001\u906E\u6321\u4E0E\u5C4F\u5E55\u8FB9\u754C",kind:"\u6838\u5FC3"},{id:"M02-01",name:"\u8D77\u624B\u3001\u547D\u4E2D\u4E0E\u4E2D\u65AD",kind:"\u6838\u5FC3"},{id:"M02-02",name:"\u8F93\u5165\u7F13\u5B58\u4E0E\u53D6\u6D88\u7A97\u53E3",kind:"\u6838\u5FC3"},{id:"M02-03",name:"\u653B\u901F\u7F29\u653E\u4E0E\u65AD\u70B9",kind:"\u6838\u5FC3"},{id:"M02-04",name:"\u5F62\u72B6\u8FB9\u754C\u4E0E\u547D\u4E2D\u5FEB\u7167",kind:"\u6838\u5FC3"},{id:"M02-05",name:"\u6295\u5C04\u7269\u3001\u7A7F\u900F\u4E0E\u8FDE\u9501",kind:"\u6838\u5FC3"},{id:"M02-06",name:"\u5F15\u5BFC\u4E0E\u79FB\u52A8\u65BD\u6CD5",kind:"\u6838\u5FC3"},{id:"M02-11",name:"\u547D\u4E2D\u53CD\u9988\u4E0E\u8868\u73B0\u9694\u79BB",kind:"\u6838\u5FC3"},{id:"M03-01",name:"\u836F\u6C34\u3001\u8865\u5145\u4E0E\u8FC7\u91CF\u6CBB\u7597",kind:"\u6838\u5FC3"},{id:"M03-02",name:"\u540C\u5E27\u81F4\u6B7B\u4E0E\u51FB\u6740\u5F52\u5C5E",kind:"\u6838\u5FC3"},{id:"M03-03",name:"\u4E58\u533A\u4E0E\u53D6\u6574",kind:"\u6838\u5FC3"},{id:"M03-04",name:"\u66B4\u51FB\u4E0E\u6613\u4F24",kind:"\u6838\u5FC3"},{id:"M03-05",name:"\u62A4\u7532\u4E0E\u51CF\u4F24\u4E0A\u9650",kind:"\u6838\u5FC3"},{id:"M03-10",name:"\u63A7\u5236\u5F3A\u5EA6\u4E0E\u5237\u65B0",kind:"\u6838\u5FC3"},{id:"M04-01",name:"\u8D44\u6E90\u4E0A\u9650\u3001\u8131\u6218\u4E0E\u4F8B\u5916\u6280\u80FD",kind:"\u6838\u5FC3"},{id:"M04-02",name:"\u751F\u6210\u4E0E\u6D88\u8017\u5FAA\u73AF",kind:"\u6838\u5FC3"},{id:"M04-03",name:"\u5F15\u5BFC\u4E0E\u6807\u7B7E",kind:"\u6838\u5FC3"},{id:"M05-01",name:"\u4E3B\u52A8\u64CD\u4F5C\u7684\u751F\u5B58\u6536\u76CA",kind:"\u6838\u5FC3"},{id:"M05-02",name:"\u611F\u77E5\u4E0E\u8FDE\u9501\u8B66\u6212",kind:"\u6838\u5FC3"},{id:"M05-03",name:"\u8FFD\u51FB\u3001\u64A4\u9000\u4E0E\u5305\u56F4",kind:"\u6838\u5FC3"},{id:"M05-04",name:"\u906D\u9047\u9884\u7B97\u4E0E\u602A\u7FA4\u89C4\u6A21",kind:"\u6838\u5FC3"},{id:"M06-01",name:"\u9996\u9886\u91CD\u8BD5\u4E0E\u9636\u6BB5\u6E05\u573A",kind:"\u6838\u5FC3"},{id:"M06-02",name:"\u7CBE\u82F1\u8BCD\u7F00\u7EC4\u5408",kind:"\u6838\u5FC3"},{id:"M06-04",name:"\u591A\u9636\u6BB5\u9996\u9886",kind:"\u6838\u5FC3"},{id:"M06-05",name:"\u8BFB\u62DB\u4E0E\u8EB2\u907F",kind:"\u6838\u5FC3"},{id:"M07-01",name:"\u5347\u7EA7\u4E0E\u89E3\u9501",kind:"\u6838\u5FC3"},{id:"M08-01",name:"\u5A01\u80FD\u5168\u8868\u4E0E\u5378\u88C5\u56DE\u5F52",kind:"\u6838\u5FC3"},{id:"M08-02",name:"\u88C5\u5907\u90E8\u4F4D\u4E0E\u57FA\u7840\u503C",kind:"\u6838\u5FC3"},{id:"M08-03",name:"\u7A00\u6709\u5EA6\u4E0E\u8BCD\u7F00\u6C60",kind:"\u6838\u5FC3"},{id:"M08-04",name:"\u8BCD\u7F00\u7684\u5B9E\u9645\u7528\u9014",kind:"\u6838\u5FC3"},{id:"M08-05",name:"\u4F20\u5947\u5A01\u80FD\u6539\u53D8\u52A8\u4F5C",kind:"\u6838\u5FC3"},{id:"M09-01",name:"\u6389\u843D\u8FA8\u8BC6\u4E0E\u7A00\u6709\u53CD\u9988",kind:"\u6838\u5FC3"},{id:"M09-02",name:"\u602A\u7269\u6389\u843D\u4E0E\u54C1\u8D28\u4FDD\u5E95",kind:"\u6838\u5FC3"},{id:"M09-03",name:"\u9996\u4EF6\u4F20\u5947\u4E0E\u6389\u843D\u7A7A\u7A97",kind:"\u6838\u5FC3"},{id:"M09-04",name:"\u771F\u5B9E\u6362\u88C5\u6536\u76CA",kind:"\u6838\u5FC3"},{id:"M09-08",name:"\u4E13\u5C5E\u6389\u843D\u4E0E\u5B9A\u5411\u5237\u53D6",kind:"\u6269\u5C55"},{id:"M10-01",name:"\u5168\u6280\u80FD\u8F6E\u6362\u4E0E\u5355\u952E\u652F\u914D",kind:"\u6838\u5FC3"},{id:"M10-02",name:"\u6210\u578B\u6D41\u6D3E\u7684\u573A\u666F\u4F18\u52BF",kind:"\u6838\u5FC3"},{id:"M10-03",name:"\u968F\u673A\u6210\u578B\u4E0E\u6838\u5FC3\u66FF\u4EE3",kind:"\u6838\u5FC3"},{id:"M10-04",name:"\u7EC4\u5408\u534F\u540C\u4E0E\u884C\u4E3A\u53D8\u5316",kind:"\u6838\u5FC3"},{id:"M10-17",name:"\u5B8C\u6574\u8F6C\u578B\u4E0E\u65B9\u6848\u4FDD\u5B58",kind:"\u6269\u5C55"},{id:"M11-01",name:"\u7A0B\u5E8F\u5316\u5730\u7262\u62D3\u6251",kind:"\u6838\u5FC3"},{id:"M11-02",name:"\u901A\u884C\u4E0E\u9632\u5361\u5173",kind:"\u6838\u5FC3"},{id:"M12-01",name:"\u6DF1\u5EA6\u6210\u957F\u4E0E\u65AD\u5D16",kind:"\u6838\u5FC3"},{id:"M12-02",name:"\u5165\u53E3\u590D\u6D3B\u4E0E\u6218\u573A\u6062\u590D",kind:"\u6838\u5FC3"},{id:"M13-03",name:"\u6750\u6599\u5408\u6210\u4E0E\u70F9\u996A",kind:"\u6269\u5C55"},{id:"M14-01",name:"\u8D27\u5E01\u4E0E\u6750\u6599\u6536\u652F",kind:"\u6269\u5C55"},{id:"M15-01",name:"\u80CC\u5305\u5BB9\u91CF\u4E0E\u6389\u843D\u4FDD\u7559",kind:"\u6838\u5FC3"},{id:"M16-01",name:"\u8FDB\u5EA6\u578B\u79D8\u5883",kind:"\u6269\u5C55"},{id:"M16-12",name:"\u4FE1\u6807\u6210\u672C\u4E0E\u8D8A\u7EA7\u98CE\u9669",kind:"\u6269\u5C55"},{id:"M16-15",name:"\u7EC8\u5C40\u5931\u8D25\u540E\u7684\u6062\u590D",kind:"\u6269\u5C55"},{id:"M18-01",name:"\u79BB\u7EBF\u5B58\u6863\u4E0E\u4E2D\u65AD\u6062\u590D",kind:"\u6269\u5C55"},{id:"M20-01",name:"\u53EF\u590D\u73B0\u4E0E\u8868\u73B0\u9694\u79BB",kind:"\u6838\u5FC3"},{id:"M20-02",name:"\u51B7\u542F\u52A8\u4E0E\u9996\u5206\u949F\u5F15\u5BFC",kind:"\u6838\u5FC3"},{id:"M20-03",name:"\u7AEF\u5230\u7AEF\u8F93\u5165\u5EF6\u8FDF",kind:"\u6838\u5FC3"},{id:"M20-04",name:"\u5E38\u89C4\u5E27\u7387\u4E0E\u9AD8\u5BC6\u5EA6\u538B\u529B",kind:"\u6838\u5FC3"},{id:"M20-05",name:"\u52A8\u4F5C\u3001\u97F3\u753B\u4E0E\u754C\u9762\u8FA8\u8BC6",kind:"\u6838\u5FC3"},{id:"M20-07",name:"\u4E94\u5206\u949F\u5730\u7262\u4E0E\u9009\u62E9\u5BC6\u5EA6",kind:"\u6838\u5FC3"},{id:"M20-08",name:"15 \u5206\u949F\u6838\u5FC3\u4F53\u9A8C\u4E0E\u7248\u672C\u76F2\u6D4B",kind:"\u6838\u5FC3"},{id:"M20-14",name:"\u4ECE\u9996\u6B21\u6389\u843D\u5230\u518D\u6B21\u6311\u6218",kind:"\u6838\u5FC3"}]};var wc=Math.PI*2,Hn=Math.PI/180,Ut=(i,t)=>Math.sqrt(i*i+t*t),wi=(i,t)=>{let e=(t-i)%wc;return e>Math.PI&&(e-=wc),e<-Math.PI&&(e+=wc),e},Uo=(i,t,e,n)=>Math.atan2(e-i,n-t),ve=(i,t,e)=>i<t?t:i>e?e:i,lx=(i,t,e,n)=>{let s=ve((i*e+t*n)/(e*e+n*n||1),0,1);return Ut(i-e*s,t-n*s)};function Fo(i,t,e,n){let s=t-i.x,r=e-i.z,a=Ut(s,r),l=1e-9;if(i.form==="circle")return a<=i.r+n+l;if(i.form==="sector"){if(a<=n+l)return!0;let u=i.arc/2*Hn;if(Math.abs(wi(i.yaw,Math.atan2(s,r)))<=u+1e-12)return a<=i.r+n+l;for(let p of[-u,u])if(lx(s,r,Math.sin(i.yaw+p)*i.r,Math.cos(i.yaw+p)*i.r)<=n+l)return!0;return!1}let h=Math.sin(i.yaw),c=Math.cos(i.yaw),f=s*h+r*c,o=s*c-r*h;return Ut(f-ve(f,0,i.len),o-ve(o,-i.w/2,i.w/2))<=n+l}var Ai=i=>({s:(i^2654435769)>>>0});function se(i){i.s=i.s+1831565813>>>0;let t=i.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}var ye=(i,t,e)=>t+Math.floor(se(i)*(e-t+1)),Cr=(i,t,e)=>t+se(i)*(e-t),We=(i,t)=>t[Math.floor(se(i)*t.length)],ju=(i,t)=>{let e=se(i)*t.reduce((n,s)=>n+s,0);for(let n=0;n<t.length;n++)if((e-=t[n])<0)return n;return t.length-1},Ei=(i,t)=>{let e=[...t];for(let n=e.length-1;n>0;n--){let s=Math.floor(se(i)*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e},Gn=(...i)=>{let t=2166136261;for(let e of i)t^=e>>>0,t=Math.imul(t,16777619),t^=t>>>13;return t>>>0};var Nt=4,Ir=7,Ti=.5,Me=.5,{rules:Is,mobs:Ps,elite:Qu}=Ie,Ac=[[1,0],[0,1],[-1,0],[0,-1]],cx=(i,t,e)=>{let n=Array(i).fill(1/0);n[e]=0;let s=[e];for(;s.length;){let r=s.shift();for(let a of t[r])n[a]===1/0&&(n[a]=n[r]+1,s.push(a))}return n};function hx(i,t,e=new Set,n=null){let s=null;for(let r=0;r<24;r++){let a=Ei(i,Object.keys(Ps)).slice(0,se(i)<.35?1:2);n&&!a.includes(n)&&(a[0]=n),a.length===1&&Ps[a[0]].shot&&a.push("MO-01");let l=[],h=t;for(let[o,u]of a.entries()){let p=Ps[u],v=o===a.length-1?h:h*Cr(i,.35,.65);if(p.pack){let M=v;for(;M>=p.pack[0]*p.threat;){let m=Math.min(ye(i,...p.pack),Math.floor(M/p.threat));l.push([u,m]),M-=m*p.threat,h-=m*p.threat}}else{let M=Math.min(u==="MO-02"?5:99,Math.floor(v/p.threat));M&&(l.push([u,M]),h-=M*p.threat)}}let c=l.map(o=>o.join()).sort().join("|"),f={list:l,key:c,left:h};if(l.length&&h<1.3&&!e.has(c))return e.add(c),f;l.length&&(!s||h<s.left)&&(s=f)}return e.add(s.key),s}function tf(i){let t=Ai(Gn(i.seed,i.depth,i.rift?77:1));for(let e=0;;e++){let n=ux(t,i);if(n)return n;if(e>400)throw new Error("\u8FD9\u4E00\u5C42\u6392\u4E0D\u51FA\u6765")}}function ux(i,t){let{depth:e,last:n,rift:s}=t,r=4,a=s?13:ye(i,6,10),l=new Map,h=[],c=[],f=(S,O)=>{l.set(S+O*r,h.length),h.push({id:h.length,cx:S,cz:O}),c.push([])};for(f(ye(i,0,r-1),ye(i,0,r-1));h.length<a;){let S=se(i)<.55?h[h.length-1]:We(i,h),[O,$]=We(i,Ac),A=S.cx+O,N=S.cz+$;if(A<0||N<0||A>=r||N>=r||l.has(A+N*r)){if(h.every(nt=>Ac.every(([P,z])=>{let J=nt.cx+P,k=nt.cz+z;return J<0||k<0||J>=r||k>=r||l.has(J+k*r)}))||se(i)<.03)return null;continue}f(A,N);let q=h.length-1;c[S.id].push(q),c[q].push(S.id)}let o=[];for(let S of h)for(let[O,$]of Ac.slice(0,2)){let A=l.get(S.cx+O+(S.cz+$)*r);A!=null&&S.cx+O<r&&!c[S.id].includes(A)&&o.push([S.id,A])}for(let[S,O]of Ei(i,o).slice(0,ye(i,0,2)))c[S].push(O),c[O].push(S);let u=h.length,p=h.map((S,O)=>cx(u,c,O)),v=0;for(let S of p)v=Math.max(v,...S);let M=[];for(let S=0;S<u;S++)for(let O=0;O<u;O++)p[S][O]===v&&(!n||c[O].length===1)&&M.push([S,O]);if(!M.length||v<3)return null;let[m,d]=We(i,M),b=h.filter(S=>p[m][S.id]+p[S.id][d]>v&&c[S.id].length===1).map(S=>S.id);if(!b.length)return null;let I=r*Ir+2,w=new Int16Array(I*I).fill(-1);for(let S of h){let O=n&&S.id===d;S.w=O?6:S.id===m?3:ye(i,4,5),S.h=O?6:S.id===m?3:ye(i,(S.w===5,4),5),S.x=1+S.cx*Ir+(Ir-S.w>>1),S.z=1+S.cz*Ir+(Ir-S.h>>1);for(let $=0;$<S.h;$++)for(let A=0;A<S.w;A++)w[S.x+A+(S.z+$)*I]=S.id;S.mid=[(S.x+S.w/2)*Nt,(S.z+S.h/2)*Nt],S.doors=[]}let L=[];for(let S=0;S<u;S++)for(let O of c[S])if(S<O){let $=h[S],A=h[O],N=$.cz===A.cz,[q,nt]=(N?$.cx<A.cx:$.cz<A.cz)?[$,A]:[A,$],P={id:L.length,rooms:[S,O],tiles:[]},z=N?Math.max(q.z,nt.z):Math.max(q.x,nt.x),J=N?Math.min(q.z+q.h,nt.z+nt.h)-1:Math.min(q.x+q.w,nt.x+nt.w)-1,k=ye(i,z,J),st=N?q.x+q.w:q.z+q.h,j=N?nt.x:nt.z;for(let lt=st;lt<j;lt++){let _t=N?lt:k,At=N?k:lt;w[_t+At*I]=100+P.id,P.tiles.push([_t,At])}q.doors.push({to:nt.id,x:N?st*Nt:(k+.5)*Nt,z:N?(k+.5)*Nt:st*Nt,dx:N?1:0,dz:N?0:1}),nt.doors.push({to:q.id,x:N?j*Nt:(k+.5)*Nt,z:N?(k+.5)*Nt:j*Nt,dx:N?-1:0,dz:N?0:-1}),L.push(P)}let D=[],_=(S,O,$,A,N,q)=>D.push({kind:S,x:O,z:$,w:A,d:N,...q});for(let S of h){if(S.id===m)continue;let O=S.x*Nt,$=S.z*Nt,A=n&&S.id===d,N=A?[[1,1],[5,1],[1,5],[5,5]]:S.w===5&&S.h===5?We(i,[[[1,1],[4,1],[1,4],[4,4]],[[2,1],[3,4]],[[1,2],[4,3]]]):We(i,[[[1,1],[S.w-1,S.h-1]],[[S.w-1,1],[1,S.h-1]],[[2,2]],[]]);for(let[nt,P]of N)_("pillar",O+nt*Nt,$+P*Nt,1.5,1.5);let q=Ei(i,[[0,0],[1,0],[0,1],[1,1]]).slice(0,A?0:ye(i,1,3));for(let[nt,P]of q){let z=We(i,["barrels","crates","rubble","barrels","table"]),J=z==="table"?[2,3.6]:z==="rubble"?[2.2,2.2]:[1.7,1.7],k=nt?O+S.w*Nt-Ti-J[0]/2-.1:O+Ti+J[0]/2+.1,st=P?$+S.h*Nt-Ti-J[1]/2-.1:$+Ti+J[1]/2+.1;S.doors.every(j=>Math.abs(j.x-k)>J[0]/2+2||Math.abs(j.z-st)>J[1]/2+2)&&_(z,k,st,J[0],J[1],{v:ye(i,0,3)})}}for(let S of h)for(let O of S.doors)for(let $ of[-1.5,1.5])_("jamb",O.x+(O.dz?$:0),O.z+(O.dx?$:0),.8,.8);let E={seed:t.seed,depth:e,plan:t,W:I,tile:w,rooms:h,halls:L,links:c,start:m,end:d,side:b,props:D,last:!!n,rift:!!s,spawns:[],chests:[],size:I*Nt};Tc(E);let W=h.filter(S=>S.id!==m&&!(n&&S.id===d)),H=new Set,G=[...W].sort((S,O)=>p[m][S.id]-p[m][O.id]),V=new Set(s?Ei(i,W).slice(0,7).map(S=>S.id):[t.first?G[1].id:We(i,G.slice(1)).id]);!s&&e%3===0&&W.length>5&&V.add(We(i,W.filter(S=>!V.has(S.id))).id);let B=Math.min(Is.cap,Is.budget+Math.floor(e/Is.per));for(let S of W){S.first=!!t.first&&S===G[0],S.strong=V.has(S.id);let O=S.first?{list:[["MO-01",4]]}:hx(i,S.strong?Math.max(4,B-Qu.threat):B,H,s?.hunt);S.strong&&(O.list=[[s?.hunt||We(i,Object.keys(Ps)),1,!0],...O.list]);let $=0;for(let[A,N,q]of O.list){let nt=Oo(E,i,S,5.5,Ps[A].shot?1:0);$++;for(let P=0;P<N;P++){let z=null;for(let k=0;k<40&&!z;k++){let st=se(i)*6.283,j=Math.sqrt(se(i))*(Ps[A].pack?2:4.5),lt=nt[0]+Math.sin(st)*j,_t=nt[1]+Math.cos(st)*j;Vn(E,lt,_t,1)&&Pr(E,lt,_t)===S.id&&E.spawns.every(At=>Ut(At.x-lt,At.z-_t)>.9)&&(z=[lt,_t])}z||=Oo(E,i,S,4,0);let J={kind:A,x:z[0],z:z[1],room:S.id,yaw:se(i)*6.283};q&&(J.elite=Ei(i,Object.keys(Qu.affixes)).slice(0,e>=3?2:1).sort()),E.spawns.push(J)}}}n&&E.spawns.push({kind:"BO-01",x:h[d].mid[0],z:h[d].mid[1],room:d,yaw:0});for(let S of s?[]:b.slice(0,2)){let O=Oo(E,i,h[S],3.5,1);E.chests.push({x:O[0],z:O[1],room:S,gold:S===b[0]})}return E.into=[h[m].mid[0],h[m].mid[1]],E.out=[...h[d].mid],E.props.some(S=>Ut(S.x-E.out[0],S.z-E.out[1])<2.4)&&(E.out=Oo(E,i,h[d],3,0)),E}function Oo(i,t,e,n,s){let r=null,a=-1;for(let l=0;l<60;l++){let h=Cr(t,e.x*Nt+1.6,(e.x+e.w)*Nt-1.6),c=Cr(t,e.z*Nt+1.6,(e.z+e.h)*Nt-1.6);if(!Vn(i,h,c,1))continue;let f=Math.min(...e.doors.map(u=>Ut(u.x-h,u.z-c))),o=Math.min(f,n)*10+(s?Ut(h-e.mid[0],c-e.mid[1]):0)+se(t);if(f>=n&&!s)return[h,c];o>a&&(a=o,r=[h,c])}return r||e.mid}function Tc(i){let{W:t,tile:e}=i;i.boxes=Array.from({length:t*t},()=>null);for(let s=0;s<t;s++)for(let r=0;r<t;r++){let a=[];for(let l=-1;l<=1;l++)for(let h=-1;h<=1;h++){let c=r+h,f=s+l;(c<0||f<0||c>=t||f>=t||e[c+f*t]<0)&&a.push([c*Nt-Ti,f*Nt-Ti,(c+1)*Nt+Ti,(f+1)*Nt+Ti])}e[r+s*t]>=0&&(i.boxes[r+s*t]=a)}for(let s of i.props){let r=[s.x-s.w/2,s.z-s.d/2,s.x+s.w/2,s.z+s.d/2];for(let a=Math.floor((r[1]-1.5)/Nt);a<=Math.floor((r[3]+1.5)/Nt);a++)for(let l=Math.floor((r[0]-1.5)/Nt);l<=Math.floor((r[2]+1.5)/Nt);l++)i.boxes[l+a*t]?.push(r)}let n=i.N=t*Nt/Me;i.stand=[Is.heroR+.02,.67].map(s=>{let r=new Uint8Array(n*n);for(let a=0;a<n;a++)for(let l=0;l<n;l++)Mn(i,(l+.5)*Me,(a+.5)*Me,s)||(r[l+a*n]=1);return r})}var Ec=(i,t,e)=>{let n=Math.floor(t/Nt),s=Math.floor(e/Nt);return n<0||s<0||n>=i.W||s>=i.W?null:i.boxes[n+s*i.W]};function Mn(i,t,e,n){let s=Ec(i,t,e);if(!s)return!0;for(let r of s){let a=t-ve(t,r[0],r[2]),l=e-ve(e,r[1],r[3]);if(a*a+l*l<n*n-1e-9)return!0}return!1}var Vn=(i,t,e,n=0)=>{let s=Math.floor(t/Me),r=Math.floor(e/Me);return s>=0&&r>=0&&s<i.N&&r<i.N&&i.stand[n][s+r*i.N]===1};function Pn(i,t,e,n,s){let r=Math.max(1,Math.ceil(Ut(e,n)/.2));for(let a=0;a<r;a++){let l=t.x+e/r,h=t.z+n/r,c=Ec(i,l,h);if(!c)return;for(let f=0;f<3;f++)for(let o of c){let u=ve(l,o[0],o[2]),p=ve(h,o[1],o[3]),v=l-u,M=h-p,m=Ut(v,M);if(!(m>=s))if(m>1e-6)l=u+v/m*s,h=p+M/m*s;else{let d=[l-o[0],o[2]-l,h-o[1],o[3]-h],b=d.indexOf(Math.min(...d));b===0?l=o[0]-s:b===1?l=o[2]+s:b===2?h=o[1]-s:h=o[3]+s}}if(!Ec(i,l,h)||Mn(i,l,h,s-.01))return;t.x=l,t.z=h}}function ai(i,t,e,n,s,r=0){let a=Math.floor(Math.min(t,n)/Nt),l=Math.floor(Math.max(t,n)/Nt),h=Math.floor(Math.min(e,s)/Nt),c=Math.floor(Math.max(e,s)/Nt),f=n-t,o=s-e,u=Math.max(1,Math.ceil(Ut(f,o)/1)),p=-1;for(let v=0;v<=u;v++){let M=Math.floor((t+f*v/u)/Nt),m=Math.floor((e+o*v/u)/Nt),d=M+m*i.W;if(d===p)continue;p=d;let b=M<0||m<0||M>=i.W||m>=i.W?null:i.boxes[d];if(!b)return!1;for(let I of b){let w=0,L=1;for(let[D,_,E,W]of[[t,f,I[0]-r,I[2]+r],[e,o,I[1]-r,I[3]+r]])if(Math.abs(_)<1e-9){if(D<=E||D>=W){w=2;break}}else{let H=(E-D)/_,G=(W-D)/_;H>G&&([H,G]=[G,H]),w=Math.max(w,H),L=Math.min(L,G)}if(w<L)return!1}}return a<=l&&h<=c}var Pr=(i,t,e)=>{let n=Math.floor(t/Nt),s=Math.floor(e/Nt);return n<0||s<0||n>=i.W||s>=i.W?-1:i.tile[n+s*i.W]};function Ls(i,t,e,n=!0){if(Vn(i,t,e))return[t,e];let s=i.N,r=ve(Math.floor(t/Me),0,s-1),a=ve(Math.floor(e/Me),0,s-1),l=null,h=1/0;for(let u=1;u<s&&!(l&&(u-1)*Me>Math.sqrt(h));u++)for(let p=-u;p<=u;p++)for(let[v,M]of[[p,-u],[p,u],[-u,p],[u,p]]){let m=r+v,d=a+M;if(m<0||d<0||m>=s||d>=s||!i.stand[0][m+d*s])continue;let b=(m+.5)*Me,I=(d+.5)*Me,w=(b-t)**2+(I-e)**2;w<h&&(h=w,l=[b,I])}if(!l||!n)return l;let[c,f]=l,o=Math.sqrt(h);for(let u=Me;u>.01;u/=2){let p=Math.min(1,u/o),v=c+(t-c)*p,M=f+(e-f)*p;Mn(i,v,M,Is.heroR+.001)||(c=v,f=M)}return[c,f]}function ef(i,t,e,n,s){let r=Is.heroR+.01;if(ai(i,t,e,n,s,r))return[[n,s]];let a=i.N,l=i.stand[0],h=(W,H)=>{let G=Ls(i,W,H,!1);return Math.floor(G[0]/Me)+Math.floor(G[1]/Me)*a},c=h(t,e),f=h(n,s),o=f%a,u=f/a|0,p=i._g||=new Float32Array(a*a),v=i._b||=new Int32Array(a*a);p.fill(1/0),p[c]=0,v[c]=-1;let M=[[0,c]],m=W=>{let H=M.push(W)-1;for(;H;){let G=H-1>>1;if(M[G][0]<=M[H][0])break;[M[G],M[H]]=[M[H],M[G]],H=G}},d=()=>{let W=M[0],H=M.pop();if(M.length){M[0]=H;let G=0;for(;;){let V=2*G+1;if(V>=M.length||(V+1<M.length&&M[V+1][0]<M[V][0]&&V++,M[G][0]<=M[V][0]))break;[M[V],M[G]]=[M[G],M[V]],G=V}}return W},b=W=>{let H=Math.abs(W%a-o),G=Math.abs((W/a|0)-u);return Math.max(H,G)+.4142*Math.min(H,G)},I=!1;for(;M.length;){let[W,H]=d();if(H===f){I=!0;break}if(W>p[H]+b(H)+.001)continue;let G=H%a,V=H/a|0;for(let B=-1;B<=1;B++)for(let S=-1;S<=1;S++){if(!S&&!B)continue;let O=G+S,$=V+B,A=O+$*a;if(!l[A]||S&&B&&(!l[G+S+V*a]||!l[G+$*a]))continue;let N=p[H]+(S&&B?1.4142:1);N<p[A]-1e-4&&(p[A]=N,v[A]=H,m([N+b(A),A]))}}if(!I)return null;let w=[];for(let W=f;W!==-1;W=v[W])w.push([(W%a+.5)*Me,((W/a|0)+.5)*Me]);w.reverse(),w.push([n,s]);let L=[],D=t,_=e,E=0;for(;E<w.length;){let W=Math.min(w.length-1,E+60);for(;W>E&&!ai(i,D,_,w[W][0],w[W][1],r);)W--;L.push(w[W]),[D,_]=w[W],E=W+1}return L}function nf(i,t,e,n=34){let s=i.N,r=i.stand[1],a=i._d||=new Uint16Array(s*s);a.fill(65535);let l=Vn(i,t,e,1)?[t,e]:fx(i,t,e);if(!l)return a;let h=[Math.floor(l[0]/Me)+Math.floor(l[1]/Me)*s];a[h[0]]=0;for(let c=1;h.length&&c<n/Me;c++){let f=[];for(let o of h)for(let u of[o+1,o-1,o+s,o-s])r[u]&&a[u]===65535&&(a[u]=c,f.push(u));h=f}return a}var fx=(i,t,e)=>{for(let n=1;n<8;n++)for(let s=-n;s<=n;s++)for(let[r,a]of[[s,-n],[s,n],[-n,s],[n,s]])if(Vn(i,t+r*Me,e+a*Me,1))return[t+r*Me,e+a*Me];return null};function sf(i,t,e,n){let s=i.N,r=Math.floor(e/Me),a=Math.floor(n/Me),l=t[r+a*s],h=null;for(let f=-2;f<=2;f++)for(let o=-2;o<=2;o++){let u=r+o+(a+f)*s;t[u]<l&&(l=t[u],h=[(r+o+.5)*Me-e,(a+f+.5)*Me-n])}if(!h)return[0,0];let c=Ut(...h)||1;return[h[0]/c,h[1]/c]}var rf=i=>new ne(i),oi=4,Xe={uTime:{value:0},uMap:{value:null},uSeen:{value:null},uSize:{value:120},uHero:{value:new ct},uCam:{value:new ct},uGlow:{value:1},uLow:{value:0},uFlash:{value:Array.from({length:oi},()=>new we(0,0,0,0))},uFlashC:{value:Array.from({length:oi},()=>new ct)},uDim:{value:0}},Lr=`
uniform sampler2D uMap; uniform sampler2D uSeen; uniform float uSize, uTime, uGlow, uDim; uniform vec3 uHero; uniform vec4 uFlash[${oi}]; uniform vec3 uFlashC[${oi}];
const vec3 COLD = vec3(.072, .105, .205), WARM = vec3(1.0, .47, .15), LAMP = vec3(1.0, .76, .48), EMBER = vec3(.25, .85, .62);
const vec3 KEY = vec3(-.42, .80, .43);
vec3 lit(vec3 p, vec3 n, float up) {
  vec4 m = texture2D(uMap, p.xz / uSize); float seen = texture2D(uSeen, p.xz / uSize).r;
  float key = smoothstep(-.25, .75, dot(n, KEY)); float flick = .93 + .07 * sin(uTime * 9. + p.x * .7) * sin(uTime * 6.3 + p.z * .9);
  float rise = 1. - .1 * clamp(p.y, 0., 4.);
  vec3 c = COLD * (.55 + 1.15 * key) * (.35 + .65 * m.g); c += WARM * m.r * m.r * 2.3 * flick * (.55 + .6 * key) * uGlow; c += EMBER * m.b * .9;
  vec2 d = p.xz - uHero.xz; float l = length(d); float lamp = 1. / (1. + .055 * l * l) * smoothstep(17., 5., l); float face = .62 + .38 * dot(n, normalize(vec3(-d.x, 2.6, -d.y)));
  c += LAMP * lamp * .62 * face * (.45 + .55 * m.g) * rise;
  for (int i = 0; i < ${oi}; i++) { vec3 q = uFlash[i].xyz - p; float r = length(q); c += uFlashC[i] * smoothstep(uFlash[i].w, 0., r) * (.6 + .4 * dot(n, q / max(r, .01))); }
  return c * seen * (1. - uDim);
}
vec3 grade(vec3 c) { c *= 1.18; c = c * (1. + c * .16) / (1. + c * .62); float g = dot(c, vec3(.3, .55, .15)); c = mix(vec3(g), c, 1.12); c = max(c, 0.); return pow(c, vec3(1. / 2.2)); }
`;function af(i,t=!1){let e=new Ge;return e.colorSpace=Qe,e.flipY=!1,e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=mn,t&&(e.wrapS=e.wrapT=ms),new Promise((n,s)=>{let r=new Image;r.onload=()=>{e.image=r,e.needsUpdate=!0,n(e)},r.onerror=()=>s(new Error("\u56FE\u6CA1\u6253\u5F00")),r.src=i})}var Ds=260;function of(i,t,e,{edge:n=!0}={}){let s=t.J,r=new Float32Array(s*3*4*Ds),a=new ei(r,s*3,Ds,rn,xn);a.needsUpdate=!0;let l=`uniform sampler2D uBones; attribute vec4 position4; attribute vec4 joints; attribute vec4 weights; attribute vec4 smoothN; attribute float aRow; attribute vec4 aTint; attribute vec4 aMark; uniform float uScale;
  vec4 r0, r1, r2; // the three rows of this vertex's own place, mixed from its joints
  void add(float j, float w) { if (w <= 0.) return; int x = int(j + .5) * 3, y = int(aRow + .5); r0 += texelFetch(uBones, ivec2(x, y), 0) * w; r1 += texelFetch(uBones, ivec2(x + 1, y), 0) * w; r2 += texelFetch(uBones, ivec2(x + 2, y), 0) * w; }
  void skin() { r0 = r1 = r2 = vec4(0.); add(joints.x, weights.x); add(joints.y, weights.y); add(joints.z, weights.z); add(joints.w, weights.w); float t = weights.x + weights.y + weights.z + weights.w; r0 /= t; r1 /= t; r2 /= t; }
  vec3 place(vec4 p) { return vec3(dot(r0, p), dot(r1, p), dot(r2, p)); } vec3 way(vec3 n) { return vec3(dot(r0.xyz, n), dot(r1.xyz, n), dot(r2.xyz, n)); }`,h={uBones:{value:a},uBody:{value:0}},c={},f=(M,m)=>{let d=V=>{let B=new Wi;return B.setAttribute("position",new fe(M.P,4)),B.setAttribute("norm",new fe(M.N,4,!0)),B.setAttribute("smoothN",new fe(M.O,4,!0)),B.setAttribute("uv",new fe(M.U,2,!0)),B.setAttribute("joints",new fe(M.J,4)),B.setAttribute("weights",new fe(M.W,4,!0)),B.setIndex(new fe(V,1)),B.boundingSphere=new On(new ct,1e6),B},b=new ni(new Float32Array(Ds),1),I=new ni(new Float32Array(Ds*4),4),w=new ni(new Float32Array(Ds*4),4);for(let V of[b,I,w])V.setUsage(Sr);let L=[d(M.I),d(M.L||M.I)];for(let V of L)V.setAttribute("aRow",b),V.setAttribute("aTint",I),V.setAttribute("aMark",w),V.instanceCount=0;let D={...Xe,...h,uPic:{value:m},uScale:{value:M.scale}},_=l.replace("attribute vec4 position4;",""),E=new Ae({uniforms:D,glslVersion:null,vertexShader:`${_} attribute vec4 norm; varying vec2 vUv; varying vec3 vN, vP; varying vec4 vTint, vMark; varying float vH;
      void main() { skin(); vec4 p = vec4(position * uScale, 1.); vP = place(p); vN = normalize(way(norm.xyz)); vUv = uv; vTint = aTint; vMark = aMark; vH = p.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`${Lr} uniform sampler2D uPic; uniform vec3 uCam; varying vec2 vUv; varying vec3 vN, vP; varying vec4 vTint, vMark; varying float vH;
      float hash(vec2 p) { return fract(sin(dot(floor(p), vec2(41.3, 289.1))) * 43758.5); }
      void main() { if (vMark.w > 0. && hash(vP.xz * 22. + vP.y * 31.) < vMark.w) discard; vec3 n = normalize(vN), a = texture2D(uPic, vUv).rgb; a = mix(a, a * vTint.rgb * 1.6, .55); vec3 v = normalize(uCam - vP);
        float t = dot(n, KEY), step2 = smoothstep(-.12, .12, t) * .45 + smoothstep(.42, .62, t) * .25; vec3 l = lit(vec3(vP.x, 0., vP.z), vec3(0., 1., 0.), 1.); vec3 c = a * (l * (.55 + step2) + vec3(.045, .05, .07) * (1. + step2));
        float rim = pow(1. - max(dot(n, v), 0.), 3.) * smoothstep(-.3, .6, n.y + .35); c += rim * (l * .55 + vec3(.05, .08, .13)); c += vMark.rgb * (.25 + rim * 2.2) ; c = mix(c, vec3(1.35, 1.25, 1.1), vTint.a); gl_FragColor = vec4(grade(c), 1.); }`}),W=new Ae({uniforms:D,side:Ve,vertexShader:`${_} varying vec4 vMark; varying vec3 vP; void main() { skin(); vec3 p = place(vec4(position * uScale, 1.)), n = way(smoothN.xyz); vP = p; vMark = aMark; vec4 c = projectionMatrix * viewMatrix * vec4(p, 1.); vec2 d = (projectionMatrix * viewMatrix * vec4(n, 0.)).xy; float w = length(vMark.rgb) > .01 ? .0046 : .0027; c.xy += (dot(n, n) > .1 ? normalize(d + 1e-5) : vec2(0.)) * vec2(projectionMatrix[0][0] / projectionMatrix[1][1], 1.) * w * c.w; c.z += .0004 * c.w; gl_Position = c; }`,fragmentShader:`${Lr} varying vec4 vMark; varying vec3 vP; float hash(vec2 p) { return fract(sin(dot(floor(p), vec2(41.3, 289.1))) * 43758.5); } void main() { if (vMark.w > 0. && hash(vP.xz * 22. + vP.y * 31.) < vMark.w) discard; vec3 c = vec3(.018, .014, .026) + vMark.rgb * 1.5; gl_FragColor = vec4(grade(c), 1.); }`}),H=new Ae({uniforms:D,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:jl,stencilRef:0,stencilZPass:Jl,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`${_} varying float vA; void main() { skin(); vec3 p = place(vec4(position * uScale, 1.)); float h = max(p.y, 0.); vA = (1. - aMark.w) * (1. - smoothstep(1.2, 4., h)); p.xz += vec2(.34, -.30) * h; p.y = .075; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(.0, .0, .015, .5 * vA); }"}),G=[new Ce(L[1],H),n?new Ce(L[0],W):null,new Ce(L[0],E)];return G.forEach((V,B)=>{V&&(V.frustumCulled=!1,V.renderOrder=[1,4,3][B],i.add(V))}),{m:M,geos:L,row:b,tint:I,mark:w,n:0,parts:G}};for(let M of["hero","warrior","archer","ghoul","lord","keeper"])c[M]=f(t.meshes[M],e[t.meshes[M].pic]);let o=0,u=new Float32Array(s*12),p=new Float32Array(s*12),v=(M,m,d)=>{let b=t.clips[M],I=Math.min(b.frames-1.001,Math.max(0,m*30)),w=Math.floor(I),L=I-w,D=b.M,_=w*s*12,E=_+s*12;if(b.frames<2){d.set(D.subarray(0,s*12));return}for(let W=0;W<s*12;W++)d[W]=D[_+W]+(D[E+W]-D[_+W])*L};return{kinds:c,begin(){o=0;for(let M in c)c[M].n=0},draw(M){if(o>=Ds)return;let m=c[M.kind],d=o++,b=m.n++;if(v(M.clip,M.t,u),M.mix<1&&M.from){v(M.from,M.ft,p);let $=M.mix*M.mix*(3-2*M.mix);for(let A=0;A<u.length;A++)u[A]=p[A]+(u[A]-p[A])*$}if(M.over&&M.over.k>0){v(M.over.clip,M.over.t,p);for(let $=2;$<=14;$++)for(let A=$*12;A<$*12+12;A++)u[A]+=(p[A]-u[A])*M.over.k}let I=M.size||1,w=I*(M.squash||1),L=I/Math.sqrt(M.squash||1),D=Math.cos(M.yaw),_=Math.sin(M.yaw),E=M.lean||0,W=Math.cos(E),H=Math.sin(E),G=[D*L,_*H*w,_*W*L,0,W*w,-H*L,-_*L,D*H*w,D*W*L],V=[M.x,M.y||0,M.z],B=d*s*12;for(let $=0;$<s;$++){let A=$*12;for(let N=0;N<3;N++)for(let q=0;q<4;q++)r[B+A+N*4+q]=G[N*3]*u[A+q]+G[N*3+1]*u[A+4+q]+G[N*3+2]*u[A+8+q]+(q===3?V[N]:0)}m.row.array[b]=d;let S=M.tint||[.62,.62,.62];m.tint.array.set([S[0],S[1],S[2],M.flash||0],b*4);let O=M.mark||[0,0,0];m.mark.array.set([O[0],O[1],O[2],M.fade||0],b*4)},end(){a.needsUpdate=!0;for(let M in c){let m=c[M];for(let d of m.geos)d.instanceCount=m.n;for(let d of m.parts)d&&(d.visible=m.n>0&&d.userData.off!==!0);m.row.needsUpdate=m.tint.needsUpdate=m.mark.needsUpdate=!0}},edges(M){for(let m in c)c[m].parts[1]&&(c[m].parts[1].userData.off=!M)},count:()=>o}}var Dr=class{constructor(t){this.clip=t,this.t=0,this.from=null,this.ft=0,this.mix=1,this.pace=1,this.span=.12,this.loop=!0,this.stop=1/0}go(t,{fade:e=.12,loop:n=!0,at:s=0,pace:r=1,end:a=1/0,again:l=!1}={}){this.pace=r,!(this.clip===t&&!l)&&(this.from=this.clip,this.ft=this.t,this.fp=this.loop?this.pace:0,this.clip=t,this.t=s,this.mix=e>0?0:1,this.span=e,this.loop=n,this.stop=a)}tick(t,e){let n=e[this.clip];this.t+=t*this.pace,this.loop?this.t>n.time&&(this.t%=n.time):this.t=Math.min(this.t,Math.min(n.time,this.stop)),this.mix<1&&(this.mix=Math.min(1,this.mix+t/this.span))}};var Rc=1.15,lf=8,cf=4;function Cc(i,t){let e=i.meshes[t];if(e.flat)return e.flat;let n=[];for(let s=0;s<e.I.length;s+=3){let r=[];for(let a=0;a<3;a++){let l=e.I[s+a];r.push({x:e.P[l*4]*e.scale,y:e.P[l*4+1]*e.scale,z:e.P[l*4+2]*e.scale,a:e.N[l*4]/127,b:e.N[l*4+1]/127,c:e.N[l*4+2]/127,u:e.U[l*2],v:e.U[l*2+1]})}n.push(r)}return e.flat=n}function zo(i,t,e){let n=i.meshes[t];if(n.low||={},n.low[e])return n.low[e];let s=n.max[1],r=.42,a=e-r,l=[];for(let h of Cc(i,t)){if(Math.min(h[0].y,h[1].y,h[2].y)>s-r-.02){l.push(h.map(o=>({...o,y:o.y-(s-e)})));continue}let f=[];for(let o=0;o<3;o++){let u=h[o],p=h[(o+1)%3];if(u.y<=a&&f.push(u),u.y<=a!=p.y<=a){let v=(a-u.y)/(p.y-u.y),M={};for(let m in u)M[m]=u[m]+(p[m]-u[m])*v;f.push(M)}}for(let o=1;o+1<f.length;o++)l.push([f[0],f[o],f[o+1]])}return n.low[e]=l}function hf(i,t,e){let{W:n,tile:s}=i,r=Ai(Gn(i.seed,i.depth,55)),a=new Rn,l=new Map,h=[],c=[],f=[],o=(A,N)=>A>=0&&N>=0&&A<n&&N<n&&s[A+N*n]>=0,u=(A,N,q,nt,P=0,z=1,J=1)=>{let k=Math.floor(N/Nt/lf)+Math.floor(nt/Nt/lf)*64,st=l.get(k);st||l.set(k,st={P:[],N:[],U:[],C:[]});let j=Math.cos(P),lt=Math.sin(P);for(let _t of A){let At=_t.map(vt=>[vt.a*j+vt.c*lt,vt.b,-vt.a*lt+vt.c*j]);At[0][2]<-.5&&At[1][2]<-.5&&At[2][2]<-.5||At[0][1]<-.5&&At[1][1]<-.5||_t.forEach((vt,Et)=>{st.P.push(N+(vt.x*j+vt.z*lt)*z,q+vt.y*z,nt+(-vt.x*lt+vt.z*j)*z),st.N.push(At[Et][0]*127,At[Et][1]*127,At[Et][2]*127,J*100),st.U.push(vt.u,vt.v)})}},p=(A,...N)=>u(Cc(t,A),...N),v=Math.PI/2;for(let A=0;A<n;A++)for(let N=0;N<n;N++){if(!o(N,A))continue;let q=s[N+A*n],nt=(N+.5)*Nt,P=(A+.5)*Nt,z=se(r),J=i.last&&q===i.end,k=.92+se(r)*.14;if(q>=100||!J&&z<.3)for(let[st,j]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let lt=se(r);p(lt<.1?"floor_tile_small_broken_A":lt<.2?"floor_tile_small_broken_B":"floor_tile_small",nt+st,0,P+j,ye(r,0,3)*v,1,k*(.95+se(r)*.1))}else z>.97&&!J?p("floor_dirt_large",nt,0,P,ye(r,0,3)*v,1,k):p("floor_tile_large",nt,0,P,ye(r,0,3)*v,1,k)}let M=[];for(let A=0;A<n;A++)for(let N=0;N<n;N++){if(!o(N,A))continue;let q=s[N+A*n],nt=(N+.5)*Nt,P=(A+.5)*Nt;if(!o(N,A-1)){let z=se(r),J=q>=100?"wall":z<.12?"wall_cracked":z<.2?"wall_archedwindow_gated":z<.26?"wall_arched":"wall";p(J,nt,0,P-Nt/2,0),M.push({x:nt,z:P-Nt/2+.5,room:q,plain:J==="wall"})}o(N,A+1)||u(zo(t,"wall",Rc),nt,0,P+Nt/2,0),o(N-1,A)||u(zo(t,"wall",Rc),nt-Nt/2,0,P,v),o(N+1,A)||u(zo(t,"wall",Rc),nt+Nt/2,0,P,v)}let m=(A,N,q,nt=1)=>{h.push({x:A,z:q,k:nt}),c.push({x:A,y:N,z:q,k:nt})},d=0,b={x:null};for(let A of M)if(d++,d%2===(A.room>=100?9:0))p("torch_mounted",A.x,1.75,A.z,0,1.15),m(A.x,2.45,A.z+.55);else if(A.plain&&A.room<100){let N=se(r);N<.3?p(We(r,["banner_patternA_red","banner_shield_red","banner_thin_red"]),A.x,.1,A.z-.5,0):N<.42?p("sword_shield",A.x,2.2,A.z+.02,0,.8):N<.5&&p("trunk_medium_A",A.x+se(r)-.5,0,A.z+.55,0,.9)}for(let A of i.props){if(A.kind==="jamb"){p("column",A.x,0,A.z,0,1.12);continue}if(A.kind==="pillar"){let q=se(r)<.4;u(zo(t,"pillar",2.6),A.x,0,A.z,0),(q||i.last)&&(p("torch_mounted",A.x,1.35,A.z+.72,0,1),m(A.x,1.95,A.z+1.25,.9));continue}let N=A.v||0;A.kind==="barrels"?p(["barrel_large","barrel_small_stack","keg","barrel_small_stack"][N],A.x,0,A.z,N*v,.88):A.kind==="crates"?(p("box_large",A.x-.2,0,A.z-.2,.1*N,.95),p("box_large",A.x+.45,0,A.z+.5,.5+N,.5),N>1&&p("bottle_A_brown",A.x-.2,1.42,A.z-.2,0,.8)):A.kind==="rubble"?p("rubble_half",A.x-.95,0,A.z,0,.5):(p(N>1?"table_long_broken":"table_long_decorated_A",A.x,0,A.z,N%2?Math.PI:0,.86),N<2&&m(A.x,1.35,A.z,.55))}for(let[A,N]of i.fires||[]){p("rubble_half",A-.5,-.05,N,0,.24),h.push({x:A,z:N,k:.95});for(let[q,nt,P]of[[0,0,.55],[.25,.1,.4],[-.25,.12,.4]])c.push({x:A+q,y:P,z:N+nt,k:P>.5?1.7:1.1})}for(let A of i.chests){let N=A.gold?"chest_gold":"chest";p(N,A.x,0,A.z,0,.95),f.push({kind:N,x:A.x,z:A.z})}let I=n*cf,w=new Uint8Array(I*I*4),L=new Float32Array(I*I),D=A=>(A+.5)/cf*(Nt/1)*(1/1),_=n*Nt/I;for(let A of h){let q=Math.max(0,Math.floor((A.x-10)/_)),nt=Math.min(I-1,Math.ceil((A.x+10)/_)),P=Math.max(0,Math.floor((A.z-10)/_)),z=Math.min(I-1,Math.ceil((A.z+10)/_));for(let J=P;J<=z;J++)for(let k=q;k<=nt;k++){let st=(k+.5)*_,j=(J+.5)*_;if(!o(Math.floor(st/Nt),Math.floor(j/Nt)))continue;let lt=Math.hypot(st-A.x,j-A.z);if(lt>10)continue;let _t=1-lt/10,At=A.k*_t*_t*(.35+.65/(1+lt*lt*.09));At>.01&&(lt<1||ai(i,A.x,A.z,st,j))&&(L[k+J*I]+=At)}}let E=i.out;for(let A=0;A<I;A++)for(let N=0;N<I;N++){let q=(N+.5)*_,nt=(A+.5)*_,P=N+A*I;if(!o(Math.floor(q/Nt),Math.floor(nt/Nt))){w[P*4+1]=60;continue}let z=0,J=0;for(let j=-1;j<=1;j++)for(let lt=-1;lt<=1;lt++){let _t=N+lt,At=A+j;if(_t<0||At<0||_t>=I||At>=I)continue;let vt=lt||j?1:2;z+=L[_t+At*I]*vt,J+=vt}w[P*4]=Math.min(255,Math.sqrt(Math.min(1,z/J))*255);let k=0;for(let[j,lt]of[[.45,0],[-.45,0],[0,.45],[0,-.45],[.8,.8],[-.8,.8],[.8,-.8],[-.8,-.8]])Mn(i,q+j,nt+lt,.28)&&k++;w[P*4+1]=255*(Mn(i,q,nt,.02)?.3:1-k*.085);let st=Math.hypot(q-E[0],nt-E[1]);w[P*4+2]=i.last?0:Math.max(0,1-st/5)**2*200,w[P*4+3]=255}let W=new ei(w,I,I,rn);W.minFilter=W.magFilter=Be,W.needsUpdate=!0;let H=new Uint8Array(n*n),G=new Float32Array(n*n),V=new Float32Array(n*n),B=new ei(H,n,n,mr);B.minFilter=B.magFilter=Be,B.unpackAlignment=1,B.needsUpdate=!0;let S=new Ae({uniforms:{...Xe,uPic:{value:e}},vertexShader:"attribute vec4 norm; varying vec2 vUv; varying vec3 vN, vP; varying float vT; void main() { vUv = uv; vN = norm.xyz; vT = norm.w * 1.27; vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${Lr} uniform sampler2D uPic; uniform vec3 uCam; varying vec2 vUv; varying vec3 vN, vP; varying float vT;
    void main() { vec3 n = normalize(vN); vec3 to = uCam - uHero; float along = dot(vP - uHero, to) / dot(to, to); // what stands between the eye and the hero lets the eye through
      if (vP.y > 1.2 && vP.z > uHero.z + .3 && along > 0.02) { vec3 off = vP - uHero - to * along; float hole = smoothstep(1.7, .9, length(off - vec3(0., .6, 0.))); vec2 g = mod(gl_FragCoord.xy, 4.); float th = fract(dot(floor(g), vec2(.5, .3125)) + .0625); if (hole * .85 > th) discard; }
      vec3 a = texture2D(uPic, vUv).rgb; float grey = dot(a, vec3(.33)); a = mix(a, vec3(grey) * vec3(.93, .98, 1.1), .25) * vT; vec3 l = lit(vP + vec3(n.x, 0., n.z) * .75, n, 0.); float foot = .72 + .28 * smoothstep(0., 1.1, vP.y + step(.5, n.y) * 2.); gl_FragColor = vec4(grade(a * l * foot * 1.25), 1.); }`});for(let A of l.values()){let N=new nn;N.setAttribute("position",new fe(new Float32Array(A.P),3)),N.setAttribute("norm",new fe(new Int8Array(A.N),4,!0)),N.setAttribute("uv",new fe(new Uint16Array(A.U),2,!0)),N.computeBoundingSphere();let q=new Ce(N,S);q.matrixAutoUpdate=!1,a.add(q)}let O=f.map(A=>{let N=t.meshes[A.kind+"_lid"],q=Cc(t,A.kind+"_lid"),nt=[],P=[],z=[];for(let j of q)for(let lt of j)nt.push(lt.x,lt.y,lt.z),P.push(lt.a*127,lt.b*127,lt.c*127,100),z.push(lt.u,lt.v);let J=new nn;J.setAttribute("position",new fe(new Float32Array(nt),3)),J.setAttribute("norm",new fe(new Int8Array(P),4,!0)),J.setAttribute("uv",new fe(new Uint16Array(z),2,!0));let k=S.clone();k.uniforms=S.uniforms,k.vertexShader=S.vertexShader.replace("vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);","vN = mat3(modelMatrix) * norm.xyz; vP = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);");let st=new Ce(J,k);return st.position.set(A.x+N.hinge[0]*.95,N.hinge[1]*.95,A.z+N.hinge[2]*.95),st.scale.setScalar(.95),a.add(st),st});return{group:a,light:W,seen:B,glows:c,torches:h,reveal:(A,N=!1)=>{let q=nt=>{for(let P=0;P<n;P++)for(let z=0;z<n;z++)if(s[z+P*n]===nt)for(let J=-1;J<=1;J++)for(let k=-1;k<=1;k++)z+k>=0&&P+J>=0&&z+k<n&&P+J<n&&(V[z+k+(P+J)*n]=1,N&&(G[z+k+(P+J)*n]=.999))};if(!(A<0)){q(A);for(let nt of i.halls)nt.rooms.includes(A)&&q(100+nt.id)}},roomAt:(A,N)=>Pr(i,A,N),seenAt:(A,N)=>G[Math.floor(A/Nt)+Math.floor(N/Nt)*n]||0,openLid:A=>{O[A]&&(O[A].userData.open=!0)},tick(A){let N=!1;for(let q=0;q<V.length;q++)G[q]<V[q]&&(G[q]=Math.min(1,G[q]+A*2.2),H[q]=G[q]*255,N=!0);N&&(B.needsUpdate=!0);for(let q of O)q.userData.open&&q.rotation.x>-1.9&&(q.rotation.x-=A*6)},dispose(){a.traverse(A=>{A.geometry?.dispose(),A.material?.dispose()}),W.dispose(),B.dispose()}}}var ln=i=>{let t=new ne(i);return[t.r,t.g,t.b]},Kt={foe:ln(16734764),shot:ln(16757575),ice:ln(5885951),tomb:ln(13134847),own:ln(16761963),shock:ln(9425151),echo:ln(16755021),pull:ln(10147839),way:ln(6550194),gold:ln(16764762),blood:ln(13777454),bone:ln(15918796),heal:ln(8257434),dust:ln(7037527)};function Ns(i,t){let e=new Wi;e.setAttribute("position",new fe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let n={};for(let[s,r]of Object.entries(t))n[s]=new ni(new Float32Array(i*r),r),n[s].setUsage(Sr),e.setAttribute(s,n[s]);return e.instanceCount=0,e.boundingSphere=new On(new ct,1e6),{g:e,A:n}}var Us=(i,t,e,n)=>{let s=new Ce(t,e);return s.frustumCulled=!1,s.renderOrder=n,i.add(s),s};function uf(i){let e=Ns(160,{aAt:4,aSize:4,aInk:4,aWay:4});Us(i,e.g,new Ae({uniforms:Xe,side:sn,transparent:!0,depthWrite:!1,blending:fr,blendSrc:dr,blendDst:As,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute vec4 aAt, aSize, aInk, aWay; uniform float uSize; varying vec2 vP, vG; varying vec4 vS, vI, vW; void main() { vec2 q = position.xy; vS = aSize; vI = aInk; vW = aWay; float form = aSize.z; vec2 p = form > 1.5 ? vec2(q.x * (aSize.y * .5 + .1), (q.y * .5 + .5) * aSize.x) : q * (aSize.x + .12); vP = p; float s = sin(aAt.z), c = cos(aAt.z); vec3 w = vec3(aAt.x + p.x * c + p.y * s, aAt.w, aAt.y - p.x * s + p.y * c); vG = w.xz / uSize; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }",fragmentShader:`uniform float uTime; uniform sampler2D uSeen; varying vec2 vP, vG; varying vec4 vS, vI, vW; void main() { float shown = smoothstep(.05, .4, texture2D(uSeen, vG).r); if (shown <= 0.) discard; float r = length(vP), R = vS.x, a = 0., px = fwidth(r) * 1.2 + .012, line = .07; float in1, edge, k;
      if (vS.z > 1.5) { float dx = vS.y * .5 - abs(vP.x), dy = min(vP.y, R - vP.y); float d = min(dx, dy); in1 = smoothstep(-px, px, d); edge = in1 * (1. - smoothstep(line, line + px * 2., d)); k = vP.y / R; }
      else { float half1 = vS.y * .5; float ang = abs(atan(vP.x, vP.y)); float d = R - r; if (vS.z > .5) d = min(d, (half1 - ang) * max(r, .05)); in1 = smoothstep(-px, px, d); edge = in1 * (1. - smoothstep(line, line + px * 2., d)); k = r / R; }
      float full = step(k, vS.w); float front = in1 * smoothstep(.10, 0., abs(k - vS.w)) * step(.01, vS.w) * step(vS.w, .995); a = in1 * (.12 + .26 * full) * vW.x + edge * .95 * vW.y + front * .5 * vW.x; if (vW.z != 0.) { float t = atan(vP.x, vP.y) + uTime * vW.z; a += in1 * smoothstep(.55, 1., sin(t * 3. - k * 7.)) * .35 * smoothstep(0., .4, k); }
      gl_FragColor = vec4(pow(vI.rgb * (1. + edge * .5 + front), vec3(1. / 2.2)), min(1., a) * vI.a * shown); if (gl_FragColor.a < .004) discard; }`}),2);let n=0,s=(O,$,A,N,q,nt,P,z,J=1,k=1,st=1,j=0,lt=.1)=>{if(n>=160)return;let _t=n++*4;e.A.aAt.array.set([O,$,A,lt],_t),e.A.aSize.array.set([N,q,nt,P],_t),e.A.aInk.array.set([...z,J],_t),e.A.aWay.array.set([k,st,j,0],_t)},r=24,a=Ns(r,{aAt:4,aSize:4,aInk:4});Us(i,a.g,new Ae({uniforms:Xe,transparent:!0,depthWrite:!1,side:sn,blending:Si,vertexShader:"attribute vec4 aAt, aSize, aInk; varying vec2 vP; varying vec4 vS, vI; void main() { vec2 p = position.xy * aSize.x; vP = p; vS = aSize; vI = aInk; float s = sin(aAt.w), c = cos(aAt.w); vec3 w = vec3(aAt.x + p.x * c + p.y * s, aAt.y + p.x * .12 * aSize.w, aAt.z - p.x * s + p.y * c); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }",fragmentShader:"varying vec2 vP; varying vec4 vS, vI; void main() { float r = length(vP) / vS.x, h = vS.y * .5, t = atan(vP.x, vP.y) * vS.w; float head = mix(-h, h, min(1., vS.z * 2.6)), back = head - t; if (abs(t) > h || back < 0.) discard; float tail = 1. - smoothstep(0., h * 1.5, back); float in1 = mix(.5, .8, clamp(back / h * .5, 0., 1.)); float band = smoothstep(in1, .94, r) * smoothstep(1., .965, r); float a = band * tail * (1. - smoothstep(.45, 1., vS.z)); vec3 c = mix(vI.rgb, vec3(1.), smoothstep(.86, .97, r) * .75); gl_FragColor = vec4(c * a * vI.a * 1.5, 1.); }"}),7);let l=[],h=(O,$,A,N,q,nt,P,z,J=.2,k=1)=>{l.push({x:O,y:$,z:A,yaw:N,r:q,arc:nt,side:P,ink:z,life:J,t:0,power:k}),l.length>r&&l.shift()},c=900,f=Ns(c,{aAt:4,aInk:4,aGo:4}),o=[];Us(i,f.g,new Ae({transparent:!0,depthWrite:!1,blending:fr,blendSrc:Ga,blendDst:As,vertexShader:"attribute vec4 aAt, aInk, aGo; varying vec2 vQ; varying vec4 vI; varying float vS; void main() { vQ = position.xy; vI = aInk; vS = aGo.w; vec4 c = viewMatrix * vec4(aAt.xyz, 1.); vec3 g = (viewMatrix * vec4(aGo.xyz, 0.)).xyz; vec2 d = length(g.xy) > .01 ? normalize(g.xy) : vec2(0., 1.), n = vec2(-d.y, d.x); float s = aAt.w; c.xy += n * position.x * s + d * position.y * s * (1. + aGo.w * length(g.xy)); gl_Position = projectionMatrix * c; }",fragmentShader:"varying vec2 vQ; varying vec4 vI; varying float vS; void main() { float d = length(vQ); float a = vS < 0. ? smoothstep(1., .2, d) * .5 : smoothstep(1., .55, d); vec3 c = vI.rgb * a; gl_FragColor = vec4(c * (vS < 0. ? 1. : 1.6) * min(1., vI.a), a * vI.a * (vS < 0. ? 1. : .0)); }"}),8);let u=(O,$,A,N,q,{v:nt=5,up:P=3,size:z=.07,life:J=.4,yaw:k=null,wide:st=1,soft:j=!1,fall:lt=12,spread:_t=0}={})=>{for(let At=0;At<O;At++){o.length>=c&&o.shift();let vt=k==null?Math.random()*6.283:k+(Math.random()-.5)*2*st,Et=nt*(.35+Math.random()*.8),Ct=_t*Math.random();o.push({x:$+Math.sin(vt)*Ct,y:A,z:N+Math.cos(vt)*Ct,vx:Math.sin(vt)*Et,vy:P*(.3+Math.random()),vz:Math.cos(vt)*Et,ink:q,size:z*(.6+Math.random()*.8),life:J*(.6+Math.random()*.7),t:0,soft:j,fall:lt})}},p=220,v=Ns(p,{aAt:4,aInk:4});Us(i,v.g,new Ae({uniforms:Xe,transparent:!0,depthWrite:!1,blending:Si,vertexShader:"uniform sampler2D uSeen; uniform float uSize; attribute vec4 aAt, aInk; varying vec2 vQ; varying vec4 vI; varying float vK; void main() { vQ = position.xy; vI = aInk; float seen = texture2D(uSeen, aAt.xz / uSize).r; vK = aAt.x * 1.7 + aAt.z; vec4 c = viewMatrix * vec4(aAt.xyz, 1.); c.xy += position.xy * aAt.w * seen; gl_Position = projectionMatrix * c; }",fragmentShader:`uniform float uTime; varying vec2 vQ; varying vec4 vI; varying float vK; float h(vec2 p) { return fract(sin(dot(p, vec2(27.1, 61.7))) * 4375.5); } float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main() { float t = uTime + vK; vec2 q = vQ * vec2(1.25, 1.); float halo = pow(max(0., 1. - length(vQ)), 2.2) * .30; q.y += .52; float wob = (n(vec2(q.x * 3., q.y * 2.4 - t * 3.6)) - .5) * .55 * smoothstep(0., 1., q.y + .3); float w = .22 * (1. - smoothstep(.05, .95, q.y)) + .02; float f = smoothstep(w, w * .35, abs(q.x + wob * .45)) * smoothstep(-.12, .08, q.y) * smoothstep(1., .4, q.y + (n(vec2(t * 4., vK)) - .5) * .3); vec3 c = mix(vI.rgb, vec3(1., .92, .62), f * smoothstep(.55, 0., q.y)) * f * vI.a * 1.25 + vI.rgb * halo * (.9 + .1 * sin(t * 11.)); gl_FragColor = vec4(c, 1.); }`}),6);let M=0,m=(O,$,A,N,q,nt=1)=>{if(M>=p)return;let P=M++*4;v.A.aAt.array.set([O,$,A,N],P),v.A.aInk.array.set([...q,nt],P)},d="0123456789+!\u95EA\u907F\u514D\u75AB\u66B4\u62A4\u76FE\u6253\u65AD\u6EA2\u51FA\u51BB\u7ED3\u7729\u6655",b=420,I=document.createElement("canvas"),w=64;I.width=w*8,I.height=w*4;let L=I.getContext("2d");L.textAlign="center",L.textBaseline="middle",L.lineJoin="round",[...d].forEach((O,$)=>{let A=$%8*w+w/2,N=Math.floor($/8)*w+w/2+3;L.font=$<12?`900 ${w*.86}px "Arial Black", "Segoe UI", sans-serif`:`800 ${w*.72}px "PingFang SC", "Microsoft YaHei", sans-serif`,L.lineWidth=11,L.strokeStyle="#00f",L.strokeText(O,A,N),L.fillStyle="#f00",L.fillText(O,A,N)});let D=new ir(I);D.minFilter=mn;let _=Ns(b,{aAt:4,aCh:4,aInk:4});Us(i,_.g,new Ae({uniforms:{uSheet:{value:D}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"attribute vec4 aAt, aCh, aInk; varying vec2 vU; varying vec4 vI; void main() { vec2 cell = vec2(mod(aCh.x, 8.), floor(aCh.x / 8.)); vec2 q = position.xy * .5 + .5; vU = vec2((cell.x + q.x) / 8., 1. - (cell.y + 1. - q.y) / 4.); vI = aInk; vec4 c = projectionMatrix * viewMatrix * vec4(aAt.xyz, 1.); float s = aAt.w; vec2 asp = vec2(projectionMatrix[0][0] / projectionMatrix[1][1], 1.); c.xy += (position.xy * s + vec2(aCh.y * s, aCh.z)) * asp * c.w; gl_Position = c; }",fragmentShader:"uniform sampler2D uSheet; varying vec2 vU; varying vec4 vI; void main() { vec4 t = texture2D(uSheet, vU); float a = t.a * vI.a; if (a < .02) discard; gl_FragColor = vec4(mix(vec3(.05, .03, .06), vI.rgb, smoothstep(.3, .75, t.r)), a); }"}),12);let E=[],W=(O,$,A,N,q,nt=1,{life:P=.75,rise:z=.11,pop:J=1}={})=>{E.length>70&&E.shift(),E.push({s:[...String(O)].map(k=>d.indexOf(k)).filter(k=>k>=0),x:$+(Math.random()-.5)*.5,y:A,z:N,ink:q,size:nt,t:0,life:P,rise:z,pop:J,side:(Math.random()-.5)*.03})},H=260,G=Ns(H,{aAt:4,aVal:4,aInk:4});Us(i,G.g,new Ae({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"attribute vec4 aAt, aVal, aInk; varying vec2 vQ; varying vec4 vV, vI; varying vec2 vA; void main() { vQ = position.xy * .5 + .5; vV = aVal; vI = aInk; vec4 c = projectionMatrix * viewMatrix * vec4(aAt.xyz, 1.); vec2 asp = vec2(projectionMatrix[0][0] / projectionMatrix[1][1], 1.); vec2 s = vec2(aAt.w, aVal.w); vA = s; c.xy += position.xy * s * asp * c.w; gl_Position = c; }",fragmentShader:"varying vec2 vQ; varying vec4 vV, vI; varying vec2 vA; void main() { vec2 b = vec2(vA.y * .22 / vA.x, .22); vec2 q = (vQ - b * .5) / (1. - b); vec3 c = vec3(.03, .02, .04); float a = .85; if (q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) { c = q.x < vV.x ? vI.rgb * (.8 + .4 * q.y) : q.x < vV.y ? vec3(.95, .85, .7) : vec3(.10, .07, .09); if (q.x < vV.z && q.y > .55) c = vec3(.45, .8, 1.); } gl_FragColor = vec4(c, a * vI.a); }"}),11);let V=0,B=(O,$,A,N,q,nt,P,z=.036,J=.0052,k=1)=>{if(V>=H)return;let st=V++*4;G.A.aAt.array.set([O,$,A,z],st),G.A.aVal.array.set([N,q,nt,J],st),G.A.aInk.array.set([...P,k],st)},S=(O,$)=>{O.g.instanceCount=$;for(let A of Object.values(O.A))A.clearUpdateRanges?.(),$&&A.addUpdateRange?.(0,$*A.itemSize),A.needsUpdate=$>0};return{ground:s,sweep:h,spark:u,flame:m,say:W,life:B,begin(){n=M=V=0},clear(){l.length=o.length=E.length=0},end(O){let $=0;for(let A=l.length-1;A>=0;A--){let N=l[A];if(N.t+=O,N.t>=N.life){l.splice(A,1);continue}a.A.aAt.array.set([N.x,N.y,N.z,N.yaw],$*4),a.A.aSize.array.set([N.r,N.arc,N.t/N.life,N.side],$*4),a.A.aInk.array.set([...N.ink,N.power],$*4),$++}S(a,$),$=0;for(let A=o.length-1;A>=0;A--){let N=o[A];if(N.t+=O,N.t>=N.life){o[A]=o[o.length-1],o.pop();continue}N.vy-=N.fall*O,N.x+=N.vx*O,N.y+=N.vy*O,N.z+=N.vz*O,N.y<.08&&(N.y=.08,N.vy*=-.35,N.vx*=.7,N.vz*=.7),N.soft&&(N.vx*=.94,N.vz*=.94);let q=1-N.t/N.life;f.A.aAt.array.set([N.x,N.y,N.z,N.soft?N.size*(1.6-q):N.size*(.4+.6*q)],$*4),f.A.aInk.array.set([...N.ink,N.soft?q*.4:Math.min(1,q*2)],$*4),f.A.aGo.array.set([N.vx,N.vy,N.vz,N.soft?-1e-6:.16],$*4),$++}S(f,$),$=0;for(let A=E.length-1;A>=0;A--){let N=E[A];N.t+=O;let q=N.t/N.life;if(q>=1){E.splice(A,1);continue}let nt=.021*N.size*(1+N.pop*.7*Math.max(0,1-N.t/.11)),P=N.rise*(1-(1-q)**2),z=Math.min(1,(1-q)*3);N.s.forEach((J,k)=>{$>=b||(_.A.aAt.array.set([N.x,N.y,N.z,nt],$*4),_.A.aCh.array.set([J,(k-(N.s.length-1)/2)*(J>11?1.6:1.18),P,0],$*4),_.A.aInk.array.set([...N.ink,z],$*4),$++)})}S(_,$),S(e,n),S(v,M),S(G,V)}}}var{skills:Ic,mobs:dx,boss:px,feel:Fs,powers:mx}=Ie,Ri=i=>{let t=new ne(i);return[t.r,t.g,t.b]},ff=[1,.95,.85],pf={clip:"2H_Melee_Attack_Slice",from:4,hit:11.5,end:17},gx={clip:"1H_Melee_Attack_Slice_Diagonal",from:6,hit:12,end:18},xx={clip:"2H_Melee_Attack_Chop",from:10,hit:25,end:31},df={clip:"1H_Melee_Attack_Jump_Chop",from:6,hit:22,end:29},_x={"MO-01":{kind:"warrior",size:.86,walk:"Walking_D_Skeletons",pace:1.7,idle:"Idle_Combat",blow:{clip:"1H_Melee_Attack_Chop",from:3,hit:17,end:24},tint:[.66,.64,.6]},"MO-02":{kind:"archer",size:.84,walk:"Walking_D_Skeletons",pace:1.7,idle:"Idle_Combat",blow:{clip:"2H_Ranged_Aiming",from:0,hit:14,end:20},shot:!0,tint:[.62,.6,.7]},"MO-03":{kind:"ghoul",size:.68,walk:"Running_C",pace:1.35,idle:"Idle_B",blow:{clip:"Dualwield_Melee_Attack_Slice",from:4,hit:17.5,end:25},tint:[.5,.78,.42]},"BO-01":{kind:"lord",size:1.95,walk:"Walking_D_Skeletons",pace:.95,idle:"Idle_Combat",blow:pf,tint:[.72,.52,.66]}},Pc={"EA-01":Ri(16757051),"EA-02":Ri(5227519),"EA-03":Ri(15262463),"EA-04":Ri(8257387)},ko=["#cfc8bb","#7fa8ff","#ffd34d","#ff8a3c"],vx=ko.map(i=>Ri(i));async function mf(i,t,{phone:e=!1,onNote:n=()=>{}}={}){let s=new Lo({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!0,alpha:!1});s.setClearColor(329226,1),s.outputColorSpace=Hi,s.info.autoReset=!1;let r=new js,a=new tn(34,1,4,90),l={};for(let[y,Q]of Object.entries(t.pictures))l[y]=await af(Q);let h=of(r,t,l),c=uf(r),f=null,o=null,u=null,p=new Map,v=[],M=new Map,m=new Map,d=[],b={x:0,z:0,zoom:1,shift:0,shake:0,shakeT:0,amp:0},I=1,w=1,L=1,D=0,_=0,E=0,W=new ct(0,.78,.626),H=new Rn;r.add(H);let G=y=>{let Q=t.meshes[y],Y=new nn,R=new Float32Array(Q.n*3);for(let X=0;X<Q.n;X++)for(let at=0;at<3;at++)R[X*3+at]=Q.P[X*4+at]*Q.scale;return Y.setAttribute("position",new fe(R,3)),Y.setAttribute("uv",new fe(Q.U,2,!0)),Y.setIndex(new fe(Q.I,1)),Y},V={potion:[G("bottle_A_brown"),"tomb",.75],gold:[G("coin_stack_small"),"tomb",.6],item:[G("sword_shield_broken"),"tomb",.5],ticket:[G("key"),"tomb",.9],low:[G("stool"),"tomb",.4],arrow:[G("arrow"),"bone",1.5]},B=(y,Q)=>new ys({map:l[y],color:new ne(Q,Q,Q)}),S={tomb:B("tomb",.85),bone:B("bone",1)},O=y=>{let[Q,Y,R]=V[y]||V.item,X=new Ce(Q,S[Y]);return X.scale.setScalar(R),X},$=new ar(.16,.3,1,10,1,!0);$.translate(0,.5,0);let A=y=>new Ae({uniforms:{uC:{value:rf(y)},uK:{value:1}},transparent:!0,depthWrite:!1,side:sn,blending:Si,vertexShader:"varying vec2 vU; varying vec3 vN; void main() { vU = uv; vN = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 uC; uniform float uK; varying vec2 vU; varying vec3 vN; void main() { float e = pow(abs(normalize(vN).z), 1.6); gl_FragColor = vec4(uC * pow(1. - vU.y, 1.5) * e * uK, 1.); }"}),N=ko.map(y=>A(y)),q=A(6550194),nt=(y,Q,Y,R,X,at=.2,C=1)=>{let x=E++%oi;P[x]={x:y,y:Q,z:Y,r:R,c:X,life:at,t:0,k:C}},P=Array(oi).fill(null),z=(y,Q)=>{y>=b.amp*(1-b.shakeT/(b.shake||1))&&(b.amp=y,b.shake=Q/60,b.shakeT=0)},J=y=>{D=Math.max(D,y/60)};function k(){let y=i.getBoundingClientRect();w=Math.max(1,y.width),L=Math.max(1,y.height),s.setPixelRatio(I),s.setSize(w,L,!1),a.aspect=w/L,a.updateProjectionMatrix()}let st=()=>({actor:new Dr("2H_Melee_Idle"),flash:0,x:0,z:0,yaw:0,tilt:0,hurt:0}),j=st(),lt={idle:"2H_Melee_Idle",run:"Running_A"};function _t(y){o=y,f&&(r.remove(f.group),f.dispose());for(let Q of M.values())H.remove(Q.mesh,Q.beam);M.clear();for(let Q of m.values())H.remove(Q);m.clear(),p.clear(),v.length=0,c.clear(),d.length=0,f=hf(y.floor,t,l.tomb),r.add(f.group),Xe.uMap.value=f.light,Xe.uSeen.value=f.seen,Xe.uSize.value=y.floor.size;for(let Q of y.seen)f.reveal(Q,!0);y.chests.forEach((Q,Y)=>{Q.open&&f.openLid(Y)}),j=st(),b.x=y.body.x,b.z=y.body.z;for(let Q of y.drops)At(Q,!0);u=null}function At(y,Q=!1){if(M.has(y.id))return;let Y=O(y.kind==="item"?(y.item.slot==="weapon","item"):y.kind==="high"?"low":y.kind),R={d:y,mesh:Y,t:Q?9:0,beam:null};y.kind==="item"&&y.item.rarity>=2&&(R.beam=new Ce($,N[y.item.rarity]),R.beam.renderOrder=5,R.high=y.item.rarity===3?7.5:2.4,H.add(R.beam)),H.add(Y),M.set(y.id,R)}let vt=y=>p.get(y);function Et(y){let Q=o.body;switch(y.type){case"act":{let Y=j;Y.act={...y,t:0},y.id==="EV-01"&&(c.spark(8,y.x,.2,y.z,Kt.dust,{v:2,up:1,size:.28,life:.5,soft:!0,fall:.5}),Y.actor.go("Dodge_Forward",{fade:.04,loop:!1,pace:2,again:!0}));break}case"blow":{let Y=y.id,R=Ic[Y];if(y.echo){c.ground(0,0,0,0,0,0,0,Kt.echo,0),d.push({kind:"slam",x:y.x,z:y.z,yaw:y.yaw,r:y.r,arc:y.arc*Hn,t:0,life:.38,ink:Kt.echo}),Ct(y,12,Kt.echo),nt(y.x+Math.sin(y.yaw)*2,1,y.z+Math.cos(y.yaw)*2,7,[1.2,.6,.2],.25);break}if(Y==="SK-01"){let X=j.act?.step?1:-1;c.sweep(y.x,1.05,y.z,y.yaw,y.r+.25,2.2,X,[1,.82,.5],.2)}else if(Y==="SK-02")d.push({kind:"slam",x:y.x,z:y.z,yaw:y.yaw,r:y.r,arc:y.arc*Hn,t:0,life:.45,ink:Kt.own}),Ct(y,22,Kt.own),z(.09,7),nt(y.x+Math.sin(y.yaw)*2,1,y.z+Math.cos(y.yaw)*2,8,[1.5,.8,.3],.28);else if(Y==="SK-06"){d.push({kind:"ring",x:y.x,z:y.z,r:y.r,t:0,life:.55,ink:Kt.own},{kind:"ring",x:y.x,z:y.z,r:y.r*.7,t:-.08,life:.5,ink:Kt.gold});for(let X=0;X<18;X++){let at=X/18*6.283;c.spark(3,y.x+Math.sin(at)*y.r*.6,.2,y.z+Math.cos(at)*y.r*.6,Kt.own,{v:4,up:7,size:.13,life:.7,yaw:at,wide:.4})}nt(y.x,1.6,y.z,15,[2.2,1.1,.4],.45),z(.3,12)}break}case"whirl":c.sweep(y.x,1,y.z,Q.yaw+y.n*2.1,3.05,6.1,1,[1,.7,.38],.26,.85),y.n%2&&c.spark(5,y.x,.2,y.z,Kt.dust,{v:5,up:.8,size:.24,life:.4,soft:!0,fall:1,spread:1.4});break;case"land":d.push({kind:"ring",x:y.x,z:y.z,r:y.r,t:0,life:.4,ink:Kt.own}),c.spark(24,y.x,.2,y.z,Kt.own,{v:6,up:5,size:.1,life:.5}),c.spark(12,y.x,.2,y.z,Kt.dust,{v:4,up:1.5,size:.4,life:.7,soft:!0,fall:1}),nt(y.x,1,y.z,9,[1.4,.8,.35],.3),z(.16,9);break;case"pull":d.push({kind:"pull",x:y.x,z:y.z,r:y.r,t:0,life:.35,ink:Kt.pull});break;case"cry":d.push({kind:"ring",x:Q.x,z:Q.z,r:4.2,t:0,life:.5,ink:Ri(16738874)}),nt(Q.x,1.6,Q.z,9,[1.6,.5,.2],.5),c.spark(20,Q.x,1.2,Q.z,Kt.foe,{v:3,up:4,size:.09,life:.7});break;case"hit":{let Y=vt(y.id);Y&&(Y.flash=Math.max(Y.flash,(y.big?Fs["F-HIT-04"].flash:2)+1),Y.hurt=.16,Y.shove=y.from);let R=Y?Y.high:1.4,X=R*.6;c.spark(y.crit?16:8,y.x,X,y.z,y.crit?Kt.gold:Kt.bone,{v:y.crit?9:6.5,up:3,size:y.crit?.1:.075,life:.32,yaw:y.from,wide:.9}),c.spark(1,y.x,X,y.z,[1,.9,.7],{v:0,up:0,size:y.crit?.8:.5,life:.09,fall:0});let at=y.big?Fs["F-HIT-04"]:y.crit?Fs["F-HIT-02"]:Fs["F-HIT-01"];J(at.stop),at.shake&&z(...at.shake),c.say(y.crit?y.n+"!":y.n,y.x,R+.35,y.z,y.crit?[1,.82,.2]:y.echo?[1,.72,.42]:y.weak?[.72,.9,1]:ff,at.size*(y.skill==="SK-03"?.85:1));break}case"immune":{let Y=vt(y.id);Y&&!(Y.saidAt>_-.5)&&(Y.saidAt=_,c.say("\u514D\u75AB",Y.x,Y.high+.4,Y.z,[.75,.72,.85],.9));break}case"break":{let Y=vt(y.id);Y&&(c.say("\u6253\u65AD",Y.x,Y.high+.5,Y.z,[.7,.95,1],.95),Y.act=null);break}case"dodged":c.say("\u95EA\u907F",Q.x,2.5,Q.z,[.65,1,.9],1.05);break;case"die":{let Y=vt(y.id);if(!Y)break;p.delete(y.id),J(y.lord?14:Fs["F-HIT-03"].stop),z(...y.lord?[.35,26]:Fs["F-HIT-03"].shake);let R=y.lord?.4:1+Math.random(),X=Y.actor;if(X.go("Death_C_Skeletons",{fade:.05,loop:!1,pace:y.lord?1:1.7,again:!0}),v.push({...Y,actor:X,vx:Math.sin(y.yaw)*R*3.4,vz:Math.cos(y.yaw)*R*3.4,t:0,life:y.lord?5:1.7,flash:2,bar:0}),c.spark(y.elite||y.lord?30:12,Y.x,.9,Y.z,Kt.bone,{v:5,up:5,size:.12,life:.7,yaw:y.yaw,wide:1.6}),y.lord){nt(Y.x,2,Y.z,18,[2,1.6,2.4],1.1);for(let at=0;at<3;at++)d.push({kind:"ring",x:Y.x,z:Y.z,r:5+at*2.4,t:-at*.12,life:.8,ink:Kt.tomb})}v.length>60&&v.shift();break}case"swing":{let Y=vt(y.id);if(!Y)break;y.shape?.form==="sector"&&(Y.lord||Y.elite)?c.sweep(Y.x,Y.lord?1.7:1.1,Y.z,y.shape.yaw,y.shape.r,y.shape.arc*Hn,-1,Y.lord?[.85,.5,1]:[1,.45,.3],.26,1.1):y.shape&&c.sweep(Y.x,.9,Y.z,y.shape.yaw,y.shape.r+.1,1.5,1,[1,.42,.3],.16,.6),y.name==="\u6A2A\u626B"&&z(.08,6),y.name==="\u51B2\u950B"&&z(.14,14);break}case"burst":{let Y=y.kind==="ice",R=Y?Kt.ice:Kt.tomb;d.push({kind:"ring",x:y.x,z:y.z,r:y.r,t:0,life:.35,ink:R}),c.spark(26,y.x,.3,y.z,R,{v:4,up:8,size:.13,life:.6,spread:y.r*.8}),nt(y.x,1,y.z,7,Y?[.4,1.1,1.7]:[1.1,.4,1.7],.3),z(.07,6);break}case"hurt":j.flash=3,j.hurt=.2,c.say(y.n,Q.x,2.3,Q.z,[1,.32,.26],1.15),c.spark(8,Q.x,1.1,Q.z,Kt.blood,{v:4,up:3,size:.08,life:.4}),y.n>o.sheet().life*.15&&z(.12,8);break;case"frozen":c.say("\u51BB\u7ED3",Q.x,2.6,Q.z,[.5,.88,1],1.2);break;case"heal":y.n>=1&&c.say("+"+Math.round(y.n),Q.x,2.4,Q.z,[.5,1,.6],.95);break;case"level":d.push({kind:"ring",x:Q.x,z:Q.z,r:3.4,t:0,life:.9,ink:Kt.gold}),c.spark(40,Q.x,.3,Q.z,Kt.gold,{v:1.4,up:7,size:.1,life:1.1,spread:.8,fall:4}),nt(Q.x,1.5,Q.z,11,[1.8,1.3,.5],.9);break;case"summon":d.push({kind:"ring",x:y.x,z:y.z,r:4,t:0,life:.6,ink:Ri(8257387)});break;case"stage":d.push({kind:"ring",x:y.x,z:y.z,r:8,t:0,life:.9,ink:Kt.tomb}),nt(y.x,2,y.z,16,[1.4,.4,2],1),z(.2,20);break;case"guard":d.push({kind:"ring",x:y.x,z:y.z,r:6,t:0,life:1.4,ink:Kt.tomb});break;case"drop":{let Y=o.drops.find(R=>R.id===y.id);Y&&At(Y),y.rarity===3&&nt(y.x,1.5,y.z,9,[2,.9,.25],.7);break}case"chest":f.openLid(o.chests.findIndex(Y=>Y.id===y.id)),c.spark(18,y.x,.8,y.z,Kt.gold,{v:2.5,up:5,size:.08,life:.8});break;case"room":f.reveal(y.room);break;case"shotEnd":y.own||c.spark(4,y.x,1,y.z,Kt.bone,{v:2,up:2,size:.05,life:.3});break;case"respawn":p.clear(),j=st(),b.x=Q.x,b.z=Q.z;break}}function Ct(y,Q,Y){for(let R=0;R<Q;R++){let X=y.yaw+(Math.random()-.5)*y.arc*Hn,at=(.25+Math.random()*.75)*y.r;c.spark(1,y.x+Math.sin(X)*at,.15,y.z+Math.cos(X)*at,R%3?Y:Kt.dust,{v:1.5,up:5+Math.random()*3,size:R%3?.1:.3,life:.55,soft:!(R%3),fall:R%3?14:2})}}let Bt=(y,Q,Y)=>(Q<Y?y.from+(y.hit-y.from)*Q/Math.max(1,Y):y.hit+Math.min(y.end-y.hit,(Q-Y)*1.15))/30,Ft=(y,Q,Y,R,X=.05)=>{(y.clip!==Q.clip||y.own!==Q.n)&&(y.go(Q.clip,{fade:X,loop:!1,again:!0}),y.own=Q.n),y.t=Bt(Q,Y,R),y.pace=0};function ce(y,Q){let Y=o.body,R=j.actor,X=Y.act;j.x+=(Y.x-j.x)*Q,j.z+=(Y.z-j.z)*Q,Ut(Y.x-j.x,Y.z-j.z)>1.4&&(j.x=Y.x,j.z=Y.z),j.yaw+=wi(j.yaw,Y.yaw)*Math.min(1,y*26);let at=0,C=0,x=j.yaw,tt=null,pt=Ut(Y.vx,Y.vz)>.012;if(o.floor.camp)R.go("Sit_Floor_Idle",{fade:0}),x=1.15;else if(o.phase==="dead")R.go("Death_A",{loop:!1,fade:.08});else if(Y.frozen>o.frame)R.pace=0;else if(X&&X.id==="SK-01")Ft(R,{...X.step?pf:gx,n:X.n},X.t,X.w);else if(X&&X.id==="SK-02")Ft(R,{...xx,n:X.n},X.t,X.w);else if(X&&X.id==="SK-06")Ft(R,{...df,n:X.n},X.t,X.w),at=X.t<X.w?Math.sin(Math.min(1,X.t/X.w)*Math.PI)*1.5:0;else if(X&&X.id==="SK-04"){let mt=X.t-X.w,it=Ic["SK-04"].air;mt<0?R.go("Jump_Start",{fade:.04,loop:!1,at:.25,pace:2}):(Ft(R,{...df,n:X.n},mt,it,.08),at=mt<it?4*2.2*(mt/it)*(1-mt/it):0)}else if(X&&X.id==="SK-03")X.t<X.w&&R.go("2H_Melee_Attack_Spinning",{fade:.06,at:0}),R.go("2H_Melee_Attack_Spinning",{fade:.06}),R.pace=X.end!=null?.6:1.45;else if(X&&X.id==="EV-01")C=.35;else if(pt?(R.go(lt.run,{fade:.1}),R.pace=Ut(Y.vx,Y.vz)*60/5.3):(R.go(lt.idle,{fade:.14}),R.pace=1),X&&X.id==="SK-05"){let mt=X.t+6;tt={clip:"Cheer",t:Math.min(.75,mt/26),k:Math.min(1,X.t/4)*(X.t>X.w+6?Math.max(0,1-(X.t-X.w-6)/5):1)}}R.tick(y,t.clips);let ut=Y.cry>o.frame,Mt=Y.frozen>o.frame,St=0,dt=Y.dodge>o.frame;h.draw({kind:"hero",x:j.x,y:at,z:j.z,yaw:x,size:.9,clip:R.clip,t:R.t,from:R.from,ft:R.ft,mix:R.mix,over:tt,lean:C,flash:j.flash>0?.65*Math.min(1,j.flash/2):0,tint:Mt?[.5,.9,1.3]:[.66,.62,.6],mark:jt==="hero"?ff:Mt?[.12,.5,.8]:ut?[.75,.2,.04]:dt?[.1,.5,.45]:[0,0,0]}),dt&&(j.ghost=(j.ghost||0)+1),ut&&Math.random()<y*22&&c.spark(1,j.x,.4,j.z,Kt.foe,{v:.7,up:3,size:.09,life:.7,spread:.5,fall:-1}),c.ground(j.x,j.z,j.yaw,.62,0,0,0,ut?Kt.foe:[1,.86,.55],.55,.5,.9)}let te=y=>{if(y.seenLen)return y.seenLen;let Q=y.shape,Y=0;for(;Y<Q.len&&!Mn(o.floor,Q.x+Math.sin(Q.yaw)*Y,Q.z+Math.cos(Q.yaw)*Y,.05);)Y+=.25;return y.seenLen=Math.max(.5,Math.min(Y,Q.len))};function Vt(y,Q,Y){let R=p.get(y.id),X=_x[y.kind],at=X.size*(y.elite?1.32:1)*(y.guard?.82:1);R||(R={id:y.id,kind:y.kind,actor:new Dr(y.lord&&!y.awake?"Idle_Combat":X.idle),x:y.x,z:y.z,yaw:y.yaw,flash:0,hurt:0,late:1,size:at,high:at*(y.lord?2.7:2.4),lord:y.lord,elite:y.elite,tint:X.tint.map(yt=>yt*(.9+y.id*37%20/100)),mark:y.elite?Pc[y.elite[0]].map(yt=>yt*.32):y.lord?[.16,.03,.22]:[0,0,0],body:X.kind,birth:y.born>o.frame?0:1},R.actor.t=y.id*.37%1,p.set(y.id,R)),R.x+=(y.x-R.x)*Y,R.z+=(y.z-R.z)*Y,Ut(y.x-R.x,y.z-R.z)>2&&(R.x=y.x,R.z=y.z),R.yaw+=wi(R.yaw,y.yaw)*Math.min(1,Q*14);let C=R.actor,x=y.act,tt=y.walked>=o.frame-1?Ut(y.vx,y.vz)*60:0,pt=0,ut=null,Mt=0,St=1,dt=0;if(y.born>o.frame){let yt=1-(y.born-o.frame)/(y.guard?90:40);pt=-2.4*at*.5*(1-yt),dt=1-yt,Math.random()<Q*30&&c.spark(1,y.x,.2,y.z,y.guard?Kt.tomb:Ri(8257387),{v:1,up:3,size:.1,life:.5,spread:.7}),C.go(X.idle)}else y.shift>0?(C.go("Taunt_Longer",{fade:.15,loop:!1,pace:1.6}),C.loop=!1,R.glow=1):y.stunTo>o.frame?C.pace=.25:x?(x.dash?x.t<x.wind?(Ft(C,{clip:"1H_Melee_Attack_Jump_Chop",from:2,hit:12,end:13,n:x},x.t,x.wind,.15),Mt=.18*(x.t/x.wind)):(C.go("Running_C",{fade:.06}),C.pace=2.4,Mt=.42):x.shot?(C.go("2H_Ranged_Aiming",{fade:.18}),C.pace=1):Ft(C,{...X.blow,n:x},x.t,x.wind,.1),R.after={blow:X.blow,t:0,w:x.wind,shot:!!x.shot,act:x}):R.after&&y.rest>0&&!R.after.act.dash?(R.after.t+=Q*60,R.after.shot?C.go("2H_Ranged_Shoot",{fade:.03,loop:!1,pace:1.6}):(C.t=Bt(R.after.blow,R.after.w+R.after.t,R.after.w),C.pace=0)):(R.after=null,tt>.4?(C.go(X.walk,{fade:.16}),C.pace=tt/3*X.pace*(y.kind==="MO-03"?.62:1)*(y.elite?.8:1)):(C.go(X.idle,{fade:.2}),C.pace=1));C.tick(Q,t.clips),R.flash>0&&(R.flash-=Q*60),R.hurt>0&&(R.hurt-=Q,St=1-.1*Math.sin(R.hurt/.16*Math.PI),Mt-=.16*(R.hurt/.16)*Math.cos(wi(R.yaw,R.shove||0))*-1);let mt=y.slowTo>o.frame,it=y.stunTo>o.frame,F=y.shieldTo>o.frame&&y.shield>0,xt=y.lord?.75+.25*Math.sin(_*4):1,ht=R.mark.map(yt=>yt*xt*(y.lord?y.stage:1));if(F&&(ht=[.42,.42,.6]),y.shift>0&&(ht=[.7,.2,1]),y.id===jt&&(ht=ht.map(yt=>yt+.42)),(x&&!x.shot?x.t/x.wind:0)>.55&&Math.floor(_*18)%2&&(ht=[.7,.2,.06]),h.draw({kind:R.body,x:R.x,y:pt,z:R.z,yaw:R.yaw,size:R.size,clip:C.clip,t:C.t,from:C.from,ft:C.ft,mix:C.mix,over:ut,lean:Mt,squash:St,tint:mt?[.45,.62,.95]:R.tint,flash:R.flash>0?.8:0,mark:ht,fade:dt}),x){let yt=x.shape,Ht=ve((x.t+1)/x.wind,0,1);x.shot?f.seenAt(y.x,y.z)>.3&&c.ground(yt.x,yt.z,yt.yaw,te(x),.34,2,Ht,Kt.shot,.75,.8,.8):x.t<=x.wind&&c.ground(yt.x,yt.z,yt.yaw,yt.form==="lane"?te(x):yt.r,yt.form==="lane"?yt.w:yt.arc?yt.arc*Hn:0,yt.form==="lane"?2:yt.form==="sector"?1:0,Ht,Kt.foe,y.lord||y.elite?1:.78)}y.elite&&c.ground(R.x,R.z,0,y.r+.35,0,0,0,Pc[y.elite[0]],.8,.4,.9,1.6),y.elite?.[1]&&c.ground(R.x,R.z,0,y.r+.55,0,0,0,Pc[y.elite[1]],.75,0,.9),F&&c.ground(R.x,R.z,0,y.r+.75,0,0,0,Kt.shock,.7,.5,1,-2),it&&Math.random()<Q*9&&c.spark(1,R.x,R.high,R.z,Kt.gold,{v:.8,up:1,size:.09,life:.5,spread:.3});let bt=Math.max(0,y.hp/y.max);R.late+=(bt-R.late)*Math.min(1,Q*5),!y.lord&&(bt<1||y.elite)&&y.awake&&c.life(R.x,R.high+.12,R.z,bt,R.late,F?y.shield/(y.max*.3):0,y.elite?[1,.62,.16]:[.86,.2,.17],y.elite?.062:.034,y.elite?.0072:.0046)}function Jt(y,Q=1,Y=!1){if(!o)return;let R=y,X=y;D>0&&(D-=y,X=y*.06),Y&&(X=0),_+=R,Xe.uTime.value=_;let at=o.body;h.begin(),c.begin();let C=X>0?1-Math.exp(-y*34):0;j.flash>0&&(j.flash-=y*60),ce(X,C);let x=30,tt=[];for(let it of o.foes)Math.abs(it.x-at.x)<24*me&&it.z-at.z<15&&at.z-it.z<24&&tt.push(it);for(let it of tt)Vt(it,X,C);if(tt.length<p.size)for(let it of p.keys())tt.some(F=>F.id===it)||p.delete(it);h.edges(tt.length<(e?45:130));for(let it=v.length-1;it>=0;it--){let F=v[it];if(F.t+=X,F.t>F.life){v.splice(it,1);continue}let xt=Math.exp(-F.t*5);F.x+=F.vx*X*xt,F.z+=F.vz*X*xt,F.actor.tick(X,t.clips),F.flash>0&&(F.flash-=X*60),h.draw({kind:F.body,x:F.x,y:0,z:F.z,yaw:F.yaw,size:F.size,clip:F.actor.clip,t:F.actor.t,from:F.actor.from,ft:F.actor.ft,mix:F.actor.mix,tint:F.tint,flash:F.flash>0?.8:0,fade:ve((F.t-F.life+.7)/.7,0,1)})}for(let it of o.zones){let F=ve((o.frame-it.from+1)/((it.at||it.to)-it.from),0,1);it.kind==="shock"?c.ground(it.x,it.z,0,it.r,0,0,0,Kt.shock,.85*Math.min(1,(it.to-o.frame)/30),.9,.9,1.4):it.kind==="echo"?c.ground(it.shape.x,it.shape.z,it.shape.yaw,it.shape.r,it.shape.arc*Hn,1,F,Kt.echo,.5,.6,.6):c.ground(it.x,it.z,0,it.r,0,0,F,it.kind==="ice"?Kt.ice:Kt.tomb,1)}at.act?.id==="SK-04"&&at.act.t<36&&c.ground(at.act.x,at.act.z,0,Ic["SK-04"].r,0,0,ve(at.act.t/36,0,1),Kt.own,.6);for(let it=d.length-1;it>=0;it--){let F=d[it];if(F.t+=X,F.t>F.life){d.splice(it,1);continue}if(F.t<0)continue;let xt=F.t/F.life,ht=1-(1-xt)**3;F.kind==="pull"?c.ground(F.x,F.z,0,F.r*(1-xt*.6),0,0,0,F.ink,.7*(1-xt),.3,1,-9):F.kind==="slam"?c.ground(F.x,F.z,F.yaw,F.r*(.35+.65*ht),F.arc,1,1,F.ink,(1-xt)*.95,1.5,1.1):c.ground(F.x,F.z,0,F.r*(.15+.85*ht),0,0,1,F.ink,(1-xt)*.9,.7,1.3)}for(let it of f.glows)Math.abs(it.x-at.x)<26*me&&Math.abs(it.z-at.z)<26&&(c.flame(it.x,it.y,it.z,.95*(.6+.4*it.k),[1,.42,.1]),Math.random()<X*1.5&&c.spark(1,it.x,it.y,it.z,[1,.5,.15],{v:.4,up:1.6,size:.03,life:1.2,fall:-.4}));let pt=o.rift?o.out:(!o.floor.last||o.lordDown)&&o.floor.out;pt&&f.seenAt(pt[0],pt[1])>.5?(c.ground(pt[0],pt[1],0,1.5,0,0,0,Kt.way,1,1,1,1.2),c.ground(pt[0],pt[1],0,.9,0,0,0,Kt.way,.8,.5,1,-2),Z.visible=!0,Z.position.set(pt[0],0,pt[1])):Z.visible=!1;let ut=new Set(o.drops.map(it=>it.id));for(let[it,F]of M)ut.has(it)||(H.remove(F.mesh),F.beam&&H.remove(F.beam),M.delete(it));for(let it of o.drops)M.has(it.id)||At(it,!0);for(let it of M.values()){it.t+=X;let F=f.seenAt(it.d.x,it.d.z)>.5;if(it.mesh.visible=F,it.beam&&(it.beam.visible=F),!F)continue;let xt=it.d.item?.rarity===3?.5:.28,ht=Math.min(1,it.t/xt),Tt=ht<1?1.4*(1-ht)*(1+ht*2.2):0;it.mesh.position.set(it.d.x,.32+Tt+(ht>=1?.05*Math.sin(_*2.4+it.d.x):0),it.d.z),it.mesh.rotation.set(it.d.kind==="item"?-.5:0,_*1.1+it.d.x,0),it.beam&&(it.beam.position.set(it.d.x,0,it.d.z),it.beam.scale.set(1,it.high*ht*(.96+.04*Math.sin(_*5)),1)),it.d.kind==="item"&&c.ground(it.d.x,it.d.z,0,.42+it.d.item.rarity*.08,0,0,0,vx[it.d.item.rarity],.9,it.d.item.rarity>1?1.4:.4,.9)}let Mt=new Set;for(let it of o.shots){if(Mt.add(it.id),it.own){c.sweep(it.x,.95,it.z,it.yaw,.95,1.7,1,[1,.72,.36],.09,.8);continue}let F=m.get(it.id);F||(F=O("arrow"),F.rotation.order="YXZ",H.add(F),m.set(it.id,F)),F.position.set(it.x,1.05,it.z),F.rotation.set(Math.PI/2,it.yaw,0),c.spark(1,it.x,1.05,it.z,Kt.shot,{v:.1,up:0,size:.06,life:.18,fall:0})}for(let[it,F]of m)Mt.has(it)||(H.remove(F),m.delete(it));f.tick(R),h.end(),c.end(X);for(let it=0;it<oi;it++){let F=P[it],xt=Xe.uFlashC.value[it];if(!F){xt.set(0,0,0);continue}F.t+=X;let ht=1-F.t/F.life;if(ht<=0){P[it]=null,xt.set(0,0,0);continue}Xe.uFlash.value[it].set(F.x,F.y,F.z,F.r),xt.set(...F.c).multiplyScalar(ht*ht*.9)}b.x+=(j.x-b.x)*(1-Math.exp(-y*9)),b.z+=(j.z-b.z)*(1-Math.exp(-y*9));let St=0,dt=0;if(b.shakeT<b.shake&&!Y){b.shakeT+=y;let it=1-b.shakeT/b.shake;St=Math.sin(_*91)*b.amp*it*1.6,dt=Math.sin(_*77+1)*b.amp*it*1.6}let mt=g()*b.zoom;a.position.set(b.x+b.shift+St+W.x*mt,W.y*mt,b.z+dt+.4+W.z*mt),a.lookAt(b.x+b.shift+St,0,b.z+dt+.4),Xe.uHero.value.set(j.x,0,j.z),Xe.uCam.value.copy(a.position),a.updateMatrixWorld(),s.info.reset(),s.render(r,a)}let me=1,jt=null;function g(){let y=w/L;return me=Math.min(1.2,Math.max(.6,y/1.6)),y>1.2?32:32*Math.min(1.35,1.2/y*.92)}let Z=new Ce($,q);Z.scale.set(4.5,5,4.5),Z.visible=!1,Z.renderOrder=5,r.add(Z);let K=new hr,U=new fn(new ct(0,1,0),0),ft=new ct;return{gl:s,cam:a,scene:r,folk:h,fx:c,eye:b,enter:_t,on:Et,draw:Jt,resize:k,setRatio(y){I=y,k()},ratio:()=>I,bodies:p,hero:()=>j,hover(y){jt=y},ground(y,Q){return K.setFromCamera({x:y/w*2-1,y:1-Q/L*2},a),K.ray.intersectPlane(U,ft)?[ft.x,ft.z]:null},screen(y,Q,Y){return ft.set(y,Q,Y).project(a),[(ft.x+1)/2*w,(1-ft.y)/2*L,ft.z<1]},seenAt:(y,Q)=>f?f.seenAt(y,Q):0,stats:()=>({calls:s.info.render.calls,tris:s.info.render.triangles,bodies:h.count()}),note:n,mobs:dx,boss:px,powers:mx}}var yx={"SK-01":'<path d="M5 19 15 9"/><path d="M13 4c4-1 7 2 7 7-3 1-6 0-8-2 0-2 0-4 1-5z" fill="currentColor"/>',"SK-02":'<path d="M12 3v9"/><path d="M8 5h8v5H8z" fill="currentColor"/><path d="M3 20l4-4 2 3 3-5 3 5 2-3 4 4"/>',"SK-03":'<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M21 3l-3.6 3.2L21 8.5z" fill="currentColor"/><path d="M15.5 12a3.5 3.5 0 1 1-1.4-2.8"/>',"SK-04":'<path d="M3 18C5 7 13 4 18 11"/><path d="M20.5 7.5 19 13l-5.2-2z" fill="currentColor"/><path d="M12 20h9"/>',"SK-05":'<path d="M4 10v4h3l5 4V6L7 10z" fill="currentColor"/><path d="M15 9c1.500 2 1.500 4 0 6M18 6.500c3 3.500 3 7.500 0 11"/>',"SK-06":'<path d="M12 4l2 5 5-2-2 5 4 3-5 1 0 5-4-3-4 3 0-5-5-1 4-3-2-5 5 2z" fill="currentColor" fill-opacity=".85"/>',"EV-01":'<path d="M4 8h7M3 12h6M4 16h7"/><path d="M12 5l8 7-8 7z" fill="currentColor"/>',potion:'<path d="M10 3h4v4l4 7a5 5 0 0 1-4.500 7h-3A5 5 0 0 1 6 14l4-7z"/><path d="M7.300 14h9.400a3.600 3.600 0 0 1-3.300 5h-2.800a3.600 3.600 0 0 1-3.300-5z" fill="currentColor"/>',take:'<path d="M12 3v11M7.500 10 12 14.500 16.500 10"/><path d="M4 16v4h16v-4"/>',weapon:'<path d="M6 21 15 8"/><path d="M12 3c5 0 8 3 8 8-3 0-7-1-9-4z" fill="currentColor"/>',chest:'<path d="M7 4l5 2 5-2 4 4-3 3v9H6v-9L3 8z" fill="currentColor" fill-opacity=".8"/>',head:'<path d="M5 18v-6a7 7 0 0 1 14 0v6h-5v-5h-4v5z" fill="currentColor" fill-opacity=".8"/><path d="M12 5V2"/>',hands:'<path d="M7 21v-6L4 10l2-1 3 3V5h2v6V4h2v7l1-6h2l-.500 7 2.500-1v4l-2 3v3z" fill="currentColor" fill-opacity=".8"/>',feet:'<path d="M8 3h6v10l6 3v4H7z" fill="currentColor" fill-opacity=".8"/>',neck:'<path d="M5 3c0 8 4 11 7 11s7-3 7-11"/><circle cx="12" cy="17.500" r="3.500" fill="currentColor"/>',ring:'<circle cx="12" cy="15" r="6"/><path d="M9 7l3-4 3 4-3 3z" fill="currentColor"/>',bag:'<path d="M6 9h12l1.500 11h-15z" fill="currentColor" fill-opacity=".35"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',skill:'<path d="M12 3l2.500 6 6.500.500-5 4 1.600 6.500L12 16.500 6.400 20 8 13.500l-5-4L9.500 9z" fill="currentColor" fill-opacity=".5"/>',menu:'<path d="M5 7h14M5 12h14M5 17h14"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',skull:'<path d="M5 11a7 7 0 0 1 14 0c0 3-1 4-2 5v4H7v-4c-1-1-2-2-2-5z" fill="currentColor" fill-opacity=".4"/><circle cx="9.500" cy="12" r="1.200" fill="currentColor"/><circle cx="14.500" cy="12" r="1.200" fill="currentColor"/>',gate:'<path d="M5 21V10a7 7 0 0 1 14 0v11"/><path d="M9 21V11a3 3 0 0 1 6 0v10z" fill="currentColor" fill-opacity=".6"/>',forge:'<path d="M4 9h13c2 0 3-1 4-2-1 5-4 6-7 6v3h3v3H7v-3h3v-3C6 13 4 12 4 9z" fill="currentColor" fill-opacity=".7"/>'},Ue=(i,t="")=>`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${yx[i]||""}</svg>`;var{rules:Wn,slots:Bo,affixes:Nr,powers:Mx,skills:Os,builds:Sx}=Ie,Ci=Object.keys(Bo),gf=["\u666E\u901A","\u9B54\u6CD5","\u7A00\u6709","\u4F20\u5947"],bx={weapon:["\u6218\u65A7","\u5288\u9AA8\u65A7","\u5B88\u5893\u5DE8\u65A7","\u65AD\u5934\u65A7"],chest:["\u76AE\u7532","\u94FE\u7532","\u677F\u7532","\u9AA8\u7532"],head:["\u76AE\u5E3D","\u94C1\u76D4","\u89D2\u76D4","\u517D\u9996\u76D4"],hands:["\u5E03\u624B\u5957","\u76AE\u624B\u5957","\u94C1\u624B\u5957","\u9AA8\u722A\u624B\u5957"],feet:["\u8349\u978B","\u76AE\u9774","\u94C1\u9774","\u884C\u519B\u9774"],neck:["\u9AA8\u94FE","\u94DC\u5760","\u94F6\u5760","\u72FC\u7259\u5760"],ring:["\u94DC\u6212","\u9AA8\u6212","\u94F6\u6212","\u5370\u6212"]},Go={"MO-01":{name:"\u6B65\u5175\u961F\u957F\u7684\u65AD\u6307",slot:"ring",power:"PW-01",affix:"AF-12"},"MO-02":{name:"\u795E\u5C04\u624B\u7684\u7F20\u624B",slot:"hands",power:"PW-05",affix:"AF-03"},"MO-03":{name:"\u98DF\u5C38\u8005\u7684\u5589\u9AA8",slot:"neck",power:"PW-02",affix:"AF-08"},"BO-01":{name:"\u5893\u7A74\u9886\u4E3B\u7684\u6218\u9774",slot:"feet",power:"PW-03",affix:"AF-17"},guard:{name:"\u5B88\u95E8\u4EBA\u7684\u80F8\u7532",slot:"chest",power:"PW-04",affix:"AF-14"}},wx=i=>Object.values(Nr).filter(t=>t.slots.includes(i)).map(t=>t.id),Vo=(i,t)=>{let e=Nr[i];return e.lo+(e.hi-e.lo)*(Math.min(t,20)-1)/19};function Ax(i,t,e,n=!1){return Nr[t].stat==="skill"?{id:t,v:e>=10?ye(i,1,2):1,skill:We(i,["SK-02","SK-03","SK-04","SK-05","SK-06"])}:{id:t,v:Vo(t,e)*(n?1.02+.08*se(i):.9+.2*se(i))}}function Ur(i,t,e,n,s={}){let r=s.slot||We(i,Ci),a=[0,ye(i,1,2),ye(i,3,4),3][n],l=Ei(i,wx(r));s.affix&&(l=[s.affix,...l.filter(c=>c!==s.affix)]);let h={id:t,slot:r,level:e,rarity:n,name:s.name||bx[r][Math.min(3,Math.floor((e-1)/5)+(n>1?1:0))],affixes:l.slice(0,a).map((c,f)=>Ax(i,c,e,!!s.affix&&f===0))};return n===3&&(h.power=s.power||We(i,Bo[r].powers),s.name||(h.name=Mx[h.power].name+"\xB7"+Bo[r].name)),s.name&&(h.relic=!0),h}function xf(i,t,e=0){let n=Wn.drop[t],s=[];if(se(i)<n.chance)for(let a=0;a<n.n;a++)s.push(ju(i,n.w));let r=Math.max(n.least||0,e);return r&&!s.length&&s.push(0),r&&Math.max(...s)<r&&(s[s.indexOf(Math.min(...s))]=r),s}var _f=()=>Object.fromEntries(Ci.map((i,t)=>[i,{id:t+1,slot:i,level:1,rarity:0,name:{weapon:"\u65E7\u65A7",chest:"\u65E7\u76AE\u7532",head:"\u65E7\u76AE\u5E3D",hands:"\u65E7\u624B\u5957",feet:"\u65E7\u978B",neck:"\u9EBB\u7EF3\u5760",ring:"\u94C1\u5708"}[i],affixes:[]}])),Lc=i=>{let t=Bo[i.slot];return t.dmg?t.dmg*t.by**(i.level-1):t.armor?t.armor*i.level:0};function Xn(i){let t={life:Wn.life+Wn.lifeUp*(i.level-1),armor:0,weapon:1,crit:Wn.crit,critBy:Wn.critBy,haste:0,tag:{},elite:0,slowed:0,vuln:1,cdr:0,rageMax:Wn.rageMax,rageGen:0,onKill:0,speed:0,dodgeCdr:0,control:0,melee:1,ranged:1,plus:{},powers:new Set};for(let e of Object.values(i.worn)){if(!e)continue;let n=Lc(e);e.slot==="weapon"?t.weapon=n:t.armor+=n,e.power&&t.powers.add(e.power);for(let s of e.affixes){let r=Nr[s.id].stat;r.startsWith("tag:")?t.tag[r.slice(4)]=(t.tag[r.slice(4)]||0)+s.v:r==="skill"?t.plus[s.skill]=(t.plus[s.skill]||0)+s.v:r==="critDmg"?t.critBy+=s.v:r==="vuln"?t.vuln*=1+s.v:r==="melee"||r==="ranged"?t[r]*=1-s.v:t[r]+=s.v}}return t.cdr=Math.min(.75,t.cdr),t}var Fr=(i,t)=>Math.min(Wn.drCap,i/(i+Wn.drPer*t)||0),zs=(i,t,e)=>i.skills[e]?i.skills[e]+(t.plus[e]||0):0,Or=(i,t)=>Os[i].mult+Os[i].up*(t-1);function Ho(i,t=Xn(i)){let e=1+t.crit*(t.critBy-1),n=f=>Os[f].tags.reduce((o,u)=>o+(t.tag[u]||0),0),s=1+t.haste,r=Os["SK-01"],a=f=>t.weapon*Or(f,zs(i,t,f))*(1+n(f)+t.elite*.15+t.slowed*.3)*e*(1+(t.vuln-1)*.3),l=60/(Math.ceil(r.wind/s)+r.active+Math.ceil(r.cancel/s)),h=l*a("SK-01")*(t.powers.has("PW-05")?1.3:1),c=r.gain*(1+t.rageGen);if(i.skills["SK-02"]){let f=Os["SK-02"],o=f.cost/c,u=o/l+(Math.ceil(f.wind/s)+2+Math.ceil(f.cancel/s))/60;h=Math.max(h,(o*a("SK-01")+a("SK-02")*(t.powers.has("PW-01")?1.5:1))/u)}if(i.skills["SK-03"]){let f=t.rageMax/20,o=f+t.rageMax/c/l;h=Math.max(h,(t.rageMax/c*a("SK-01")+f*4*a("SK-03"))/o)}return{dps:h,ehp:t.life/(1-Fr(t.armor,Math.max(1,i.level)))/(.5*t.melee+.5*t.ranged)}}function cn(i,t){let e=Ho(i),n=Ho({...i,worn:{...i.worn,[t.slot]:t}});return{dps:n.dps/e.dps-1,ehp:n.ehp/e.ehp-1,score:Wn.score[0]*(n.dps/e.dps-1)+Wn.score[1]*(n.ehp/e.ehp-1)}}function vf(i){let t=Nr[i.id],e=t.pct?`${(i.v*100).toFixed(1)}%`:`${Math.round(i.v*10)/10}`;return t.stat==="skill"?`${Os[i.skill].name}\u7B49\u7EA7 +${i.v}`:t.text.replace(/\[|\]/g,"").replace(/([+−])(N|%)$/,`$1${e}`).replace(/冷却缩减 %/,`\u51B7\u5374\u7F29\u51CF ${e}`)}function Wo(i){return Object.entries(Sx).filter(([,t])=>{let e=Object.values(i.worn).filter(Boolean);return i.skills[t.skills[0]]&&e.some(n=>n.power===t.power)&&t.affixes.filter(n=>e.some(s=>s.affixes.some(r=>r.id===n.id))).length>=2}).map(([t])=>t)}var{rules:Xt,skills:an,mobs:Dc,elite:Sn,boss:Se,powers:Zi,feel:yf}=Ie,on="EV-01",Ln="SK-04",Je="SK-03",Ii=i=>Math.ceil(Xt.xp0*Xt.xpBy**(i-1));function Nc(){return{level:1,xp:0,points:0,skills:{"SK-01":1},worn:_f(),bag:[],gold:0,low:0,high:0,tickets:0,made:100,best:0,runs:0,plans:[null,null],log:[],hunted:null,relics:{},formed:[],firsts:{},dry:0}}function zr({hero:i=Nc(),seed:t=1,depth:e=1,rift:n=null,saved:s=null,floor:r=null}={}){let a={frame:0,seed:t,depth:e,rift:n&&{...n,points:0,guard:!1,done:!1},hero:i,ev:[],foes:[],shots:[],zones:[],drops:[],serial:1,phase:"play",kills:0,deaths:0,fallen:[],ledger:{in:{},out:{}},clock:{fight:0,walk:0}},l={mind:Ai(Gn(t,e,2)),blow:Ai(Gn(t,e,3)),loot:Ai(Gn(t,e,4,i.runs))},h=!1,c=()=>{h&&!a.keepEvents&&(a.ev=[]),h=!1},f=(g,Z={})=>{c(),a.ev.push({type:g,frame:a.frame,...Z})};a.R=l,a.emit=f;let o=a.body={x:0,z:0,yaw:0,vx:0,vz:0,hp:0,rage:0,potions:Xt.potions,potionAt:0,cd:{},act:null,buf:null,path:null,goal:null,target:null,pick:null,use:null,cry:0,frozen:0,thaw:0,dodge:0,calm:0,spent:0,combat:!1,dead:!1,still:0},u=Xn(i);a.sheet=()=>u,a.refresh=()=>{let g=u;u=Xn(i),o.hp>0&&(o.hp=ve(o.hp+Math.max(0,u.life-g.life),1,u.life)),o.rage=Math.min(o.rage,u.rageMax)};let p=a.floor=r||tf({seed:t,depth:e,last:!n&&e%3===0,rift:n,first:!n&&i.runs===0&&e===1}),v=a.seen=new Set([p.start]),M=a.done=new Set;function m(g,Z,K,U,ft={}){let y=g==="BO-01",Q=y?Se:Dc[ft.like||g],Y=y?Xt.upHp**(e-3):Xt.upHp**(e-1),R=ft.elite||null,X=Math.max(1,Q.hp*Y*(R?Sn.hp:1)*(ft.hp||1)),at={id:a.serial++,kind:g,name:Q.name,x:Z,z:K,yaw:ft.yaw||0,r:Q.r*(R?Sn.r:1),wide:Math.min(.95,Q.r*(R?Sn.r:1)),hp:X,max:X,dmg:Q.dmg*(y?Xt.upDmg**(e-3):Xt.upDmg**(e-1))*(R?Sn.dmg:1),room:U,home:[Z,K],elite:R,lord:y,spawn:ft.spawn??-1,awake:!1,wakeAt:0,act:null,ready:0,slow:0,slowTo:0,vulnTo:0,stunTo:0,push:null,shield:0,shieldTo:0,flee:0,born:ft.born||0,called:!!ft.called,guard:!!ft.guard,vx:0,vz:0};return R&&(at.name=R.map(C=>Sn.affixes[C].name).join("\xB7")+"\u7684"+Q.name,at.ice=120,at.wall=180),ft.name&&(at.name=ft.name),y&&(at.stage=1,at.turn=0,at.callAt=0,at.tombAt=0,at.shift=0),a.foes.push(at),at}let d=a.gone=new Set(s?.gone||[]);function b(){p.spawns.forEach((g,Z)=>{d.has(Z)||m(g.kind,g.x,g.z,g.room,{elite:g.elite,yaw:g.yaw,spawn:Z})})}if(a.chests=p.chests.map((g,Z)=>({...g,id:"c"+Z,open:!!s?.chests?.includes(Z)})),b(),[o.x,o.z]=s?.at||p.into,o.hp=s?.hp??u.life,o.potions=s?.potions??o.potions,o.rage=s?.rage??0,s){for(let g of s.seen)v.add(g);for(let g of s.done)M.add(g);a.drops=s.drops.map(g=>({...g,id:a.serial++,born:-99})),a.lordDown=!!s.lordDown,a.taught=!!s.taught,a.deaths=s.deaths||0,a.ledger=s.ledger||a.ledger,s.rift&&a.rift&&Object.assign(a.rift,s.rift),l.loot.s=s.loot??l.loot.s}a.snapshot=()=>({at:Vn(p,o.x,o.z)?[o.x,o.z]:p.into,hp:o.hp,rage:o.rage,potions:o.potions,gone:[...d],seen:[...v],done:[...M],chests:a.chests.flatMap((g,Z)=>g.open?[Z]:[]),drops:a.drops.map(({id:g,...Z})=>Z),lordDown:!!a.lordDown,taught:!!a.taught,deaths:a.deaths,ledger:a.ledger,rift:a.rift,loot:l.loot.s});let I=(g,Z,K)=>{i[g]+=Z;let U=Z>0?a.ledger.in:a.ledger.out,ft=`${K}|${g}`;U[ft]=(U[ft]||0)+Math.abs(Z)};a.money=I;let w=g=>g.hp>0;function L(g){return g.vulnTo>a.frame||a.zones.some(Z=>Z.kind==="shock"&&Ut(Z.x-g.x,Z.z-g.z)<=Z.r+g.r)}function D(g,Z,K,U){if(!w(g)||g.shift>0||g.born>a.frame)return f("immune",{id:g.id}),0;let ft=an[Z],y=zs(i,u,Z),Q=0;for(let pt of ft.tags)Q+=u.tag[pt]||0;(g.elite||g.lord)&&(Q+=u.elite),g.slowTo>a.frame&&(Q+=u.slowed);let Y=L(g),R=se(l.blow)<u.crit,X=u.weapon*Or(Z,y)*K*(1+Q);o.cry>a.frame&&(X*=an["SK-05"].buff.by),Y&&(X*=u.vuln*Xt.vuln),R&&(X*=u.critBy),X=Math.max(1,Math.floor(X+1e-9));let at=g.shieldTo>a.frame?Math.min(g.shield,X):0;g.shield-=at;let C=X-at;g.hp-=C;let x=ft.tags.includes("ultimate");f("hit",{id:g.id,n:X,kept:at,crit:R,weak:Y,skill:Z,big:x,x:g.x,z:g.z,from:U.yaw??Uo(o.x,o.z,g.x,g.z),echo:!!U.echo}),_t(g,!0);let tt=U.yaw??Uo(U.x??o.x,U.z??o.z,g.x,g.z);if(w(g)&&!g.lord){let pt=ft.push?ft.push*(g.elite?.5:1):g.elite?0:R?yf["F-HIT-02"].push:yf["F-HIT-01"].push;pt&&!U.pull&&(g.push={x:Math.sin(tt)*pt,z:Math.cos(tt)*pt,t:ft.push?12:4,n:ft.push?12:4})}if(w(g)&&ft.slow){let pt=ft.slow.by*(g.lord?.5:1),ut=a.frame+Math.round(ft.slow.frames*(1+u.control));g.slow=g.slowTo>a.frame?Math.max(g.slow,pt):pt,g.slowTo=Math.max(g.slowTo,ut)}if(w(g)&&ft.stun&&(g.lord?f("immune",{id:g.id,stun:!0}):(g.stunTo=Math.max(g.stunTo,a.frame+Math.round(ft.stun*(g.elite?.5:1)*(1+u.control))),g.act&&(g.act=null,f("break",{id:g.id})))),g.lord)Ct(g);else if(g.elite?.includes("EA-04")&&!g.cried&&g.hp<=g.max*Sn.affixes["EA-04"].at&&w(g)){g.cried=!0;let pt=Sn.affixes["EA-04"];vt(g,pt.n,2).forEach(ut=>At(pt.who,ut,g.room)),f("summon",{id:g.id,x:g.x,z:g.z})}return w(g)||H(g,Z,tt),C}function _(g,Z,K=1,U={}){let ft=a.foes.filter(Q=>w(Q)&&Fo(g,Q.x,Q.z,Q.r)).sort((Q,Y)=>Q.id-Y.id),y=0;for(let Q of ft)w(Q)&&(D(Q,Z,K,U),y++);return y}function E(g){let Z=o.rage;o.rage=Math.min(u.rageMax,o.rage+g*(1+u.rageGen)),o.rage>Z&&f("rage",{n:o.rage-Z})}function W(g){if(o.rage-=g,u.powers.has("PW-04")){let Z=Zi["PW-04"];for(o.spent+=g;o.spent>=Z.per;){o.spent-=Z.per;for(let K of["SK-04","SK-05"])o.cd[K]>a.frame&&(o.cd[K]=Math.max(a.frame,o.cd[K]-Z.less));f("loop",{})}}}function H(g,Z,K){g.hp=0,a.kills++,g.spawn>=0&&d.add(g.spawn),f("die",{id:g.id,kind:g.kind,x:g.x,z:g.z,yaw:K,elite:!!g.elite,lord:g.lord,skill:Z}),u.onKill&&O(u.onKill);let U=g.lord?Se.xp:Dc[g.kind]?.xp||10;if(g.called||S(U*Xt.xpA*Xt.xpB**(e-1)*(g.elite?Sn.xp:1)),a.rift&&!a.rift.guard&&!g.called&&(a.rift.points=Math.min(Xt.rift.full,a.rift.points+(g.elite?Xt.rift.elite:Xt.rift.mob)),a.rift.points>=Xt.rift.full&&Et(g)),g.called||G(g),g.guard&&(a.rift.done=!0,a.out=[g.x,g.z],f("riftDone",{})),g.lord&&!g.guard){a.lordDown=!0;for(let ft of a.foes)ft.called&&w(ft)&&(ft.hp=0,f("die",{id:ft.id,kind:ft.kind,x:ft.x,z:ft.z,yaw:ft.yaw,skill:null}));a.zones=a.zones.filter(ft=>ft.kind==="shock"),f("lordDown",{})}g.room>=0&&g.room<100&&!M.has(g.room)&&!a.foes.some(ft=>w(ft)&&ft.room===g.room)&&(M.add(g.room),f("cleared",{room:g.room}))}function G(g){let Z=g.lord?"boss":g.elite?"elite":"mob",K=0,U={},ft=!a.taught&&i.runs===0&&e===1&&!a.rift&&Z==="mob";i.dry>=Xt.dry&&Z==="mob"&&(K=1),Z==="elite"&&!a.rift&&e%3===1&&!i.firsts["e"+i.runs]&&(K=3,i.firsts={["e"+i.runs]:!0,lord:i.firsts.lord},i.runs===0&&(U={slot:"weapon",power:"PW-05"}));let y=xf(l.loot,Z,0);K&&!y.length&&(y=[0]),K===3&&Math.max(...y)<3&&(y[y.indexOf(Math.min(...y))]=3),ft&&(a.taught=!0,y=[1],U={slot:"weapon"}),y.length&&(i.dry=0);let Q=!1;for(let at of y)(!Q&&(ft||K===3&&at===3)?U:{})!==U?B(g,Ur(l.loot,i.made++,e,at)):(Q=!0,B(g,Ur(l.loot,i.made++,e+(ft?1:0),at,U)));let Y=Go[g.guard?"guard":g.kind],R=g.guard||g.lord?.25:g.elite?.12:.01;Y&&e>3&&se(l.loot)<R&&B(g,Ur(l.loot,i.made++,e,3,Y)),se(l.loot)<(Z==="mob"?Xt.potionDrop.mob:Xt.potionDrop.elite)&&V(g,{kind:"potion"});let X=Z==="boss"?ye(l.loot,18,26):Z==="elite"?ye(l.loot,5,9):se(l.loot)<.3?ye(l.loot,1,2):0;X&&V(g,{kind:"gold",n:X}),Z!=="mob"&&se(l.loot)<.6&&V(g,{kind:"low",n:ye(l.loot,1,3)}),Z==="boss"&&!a.rift&&V(g,{kind:"ticket",n:1})}let V=(g,Z)=>{let K=g.x,U=g.z;for(let y=0;y<8;y++){let Q=se(l.loot)*6.283,Y=.6+se(l.loot)*1.1,R=g.x+Math.sin(Q)*Y,X=g.z+Math.cos(Q)*Y;if(Vn(p,R,X)){K=R,U=X;break}}let ft={id:a.serial++,x:K,z:U,born:a.frame,...Z};return a.drops.push(ft),f("drop",{id:ft.id,kind:ft.kind,rarity:Z.item?.rarity??-1,x:K,z:U}),ft},B=(g,Z)=>V(g,{kind:"item",item:Z});a.dropItem=g=>B({x:o.x,z:o.z},g);function S(g){for(i.xp+=g;i.xp>=Ii(i.level);){i.xp-=Ii(i.level),i.level++,i.points++;let Z=u.life;u=Xn(i),o.hp+=u.life-Z,f("level",{level:i.level,opens:Object.values(an).filter(K=>K.unlock===i.level).map(K=>K.id)})}}function O(g){let Z=o.hp;o.hp=Math.min(u.life,o.hp+g),o.hp-Z>=.5&&f("heal",{n:o.hp-Z,over:g-(o.hp-Z)})}function $(g,Z,K,U,ft=e){if(o.dead||a.phase!=="play")return!1;if(o.dodge>a.frame)return f("dodged",{by:K?.id,name:U}),!1;if(o.act?.id===Ln&&o.act.t>=an[Ln].wind&&o.act.t<an[Ln].wind+an[Ln].air)return f("dodged",{by:K?.id,name:U}),!1;let y=g;return Z!=="true"&&(y*=1-Fr(u.armor,ft)),Z==="melee"&&(y*=u.melee),Z==="ranged"&&(y*=u.ranged),y=Math.max(1,Math.floor(y+1e-9)),o.hp-=y,o.calm=0,a.last={name:U,by:K?.name||"",n:y},f("hurt",{n:y,by:K?.id,name:U,x:K?.x,z:K?.z,left:o.hp}),o.hp<=0&&(o.hp=0,o.dead=!0,o.act=o.buf=null,a.phase="dead",a.deaths++,f("dead",{name:U,by:K?.name||"",n:y})),!0}let A=g=>{o.dead||o.thaw>a.frame||o.frozen>a.frame||(o.frozen=a.frame+g,o.thaw=o.frozen+Xt.thaw,o.act=o.buf=null,o.path=o.goal=null,f("frozen",{n:g}))};a.respawn=()=>{a.phase==="dead"&&(a.phase="play",a.foes=[],a.shots=[],a.zones=[],b(),[o.x,o.z]=p.into,Object.assign(o,{hp:u.life,rage:0,potions:Xt.potions,potionAt:0,cd:{},act:null,buf:null,path:null,goal:null,target:null,pick:null,use:null,cry:0,frozen:0,thaw:0,dodge:0,dead:!1,combat:!1,calm:0,spent:0}),a.rift?.guard&&!a.rift.done&&(a.rift.guard=!1,a.rift.points=Xt.rift.full-Xt.rift.elite),f("respawn",{}))};let N=g=>g.id===on?an[on].frames:g.id===Je?1/0:g.w+(g.id===Ln?an[Ln].air:0)+g.s.active+g.rest,q=g=>g.id===Je?g.end==null||g.t>=g.end:g.id===on?!1:g.t>=g.w+(g.id===Ln?an[Ln].air:0)+g.s.active+g.cancel;a.why=g=>{let Z=an[g];return g!==on&&!i.skills[g]?i.level<Z.unlock?`${Z.unlock} \u7EA7\u624D\u80FD\u5B66`:"\u8FD8\u6CA1\u5B66\uFF0C\u6309 K \u52A0\u70B9":(o.cd[g]||0)>a.frame?"\u8FD8\u6CA1\u597D":o.rage<Z.cost?"\u6012\u6C14\u4E0D\u591F":""};function nt(g,Z,K){let U=an[g],ft=1+u.haste,y={id:g,s:U,t:0,w:Math.ceil(U.wind/ft),rest:Math.ceil(U.rest/ft),cancel:Math.ceil(U.cancel/ft),x:Z,z:K,yaw:Ut(Z-o.x,K-o.z)>.05?Uo(o.x,o.z,Z,K):o.yaw,n:a.serial++};if(g===on&&(o.cd[g]=a.frame+Math.ceil(U.cooldown*(1-u.dodgeCdr)),o.dodge=a.frame+U.immune,y.w=0),g===Ln){let Q=Ut(Z-o.x,K-o.z),Y=Math.min(1,U.range/(Q||1)),R=o.x+(Z-o.x)*Y,X=o.z+(K-o.z)*Y,at=Math.ceil(Ut(R-o.x,X-o.z)/.25),C=[o.x,o.z];for(let x=1;x<=at;x++){let tt=o.x+(R-o.x)*x/at,pt=o.z+(X-o.z)*x/at;if(Mn(p,tt,pt,.05))break;Mn(p,tt,pt,Xt.heroR+.01)||(C=[tt,pt])}y.from=[o.x,o.z],[y.x,y.z]=C}g!=="SK-05"&&(o.yaw=y.yaw),g!=="SK-05"&&g!==Je&&(o.path=o.goal=null),g==="SK-01"&&(y.step=o.step=(o.step||0)^1),o.act=y,o.used=g,f("act",{id:g,x:o.x,z:o.z,yaw:y.yaw,n:y.n,step:y.step||0,w:y.w}),z(y)}let P=g=>{let Z=an[g];Z.cooldown&&g!==on&&(o.cd[g]=a.frame+Math.ceil(Z.cooldown*(1-u.cdr)))};function z(g){let{id:Z,s:K}=g;if(Z===on){let y=K.dash/K.frames;Pn(p,o,Math.sin(g.yaw)*y,Math.cos(g.yaw)*y,Xt.heroR);return}if(Z===Ln){if(g.t>=g.w&&g.t<g.w+K.air){let y=(g.t-g.w+1)/K.air;o.x=g.from[0]+(g.x-g.from[0])*y,o.z=g.from[1]+(g.z-g.from[1])*y}if(g.t===g.w+K.air&&(P(Z),_({form:"circle",x:o.x,z:o.z,r:K.r},Z,1,{x:o.x,z:o.z})&&E(K.gain),f("land",{x:o.x,z:o.z,r:K.r}),u.powers.has("PW-03"))){let Q=Zi["PW-03"];a.zones.push({kind:"shock",x:o.x,z:o.z,r:Q.r,from:a.frame,to:a.frame+Q.frames}),f("shock",{x:o.x,z:o.z,r:Q.r,n:Q.frames})}return}if(Z===Je){if(g.end!=null||g.t<g.w)return;let y=g.t-g.w;if(u.powers.has("PW-02")&&y>0&&y%60===0){let Q=Zi["PW-02"];f("pull",{x:o.x,z:o.z,r:Q.r});for(let Y of a.foes)if(w(Y)&&!Y.lord&&Ut(Y.x-o.x,Y.z-o.z)<=Q.r+Y.r){let R=Ut(Y.x-o.x,Y.z-o.z),X=Math.min(Q.pull,Math.max(0,R-Y.r-Xt.heroR));X>0&&(Y.push={x:(o.x-Y.x)/R*X,z:(o.z-Y.z)/R*X,t:10,n:10})}}if(y>0&&y%K.tick===0){if(o.rage<K.cost){g.end=g.t+g.rest;return}W(K.cost),f("whirl",{x:o.x,z:o.z,n:y/K.tick}),_({form:"circle",x:o.x,z:o.z,r:K.r},Z,1,{pull:u.powers.has("PW-02")}),o.rage<K.cost&&(g.end=g.t+g.rest)}g.stop&&g.end==null&&(g.end=g.t+g.rest);return}if(g.t!==g.w)return;if(P(Z),K.cost&&W(K.cost),Z==="SK-05"){let y=zs(i,u,Z);o.cry=a.frame+K.buff.frames+K.buff.up*(y-1),E(K.gain),f("cry",{n:o.cry-a.frame});return}let U={form:K.form,arc:K.arc,r:K.r,x:o.x,z:o.z,yaw:g.yaw};f("blow",{id:Z,...U});let ft=_(U,Z,1,K.push?{x:o.x,z:o.z}:{});if(ft&&K.gain&&E(K.gain),ft||f("miss",{id:Z}),Z==="SK-02"&&u.powers.has("PW-01")&&a.zones.push({kind:"echo",shape:U,at:a.frame+Zi["PW-01"].wait,x:o.x,z:o.z,r:K.r,from:a.frame,to:a.frame+Zi["PW-01"].wait+1}),Z==="SK-01"&&u.powers.has("PW-05")){let y=Zi["PW-05"];for(let Q of[-1,1]){let Y=g.yaw+Q*y.turn*Hn;a.shots.push({id:a.serial++,own:!0,x:o.x,z:o.z,yaw:Y,v:y.speed/60,left:y.range,r:.5,hit:new Set,part:y.part})}f("wave",{x:o.x,z:o.z,yaw:g.yaw})}}a.cast=(g,Z,K)=>{if(a.phase!=="play"||o.dead)return"";let U=a.why(g);return U?((o.act?.id!==g||g!==Je)&&f("deny",{id:g,why:U}),U):(o.buf={id:g,x:Z,z:K,at:a.frame},o.pick=o.use=null,"")},a.dodge=(g,Z)=>{if(a.phase!=="play")return;if((o.cd[on]||0)>a.frame)return f("deny",{id:on,why:"\u8FD8\u6CA1\u597D"});let K=Ut(g,Z),U=K>.01?[g/K,Z/K]:[Math.sin(o.yaw),Math.cos(o.yaw)];o.buf={id:on,x:0,z:0,dir:U,at:a.frame}},a.release=g=>{o.act?.id===g&&g===Je&&o.act.end==null&&(o.act.stop=!0),o.buf?.id===g&&g===Je&&(o.buf=null)},a.moveTo=(g,Z,K=!1)=>{if(a.phase!=="play")return;o.target=o.pick=o.use=null,o.dir=null;let U=Ls(p,g,Z);U&&(!K&&Ut(U[0]-g,U[1]-Z)>1.2&&f("far",{x:U[0],z:U[1]}),o.goal=U,o.path=null)},a.steer=(g,Z)=>{let K=Ut(g,Z);K>.12?(o.dir=[g/Math.max(1,K),Z/Math.max(1,K)],o.goal=o.path=o.target=o.pick=o.use=null):o.dir=null},a.stop=()=>{o.goal=o.path=o.dir=null},a.attack=g=>{if(a.phase!=="play")return;a.foes.find(K=>K.id===g&&w(K))&&(o.target=g,o.pick=o.use=null,o.dir=null)},a.take=g=>{a.phase==="play"&&(o.pick=g,o.target=o.use=null,o.dir=null)},a.use=g=>{a.phase==="play"&&(o.use=g,o.target=o.pick=null,o.dir=null)},a.drink=()=>a.phase!=="play"?!1:o.potions<1||o.potionAt>a.frame?(f("deny",{id:"potion",why:o.potions<1?"\u6CA1\u6709\u836F\u6C34\u4E86":"\u8FD8\u6CA1\u597D"}),!1):(o.potions--,o.potionAt=a.frame+Xt.potionWait,O(u.life*Xt.heal),f("drink",{left:o.potions}),!0);function J(g){if(g.kind==="item"){if(i.bag.length>=Xt.bag)return g.told!==a.frame&&f("full",{}),!1;i.bag.push(g.item),g.item.relic&&(i.relics[g.item.power]=!0),f("take",{item:g.item,x:g.x,z:g.z})}else if(g.kind==="potion"){if(o.potions>=Xt.potions)return!1;o.potions++,f("take",{kind:"potion",x:g.x,z:g.z})}else I(g.kind==="gold"?"gold":g.kind==="ticket"?"tickets":g.kind,g.n,"\u6361\u5230"),f("take",{kind:g.kind,n:g.n,x:g.x,z:g.z});return a.drops.splice(a.drops.indexOf(g),1),!0}function k(){if(o.dead)return;let g=o.frozen>a.frame;o.frozen&&o.frozen===a.frame&&f("thawed",{});let Z=o.act;if(Z&&(Z.t++,(Z.t>=N(Z)||Z.end!=null&&Z.t>=Z.end)&&(Z=o.act=null)),g){o.vx=o.vz=0;return}if(o.buf){let R=o.buf;if(a.frame-R.at>Xt.buffer)o.buf=null;else if((!Z||q(Z)||Z.id===Je&&R.id!==Je)&&(o.buf=null,R.id===on?nt(on,o.x+R.dir[0],o.z+R.dir[1]):a.why(R.id)||nt(R.id,R.x,R.z),Z=o.act,Z&&(Z.id===on&&(o.vx=o.vz=0),Z.id!=="SK-05"&&Z.id!==Je)))return}if(Z&&z(Z),Z=o.act,Z&&!q(Z)&&Z.id!=="SK-05"&&Z.id!==Je){o.vx=o.vz=0;return}let U=o.dir,ft=1,y=o.target!=null?a.foes.find(R=>R.id===o.target&&w(R)):null;if(o.target!=null&&!y&&(o.target=null),y&&!(Z&&Z.id===Je))if(Ut(y.x-o.x,y.z-o.z)<=an["SK-01"].r+y.r-.35&&ai(p,o.x,o.z,y.x,y.z)){if(U=null,o.path=o.goal=null,!Z||q(Z)){nt("SK-01",y.x,y.z),o.vx=o.vz=0,o.keep||(o.target=null);return}}else o.goal=[y.x,y.z],(!o.path||a.frame%12===0)&&(o.path=null);let Q=o.pick!=null?a.drops.find(R=>R.id===o.pick):null;if(o.pick!=null&&!Q&&(o.pick=null),Q&&(Ut(Q.x-o.x,Q.z-o.z)<1?(o.goal=o.path=null,J(Q),o.pick=null):o.goal||(o.goal=Ls(p,Q.x,Q.z))),o.use){let R=j(o.use);if(!R)o.use=null;else if(Ut(R[0]-o.x,R[1]-o.z)<R[2]){let X=o.use;o.use=null,o.goal=o.path=null,lt(X)}else o.goal||(o.goal=Ls(p,R[0],R[1]))}if(!U&&o.goal){for(o.path||(o.path=ef(p,o.x,o.z,...o.goal),o.path||(o.goal=null));o.path?.length>1&&Ut(o.path[0][0]-o.x,o.path[0][1]-o.z)<.12;)o.path.shift();if(o.path){let[R,X]=o.path[0],at=Ut(R-o.x,X-o.z);at<.02?(o.path.shift(),o.path.length||(o.path=o.goal=null)):(U=[(R-o.x)/at,(X-o.z)/at],o.path.length===1&&(ft=at))}}let Y=Xt.heroSpeed*(1+u.speed)*(Z?.id===Je?an[Je].moveBy:1)/60;if(U){let R=Y/Xt.accel,X=U[0]*Y,at=U[1]*Y,C=Ut(o.vx,o.vz),x=C>1e-6?Math.max(0,o.vx*U[0]+o.vz*U[1])/1:0,tt=Math.min(Y*Math.min(1,Ut(...U)),x+R),pt=Ut(...U)||1;o.vx=U[0]/pt*tt,o.vz=U[1]/pt*tt;let ut=Math.min(tt,ft),Mt=o.x,St=o.z;if(Pn(p,o,o.vx/(tt||1)*ut,o.vz/(tt||1)*ut,Xt.heroR),st(Mt,St),!Z||Z.id!==Je){let dt=Math.atan2(U[0],U[1]);o.yaw+=ve(wi(o.yaw,dt),-.35,.35)}Ut(o.x-Mt,o.z-St)<Y*.1&&o.goal?++o.still>40?(o.goal=o.path=null,o.still=0):o.still%12===0&&(o.path=null):o.still=0}else o.vx=o.vz=0,o.act==null&&st(o.x,o.z)}function st(){for(let g=0;g<2;g++)for(let Z of a.foes){if(!w(Z)||Z.born>a.frame)continue;let K=o.x-Z.x,U=o.z-Z.z,ft=Ut(K,U),y=Z.r+Xt.heroR;if(ft>=y||ft<1e-6)continue;let Q=y-ft;Pn(p,o,K/ft*Q,U/ft*Q,Xt.heroR)}}a.placeOf=g=>j(g);function j(g){if(g==="out"){let K=a.rift?a.out:p.out;return K&&[K[0],K[1],1.9]}let Z=a.chests.find(K=>K.id===g);return Z&&!Z.open?[Z.x,Z.z,1.7]:null}function lt(g){if(g==="out")return p.last&&!a.lordDown?f("deny",{id:"out",why:"\u9886\u4E3B\u8FD8\u5728"}):(a.phase="out",f("leave",{}));let Z=a.chests.find(ft=>ft.id===g);if(!Z||Z.open)return;Z.open=!0,f("chest",{id:Z.id,x:Z.x,z:Z.z});let K={x:Z.x,z:Z.z},U=Z.gold?2:1;for(let ft=0;ft<U;ft++)B(K,Ur(l.loot,i.made++,e,Z.gold&&ft===0?2:1+(se(l.loot)<.25)));V(K,{kind:"gold",n:ye(l.loot,4,9)+e}),o.potions<Xt.potions&&V(K,{kind:"potion"})}function _t(g,Z=!1){if(!g.awake){g.awake=!0,g.wakeAt=a.frame,f("wake",{id:g.id,x:g.x,z:g.z});for(let K of a.foes)!K.awake&&w(K)&&K.room===g.room&&!K.wakeAt&&(K.wakeAt=a.frame+ye(l.mind,4,Xt.wake-2))}}let At=(g,Z,K)=>{let U=m(g,Z[0],Z[1],K,{born:a.frame+40,called:!0});return U.awake=!0,U.wakeAt=a.frame,U.ready=a.frame+60,U};function vt(g,Z,K){let U=[];for(let ft=0;ft<Z*6&&U.length<Z;ft++){let y=se(l.mind)*6.283,Q=K+se(l.mind)*1.5,Y=g.x+Math.sin(y)*Q,R=g.z+Math.cos(y)*Q;Vn(p,Y,R,1)&&U.every(X=>Ut(X[0]-Y,X[1]-R)>.9)&&U.push([Y,R])}for(;U.length<Z;)U.push([g.x,g.z]);return U}function Et(g){a.rift.guard=!0;let Z=Ls(p,g.x,g.z)||[o.x,o.z],K=m("BO-01",Z[0],Z[1],-1,{guard:!0,name:"\u5B88\u95E8\u4EBA",hp:.5,born:a.frame+90});K.awake=!0,K.ready=a.frame+150;for(let U of a.foes)w(U)&&U!==K&&!U.awake&&(U.hp=0);a.foes=a.foes.filter(U=>U.hp>0),f("guard",{id:K.id,x:K.x,z:K.z})}function Ct(g){!w(g)||g.shift>0||g.stage<3&&g.hp<=g.max*Se.at[g.stage-1]+1e-9&&(g.stage++,g.shift=Se.shift,g.act&&(g.act=null),g.stage===2&&(g.callAt=a.frame+Se.shift+60,g.tombAt=a.frame+Se.shift+180),f("stage",{id:g.id,stage:g.stage,x:g.x,z:g.z}))}let Bt=null,Ft=-99,ce=g=>g.speedNow;function te(g,Z,K,U,ft,y={}){g.act={name:Z,shape:{...K,x:g.x,z:g.z,yaw:g.yaw},t:0,wind:U,mult:ft,...y},f("draw",{id:g.id,name:Z,wind:U,shot:!!y.shot})}function Vt(g){if(g.born>a.frame)return;let Z=g.lord;if(!g.awake&&(g.wakeAt&&a.frame>=g.wakeAt?(g.awake=!0,f("wake",{id:g.id,x:g.x,z:g.z})):(a.frame+g.id)%3===0&&Ut(o.x-g.x,o.z-g.z)<=Xt.sight&&ai(p,g.x,g.z,o.x,o.z)&&!o.dead&&_t(g),!g.awake))return;if(g.push){let x=g.push;Pn(p,g,x.x/x.n,x.z/x.n,g.wide),--x.t<=0&&(g.push=null)}if(g.shift>0){--g.shift===0&&Ct(g);return}if(g.stunTo>a.frame)return;let K=g.elite?.includes("EA-01")?Sn.affixes["EA-01"]:null,U=g.slowTo>a.frame?g.slow:0,ft=Z?Se:Dc[g.kind],y=ft.every*(K?K.every:1)*(Z&&g.stage===3?Se.hurry:1),Q=o.x-g.x,Y=o.z-g.z,R=Ut(Q,Y),X=!o.dead&&ai(p,g.x,g.z,o.x,o.z);if(g.elite?.includes("EA-02")&&!o.dead&&R<16&&--g.ice<=0){let x=Sn.affixes["EA-02"];g.ice=x.every,a.zones.push({kind:"ice",x:o.x,z:o.z,r:x.r,from:a.frame,at:a.frame+x.wait,to:a.frame+x.wait+1,by:g,n:g.dmg*x.dmg}),f("ice",{x:o.x,z:o.z,r:x.r,wait:x.wait})}if(g.elite?.includes("EA-03")&&--g.wall<=0){let x=Sn.affixes["EA-03"];g.wall=x.every,g.shield=g.max*x.part,g.shieldTo=a.frame+x.frames,f("shield",{id:g.id,n:x.frames})}if(g.act){let x=g.act;if(x.shot&&R<ft.keep.shy&&x.t<x.wind){g.act=null,g.flee=ft.keep.flee,f("break",{id:g.id});return}if(x.t++,x.t<x.wind)return;if(x.dash){let tt=x.t-x.wind,pt=Se.charge.len/24,ut=g.x,Mt=g.z;Pn(p,g,Math.sin(x.shape.yaw)*pt,Math.cos(x.shape.yaw)*pt,g.wide),tt===0&&(f("swing",{id:g.id,name:x.name}),Fo(x.shape,o.x,o.z,Xt.heroR)&&$(g.dmg*x.mult,"melee",g,x.name)),(tt>=24||Ut(g.x-ut,g.z-Mt)<pt*.3)&&(g.act=null,g.rest=20);return}if(x.shot){let tt=ft.shot;a.shots.push({id:a.serial++,x:g.x,z:g.z,yaw:x.shape.yaw,v:tt.speed/60,left:tt.range,r:.12,by:g,n:g.dmg}),f("shoot",{id:g.id,x:g.x,z:g.z,yaw:x.shape.yaw})}else f("swing",{id:g.id,name:x.name,shape:x.shape}),Fo(x.shape,o.x,o.z,Xt.heroR)&&$(g.dmg*x.mult,"melee",g,x.name);g.act=null,g.rest=Z?24:12;return}if(g.rest>0){g.rest--;return}if(o.dead)return;if(Z&&g.stage>=2){let x=Se.tomb.n[g.stage-2];if(a.frame>=g.tombAt){g.tombAt=a.frame+Se.tomb.every;let tt=[[o.x,o.z]];for(let pt=0;pt<60&&tt.length<x;pt++){let ut=se(l.mind)*6.283,Mt=3+se(l.mind)*5.5,St=o.x+Math.sin(ut)*Mt,dt=o.z+Math.cos(ut)*Mt;Vn(p,St,dt)&&tt.every(mt=>Ut(mt[0]-St,mt[1]-dt)>3.6)&&tt.push([St,dt])}for(let[pt,ut]of tt)a.zones.push({kind:"tomb",x:pt,z:ut,r:Se.tomb.r,from:a.frame,at:a.frame+Se.tomb.wait,to:a.frame+Se.tomb.wait+1,by:g,part:Se.tomb.part});f("tomb",{id:g.id,list:tt}),g.rest=30;return}if(a.frame>=g.callAt){g.callAt=a.frame+Se.summon.every,a.foes.filter(tt=>tt.called&&w(tt)).length<8&&(vt(g,Se.summon.n,3).forEach(tt=>At(Se.summon.id,tt,g.room)),f("summon",{id:g.id,x:g.x,z:g.z})),g.rest=40;return}}g.yaw+=ve(wi(g.yaw,Math.atan2(Q,Y)),-.18,.18);let at=a.frame>=g.ready;if(Z){if(at&&X){if(g.turn%2===0?R<=Se.sweep.r-1:R>2&&R<=Se.charge.len-.5){let x=g.turn%2===0?Se.sweep:Se.charge;g.yaw=Math.atan2(Q,Y),g.turn++,g.ready=a.frame+y,te(g,x===Se.sweep?"\u6A2A\u626B":"\u51B2\u950B",x===Se.sweep?{form:"sector",arc:x.arc,r:x.r}:{form:"lane",len:x.len,w:x.w},x.wind,x.mult,{dash:x===Se.charge});return}g.turn%2===1&&R<=2&&a.frame>g.ready+40&&g.turn++}}else if(ft.shot){if(g.flee>0){g.flee--;let x=[-Q/(R||1),-Y/(R||1)];R<ft.keep.far&&Jt(g,x,ft.speed,U,K);return}if(R<ft.keep.shy){g.flee=ft.keep.flee;return}if(at&&X&&R<=ft.keep.far-.2){g.yaw=Math.atan2(Q,Y),g.ready=a.frame+y,te(g,"\u653E\u7BAD",{form:"lane",len:ft.shot.range,w:.4},ft.wind,1,{shot:!0});return}if(X&&R<ft.keep.near){Jt(g,[-Q/R,-Y/R],ft.speed*.6,U,K);return}if(X&&R<=ft.keep.far-1)return}else if(R<=(ft.hit.form==="circle"?ft.hit.r+Xt.heroR-.1:ft.hit.r)+(g.elite?.25:0)&&X){if(at){g.yaw=Math.atan2(Q,Y),g.ready=a.frame+y,te(g,"\u6325\u780D",{...ft.hit,r:ft.hit.r+(g.elite?.4:0)},ft.wind,1);return}if(R<g.r+Xt.heroR+.25)return}if(Z&&R<Se.r+Xt.heroR+.6)return;let C;X&&ai(p,g.x,g.z,o.x,o.z,Math.min(g.r,.6))?C=[Q/(R||1),Y/(R||1)]:(a.frame-Ft>14&&(Bt=nf(p,o.x,o.z),Ft=a.frame),C=sf(p,Bt,g.x,g.z)),Jt(g,C,ft.speed,U,K)}function Jt(g,Z,K,U,ft){let y=K*(ft?ft.speed:1)*(1-U)/60,Q=g.x,Y=g.z;Pn(p,g,Z[0]*y,Z[1]*y,g.wide),g.vx=g.x-Q,g.vz=g.z-Y,g.walked=a.frame}function me(){let g=a.foes.filter(ft=>w(ft)&&ft.awake&&ft.born<=a.frame),Z=new Map,K=(ft,y)=>Math.floor(ft/1.6)*4096+Math.floor(y/1.6),U=o.dead||o.act?.id===on||o.act?.id===Ln;for(let ft=0,y=!0;ft<8&&y;ft++){y=!1,U||(y=jt(g)),Z.clear();for(let Q of g){let Y=K(Q.x,Q.z);Z.has(Y)||Z.set(Y,[]),Z.get(Y).push(Q)}for(let Q of g){let Y=Math.floor(Q.x/1.6),R=Math.floor(Q.z/1.6),X=Q.r>.8?2:1;for(let at=-X;at<=X;at++)for(let C=-X;C<=X;C++)for(let x of Z.get((Y+at)*4096+R+C)||[]){if(x===Q||x.id<Q.id&&X===1&&x.r<=.8)continue;let tt=x.x-Q.x,pt=x.z-Q.z,ut=Ut(tt,pt),Mt=Q.r+x.r;if(ut>=Mt-.004)continue;y=!0;let St=ut>1e-5?[tt/ut,pt/ut]:[Math.sin(Q.id),Math.cos(Q.id)],dt=Mt-ut,mt=Q.lord?0:x.lord?1:.5;Pn(p,Q,-St[0]*dt*mt,-St[1]*dt*mt,Q.wide),Pn(p,x,St[0]*dt*(1-mt),St[1]*dt*(1-mt),x.wide)}}}}function jt(g){let Z=!1;for(let K of g){let U=K.x-o.x,ft=K.z-o.z,y=Ut(U,ft),Q=K.r+Xt.heroR;if(y>=Q-.004)continue;Z=!0;let Y=y>1e-5?[U/y,ft/y]:[1,0];K.lord?Pn(p,o,-Y[0]*(Q-y),-Y[1]*(Q-y),Xt.heroR):Pn(p,K,Y[0]*(Q-y),Y[1]*(Q-y),K.wide)}return Z}return a.step=()=>{if(a.frame++,c(),a.phase!=="play")return h=!0,a.ev;i.dry++,k();for(let K of a.foes)w(K)&&Vt(K);a.phase==="play"&&me();for(let K of[...a.shots]){K.x+=Math.sin(K.yaw)*K.v,K.z+=Math.cos(K.yaw)*K.v,K.left-=K.v;let U=K.left<=0||Mn(p,K.x,K.z,.05);if(K.own){if(!U)for(let ft of a.foes)w(ft)&&!K.hit.has(ft.id)&&Ut(ft.x-K.x,ft.z-K.z)<=ft.r+K.r&&(K.hit.add(ft.id),D(ft,"SK-01",K.part,{yaw:K.yaw}))}else!U&&!o.dead&&Ut(o.x-K.x,o.z-K.z)<=Xt.heroR+K.r&&($(K.n,"ranged",K.by,"\u7BAD")||o.dodge<=a.frame)&&(U=!0);U&&(a.shots.splice(a.shots.indexOf(K),1),f("shotEnd",{id:K.id,x:K.x,z:K.z,own:!!K.own}))}for(let K of[...a.zones]){if(K.kind==="echo"&&a.frame===K.at&&(f("blow",{id:"SK-02",...K.shape,echo:!0}),_(K.shape,"SK-02",Zi["PW-01"].part,{echo:!0})),(K.kind==="ice"||K.kind==="tomb")&&a.frame===K.at&&(f("burst",{kind:K.kind,x:K.x,z:K.z,r:K.r}),Ut(o.x-K.x,o.z-K.z)<=K.r+Xt.heroR&&!(K.kind==="tomb"&&o.tombHit===a.frame))){let U=K.kind==="ice"?$(K.n,"cold",K.by,"\u51B0\u73AF"):$(u.life*K.part,"true",K.by,"\u5893\u7A74\u9707\u8361");K.kind==="tomb"&&(o.tombHit=a.frame),U&&K.kind==="ice"&&A(Sn.affixes["EA-02"].freeze)}a.frame>=K.to&&a.zones.splice(a.zones.indexOf(K),1)}a.foes.some(K=>!w(K))&&(a.foes=a.foes.filter(w));let g=a.foes.some(K=>K.awake&&Ut(K.x-o.x,K.z-o.z)<26);g!==o.combat&&(o.combat=g,o.calm=0,f("combat",{on:g})),g?(o.calm=0,a.clock.fight++):(a.clock.walk++,o.calm++,o.calm>=Xt.calm&&(o.calm-Xt.calm)%Xt.calmStep===0&&(o.rage=Math.max(0,o.rage-Xt.calmLoss)));for(let K of[...a.drops])K.kind!=="item"&&a.frame-K.born>20&&Ut(K.x-o.x,K.z-o.z)<1.6&&J(K);let Z=Pr(p,o.x,o.z);if(Z>=0&&!v.has(Z)&&(v.add(Z),f("room",{room:Z})),a.room=Z,a.frame%60===0)for(let K of Wo(i))i.formed.includes(K)||(i.formed.push(K),f("formed",{k:K}));return h=!0,a.ev},a.foe=m,a.wound=D,a.hurt=$,a.strike=_,a.freeze=A,a.begin=nt,a.gain=E,a.learn=S,a.takeUp=J,a.wake=_t,a.strides=ce,a}function Xo(i,t){let e=an[t];return!e||t===on?"\u4E0D\u80FD\u5347":i.points<1?"\u6CA1\u6709\u6280\u80FD\u70B9":i.level<e.unlock?`${e.unlock} \u7EA7\u624D\u80FD\u5B66`:(i.skills[t]||0)>=Xt.skillCap?"\u5DF2\u7ECF\u6EE1\u7EA7":(i.points--,i.skills[t]=(i.skills[t]||0)+1,"")}var{skills:Mf,rules:Ex,boss:Tx}=Ie,Rx=[["SK-01","\u5DE6\u952E"],["SK-02","\u53F3\u952E"],["SK-03","1"],["SK-04","2"],["SK-05","3"],["SK-06","4"],["EV-01","\u7A7A\u683C"],["potion","Q"]],Uc=(i,t,e="")=>{let n=document.createElement(i);return n.className=t,n.innerHTML=e,n};function Sf({hud:i,tags:t,stage:e,press:n}){i.innerHTML="";let s=(z,J,k="div")=>{let st=Uc(k,z,J);return i.append(st),st},r=s("place"),a=s("tip off"),l=s("map","","canvas"),h=s("side",`<button data-pane="bag" aria-label="\u88C5\u5907 B">${Ue("bag")}<i class="off"></i></button><button data-pane="skill" aria-label="\u6280\u80FD K">${Ue("skill")}<i class="off"></i></button><button data-pane="menu" aria-label="\u83DC\u5355">${Ue("menu")}</button>`),c=s("fps"),f=s("lord off",'<b></b><div class="bar"><i class="late"></i><i class="now"></i><s style="left:60%"></s><s style="left:25%"></s></div>'),o=s("rift off",'<span></span><div class="bar"><i></i></div>'),u=s("feed"),p=s("big"),v=s("deny"),M=s("better off"),m=s("deck",`<div class="orb hp"><i></i><span></span></div><div class="slots">${Rx.map(([z,J])=>`<button class="sk ${z==="potion"?"potion":""}" data-sk="${z}" aria-label="${z==="potion"?"\u836F\u6C34":Mf[z].name}">${Ue(z)}<u></u><em></em><kbd>${J}</kbd>${z==="potion"?'<span class="n"></span>':""}</button>`).join("")}<div class="xp"><i></i></div></div><div class="orb rage"><i></i><span></span></div>`),d=window.devicePixelRatio||1;l.width=l.height=Math.round(172*Math.min(2,d));let b=l.getContext("2d"),I=(z,J)=>z.querySelector(J),w=I(m,".hp i"),L=I(m,".hp span"),D=I(m,".rage i"),_=I(m,".rage span"),E=I(m,".hp"),W=I(m,".xp i"),H=Object.fromEntries([...m.querySelectorAll(".sk")].map(z=>[z.dataset.sk,{b:z,u:I(z,"u"),e:I(z,"em"),n:I(z,".n")}])),G=new Map,V=(z,J,k)=>{let st=G.get(z);st||G.set(z,st={}),st[J]!==k&&(st[J]=k,J==="text"?z.textContent=k:J==="html"?z.innerHTML=k:J==="class"?z.className=k:z.style[J]=k)},B=(z,J,k)=>{let st="c"+J,j=G.get(z);j||G.set(z,j={}),j[st]!==k&&(j[st]=k,z.classList.toggle(J,k))};for(let[z,J]of Object.entries(H)){J.b.addEventListener("pointerdown",k=>{k.preventDefault(),k.stopPropagation(),n(z,!0)});for(let k of["pointerup","pointerleave","pointercancel"])J.b.addEventListener(k,()=>n(z,!1))}let S=[],O=[];t.addEventListener("pointerdown",z=>{let J=z.target.closest("button");J&&(z.preventDefault(),z.stopPropagation(),n("tag",J.dataset.k))});function $(z,J){let k=[],st=z.body;for(let vt of z.drops)vt.kind==="item"&&vt.item.rarity>=J&&Math.abs(vt.x-st.x)<18&&Math.abs(vt.z-st.z)<14&&e.seenAt(vt.x,vt.z)>.5&&z.frame-vt.born>14&&k.push({k:"d"+vt.id,x:vt.x,z:vt.z,t:(vt.item.rarity===3?"\u2605 ":"")+vt.item.name,c:"q"+vt.item.rarity,y:.9,rank:vt.item.rarity});k.sort((vt,Et)=>Et.rank-vt.rank),k.length=Math.min(k.length,22);let j=z.chests.filter(vt=>!vt.open&&Ut(vt.x-st.x,vt.z-st.z)<9&&e.seenAt(vt.x,vt.z)>.5).map(vt=>({k:vt.id,x:vt.x,z:vt.z,t:vt.gold?"\u91D1\u7BB1\u5B50":"\u7BB1\u5B50",c:"use",y:1.7}));k.push(...j);let lt=z.placeOf("out");lt&&!(z.floor.last&&!z.lordDown)&&Ut(lt[0]-st.x,lt[1]-st.z)<13&&e.seenAt(lt[0],lt[1])>.5&&k.push({k:"out",x:lt[0],z:lt[1],t:z.rift||z.floor.last?"\u56DE\u636E\u70B9":"\u4E0B\u4E00\u5C42",c:"use",y:2.2});let _t=k.map(vt=>{let[Et,Ct]=e.screen(vt.x,vt.y,vt.z);return{...vt,X:Et,Y:Ct}}).sort((vt,Et)=>vt.Y-Et.Y),At=[];for(let vt of _t){let Et=vt.t.length*13+18,Ct=vt.Y;for(let Bt=0;Bt<14;Bt++){let Ft=At.find(ce=>Math.abs(ce.Y2-Ct)<23&&Math.abs(ce.X-vt.X)<(ce.w+Et)/2);if(!Ft)break;Ct=Ft.Y2+23.5}vt.Y2=Ct,vt.w=Et,At.push(vt)}for(;S.length<At.length;){let vt=Uc("button","");t.append(vt),S.push(vt)}S.forEach((vt,Et)=>{let Ct=At[Et];V(vt,"display",Ct?"":"none"),Ct&&(vt.dataset.k!==Ct.k&&(vt.dataset.k=Ct.k),V(vt,"text",Ct.t),V(vt,"class",Ct.c),V(vt,"transform",`translate(${Math.round(Ct.X)}px,${Math.round(Ct.Y2)}px) translate(-50%,-50%)`))}),O=At}let A=null,N="";function q(z){let J=z.floor,k=l.width,st=J.seed+":"+J.depth+":"+z.seen.size+":"+(J.rift?1:0),j=Math.min(J.W,17),lt=k/j,_t=z.body,At=ve(_t.x/Nt-j/2,0,J.W-j)*lt,vt=ve(_t.z/Nt-j/2,0,J.W-j)*lt,Et=new Set(z.seen);for(let Vt of J.halls)Vt.rooms.some(Jt=>z.seen.has(Jt))&&Et.add(100+Vt.id);if(st!==N){N=st,A=document.createElement("canvas"),A.width=A.height=Math.ceil(J.W*lt);let Vt=A.getContext("2d");for(let Jt=0;Jt<J.W;Jt++)for(let me=0;me<J.W;me++){let jt=J.tile[me+Jt*J.W];jt<0||!Et.has(jt)||(Vt.fillStyle=jt>=100?"#4d4657":jt===J.start?"#476a5f":J.last&&jt===J.end?"#6a4183":"#6d6473",Vt.fillRect(me*lt,Jt*lt,lt+.6,lt+.6))}}b.clearRect(0,0,k,k),b.save(),b.translate(-At,-vt),b.drawImage(A,0,0);let Ct=(Vt,Jt,me,jt)=>{b.fillStyle=jt,b.beginPath(),b.arc(Vt/Nt*lt,Jt/Nt*lt,me*k/172,0,7),b.fill()};for(let Vt of z.foes)(z.seen.has(Vt.room)||Vt.awake)&&(Vt.lord?Ct(Vt.x,Vt.z,4.5,"#c77bff"):Vt.elite?Ct(Vt.x,Vt.z,3.2,"#ffa53b"):Ct(Vt.x,Vt.z,1.4,"#d8564a"));for(let Vt of z.chests)!Vt.open&&z.seen.has(Vt.room)&&Ct(Vt.x,Vt.z,2.6,"#ffe07a");for(let Vt of z.drops)Vt.item?.rarity>=2&&Ct(Vt.x,Vt.z,2.4,ko[Vt.item.rarity]);let Bt=z.placeOf("out");Bt&&z.seen.has(z.rift?z.room:J.end)&&Ct(Bt[0],Bt[1],3.6,"#63f2b2");let Ft=_t.x/Nt*lt,ce=_t.z/Nt*lt,te=k/172;b.save(),b.translate(Ft,ce),b.rotate(-_t.yaw+Math.PI),b.fillStyle="#fff",b.strokeStyle="#000",b.lineWidth=te,b.beginPath(),b.moveTo(0,-6*te),b.lineTo(4*te,5*te),b.lineTo(-4*te,5*te),b.closePath(),b.fill(),b.stroke(),b.restore(),b.restore()}let nt=0,P=0;return{side:h,better:M,el:i,shown:()=>O,note(z,J=""){let k=Uc("div",J,z);for(u.append(k);u.children.length>6;)u.firstChild.remove();setTimeout(()=>k.remove(),4600)},shout(z,J=""){p.innerHTML=`<div>${z}${J?`<small>${J}</small>`:""}</div>`,clearTimeout(p.t),p.t=setTimeout(()=>p.innerHTML="",3e3)},deny(z){V(v,"text",z),nt=1.3},tip(z){B(a,"off",!z),V(a,"html",z||"")},place(z,J){V(r,"html",`<b>${z}</b><small>${J}</small>`)},fps(z){V(c,"text",z)},badge(z,J){let k=h.querySelector(`[data-pane=${z}] i`);B(k,"off",!J),V(k,"text",J||"")},frame(z,J,k,st){P++;let j=z.body,lt=z.sheet(),_t=ve(j.hp/lt.life,0,1),At=ve(j.rage/lt.rageMax,0,1),vt=Bt=>st?`scaleX(${Bt.toFixed(3)})`:`scaleY(${Bt.toFixed(3)})`;V(w,"transform",vt(_t)),V(L,"text",`${Math.ceil(j.hp)}`),V(D,"transform",vt(At)),V(_,"text",`${Math.floor(j.rage)}`),B(E,"low",_t<.3&&_t>0),V(W,"width",`${(z.hero.xp/Ii(z.hero.level)*100).toFixed(1)}%`);for(let[Bt,Ft]of Object.entries(H)){if(Bt==="potion"){let me=Math.max(0,j.potionAt-z.frame);V(Ft.n,"text",j.potions),V(Ft.u,"transform",`scaleY(${(me/Ex.potionWait).toFixed(2)})`),B(Ft.b,"no",j.potions<1);continue}let ce=Mf[Bt],te=Bt==="EV-01"||z.hero.skills[Bt],Vt=Math.max(0,(j.cd[Bt]||0)-z.frame),Jt=Math.max(1,ce.cooldown);B(Ft.b,"no",!te),B(Ft.b,"poor",!!te&&ce.cost>j.rage),B(Ft.b,"on",j.act?.id===Bt||Bt==="SK-05"&&j.cry>z.frame),V(Ft.u,"transform",`scaleY(${ve(Vt/Jt,0,1).toFixed(2)})`),V(Ft.e,"text",Vt>0?Vt>60?Math.ceil(Vt/60):(Vt/60).toFixed(1):"")}let Et=z.foes.find(Bt=>Bt.lord&&Bt.awake);if(B(f,"off",!Et),Et){V(I(f,"b"),"text",Et.name+(Et.shift>0?"\uFF08\u514D\u75AB\uFF09":""));let Bt=`scaleX(${Math.max(0,Et.hp/Et.max).toFixed(3)})`;V(I(f,".now"),"transform",Bt),V(I(f,".late"),"transform",Bt)}let Ct=z.rift;B(o,"off",!Ct||!!Et),Ct&&!Et&&(V(I(o,"span"),"text",Ct.done?"\u901A\u5173\u4E86\uFF0C\u8D70\u8FDB\u7EFF\u5149\u56DE\u636E\u70B9":Ct.guard?"\u5B88\u95E8\u4EBA\u8981\u6765\u4E86":`\u8FDB\u5EA6 ${Math.floor(Ct.points)} / 100`),V(I(o,"i"),"width",`${Ct.points}%`)),nt>0&&(nt-=J)<=0&&V(v,"text",""),$(z,k.tags),P%5===0&&q(z)}}}var el={};Of(el,{STASH:()=>qo,TIERS:()=>qn,campFloor:()=>Yc,can:()=>$o,createKeeper:()=>$c,earn:()=>Fc,fuse:()=>Zo,giveUp:()=>qc,loadPlan:()=>Gc,newWorld:()=>jo,onward:()=>Xc,open:()=>ji,pay:()=>Pi,respec:()=>Bc,riftOpen:()=>Br,savePlan:()=>Hc,seedOf:()=>Vc,sell:()=>Ko,sheet:()=>Xn,startRift:()=>Wc,startRun:()=>tl,starts:()=>Qo,temper:()=>kc,temperCost:()=>Jo,toBag:()=>zc,toNext:()=>Px,toStash:()=>Oc,wear:()=>ks,worthOf:()=>Yo});var{rules:Ji,affixes:Cx}=Ie,qo=60,$o=(i,t)=>Object.entries(t).every(([e,n])=>(i[e]||0)>=n);function Pi(i,t,e,n={}){if(!$o(i,t))return!1;for(let[s,r]of Object.entries(t))i[s]-=r;for(let[s,r]of Object.entries(n))i[s]=(i[s]||0)+r;return i.log.push({why:e,out:t,in:n}),i.log.length>60&&i.log.splice(0,i.log.length-60),!0}var Fc=(i,t,e)=>Pi(i,{},e,t);function ks(i,t,e=null){let n=i.bag.findIndex(a=>a.id===t);if(n<0)return"\u5305\u91CC\u6CA1\u6709\u8FD9\u4EF6";let s=i.bag[n];if(e&&e!==s.slot)return"\u6234\u4E0D\u5230\u8FD9\u91CC";let r=i.worn[s.slot];return i.worn[s.slot]=s,r?i.bag[n]=r:i.bag.splice(n,1),""}var Yo=i=>Ji.price.item[i.rarity],Ix=(i,t)=>i.plans.some(e=>e&&Object.values(e.worn).includes(t));function Ko(i,t){let e=i.bag.findIndex(s=>s.id===t);if(e<0)return"\u5305\u91CC\u6CA1\u6709\u8FD9\u4EF6";if(Ix(i,t))return"\u4FDD\u5B58\u7684\u65B9\u6848\u91CC\u8981\u7528\u5B83";let[n]=i.bag.splice(e,1);return Fc(i,{gold:Yo(n)},"\u5356\u6389"+n.name),""}var Oc=(i,t)=>{i.stash||=[];let e=i.bag.findIndex(n=>n.id===t);return e<0?"\u5305\u91CC\u6CA1\u6709\u8FD9\u4EF6":i.stash.length>=qo?"\u4ED3\u5E93\u6EE1\u4E86":(i.stash.push(...i.bag.splice(e,1)),"")},zc=(i,t)=>{let e=(i.stash||[]).findIndex(n=>n.id===t);return e<0?"\u4ED3\u5E93\u91CC\u6CA1\u6709\u8FD9\u4EF6":i.bag.length>=Ji.bag?"\u80CC\u5305\u6EE1\u4E86":(i.bag.push(...i.stash.splice(e,1)),"")};function Zo(i,t=1){let e=Math.min(t,Math.floor(i.low/Ji.mix));return e?(Pi(i,{low:e*Ji.mix},"\u4E09\u5408\u4E00",{high:e}),{made:e,left:i.low}):{made:0,left:i.low}}var Jo=(i,t)=>{let e=Math.max(1,i.best);return t.level>=e?null:{high:1+t.rarity,gold:2*(e-t.level)}};function kc(i,t){let e=Jo(i,t);if(!e)return"\u5DF2\u7ECF\u662F\u6700\u9AD8\u7684\u4E86";if(!Pi(i,e,"\u6DEC\u70BC"+t.name))return"\u6750\u6599\u6216\u91D1\u5E01\u4E0D\u591F";let n=Math.max(1,i.best);for(let s of t.affixes)Cx[s.id].stat!=="skill"&&(s.v*=Vo(s.id,n)/Vo(s.id,t.level));return t.level=n,""}var kr=i=>Object.values(i).reduce((t,e)=>t+e,0)-1;function Bc(i){return kr(i.skills)<1?"\u6CA1\u6709\u53EF\u9000\u7684\u70B9":Pi(i,{gold:Ji.respec},"\u6D17\u70B9")?(i.points+=kr(i.skills),i.skills={"SK-01":1},""):`\u8981 ${Ji.respec} \u91D1`}var Hc=(i,t)=>{i.plans[t]={skills:{...i.skills},worn:Object.fromEntries(Ci.map(e=>[e,i.worn[e]?.id??null]))}};function Gc(i,t){let e=i.plans[t];if(!e)return["\u8FD8\u6CA1\u6709\u4FDD\u5B58"];i.stash||=[];let n=new Map([...Object.values(i.worn).filter(Boolean),...i.bag,...i.stash].map(c=>[c.id,c])),s=Ci.filter(c=>e.worn[c]!=null&&!n.has(e.worn[c]));if(s.length)return s.map(c=>Ie.slots[c].name);let r=i.points+kr(i.skills);if(kr(e.skills)>r)return["\u6280\u80FD\u70B9\u4E0D\u591F"];let a=Object.values(i.worn).filter(Boolean),l={};for(let c of Ci)l[c]=e.worn[c]!=null?n.get(e.worn[c]):null;let h=new Set(Object.values(l).filter(Boolean).map(c=>c.id));i.bag=i.bag.filter(c=>!h.has(c.id)),i.stash=i.stash.filter(c=>!h.has(c.id));for(let c of a)h.has(c.id)||(i.bag.length<Ji.bag?i.bag:i.stash).push(c);return i.worn=l,i.skills={...e.skills},i.points=r-kr(e.skills),[]}var jo=(i=1)=>({v:1,seed:i,hero:{...Nc(),stash:[]},run:null,floor:null}),Vc=i=>Gn(i.seed,i.hero.runs,9),Qo=i=>Array.from({length:Math.floor(i.best/3)+1},(t,e)=>e*3+1);function tl(i,t=Qo(i.hero).at(-1)){return i.run={kind:"run",seed:Vc(i),depth:t,from:t},i.floor=null,ji(i)}var qn={free:{name:"\u62FE\u8352\u7A9F",over:-2,tickets:0,gives:{tickets:1},text:"\u4E0D\u8981\u95E8\u7968\uFF0C\u6253\u5B8C\u7ED9\u4E00\u5F20"},even:{name:"\u540C\u7EA7\u79D8\u5883",over:0,tickets:1,gives:{gold:15,high:1},text:"\u548C\u4F60\u6253\u5230\u7684\u6DF1\u5EA6\u4E00\u6837"},over:{name:"\u8D8A\u7EA7\u79D8\u5883",over:2,tickets:1,gives:{gold:30,high:3,tickets:1},text:"\u6DF1\u4E24\u5C42\uFF0C\u5956\u52B1\u7FFB\u500D\u8FD8\u9000\u7968"}},Br=i=>i.best>=3;function Wc(i,t,e=null){let n=i.hero,s=qn[t];return Br(n)?s.tickets&&!Pi(n,{tickets:s.tickets},s.name+"\u95E8\u7968")?"\u6CA1\u6709\u95E8\u7968\uFF0C\u5148\u53BB\u62FE\u8352\u7A9F":(n.hunted=e,i.run={kind:"rift",tier:t,hunt:e,seed:Vc(i),depth:Math.max(1,n.best+s.over),from:n.best},i.floor=null,""):"\u5148\u6253\u5012\u4E00\u6B21\u5893\u7A74\u9886\u4E3B"}var ji=i=>zr({hero:i.hero,seed:i.run.seed,depth:i.run.depth,rift:i.run.kind==="rift"?{tier:i.run.tier,hunt:i.run.hunt}:null,saved:i.floor});function Xc(i,t){let e=i.hero,n=i.run;if(n.kind==="run"&&(e.best=Math.max(e.best,n.depth)),n.kind==="run"&&n.depth%3)return n.depth++,i.floor=null,ji(i);let s=n.kind==="rift"?qn[n.tier].gives:{};return n.kind==="rift"&&Fc(e,s,qn[n.tier].name+"\u901A\u5173"),wf(i,t,!0,s),null}var qc=(i,t)=>wf(i,t,!1,{});function wf(i,t,e,n){i.last={kind:i.run.kind,tier:i.run.tier,depth:i.run.depth,won:e,gives:n,kills:t?.kills||0,deaths:t?.deaths||0,ledger:t?.ledger||null},i.hero.runs++,i.run=null,i.floor=null}var bf=i=>{let t=5381;for(let e=0;e<i.length;e++)t=(Math.imul(t,33)^i.charCodeAt(e))>>>0;return t.toString(36)};function $c(i,t="tomb"){let e=r=>{try{let a=i.getItem(`${t}.${r}`);if(!a)return null;let l=a.indexOf("|"),h=a.slice(l+1);if(a.slice(0,l)!==bf(h))return null;let c=JSON.parse(h);return c.world?.v===1?c:null}catch{return null}},n=()=>[e(0),e(1)],s=()=>{let[r,a]=n();return r?a?r.n>a.n?r:a:r:a};return{load:()=>s(),save(r,a=0){let l=s(),h=(l?.n||0)+1,c=JSON.stringify({n:h,at:a,world:r});try{return i.setItem(`${t}.${h%2}`,`${bf(c)}|${c}`),{n:h,at:a}}catch{return null}},clear(){try{i.removeItem(`${t}.0`),i.removeItem(`${t}.1`)}catch{}}}}var Px=i=>({xp:i.xp,need:Ii(i.level)});function Yc(){let t=new Int16Array(81).fill(-1);for(let s=2;s<6;s++)for(let r=1;r<8;r++)t[r+s*9]=0;let e=[18,16],n={seed:77,depth:1,W:9,tile:t,size:9*Nt,camp:!0,rooms:[{id:0,x:1,z:2,w:7,h:4,mid:e,doors:[]}],halls:[],links:[[]],start:0,end:0,side:[],spawns:[],chests:[{x:23.4,z:11.2,gold:!0,room:0}],into:[17.2,15.2],out:[-50,-50],fires:[[18.6,16.2]],props:[{kind:"pillar",x:8,z:12,w:1.5,d:1.5},{kind:"pillar",x:28,z:12,w:1.5,d:1.5},{kind:"barrels",x:11.6,z:10.4,w:1.7,d:1.7,v:1},{kind:"crates",x:13.8,z:10.2,w:1.7,d:1.7,v:2},{kind:"table",x:25.6,z:17.4,w:2,d:3.6,v:0},{kind:"barrels",x:27.4,z:20.6,w:1.7,d:1.7,v:2}]};return Tc(n),n}var{skills:Kc,slots:Af,powers:Zc,rules:bn,builds:Lx,mobs:Ef,takes:Dx}=Ie,Nx=["SK-01","SK-02","SK-03","SK-04","SK-05","SK-06"],Li=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Qi=i=>`${(i*100).toFixed(Math.abs(i)<.1?1:0)}%`,Tf=i=>(Math.round(i*10)/10).toString(),Ux={"SK-01":"\u57FA\u7840\uFF1A\u6253\u4E2D\u56DE 10 \u6012","SK-02":"\u6838\u5FC3\uFF1A\u524D\u65B9\u6247\u5F62\u91CD\u51FB\u5E76\u51CF\u901F\uFF0C\u8017 30 \u6012","SK-03":"\u6309\u4F4F\u5F15\u5BFC\uFF0C\u8FB9\u8F6C\u8FB9\u8D70\uFF0C\u6BCF\u6BB5\u8017 5 \u6012","SK-04":"\u8DF3\u5230\u76EE\u6807\u5904\u7838\u6655\uFF0C\u7A7A\u4E2D\u4E0D\u4F1A\u53D7\u4F24\uFF0C\u56DE 15 \u6012","SK-05":"\u56DE 20 \u6012\uFF0C\u4E00\u6BB5\u65F6\u95F4\u4F24\u5BB3 \xD71.2","SK-06":"\u7EC8\u6781\uFF1A\u5468\u8EAB 6 \u7C73\u91CD\u521B\u5E76\u51FB\u9000"};function Fx(i){return Zc[i].text.replace(/SK-(\d+)/g,t=>Kc[t]?.name||t).replace(/[[\]]/g,"")}function Rf({root:i,world:t,game:e,sound:n,changed:s,act:r,touch:a}){let l=null,h=null,c="bag",f=null,o=()=>t(),u=()=>o().hero,p=()=>!o().run,v=(B,S)=>`<button class="it ${h===B?.id?"sel":""}" data-worn="${S}"><span class="pic q${B?B.rarity:0}">${Ue(S)}</span><span style="min-width:0"><b class="q${B?B.rarity:0}">${B?Li(B.name):"\u7A7A"}</b><small>${Af[S].name}${B?` \xB7 ${B.level} \u7EA7`:""}</small></span></button>`,M=B=>{if(!B)return'<div class="cell"></div>';let S=cn(u(),B).score;return`<button class="cell q${B.rarity} ${h===B.id?"sel":""}" data-item="${B.id}" aria-label="${Li(B.name)}"><span class="q${B.rarity}">${Ue(B.slot)}</span>${S>.004?'<span class="up">\u25B2</span>':""}<span class="lv">${B.level}</span></button>`},m=B=>{let S=Lc(B);return S?`<p>${B.slot==="weapon"?"\u6B66\u5668\u4F24\u5BB3":"\u62A4\u7532"} <b>${Tf(S)}</b></p>`:""};function d(){let B=Object.values(u().worn).find(N=>N&&N.id===h),S=B||u().bag.find(N=>N.id===h)||(u().stash||[]).find(N=>N.id===h);if(!S)return'<div class="card"><p style="color:var(--dim)">\u70B9\u4E00\u4EF6\u770B\u5B83\u7684\u8BCD\u6761\uFF0C\u53CC\u51FB\u76F4\u63A5\u6362\u4E0A\u3002<br>\u7EFF\u8272\u7BAD\u5934\u8868\u793A\u6362\u4E0A\u4F1A\u66F4\u5F3A\u3002</p></div>';let O=B?null:cn(u(),S),$=(u().stash||[]).some(N=>N.id===S.id),A=Jo(u(),S);return`<div class="card"><h4 class="q${S.rarity}">${Li(S.name)}</h4><p style="color:var(--dim)">${gf[S.rarity]}${Af[S.slot].name} \xB7 ${S.level} \u7EA7${S.relic?" \xB7 \u4E13\u5C5E\u6389\u843D":""}</p>${m(S)}${S.affixes.map(N=>`<p>\xB7 ${Li(vf(N))}</p>`).join("")}${S.power?`<p class="pw"><b>${Zc[S.power].name}</b><br>${Li(Fx(S.power))}</p>`:""}
      ${O?[["\u8F93\u51FA",O.dps],["\u8010\u6253",O.ehp]].map(([N,q])=>Math.abs(q)<5e-4?`<p style="color:var(--dim)">${N} \u4E0D\u53D8</p>`:`<p class="${q>0?"plus":"minus"}">${N} ${q>0?"+":""}${Qi(q)}</p>`).join(""):'<p style="color:var(--dim)">\u6B63\u7A7F\u7740</p>'}
      <div class="row">${B?"":$?'<button class="btn go" data-do="tobag">\u53D6\u56DE\u80CC\u5305</button>':'<button class="btn go" data-do="wear">\u6362\u4E0A</button>'}${B||$?"":p()?`<button class="btn" data-do="sell">\u5356 ${Yo(S)} \u91D1</button><button class="btn" data-do="stash">\u5B58\u4ED3</button>`:'<button class="btn" data-do="drop">\u4E22\u4E0B</button>'}${p()&&A?`<button class="btn" data-do="temper" ${$o(u(),A)?"":"disabled"}>\u6DEC\u70BC\u5230 ${Math.max(1,u().best)} \u7EA7\uFF08${A.high} \u9AD8\u6750 ${A.gold} \u91D1\uFF09</button>`:""}</div></div>`}function b(){let B=Xn(u()),S=Ho(u(),B);return`<div class="stats"><span>\u8F93\u51FA\u4F30\u8BA1</span><b>${Tf(S.dps)}/\u79D2</b><span>\u751F\u547D</span><b>${Math.round(B.life)}</b><span>\u62A4\u7532</span><b>${Math.round(B.armor)}\uFF08\u51CF\u4F24 ${Qi(Fr(B.armor,Math.max(1,u().level)))}\uFF09</b><span>\u66B4\u51FB</span><b>${Qi(B.crit)} \xD7${B.critBy.toFixed(2)}</b><span>\u653B\u901F</span><b>+${Qi(B.haste)}</b><span>\u51B7\u5374\u7F29\u51CF</span><b>${Qi(B.cdr)}</b><span>\u79FB\u901F</span><b>+${Qi(B.speed)}</b><span>\u6012\u6C14\u4E0A\u9650</span><b>${Math.round(B.rageMax)}</b></div>`}let I={bag:()=>{let B=[...u().bag],S=u().stash||[];return`<h2>\u88C5\u5907</h2><div class="bagbox"><div><div class="worn">${Ci.map(O=>v(u().worn[O],O)).join("")}</div>${b()}</div><div class="gridwrap">${p()?`<div class="row" style="margin-bottom:8px"><button class="btn ${c==="bag"?"go":""}" data-from="bag">\u80CC\u5305 ${u().bag.length}/${bn.bag}</button><button class="btn ${c==="stash"?"go":""}" data-from="stash">\u4ED3\u5E93 ${S.length}/${qo}</button></div>`:`<div style="color:var(--dim);margin-bottom:6px">\u80CC\u5305 ${u().bag.length}/${bn.bag}</div>`}<div class="grid">${(c==="stash"&&p()?Array.from({length:Math.max(30,S.length)},(O,$)=>S[$]):Array.from({length:bn.bag},(O,$)=>B[$])).map(M).join("")}</div><div class="row" style="margin-top:10px"><button class="btn go" data-do="best">\u6362\u4E0A\u66F4\u597D\u7684</button>${p()?'<button class="btn" data-do="sellall">\u5356\u6389\u666E\u901A\u548C\u9B54\u6CD5</button>':""}</div></div>${d()}</div>`},skill:()=>{let B=Xn(u()),S=Wo(u());return`<h2>\u6280\u80FD <span style="font-size:14px;color:var(--gold);letter-spacing:0">\u53EF\u7528 ${u().points} \u70B9 \xB7 \u89D2\u8272 ${u().level} \u7EA7\uFF08${Math.floor(u().xp)}/${Ii(u().level)}\uFF09</span></h2><div class="skills">${Nx.map(O=>{let $=Kc[O],A=u().skills[O]||0,N=zs(u(),B,O),q=u().level<$.unlock;return`<div class="skl ${q?"shut":""}"><span class="pic">${Ue(O)}</span><div style="min-width:0"><b>${$.name}</b> <span class="pips">${"\u25CF".repeat(A)}${"\u25CB".repeat(bn.skillCap-A)}</span><small>${Ux[O]}</small><small>${q?`${$.unlock} \u7EA7\u89E3\u9501`:O==="SK-05"?`\u6301\u7EED ${6+Math.max(0,N-1)} \u79D2`:`\u4F24\u5BB3 ${Qi(Or(O,Math.max(1,N)))}${O==="SK-03"?" \u6BCF\u6BB5":""}`}${$.cooldown?` \xB7 \u51B7\u5374 ${Math.round($.cooldown*(1-B.cdr)/60)} \u79D2`:""} \xB7 \u4E0B\u4E00\u7EA7${$.grow.replace(/每段 |倍率 /," ")}</small></div><button class="plusb" data-up="${O}" ${u().points<1||q||A>=bn.skillCap?"disabled":""} aria-label="\u5347\u7EA7${$.name}">\uFF0B</button></div>`}).join("")}</div>
      <h3>\u4E09\u5957\u6253\u6CD5\uFF08\u51D1\u9F50\u5A01\u80FD\u548C\u4E24\u6761\u8BCD\u7F00\u5C31\u6210\u578B\uFF09</h3><div class="build">${Object.entries(Lx).map(([O,$])=>{let A=Object.values(u().worn).filter(Boolean),N=q=>A.some(nt=>nt.affixes.some(P=>P.id===q.id));return`<div class="${S.includes(O)?"got":""}"><b>${S.includes(O)?"\u2714 ":""}${Kc[$.skills[0]].name}\u6D41</b>${A.some(q=>q.power===$.power)?"\u25CF":"\u25CB"} ${Zc[$.power].name}\u3000${$.affixes.map(q=>`${N(q)?"\u25CF":"\u25CB"} ${Li(Ie.affixes[q.id].text.replace(/[[\]]|（.*|N|%|[+−]/g,"").replace(/ 技能伤害/,"\u4F24\u5BB3").trim())}`).join("\u3000")}<br>${Li($.how)}</div>`}).join("")}</div>
      ${p()?`<h3>\u8F6C\u578B</h3><div class="row"><button class="btn" data-do="respec">\u6D17\u70B9\uFF08${bn.respec} \u91D1\uFF09</button>${[0,1].map(O=>`<button class="btn" data-plan="${O}">${u().plans[O]?"\u6362\u6210":"\u8FD8\u6CA1\u5B58"}\u65B9\u6848${O?"\u4E59":"\u7532"}</button><button class="btn" data-save="${O}">\u5B58\u4E3A\u65B9\u6848${O?"\u4E59":"\u7532"}</button>`).join("")}</div>`:""}`},forge:()=>`<h2>\u5DE5\u574A</h2>${L()}<p>\u4E09\u4EFD\u4F4E\u6750\u5408\u6210\u4E00\u4EFD\u9AD8\u6750\u3002\u9AD8\u6750\u7528\u6765\u6DEC\u70BC\uFF1A\u628A\u559C\u6B22\u7684\u65E7\u88C5\u5907\u63D0\u5230\u4F60\u5230\u8FC7\u7684\u6700\u6DF1\u5C42\u7B49\u7EA7\uFF0C\u8BCD\u6761\u597D\u574F\u4E0D\u53D8\u3002</p><div class="row"><button class="btn go" data-do="fuse" ${u().low<bn.mix?"disabled":""}>\u5408\u6210\u4E00\u4EFD</button><button class="btn" data-do="fuseall" ${u().low<bn.mix?"disabled":""}>\u5168\u90E8\u5408\u6210\uFF08${Math.floor(u().low/bn.mix)} \u4EFD\uFF09</button><button class="btn" data-do="ticket" ${u().gold<bn.price.ticket?"disabled":""}>\u4E70\u79D8\u5883\u95E8\u7968\uFF08${bn.price.ticket} \u91D1\uFF09</button><button class="btn" data-open="bag">\u53BB\u6311\u8981\u6DEC\u70BC\u7684\u88C5\u5907</button></div><h3>\u6700\u8FD1\u7684\u8D26</h3><div class="stats" style="font-size:13px">${u().log.slice(-9).reverse().map(B=>`<span>${Li(B.why)}</span><b>${[...Object.entries(B.in).map(([S,O])=>`+${O} ${w[S]}`),...Object.entries(B.out).map(([S,O])=>`\u2212${O} ${w[S]}`)].join("\uFF0C")||"\u2014"}</b>`).join("")||"<span>\u8FD8\u6CA1\u6709</span><b></b>"}</div>`,rift:()=>{let B=qn;return`<h2>\u79D8\u5883</h2>${L()}<p>\u4E00\u6574\u5C42\u602A\uFF0C\u6253\u6EE1\u8FDB\u5EA6\u4F1A\u5F15\u51FA\u5B88\u95E8\u4EBA\uFF0C\u6253\u5012\u5B83\u5C31\u7B97\u901A\u5173\u3002\u666E\u901A\u602A\u8BB0 1 \u70B9\uFF0C\u7CBE\u82F1\u8BB0 10 \u70B9\u3002\u4E2D\u9014\u653E\u5F03\uFF0C\u95E8\u7968\u4E0D\u9000\u3002</p><h3>\u60F3\u627E\u54EA\u4EF6\u4E13\u5C5E\u88C5\u5907</h3><div class="row">${[["","\u4E0D\u6311"]].concat(Object.keys(Ef).map(S=>[S,`${Ef[S].name}\uFF1A${Go[S].name}`])).map(([S,O])=>`<button class="btn ${(f||"")===S?"go":""}" data-hunt="${S}">${O}</button>`).join("")}</div><p style="color:var(--dim)">\u9009\u4E86\u8C01\uFF0C\u8FD9\u4E00\u8D9F\u5C31\u591A\u51FA\u8C01\uFF0C\u53EA\u6709\u5B83\u4F1A\u6389\u90A3\u4EF6\u3002</p><h3>\u8FDB\u54EA\u4E00\u4E2A</h3><div class="row" style="align-items:stretch">${Object.entries(B).map(([S,O])=>`<button class="btn ${S==="even"?"go":""}" data-rift="${S}" ${O.tickets>u().tickets?"disabled":""} style="text-align:left;max-width:190px"><b>${O.name}</b>\uFF08${Math.max(1,u().best+O.over)} \u5C42\uFF09<br><small>${O.tickets?"1 \u5F20\u95E8\u7968":"\u514D\u8D39"} \xB7 ${O.text}</small></button>`).join("")}</div>`},menu:()=>`<h2>\u83DC\u5355</h2><div class="row" style="margin-bottom:12px"><span>\u97F3\u91CF</span>${[0,.35,.7,1].map(B=>`<button class="btn ${Math.abs(o().set.vol-B)<.01?"go":""}" data-vol="${B}">${B?["","\u5C0F","\u4E2D","\u5927"][[0,.35,.7,1].indexOf(B)]:"\u9759\u97F3"}</button>`).join("")}</div><div class="row" style="margin-bottom:12px"><span>\u5730\u4E0A\u540D\u724C</span>${["\u5168\u90E8","\u9B54\u6CD5\u4EE5\u4E0A","\u7A00\u6709\u4EE5\u4E0A","\u53EA\u770B\u4F20\u5947"].map((B,S)=>`<button class="btn ${o().set.tags===S?"go":""}" data-tags="${S}">${B}</button>`).join("")}</div>
      <h3>\u64CD\u4F5C</h3><div class="stats" style="font-size:13px;grid-template-columns:auto 1fr">${(a()?[["\u5DE6\u8FB9\u6447\u6746","\u8D70"],["\u5927\u6309\u94AE","\u5288\uFF0C\u6309\u4F4F\u8FDE\u6253\uFF0C\u4F1A\u81EA\u5DF1\u627E\u8FD1\u7684\u654C\u4EBA"],["\u65CB\u98CE","\u6309\u4F4F\u8F6C\uFF0C\u677E\u5F00\u505C"],["\u5176\u4F59\u6309\u94AE","\u81EA\u52A8\u5BF9\u51C6\u8FD1\u7684\u654C\u4EBA"],["\u5730\u4E0A\u540D\u724C","\u70B9\u4E00\u4E0B\u53BB\u6361"]]:[["\u5DE6\u952E","\u70B9\u5730\u8D70\uFF0C\u70B9\u654C\u4EBA\u6253\uFF0C\u70B9\u540D\u724C\u6361\uFF1B\u6309\u4F4F\u5C31\u4E00\u76F4\u8D70\u6216\u4E00\u76F4\u6253"],["WASD","\u8D70\uFF1B\u8FD9\u6837\u8D70\u65F6\u5DE6\u952E\u5C31\u662F\u671D\u9F20\u6807\u5288"],["\u53F3\u952E","\u88C2\u5730\u731B\u51FB"],["1 2 3 4","\u65CB\u98CE\uFF08\u6309\u4F4F\uFF09\u3001\u8DC3\u51FB\u3001\u6218\u543C\u3001\u9707\u5730"],["\u7A7A\u683C","\u95EA\u907F"],["Q\u3000E","\u559D\u836F\u3000\u6361\u6700\u8FD1\u7684\u6216\u5F00\u7BB1\u3001\u4E0B\u697C"],["F","\u6362\u4E0A\u521A\u6361\u5230\u7684\u66F4\u597D\u88C5\u5907"],["B\u3000K\u3000\u6EDA\u8F6E","\u88C5\u5907\u3000\u6280\u80FD\u3000\u8FDC\u8FD1"]]).map(([B,S])=>`<span>${B}</span><b style="text-align:left">${S}</b>`).join("")}</div>
      <div class="row" style="margin-top:14px">${o().run?'<button class="btn" data-do="home">\u653E\u5F03\u8FD9\u4E00\u8D9F\uFF0C\u56DE\u636E\u70B9</button>':""}<button class="btn" data-do="wipe">\u6E05\u7A7A\u5B58\u6863\u91CD\u6765</button></div><p style="color:var(--dim);font-size:12px;margin-bottom:0">\u6700\u8FD1\u5B58\u6863 ${r.savedAt()} \xB7 \u73A9\u6CD5\u53D6\u81EA\u6587\u6863 ${Dx.length} \u9879\uFF0C\u6570\u503C\u90FD\u4ECE\u6587\u6863\u8BFB\u51FA\u3002\u6A21\u578B\uFF1AKayKit\uFF08CC0\uFF09\u3002</p>`},w={gold:"\u91D1",low:"\u4F4E\u6750",high:"\u9AD8\u6750",tickets:"\u95E8\u7968"},L=()=>`<div class="purse">${Object.entries(w).map(([B,S])=>`<span>${S} <b>${u()[B]||0}</b></span>`).join("")}</div>`,D=0;function _(B){l=B,i.className="pane",i.innerHTML=`<div class="box" role="dialog" aria-modal="true"><button class="x" data-close aria-label="\u5173\u95ED">${Ue("close")}</button>${I[B]()}</div>`,r.paused(!0)}function E(){if(!l)return;let B=i.querySelector(".box"),S=B?.scrollTop||0;_(l),i.querySelector(".box").scrollTop=S}function W(){l&&(l=null,h=null,i.className="off",i.innerHTML="",r.paused(!1),r.refresh())}let H=(B,S="wear")=>{B?(n.play("deny"),r.say(Array.isArray(B)?B.join("\u3001"):B)):(n.play(S),s()),E()},G=()=>{let B=0;for(let S=0;S<14;S++){let O=null,$=.004;for(let A of u().bag){let N=cn(u(),A).score;N>$&&($=N,O=A)}if(!O)break;ks(u(),O.id),B++}return B},V={wear:()=>H(ks(u(),h)),drop:()=>{let B=u().bag.findIndex(S=>S.id===h);if(B>=0){let[S]=u().bag.splice(B,1);e().dropItem(S)}H("")},sell:()=>H(Ko(u(),h),"spend"),stash:()=>H(Oc(u(),h)),tobag:()=>H(zc(u(),h)),temper:()=>{let B=[...Object.values(u().worn),...u().bag,...u().stash||[]].find(S=>S?.id===h);H(kc(u(),B),"spend")},best:()=>{let B=G();r.say(B?`\u6362\u4E0A\u4E86 ${B} \u4EF6`:"\u8EAB\u4E0A\u7684\u5DF2\u7ECF\u662F\u6700\u597D\u7684"),H("")},sellall:()=>{let B=0;for(let S of[...u().bag])S.rarity<2&&cn(u(),S).score<=.004&&!Ko(u(),S.id)&&B++;r.say(B?`\u5356\u6389 ${B} \u4EF6`:"\u6CA1\u6709\u53EF\u5356\u7684"),H("","spend")},respec:()=>H(Bc(u()),"spend"),fuse:()=>{Zo(u(),1),H("","spend")},fuseall:()=>{Zo(u(),999),H("","spend")},ticket:()=>H(Pi(u(),{gold:bn.price.ticket},"\u4E70\u95E8\u7968",{tickets:1})?"":"\u91D1\u5E01\u4E0D\u591F","spend"),home:()=>{W(),r.home()},wipe:B=>{Date.now()-D<4e3?(W(),r.wipe()):(D=Date.now(),B.textContent="\u518D\u70B9\u4E00\u6B21\u5C31\u6E05\u7A7A")}};return i.addEventListener("click",B=>{if(B.target===i)return W();let S=B.target.closest("button");if(!S)return;let O=S.dataset;if("close"in O)return W();if(O.open)return _(O.open);if(O.item||O.worn){let $=O.item?+O.item:u().worn[O.worn]?.id;if(h===$&&O.item&&Date.now()-(i.t||0)<420&&u().bag.some(A=>A.id===$)){V.wear();return}return h=$,i.t=Date.now(),n.play("tap"),E()}if(O.from)return c=O.from,E();if(O.up)return H(Xo(u(),O.up),"spend");if(O.do)return V[O.do](S);if(O.save)return Hc(u(),+O.save),r.say("\u5B58\u597D\u4E86"),H("");if(O.plan){let $=Gc(u(),+O.plan);return H($.length?"\u7F3A\uFF1A"+$.join("\u3001"):"")}if(O.vol)return o().set.vol=+O.vol,n.set(+O.vol),H("","tap");if(O.tags)return o().set.tags=+O.tags,H("","tap");if("hunt"in O)return f=O.hunt||null,E();if(O.rift){let $=Wc(o(),O.rift,f);if($)return H($);W(),r.begin()}}),{show:_,close:W,toggle:B=>l===B?W():_(B),open:()=>l,best:G,purse:L,again:E}}var{skills:Jc}=Ie,Hr={Digit1:"SK-03",Digit2:"SK-04",Digit3:"SK-05",Digit4:"SK-06"},jc={KeyW:[0,-1],KeyS:[0,1],KeyA:[-1,0],KeyD:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};function Cf({canvas:i,touchRoot:t,stage:e,live:n,ui:s}){let r={x:innerWidth/2,y:innerHeight/2,left:!1,right:!1,mode:"",moved:0},a=new Set,l=new Set,h=-999,c=0,f=!1,o=null,u=null,p=[0,0],v=!1,M=()=>n(),m=()=>e.ground(r.x,r.y)||[M().body.x,M().body.z+1],d=()=>c-h<240,b=(P,z,J=0)=>{let k=null,st=z;for(let j of P.foes){if(j.hp<=0||j.born>P.frame)continue;let lt=Ut(j.x-P.body.x,j.z-P.body.z)-j.r+(j.awake?0:J);lt<st&&e.seenAt(j.x,j.z)>.5&&(st=lt,k=j)}return k};function I(P){let z=null,J=1;for(let k of P.foes){if(k.hp<=0||k.born>P.frame||Math.abs(k.x-P.body.x)>22||Math.abs(k.z-P.body.z)>20||e.seenAt(k.x,k.z)<.5)continue;let[st,j]=e.screen(k.x,.1,k.z),[lt,_t]=e.screen(k.x,1.7*(k.r/.45),k.z),[At]=e.screen(k.x+k.r+.25,.1,k.z),vt=Math.max(16,At-st),Et=Math.max(0,Math.min(1,((r.x-st)*(lt-st)+(r.y-j)*(_t-j))/((lt-st)**2+(_t-j)**2||1))),Ct=Ut(r.x-st-Et*(lt-st),r.y-j-Et*(_t-j))/vt;Ct<J&&(J=Ct,z=k)}return z}function w(P,z){let J=b(P,z==="SK-04"?Jc[z].range:6,1);if(J)return[J.x,J.z];let k=z==="SK-04"?6:2,st=p[0]||p[1]?p:[Math.sin(P.body.yaw),Math.cos(P.body.yaw)],j=Ut(...st)||1;return[P.body.x+st[0]/j*k,P.body.z+st[1]/j*k]}function L(P,z,J){let k=M();if(!z){l.delete(P),P==="SK-03"&&k?.release(P);return}if(k){if(P==="potion")return void k.drink();if(P==="EV-01"){let st=p;return!st[0]&&!st[1]&&(st=J?(j=>[j[0]-k.body.x,j[1]-k.body.z])(m()):[0,0]),k.dodge(...st)}l.add(P),k.cast(P,...J?m():w(k,P))}}function D(){let P=M();if(!P)return;let z=P.body,J=[];for(let j of P.drops)j.kind==="item"&&J.push([Ut(j.x-z.x,j.z-z.z)-j.item.rarity*.4,()=>P.take(j.id)]);for(let j of P.chests)j.open||J.push([Ut(j.x-z.x,j.z-z.z),()=>P.use(j.id)]);let k=P.placeOf("out");k&&J.push([Ut(k[0]-z.x,k[1]-z.z)+.5,()=>P.use("out")]);let st=J.filter(j=>j[0]<8).sort((j,lt)=>j[0]-lt[0])[0];st?st[1]():s.say("\u9644\u8FD1\u6CA1\u6709\u53EF\u6361\u7684")}let _=P=>{r.x=P.clientX,r.y=P.clientY};i.addEventListener("contextmenu",P=>P.preventDefault()),addEventListener("contextmenu",P=>{P.target.closest?.(".box")||P.preventDefault()}),i.addEventListener("pointerdown",P=>{if(P.pointerType==="touch")return S(P);P.preventDefault(),f&&B(!1),_(P);let z=M();if(z)if(P.button===0){r.left=!0,r.t=c;let J=I(z);if(P.shiftKey||d())r.mode="swing",z.cast("SK-01",...m());else if(J)r.mode="foe",z.attack(J.id);else{r.mode="walk",z.moveTo(...m());let k=m();e.fx.ping?.(k[0],k[1])}}else P.button===2&&(r.right=!0,L("SK-02",!0,!0))}),addEventListener("pointermove",P=>{if(P.pointerType==="touch")return O(P);_(P)}),addEventListener("pointerup",P=>{if(P.pointerType==="touch")return $(P);P.button===0?(r.left=!1,r.mode=""):P.button===2&&(r.right=!1,l.delete("SK-02"))}),addEventListener("pointercancel",P=>$(P)),i.addEventListener("wheel",P=>{P.preventDefault(),e.eye.zoom=Math.max(.6,Math.min(1.25,e.eye.zoom*Math.exp(P.deltaY*8e-4)))},{passive:!1}),addEventListener("keydown",P=>{if(P.ctrlKey||P.metaKey||P.altKey)return;let z=P.code;if(s.key(z,P)){P.preventDefault();return}let J=M();if(J){if(jc[z]){a.add(z),h=c,P.preventDefault();return}if(P.repeat){(Hr[z]||z==="Space")&&P.preventDefault();return}Hr[z]?L(Hr[z],!0,!0):z==="Space"?(P.preventDefault(),L("EV-01",!0,!0)):z==="KeyQ"?J.drink():z==="KeyE"&&D()}}),addEventListener("keyup",P=>{a.delete(P.code),Hr[P.code]&&L(Hr[P.code],!1)});function E(){a.clear();for(let P of[...l])L(P,!1);l.clear(),r.left=r.right=!1,r.mode="",W=!1,p=[0,0]}addEventListener("blur",E);let W=!1,H={};t.innerHTML=`<div class="stick"><i></i></div>${[["SK-01","main",18,20],["SK-02","",116,18],["SK-03","",112,86],["SK-04","",62,126],["SK-05","",6,176],["SK-06","",72,194],["EV-01","",180,18],["potion","",176,86],["take","",138,154]].map(([P,z,J,k])=>`<button class="tb ${z}" data-t="${P}" style="right:${J}px;bottom:${k}px" aria-label="${P==="potion"?"\u836F\u6C34":P==="take"?"\u62FE\u53D6":Jc[P].name}">${Ue(P)}<u style="transform:scaleY(0)"></u><em></em>${P==="potion"?'<span class="n"></span>':""}</button>`).join("")}`;let G=t.querySelector(".stick"),V=G.querySelector("i");for(let P of t.querySelectorAll(".tb")){let z=P.dataset.t;H[z]={b:P,u:P.querySelector("u"),e:P.querySelector("em"),n:P.querySelector(".n")},P.addEventListener("pointerdown",J=>{J.preventDefault(),J.stopPropagation(),s.woke(),J.pointerType==="touch"&&B(!0);try{P.setPointerCapture(J.pointerId)}catch{}z==="take"?D():z==="SK-01"?(W=!0,A()):L(z,!0,!1)});for(let J of["pointerup","pointercancel"])P.addEventListener(J,()=>{z==="SK-01"?W=!1:z!=="take"&&L(z,!1)})}function B(P){f=P,document.body.classList.toggle("touch",P),t.classList.toggle("off",!P),o=null}function S(P){P.preventDefault(),B(!0);let z=M();if(z){if(P.clientX>innerWidth*.55){_(P);let J=I(z);J&&z.attack(J.id);return}u||(u={id:P.pointerId,x:P.clientX,y:P.clientY},G.style.left=`${P.clientX-64}px`,G.style.bottom=`${innerHeight-P.clientY-64}px`)}}function O(P){if(!u||P.pointerId!==u.id)return;let z=P.clientX-u.x,J=P.clientY-u.y,k=Ut(z,J),st=k>46?46/k:1;z*=st,J*=st,V.style.transform=`translate(${z}px,${J}px)`,p=k<7?[0,0]:[z/46,J/46],v=!0}function $(P){!u||P.pointerId!==u.id||(u=null,p=[0,0],V.style.transform="",G.style.left="",G.style.bottom="")}function A(){let P=M();if(!P)return;let z=p[0]||p[1],J=b(P,z?3:9,2);J&&!z?P.body.target!==J.id&&!(P.body.target!=null&&P.foes.some(k=>k.id===P.body.target&&Ut(k.x-P.body.x,k.z-P.body.z)<3.2))&&P.attack(J.id):P.body.buf||P.cast("SK-01",...w(P,"SK-01"))}let N=!1;function q(){c++;let P=M();if(!P)return;let z=P.body,J=0,k=0;for(let lt of a)J+=jc[lt][0],k+=jc[lt][1];if(J||k){let lt=Ut(J,k);p=[J/lt,k/lt],h=c}else u||(p=[0,0]);let st=p[0]||p[1];st?P.steer(...p):N&&P.steer(0,0),N=!!st,z.keep=r.left&&r.mode==="foe"||W,W&&!st?c%6===0&&A():W&&!z.buf&&(!z.act||z.act.id==="SK-01")&&A();let j=!f&&(r.left||l.size)?m():null;if(r.left&&j){if(r.mode==="swing")z.buf||P.cast("SK-01",...j);else if(z.act?.id==="SK-03")!st&&c%6===0&&P.moveTo(...j,!0);else if(r.mode==="foe"){if(z.target==null&&!st){let lt=I(P)||b(P,2.6);lt?P.attack(lt.id):z.act||(r.mode="walk")}}else if(r.mode==="walk"&&!st&&c-r.t>12&&c%8===0){let lt=I(P);lt&&lt.awake?(r.mode="foe",P.attack(lt.id)):Ut(j[0]-z.x,j[1]-z.z)>.7&&P.moveTo(...j,!0)}}if(z.act?.id==="SK-03"&&!f&&!st&&!r.left&&!d()&&c%6===0){let lt=m();Ut(lt[0]-z.x,lt[1]-z.z)>.7?P.moveTo(...lt,!0):P.stop()}l.has("SK-02")&&z.act?.id!=="SK-02"&&!z.buf&&!P.why("SK-02")&&P.cast("SK-02",...f?w(P,"SK-02"):j)}function nt(P){if(!f&&P&&c%2===0&&(o=I(P)?.id??null),e.hover(P&&!f?o:null),i.style.cursor=o!=null?"pointer":"crosshair",!f||!P)return;let z=P.body;for(let[J,k]of Object.entries(H)){if(J==="take")continue;if(J==="potion"){k.n.textContent=z.potions,k.u.style.transform=`scaleY(${Math.max(0,Math.min(1,(z.potionAt-P.frame)/Ie.rules.potionWait)).toFixed(2)})`;continue}let st=Jc[J],j=Math.max(0,(z.cd[J]||0)-P.frame);k.b.classList.toggle("no",J!=="EV-01"&&!P.hero.skills[J]),k.b.classList.toggle("poor",st.cost>z.rage),k.u.style.transform=`scaleY(${Math.min(1,j/Math.max(1,st.cooldown)).toFixed(2)})`;let lt=j>0&&st.cooldown>90?String(Math.ceil(j/60)):"";k.e.textContent!==lt&&(k.e.textContent=lt)}}return B(matchMedia("(pointer: coarse)").matches&&!matchMedia("(pointer: fine)").matches),{tick:q,look:nt,drop:E,skill:L,grab:D,touch:()=>f,moved:()=>v}}function If(){let i=null,t=null,e=null,n=.7,s={},r=null,a=0,l=null,h=()=>i&&n>0;function c(){if(i){i.state==="suspended"&&i.resume();return}let d=globalThis.AudioContext||globalThis.webkitAudioContext;if(!d)return;try{i=new d}catch{return}t=i.createGain(),t.gain.value=n;let b=i.createDynamicsCompressor();b.threshold.value=-16,b.ratio.value=5,t.connect(b).connect(i.destination),e=i.createBuffer(1,i.sampleRate,i.sampleRate);let I=e.getChannelData(0);for(let w=0;w<I.length;w++)I[w]=Math.random()*2-1;p()}let f=(d,b,I,w,L)=>{d.gain.setValueAtTime(1e-4,b),d.gain.linearRampToValueAtTime(w,b+I),d.gain.exponentialRampToValueAtTime(1e-4,b+L)},o=(d,b,I,w,{type:L="sine",at:D=0,a:_=.004}={})=>{let E=i.currentTime+D,W=i.createOscillator(),H=i.createGain();W.type=L,W.frequency.setValueAtTime(d,E),W.frequency.exponentialRampToValueAtTime(Math.max(20,b),E+I),f(H,E,_,w,I),W.connect(H).connect(t),W.start(E),W.stop(E+I+.02)},u=(d,b,I,w,{q:L=1,type:D="bandpass",at:_=0,a:E=.003}={})=>{let W=i.currentTime+_,H=i.createBufferSource(),G=i.createBiquadFilter(),V=i.createGain();H.buffer=e,G.type=D,G.Q.value=L,G.frequency.setValueAtTime(d,W),G.frequency.exponentialRampToValueAtTime(Math.max(30,b),W+I),f(V,W,E,w,I),H.connect(G).connect(V).connect(t),H.start(W,Math.random()*.6),H.stop(W+I+.02)};function p(){l=i.createGain(),l.gain.value=0,l.connect(t);for(let[b,I]of[[55,.05],[82.4,.028],[110.5,.014]]){let w=i.createOscillator(),L=i.createGain(),D=i.createOscillator(),_=i.createGain();w.type="triangle",w.frequency.value=b,L.gain.value=I,D.frequency.value=.05+I,_.gain.value=I*.5,D.connect(_).connect(L.gain),w.connect(L).connect(t),w.start(),D.start()}let d=0;r=setInterval(()=>{if(!h()||i.state!=="running"||a<.05){d=0;return}let b=d++%8,I=a*.34;(b===0||b===3||b===6)&&o(b?74:62,38,.24,I),b%2&&u(5200,3800,.05,I*.12,{type:"highpass"}),b===4&&u(900,400,.12,I*.35)},190)}let v=(d,b)=>{let I=performance.now();return I-(s[d]||0)<b?!1:(s[d]=I,!0)},M=(d,b,I,w=.07,L="triangle")=>d.forEach((D,_)=>o(D,D,b,I,{type:L,at:_*w,a:.01})),m={act:d=>{d.id==="SK-01"?u(1500,500,.13,.22,{q:.8}):d.id==="EV-01"?u(700,2200,.2,.28,{q:.7}):d.id==="SK-04"?u(400,1500,.35,.2):d.id!=="SK-05"&&u(500,900,.24,.16)},blow:d=>{d.id==="SK-02"&&(o(120,34,.34,.75),u(900,160,.32,.5)),d.id==="SK-06"&&(o(92,24,.9,1),u(700,70,.9,.8),o(180,40,.3,.4,{type:"square"}))},whirl:()=>u(700,1600,.2,.2,{q:1.4}),land:()=>{o(130,32,.4,.8),u(800,120,.4,.55)},cry:()=>{o(170,120,.55,.3,{type:"sawtooth",a:.03}),o(255,175,.5,.2,{type:"sawtooth",a:.03}),u(1100,600,.5,.18)},hit:d=>{v(d.crit?"crit":"hit",d.crit?40:34)&&(u(d.crit?2600:1700,380,.09,d.crit?.5:.32,{q:.9}),o(d.crit?250:180,60,.12,d.crit?.5:.34,{type:"square"}),d.crit&&o(1450,900,.16,.14,{type:"triangle"}))},die:d=>{if(d.lord)o(110,24,1.6,.9),u(1200,60,1.6,.6),M([262,330,392,523],1.4,.16,.16);else if(v("die",45)){u(2400,700,.18,.28,{q:2});for(let b=0;b<3;b++)o(700-b*130+Math.random()*120,300,.06,.12,{type:"square",at:.03+b*.05})}},hurt:()=>{v("hurt",80)&&(o(150,55,.2,.55,{type:"sawtooth"}),u(600,200,.16,.35))},dodged:()=>o(900,1500,.13,.16),draw:d=>{d.shot&&v("draw",90)?u(900,1300,.3,.07,{q:5}):d.name!=="\u6325\u780D"&&!d.shot&&o(70,110,.7,.35,{type:"sawtooth",a:.2})},shoot:()=>{v("shoot",50)&&u(2600,900,.1,.22)},burst:d=>{v("burst",60)&&(d.kind==="ice"?(u(5200,1800,.35,.35,{type:"highpass"}),M([1700,2300,2900],.2,.07,.03)):(o(100,28,.5,.7),u(500,90,.4,.4)))},ice:()=>{v("ice",200)&&o(1300,700,.5,.09)},tomb:()=>o(58,90,1.2,.5,{type:"sawtooth",a:.4}),frozen:()=>M([2100,1600,1250],.3,.12,.04),break:()=>o(620,240,.12,.2,{type:"square"}),drink:()=>{for(let d=0;d<4;d++)o(320+d*90,420+d*90,.09,.2,{at:d*.07})},level:()=>M([392,523,659,784],.7,.24,.09),drop:d=>{d.rarity===3?(M([523,784,1047,1568],1.3,.2,.08),o(90,50,.5,.5)):d.rarity===2?M([659,988],.5,.16,.07):v("drop",60)&&o(d.kind==="gold"?1900:420,d.kind==="gold"?2300:300,.09,.1,{type:"triangle"})},take:d=>{d.kind==="gold"?M([1760,2217],.1,.09,.04):o(500,760,.1,.17,{type:"triangle"})},wear:()=>{u(2400,1200,.09,.25,{q:3}),o(330,500,.12,.16,{type:"triangle"})},chest:()=>{u(500,900,.3,.25,{q:4}),M([523,659,784],.5,.13,.07)},deny:()=>{v("deny",160)&&o(170,130,.1,.16,{type:"square"})},cleared:()=>M([392,494],.5,.1,.1),dead:()=>{o(220,40,1.8,.5,{type:"sawtooth",a:.02}),u(400,60,1.4,.4)},stage:()=>{o(60,150,1.2,.7,{type:"sawtooth",a:.3}),u(300,1400,1.1,.4)},lordDown:()=>{},formed:()=>M([523,659,784,1047,1319],1.1,.18,.08),leave:()=>u(300,1600,.6,.25),beat:()=>{o(58,40,.14,.45),o(52,36,.14,.32,{at:.17})},tap:()=>o(620,520,.05,.08,{type:"triangle"}),spend:()=>{u(1800,700,.12,.3,{q:2}),M([440,660],.3,.14,.06)}};return{start:c,on:d=>{h()&&m[d.type]&&m[d.type](d)},play:(d,b={})=>{h()&&m[d]?.(b)},set(d){n=d,t&&(t.gain.value=d)},mood(d,b){a+=(d-a)*Math.min(1,b*1.5)},volume:()=>n}}var{skills:Bs,builds:Ox,rules:zx}=Ie,Ee=i=>document.querySelector(i),Di=i=>String(i).replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]),kx=(()=>{try{return localStorage.setItem("tomb.t","1"),localStorage.removeItem("tomb.t"),localStorage}catch{let i=new Map;return{getItem:t=>i.get(t)??null,setItem:(t,e)=>i.set(t,e),removeItem:t=>i.delete(t)}}})();async function Bx(){let i=matchMedia("(pointer: coarse)").matches&&Math.min(innerWidth,innerHeight)<820,t=Ee("#boot"),e=await fetch("./tomb.json");if(!e.ok)throw new Error("\u7D20\u6750\u6CA1\u6709\u8BFB\u5230");let n=hh(await e.json()),s=Ee("#view"),r=await mf(s,n,{phone:i}),a=If(),l=$c(kx),h=l.load(),c=h?.world||jo(Math.random()*2**31|0),f=h?.at||0,o=null,u=!1,p=!1,v=null,M=()=>{c.set={vol:.7,tags:0,step:0,...c.set}};M();let m=()=>c.hero,d=()=>!!c.run;function b(){if(d()&&o&&!o.floor.camp){let X=o.snapshot();c.floor=o.phase==="dead"?{...X,at:null,hp:null,rage:0,potions:null}:X}let R=l.save(c,Date.now());R&&(f=R.at)}let I={paused(R){u=R,R&&L.drop()},refresh:W,say:R=>w.deny(R),savedAt:()=>f?new Date(f).toLocaleTimeString():"\u8FD8\u6CA1\u6709",begin:()=>k(()=>st(ji(c))),home:()=>k(()=>{qc(c,o),lt()}),wipe(){l.clear(),c=jo(Math.random()*2**31|0),M(),k(()=>At())}},w=Sf({hud:Ee("#hud"),tags:Ee("#tags"),stage:r,press:_}),L=Cf({canvas:s,touchRoot:Ee("#touch"),stage:r,live:()=>d()&&o&&!u&&!p&&o.phase==="play"?o:null,ui:{say:R=>w.deny(R),key:E,woke:()=>a.start()}}),D=Rf({root:Ee("#pane"),world:()=>c,game:()=>o,sound:a,act:I,touch:L.touch,changed:()=>{o?.refresh(),W(),d()||_t(),b()}});for(let R of["pointerdown","keydown"])addEventListener(R,()=>a.start(),!0);a.set(c.set.vol),w.side.addEventListener("click",R=>{let X=R.target.closest("button");X&&(a.play("tap"),D.toggle(X.dataset.pane))});function _(R,X){let at=d()&&!u&&!p&&o?.phase==="play"?o:null;if(R==="tag"){if(!at)return;X==="out"||X[0]==="c"?at.use(X):at.take(+X.slice(1));return}L.skill(R,X,!1)}function E(R){return R==="Escape"?(D.open()?D.close():o?.phase!=="dead"&&D.show("menu"),!0):R==="KeyB"||R==="KeyI"?(o?.phase!=="dead"&&D.toggle("bag"),!0):R==="KeyK"?(o?.phase!=="dead"&&D.toggle("skill"),!0):D.open()?!1:R==="KeyF"&&v?(G(),!0):o?.phase==="dead"&&(R==="Enter"||R==="Space")&&o.frame-N>40?(J(),!0):!1}function W(){let R=m().bag.filter(X=>cn(m(),X).score>.004);w.badge("bag",R.length),w.badge("skill",m().points),v&&!R.includes(v)&&(v=null),!v&&R.length&&(v=R.sort((X,at)=>cn(m(),at).score-cn(m(),X).score)[0]),H()}function H(){let R=w.better,X=v&&d()&&!u;if(R.classList.toggle("off",!X),!X)return;let at=cn(m(),v);R.innerHTML=`<span><b class="q${v.rarity}">${Di(v.name)}</b><br><small style="color:#7dff9a">${[["\u8F93\u51FA",at.dps],["\u8010\u6253",at.ehp]].filter(C=>Math.abs(C[1])>=.005).map(([C,x])=>`${C} ${x>0?"+":""}${(x*100).toFixed(0)}%`).join("\u3000")}</small></span><button>\u6362\u4E0A${L.touch()?"":" F"}</button>`}w.better.addEventListener("pointerdown",R=>{R.stopPropagation(),R.target.closest("button")&&(R.preventDefault(),G())});function G(){let R=v;v=null;let X=ks(m(),R.id);X?w.deny(X):(a.play("wear"),w.note(`\u6362\u4E0A <b class="q${R.rarity}">${Di(R.name)}</b>`),o.refresh(),c.set.step<4&&(c.set.step=4)),W(),b()}let V=()=>L.touch(),B=[()=>V()?"\u62D6\u52A8<b>\u5DE6\u8FB9\u6447\u6746</b>\u8D70\u52A8":"\u70B9<b>\u5730\u9762</b>\u8D70\u8FC7\u53BB\uFF0C\u4E5F\u53EF\u4EE5\u7528 <b>WASD</b>",()=>V()?"\u6309\u4F4F\u53F3\u4E0B<b>\u5927\u6309\u94AE</b>\u5288\uFF0C\u4F1A\u81EA\u5DF1\u627E\u8FD1\u7684\u654C\u4EBA":"\u70B9<b>\u654C\u4EBA</b>\u5288\u5B83\uFF0C\u6309\u4F4F\u5C31\u4E00\u76F4\u5288",()=>V()?"\u70B9\u5730\u4E0A\u7684<b>\u540D\u724C</b>\uFF0C\u6216\u6309\u62FE\u53D6\u94AE\u6361\u8D77\u6765":"\u70B9\u5730\u4E0A\u7684<b>\u540D\u724C</b>\u6361\u8D77\u6765\uFF0C\u6216\u6309 <b>E</b>",()=>V()?"\u66F4\u597D\u7684\u88C5\u5907\u4F1A\u5F39\u51FA\u6765\uFF0C\u70B9<b>\u6362\u4E0A</b>":"\u66F4\u597D\u7684\u88C5\u5907\u4F1A\u5F39\u51FA\u6765\uFF0C\u6309 <b>F</b> \u6362\u4E0A",()=>V()?"\u654C\u4EBA\u51FA\u624B\u524D\u5730\u4E0A\u4F1A<b>\u4EAE\u7EA2</b>\uFF0C\u6309\u95EA\u907F\u8EB2\u5F00":"\u654C\u4EBA\u51FA\u624B\u524D\u5730\u4E0A\u4F1A<b>\u4EAE\u7EA2</b>\uFF0C\u6309<b>\u7A7A\u683C</b>\u95EA\u5F00"],S=0,O=0,$=0;function A(){let R=c.set;if(!d()||o.phase!=="play")return w.tip("");R.step===0&&S>90&&(R.step=1),R.step===2&&m().bag.length&&(R.step=3),R.step===3&&!v&&!o.drops.length&&(R.step=4),R.step===4&&O>0&&(R.step=5);let X=R.step<B.length?B[R.step]():"";R.step>=2&&m().points>0&&!R.trained&&(X=V()?"\u6709\u6280\u80FD\u70B9\uFF0C\u70B9\u53F3\u4E0A<b>\u661F\u5F62</b>\u52A0\u70B9":"\u6709\u6280\u80FD\u70B9\uFF0C\u6309 <b>K</b> \u52A0\u70B9"),o.body.hp<o.sheet().life*.3&&o.body.potions>0&&(X=V()?"\u8840\u5C11\u4E86\uFF0C\u70B9<b>\u836F\u6C34</b>":"\u8840\u5C11\u4E86\uFF0C\u6309 <b>Q</b> \u559D\u836F"),!X&&o.rift?.done?X="\u8D70\u8FDB\u7EFF\u5149\u56DE\u636E\u70B9":!X&&o.floor.last&&o.lordDown?X="\u9886\u4E3B\u5012\u4E0B\u4E86\uFF0C\u8D70\u8FDB\u7EFF\u5149\u56DE\u636E\u70B9":!X&&!o.floor.last&&!o.rift&&o.seen.has(o.floor.end)&&!o.foes.some(at=>at.awake)&&(X="\u7EFF\u5149\u662F\u53BB\u4E0B\u4E00\u5C42\u7684\u8DEF"),w.tip(X)}let N=0,q=!1;function nt(R){if(R.type==="whirl"||R.type==="hit")return;let X=c.set;if(R.type==="die")X.step===1&&(X.step=2),(R.elite||R.lord)&&(q=!0);else if(R.type==="act")R.id==="EV-01"&&O++;else if(R.type==="deny")w.deny(R.id==="potion"||!Bs[R.id]?R.why:`${Bs[R.id].name}\uFF1A${R.why}`);else if(R.type==="take")R.item?(w.note(`<b class="q${R.item.rarity}">${Di(R.item.name)}</b>`),R.item.rarity===3&&w.shout(Di(R.item.name),Ie.powers[R.item.power]?P(R.item.power):"\u4F20\u5947"),X.step===2&&(X.step=3),cn(m(),R.item).score>.004&&(v=!v||cn(m(),R.item).score>cn(m(),v).score?R.item:v),W(),q=!0):w.note({gold:`${R.n} \u91D1`,low:`${R.n} \u4F4E\u7EA7\u6750\u6599`,high:`${R.n} \u9AD8\u7EA7\u6750\u6599`,ticket:"\u79D8\u5883\u95E8\u7968",potion:"\u836F\u6C34"}[R.kind]||"");else if(R.type==="full")w.deny("\u80CC\u5305\u6EE1\u4E86\uFF0C\u6309 B \u4E22\u51E0\u4EF6");else if(R.type==="drop"&&R.rarity===3)w.shout("\u4F20\u5947\u6389\u843D","\u53BB\u770B\u90A3\u6839\u6A59\u8272\u7684\u5149\u67F1");else if(R.type==="level"){let at=R.opens.filter(C=>Bs[C]&&C!=="EV-01"&&!m().skills[C]&&!Xo(m(),C));o.refresh(),w.shout(`\u5347\u5230 ${R.level} \u7EA7`,at.length?at.map(C=>`\u5B66\u4F1A <b>${Bs[C].name}</b>\uFF08${V()?"\u770B\u53F3\u4E0B\u6309\u94AE":{"SK-02":"\u53F3\u952E","SK-03":"\u6309\u4F4F 1","SK-04":"2","SK-05":"3","SK-06":"4"}[C]}\uFF09`).join("\u3000"):m().points?"\u5F97\u5230\u4E00\u4E2A\u6280\u80FD\u70B9":""),W(),q=!0}else if(R.type==="formed")w.shout("\u6253\u6CD5\u6210\u578B",`${Bs[Ox[R.k].skills[0]].name}\u6D41`);else if(R.type==="guard")w.shout("\u5B88\u95E8\u4EBA\u6765\u4E86","\u6253\u5012\u5B83\u5C31\u901A\u5173");else if(R.type==="stage")w.shout(R.stage===2?"\u9886\u4E3B\u5524\u8D77\u5893\u7A74":"\u9886\u4E3B\u66B4\u6012",R.stage===2?"\u7D2B\u5708\u4EAE\u6EE1\u4E4B\u524D\u8D70\u51FA\u6765":"\u51FA\u624B\u66F4\u5FEB\uFF0C\u7D2B\u5708\u66F4\u591A");else if(R.type==="lordDown")w.shout("\u5893\u7A74\u9886\u4E3B\u5012\u4E0B","\u6361\u5B8C\u4E1C\u897F\uFF0C\u8D70\u8FDB\u7EFF\u5149"),q=!0;else if(R.type==="riftDone")w.shout("\u79D8\u5883\u901A\u5173","\u8D70\u8FDB\u7EFF\u5149\u9886\u5956\u52B1"),q=!0;else if(R.type==="dead")N=o.frame,b(),setTimeout(()=>{o?.phase==="dead"&&z(R)},900);else if(R.type==="leave"){let at=Xc(c,o);b(),k(()=>at?st(at):lt())}else R.type==="room"&&(q=!0)}let P=R=>Ie.powers[R].text.replace(/SK-(\d+)/g,X=>Bs[X]?.name||X).replace(/[[\]]/g,"");function z(R){L.drop();let X=Ee("#dead");X.className="dead",X.innerHTML=`<div><h1>\u5012\u4E0B\u4E86</h1><p>${R.by?`${Di(R.by)}\u7684`:""}${Di(R.name||"")}\u6253\u4E86 ${Math.round(R.n)} \u70B9\u3002\u4E1C\u897F\u90FD\u8FD8\u5728\uFF0C\u5012\u4E0B\u7684\u654C\u4EBA\u4E0D\u4F1A\u56DE\u6765\u3002</p><div class="row" style="justify-content:center"><button class="btn go">\u5728\u5165\u53E3\u7AD9\u8D77\u6765${V()?"":"\uFF08\u56DE\u8F66\uFF09"}</button><button class="btn" data-home>\u56DE\u636E\u70B9</button></div></div>`}Ee("#dead").addEventListener("click",R=>{let X=R.target.closest("button");X&&("home"in X.dataset?(Ee("#dead").className="off",I.home()):J())});function J(){Ee("#dead").className="off",o.respawn(),r.enter(o),W(),b()}function k(R){p||(p=!0,L.drop(),Ee("#fade").className="fade on",setTimeout(()=>{try{R()}finally{setTimeout(()=>{Ee("#fade").className="fade",p=!1},90)}},290))}function st(R){o=R,o.refresh(),Ee("#camp").className="off",Ee("#hud").className="",Ee("#tags").className="",V()&&(Ee("#touch").className=""),Ee("#dead").className="off",r.eye.shift=0,r.enter(o),w.place(o.rift?qn[o.rift.tier].name:`\u5893\u7A74\u7B2C ${o.depth} \u5C42`,o.rift?`${o.depth} \u5C42\u7684\u602A \xB7 \u6253\u6EE1\u8FDB\u5EA6\u5F15\u51FA\u5B88\u95E8\u4EBA`:o.floor.last?"\u9886\u4E3B\u5728\u6700\u6DF1\u5904":`\u79BB\u9886\u4E3B\u8FD8\u6709 ${3-o.depth%3} \u5C42`),W(),b(),o.floor.last?w.shout(`\u7B2C ${o.depth} \u5C42`,"\u5893\u7A74\u9886\u4E3B\u5728\u8FD9\u4E00\u5C42"):w.shout(o.rift?qn[o.rift.tier].name:`\u7B2C ${o.depth} \u5C42`)}let j=null;function lt(){L.drop(),c.floor=null,o=zr({hero:m(),seed:1,depth:1,floor:Yc()}),o.body.yaw=1.15,r.enter(o),r.eye.shift=innerWidth>760?-4.6:0,Ee("#hud").className="off",Ee("#tags").className="off",Ee("#touch").className="off",Ee("#dead").className="off",j=null,_t(),W(),b()}function _t(){let R=Qo(m());j=R.includes(j)?j:R.at(-1);let X=c.last,at=Ee("#camp");at.className="camp";let C=m().bag.filter(x=>cn(m(),x).score>.004).length;at.innerHTML=`<h1>\u5893\u7A74\u9886\u4E3B</h1><div class="sub">${m().level} \u7EA7 \xB7 \u6700\u6DF1\u6253\u5230\u7B2C ${m().best} \u5C42</div>${D.purse()}${X?`<div class="result"><b>${X.kind==="rift"?qn[X.tier].name:`\u7B2C ${X.depth} \u5C42`}${X.won?"\uFF0C\u6253\u8D62\u4E86":"\uFF0C\u534A\u8DEF\u56DE\u6765"}</b><br>\u6253\u5012 ${X.kills} \u4E2A\uFF0C\u5012\u4E0B ${X.deaths} \u6B21${Object.keys(X.gives||{}).length?`<br>\u5956\u52B1\uFF1A${Object.entries(X.gives).map(([x,tt])=>`${tt} ${{gold:"\u91D1",high:"\u9AD8\u6750",tickets:"\u95E8\u7968",low:"\u4F4E\u6750"}[x]}`).join("\uFF0C")}`:""}</div>`:""}
      ${R.length>1?`<div style="color:var(--dim);font-size:13px">\u4ECE\u7B2C\u51E0\u5C42\u4E0B\u53BB</div><div class="depth">${R.map(x=>`<button data-from="${x}" class="${x===j?"on":""}">${x}</button>`).join("")}</div>`:""}
      <div class="list"><button class="btn go" data-go="run">${Ue("gate")}<span>\u4E0B\u5893<small>\u7B2C ${j} \u5230 ${j+2} \u5C42\uFF0C\u6700\u540E\u662F\u9886\u4E3B</small></span></button><button class="btn" data-go="rift" ${Br(m())?"":"disabled"}>${Ue("skull")}<span>\u79D8\u5883<small>${Br(m())?`\u4E00\u6574\u5C42\u602A\uFF0C\u6307\u5B9A\u60F3\u8981\u7684\u4E13\u5C5E\u88C5\u5907 \xB7 \u95E8\u7968 ${m().tickets}`:"\u6253\u5012\u4E00\u6B21\u9886\u4E3B\u540E\u5F00\u653E"}</small></span></button><button class="btn" data-go="bag">${Ue("bag")}<span>\u88C5\u5907\u548C\u4ED3\u5E93<small>${C?`\u5305\u91CC\u6709 ${C} \u4EF6\u66F4\u597D\u7684`:`\u80CC\u5305 ${m().bag.length}/${zx.bag}`}</small></span></button><button class="btn" data-go="skill">${Ue("skill")}<span>\u6280\u80FD\u548C\u6253\u6CD5<small>${m().points?`\u6709 ${m().points} \u4E2A\u6280\u80FD\u70B9\u6CA1\u7528`:"\u6D17\u70B9\u3001\u5B58\u4E24\u5957\u65B9\u6848"}</small></span></button><button class="btn" data-go="forge">${Ue("forge")}<span>\u5DE5\u574A<small>\u5408\u6210\u6750\u6599\u3001\u6DEC\u70BC\u88C5\u5907\u3001\u4E70\u95E8\u7968</small></span></button><button class="btn" data-go="menu">${Ue("menu")}<span>\u83DC\u5355\u548C\u64CD\u4F5C</span></button></div>`}Ee("#camp").addEventListener("click",R=>{let X=R.target.closest("button");if(!X)return;if(X.dataset.from)return j=+X.dataset.from,a.play("tap"),_t();let at=X.dataset.go;a.play(at==="run"?"leave":"tap"),at==="run"?(tl(c,j),I.begin()):D.show(at)});function At(){d()?st(ji(c)):!m().runs&&!m().best?(tl(c,1),st(ji(c))):lt()}let vt=Math.min(devicePixelRatio||1,2),Et=Math.min(vt,i?1.2:1),Ct=vt,Bt=0,Ft=0,ce=0,te=0,Vt=0;function Jt(R){if(te+=R,++Vt<45)return;let X=te/Vt;te=Vt=0,w.fps(`${Math.round(1e3/X)} \u5E27`),!document.hidden&&(X>20?(Ft=0,++Bt>=2&&Ct>Et&&(Ct=Math.max(Et,Ct-.25),Bt=0,r.setRatio(Ct))):(Bt=0,X<17.5&&++Ft>30&&Ct<vt&&ce<2&&(ce++,Ft=0,Ct=Math.min(vt,Ct+.25),r.setRatio(Ct))))}let me=performance.now(),jt=0,g=0,Z=0,K=Ee("#hurt"),U=0,ft=0;function y(R){requestAnimationFrame(y);let X=R-me;if(me=R,X>400){jt=0;return}let at=Math.min(.1,X/1e3);try{let C=d()&&!u&&!p&&o&&!o.floor.camp;if(C)for(jt=Math.min(jt+at*60,5),jt>.92&&jt<1.08&&(jt=1);jt>=1;){jt-=1,L.tick();let x=o.body.x,tt=o.body.z,pt=o.step();(o.body.x!==x||o.body.z!==tt)&&S++;for(let ut of pt)r.on(ut),a.on(ut),nt(ut),ut.type==="hurt"&&(U=1);if(p)break}if(o){if(o.floor.camp)K.style.opacity=0,a.mood(0,at),r.hover(null);else{L.look(C?o:null),w.frame(o,at,c.set,V()),R>$&&($=R+250,A());let x=o.sheet().life,tt=o.phase==="play"&&o.body.hp<x*.3;U=Math.max(0,U-at*6),K.style.opacity=Math.max(U*.75,tt?.32+.14*Math.sin(R/130):0).toFixed(2),tt&&C&&(g-=at)<=0&&(g=.8,a.play("beat")),a.mood(C&&o.body.combat?o.foes.some(pt=>pt.lord&&pt.awake)?1:.6:0,at)}r.draw(at,1,u&&d())}Z+=at,(q&&Z>1.5||Z>12)&&(q=!1,Z=0,d()&&o?.phase==="play"&&!p&&b()),Jt(X),ft=0}catch(C){console.error(C),++ft>30&&Y(C)}}let Q=!1;function Y(R){Q||(Q=!0,t.className="boot",t.innerHTML=`<div>\u51FA\u9519\u505C\u4F4F\u4E86\uFF0C\u8FDB\u5EA6\u5DF2\u5B58\u597D<br><small style="font-size:13px;letter-spacing:0">${Di(R?.message||R)}</small><br><button class="btn go" onclick="location.reload()">\u91CD\u65B0\u6253\u5F00</button></div>`)}addEventListener("resize",()=>{r.resize(),d()||(r.eye.shift=innerWidth>760?-4.6:0)}),addEventListener("visibilitychange",()=>{document.hidden&&(L.drop(),d()&&o&&!p&&(b(),!D.open()&&o.phase==="play"&&D.show("menu")))}),addEventListener("pagehide",()=>{d()&&o&&!p&&b()}),i&&innerWidth>innerHeight&&(r.eye.zoom=.85),r.setRatio(Ct),At(),r.draw(.016),t.className="off",requestAnimationFrame(R=>{me=R,y(R)}),new URLSearchParams(location.search).get("bench")==="1"&&(window.__bench={world:()=>c,game:()=>o,stage:r,save:b,enter:st,atCamp:lt,panels:D,set(R){c=R,M()},camp:el,createGame:zr,ratio:()=>Ct,input:L})}Bx().catch(i=>{console.error(i);let t=Ee("#boot");t.className="boot",t.innerHTML=`<div>\u6CA1\u80FD\u6253\u5F00<br><small style="font-size:13px;letter-spacing:0">${Di(i?.message||i)}</small></div>`});
