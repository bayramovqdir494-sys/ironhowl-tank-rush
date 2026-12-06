var Oc="170";var td=0,wh=1,ed=2;var Fu=1,kc=2,hn=3,Dn=0,Ze=1,ci=2,Ji=0,fn=1,ke=2,Eh=3,Th=4,id=5,$n=100,nd=101,sd=102,rd=103,ad=104,od=200,ld=201,cd=202,hd=203,dl=204,pl=205,ud=206,fd=207,dd=208,pd=209,md=210,gd=211,xd=212,vd=213,yd=214,ml=0,gl=1,xl=2,Es=3,vl=4,yl=5,_l=6,Ml=7,Bu=0,_d=1,Md=2,Ln=0,Hc=1,Vc=2,Gc=3,yr=4,bd=5,Wc=6,Xc=7;var Ou=300,Ts=301,As=302,bl=303,Sl=304,Ya=306,jn=1e3,Jn=1001,wl=1002,xi=1003,Sd=1004;var Ur=1005;var Yi=1006,Po=1007;var Kn=1008;var pn=1009,ku=1010,Hu=1011,cr=1012,qc=1013,Qn=1014,Zi=1015,yi=1016,$c=1017,Yc=1018,Rs=1020,Vu=35902,Gu=1021,Wu=1022,ki=1023,Xu=1024,qu=1025,bs=1026,Cs=1027,Zc=1028,Jc=1029,$u=1030,Kc=1031;var jc=1033,la=33776,ca=33777,ha=33778,ua=33779,El=35840,Tl=35841,Al=35842,Rl=35843,Cl=36196,Il=37492,Pl=37496,Ll=37808,Dl=37809,Ul=37810,Nl=37811,zl=37812,Fl=37813,Bl=37814,Ol=37815,kl=37816,Hl=37817,Vl=37818,Gl=37819,Wl=37820,Xl=37821,fa=36492,ql=36494,$l=36495,Yu=36283,Yl=36284,Zl=36285,Jl=36286;var da=2300,Kl=2301,Lo=2302,Ah=2400,Rh=2401,Ch=2402;var wd=3200,Ed=3201;var Zu=0,Td=1,Pn="",Ye="srgb",Ns="srgb-linear",Za="linear",ae="srgb";var as=7680;var Ih=519,Ad=512,Rd=513,Cd=514,Ju=515,Id=516,Pd=517,Ld=518,Dd=519,Ph=35044,_r=35048;var Lh="300 es",un=2e3,pa=2001,Un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Do=Math.PI/180,ma=180/Math.PI;function Mr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[s&255]+qe[s>>8&255]+qe[s>>16&255]+qe[s>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function Be(s,t,e){return Math.max(t,Math.min(e,s))}function Ud(s,t){return(s%t+t)%t}function Uo(s,t,e){return(1-e)*s+e*t}function Zs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function li(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ot=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class s{constructor(t,e,i,n,a,r,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,c)}set(t,e,i,n,a,r,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],x=n[0],g=n[3],p=n[6],y=n[1],b=n[4],v=n[7],P=n[2],E=n[5],R=n[8];return a[0]=r*x+o*y+l*P,a[3]=r*g+o*b+l*E,a[6]=r*p+o*v+l*R,a[1]=c*x+h*y+f*P,a[4]=c*g+h*b+f*E,a[7]=c*p+h*v+f*R,a[2]=u*x+d*y+m*P,a[5]=u*g+d*b+m*E,a[8]=u*p+d*v+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-i*a*h+i*o*l+n*a*c-n*r*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*r-o*c,u=o*l-h*a,d=c*a-r*l,m=e*f+i*u+n*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*r)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*a-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(r*e-i*a)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-n*c,n*l,-n*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(No.makeScale(t,e)),this}rotate(t){return this.premultiply(No.makeRotation(-t)),this}translate(t,e){return this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},No=new kt;function Ku(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ga(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nd(){let s=ga("canvas");return s.style.display="block",s}var Dh={};function sr(s){s in Dh||(Dh[s]=!0,console.warn(s))}function zd(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function Fd(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Bd(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Yt={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(s.r=dn(s.r),s.g=dn(s.g),s.b=dn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?Za:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Uh=[.64,.33,.3,.6,.15,.06],Nh=[.2126,.7152,.0722],zh=[.3127,.329],Fh=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[Ns]:{primaries:Uh,whitePoint:zh,transfer:Za,toXYZ:Fh,fromXYZ:Bh,luminanceCoefficients:Nh,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:Uh,whitePoint:zh,transfer:ae,toXYZ:Fh,fromXYZ:Bh,luminanceCoefficients:Nh,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});var os,jl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{os===void 0&&(os=ga("canvas")),os.width=t.width,os.height=t.height;let i=os.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=os}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ga("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=dn(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(dn(e[i]/255)*255):e[i]=dn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Od=0,xa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Mr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(zo(n[r].image)):a.push(zo(n[r]))}else a=zo(n);i.url=a}return e||(t.images[this.uuid]=i),i}};function zo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kd=0,hi=class s extends Un{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Jn,n=Jn,a=Yi,r=Kn,o=ki,l=pn,c=s.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Mr(),this.name="",this.source=new xa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jn:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jn:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=Ou;hi.DEFAULT_ANISOTROPY=1;var he=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(d+1)/2,P=(p+1)/2,E=(h+u)/4,R=(f+x)/4,A=(m+g)/4;return b>v&&b>P?b<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(b),n=E/i,a=R/i):v>P?v<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(v),i=E/n,a=A/n):P<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(P),i=R/a,n=A/a),this.set(i,n,a,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends Un{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new hi(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new xa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends Ql{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},va=class extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=xi,this.minFilter=xi,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=xi,this.minFilter=xi,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],u=a[r+0],d=a[r+1],m=a[r+2],x=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==m){let g=1-o,p=l*u+c*d+h*m+f*x,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let P=Math.sqrt(b),E=Math.atan2(P,p*y);g=Math.sin(g*E)/P,o=Math.sin(o*E)/P}let v=o*y;if(l=l*g+u*v,c=c*g+d*v,h=h*g+m*v,f=f*g+x*v,g===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=P,c*=P,h*=P,f*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,a,r){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=a[r],u=a[r+1],d=a[r+2],m=a[r+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),f=o(a/2),u=l(i/2),d=l(n/2),m=l(a/2);switch(r){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(r-n)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(n+r)/d,this._z=(a+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(a-c)/d,this._x=(n+r)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(r-n)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*o+n*c-a*l,this._y=n*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-n*o,this._w=r*h-i*o-n*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,a=this._z,r=this._w,o=r*t._w+i*t._x+n*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*r+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*a+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*f+this._w*u,this._x=i*f+this._x*u,this._y=n*f+this._y*u,this._z=a*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*n-o*i),h=2*(o*e-a*n),f=2*(a*i-r*e);return this.x=e+l*c+r*f-o*h,this.y=i+l*h+o*c-a*f,this.z=n+l*f+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-a*o,this.y=a*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fo.copy(this).projectOnVector(t),this.sub(Fo)}reflect(t){return this.sub(Fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fo=new C,Oh=new ii,mn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,zi):zi.fromBufferAttribute(a,r),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nr.copy(i.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}let n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),zr.subVectors(this.max,Js),ls.subVectors(t.a,Js),cs.subVectors(t.b,Js),hs.subVectors(t.c,Js),En.subVectors(cs,ls),Tn.subVectors(hs,cs),kn.subVectors(ls,hs);let e=[0,-En.z,En.y,0,-Tn.z,Tn.y,0,-kn.z,kn.y,En.z,0,-En.x,Tn.z,0,-Tn.x,kn.z,0,-kn.x,-En.y,En.x,0,-Tn.y,Tn.x,0,-kn.y,kn.x,0];return!Bo(e,ls,cs,hs,zr)||(e=[1,0,0,0,1,0,0,0,1],!Bo(e,ls,cs,hs,zr))?!1:(Fr.crossVectors(En,Tn),e=[Fr.x,Fr.y,Fr.z],Bo(e,ls,cs,hs,zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},rn=[new C,new C,new C,new C,new C,new C,new C,new C],zi=new C,Nr=new mn,ls=new C,cs=new C,hs=new C,En=new C,Tn=new C,kn=new C,Js=new C,zr=new C,Fr=new C,Hn=new C;function Bo(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){Hn.fromArray(s,a);let o=n.x*Math.abs(Hn.x)+n.y*Math.abs(Hn.y)+n.z*Math.abs(Hn.z),l=t.dot(Hn),c=e.dot(Hn),h=i.dot(Hn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Hd=new mn,Ks=new C,Oo=new C,gn=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Hd.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ks,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(Oo)),this.expandByPoint(Ks.copy(t.center).sub(Oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},an=new C,ko=new C,Br=new C,An=new C,Ho=new C,Or=new C,Vo=new C,Is=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,an)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=an.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(an.copy(this.origin).addScaledVector(this.direction,e),an.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ko.copy(t).add(e).multiplyScalar(.5),Br.copy(e).sub(t).normalize(),An.copy(this.origin).sub(ko);let a=t.distanceTo(e)*.5,r=-this.direction.dot(Br),o=An.dot(this.direction),l=-An.dot(Br),c=An.lengthSq(),h=Math.abs(1-r*r),f,u,d,m;if(h>0)if(f=r*l-o,u=r*o-l,m=a*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,d=f*(f+r*u+2*o)+u*(r*f+u+2*l)+c}else u=a,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+c;else u=-a,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-r*a+o)),u=f>0?-a:Math.min(Math.max(-a,-l),a),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-a,-l),a),d=u*(u+2*l)+c):(f=Math.max(0,-(r*a+o)),u=f>0?a:Math.min(Math.max(-a,-l),a),d=-f*f+u*(u+2*l)+c);else u=r>0?-a:a,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(ko).addScaledVector(Br,u),d}intersectSphere(t,e){an.subVectors(t.center,this.origin);let i=an.dot(this.direction),n=an.dot(an)-i*i,a=t.radius*t.radius;if(n>a)return null;let r=Math.sqrt(a-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,an)!==null}intersectTriangle(t,e,i,n,a){Ho.subVectors(e,t),Or.subVectors(i,t),Vo.crossVectors(Ho,Or);let r=this.direction.dot(Vo),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;An.subVectors(this.origin,t);let l=o*this.direction.dot(Or.crossVectors(An,Or));if(l<0)return null;let c=o*this.direction.dot(Ho.cross(An));if(c<0||l+c>r)return null;let h=-o*An.dot(Vo);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class s{constructor(t,e,i,n,a,r,o,l,c,h,f,u,d,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,c,h,f,u,d,m,x,g)}set(t,e,i,n,a,r,o,l,c,h,f,u,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/us.setFromMatrixColumn(t,0).length(),a=1/us.setFromMatrixColumn(t,1).length(),r=1/us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){let u=r*h,d=r*f,m=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=m+d*c,e[10]=r*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u+x*o,e[4]=m*o-d,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-o,e[2]=d*o-m,e[6]=x+u*o,e[10]=r*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u-x*o,e[4]=-r*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=r*h,e[9]=x-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){let u=r*h,d=r*f,m=o*h,x=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){let u=r*l,d=r*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=m*f+d,e[1]=f,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-x*f}else if(t.order==="XZY"){let u=r*l,d=r*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=r*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vd,t,Gd)}lookAt(t,e,i){let n=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Rn.crossVectors(i,mi),Rn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Rn.crossVectors(i,mi)),Rn.normalize(),kr.crossVectors(mi,Rn),n[0]=Rn.x,n[4]=kr.x,n[8]=mi.x,n[1]=Rn.y,n[5]=kr.y,n[9]=mi.y,n[2]=Rn.z,n[6]=kr.z,n[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],b=i[7],v=i[11],P=i[15],E=n[0],R=n[4],A=n[8],S=n[12],_=n[1],I=n[5],L=n[9],N=n[13],G=n[2],k=n[6],V=n[10],Q=n[14],X=n[3],nt=n[7],lt=n[11],Mt=n[15];return a[0]=r*E+o*_+l*G+c*X,a[4]=r*R+o*I+l*k+c*nt,a[8]=r*A+o*L+l*V+c*lt,a[12]=r*S+o*N+l*Q+c*Mt,a[1]=h*E+f*_+u*G+d*X,a[5]=h*R+f*I+u*k+d*nt,a[9]=h*A+f*L+u*V+d*lt,a[13]=h*S+f*N+u*Q+d*Mt,a[2]=m*E+x*_+g*G+p*X,a[6]=m*R+x*I+g*k+p*nt,a[10]=m*A+x*L+g*V+p*lt,a[14]=m*S+x*N+g*Q+p*Mt,a[3]=y*E+b*_+v*G+P*X,a[7]=y*R+b*I+v*k+P*nt,a[11]=y*A+b*L+v*V+P*lt,a[15]=y*S+b*N+v*Q+P*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+a*l*f-n*c*f-a*o*u+i*c*u+n*o*d-i*l*d)+x*(+e*l*d-e*c*u+a*r*u-n*r*d+n*c*h-a*l*h)+g*(+e*c*f-e*o*d-a*r*f+i*r*d+a*o*h-i*c*h)+p*(-n*o*h-e*l*f+e*o*u+n*r*f-i*r*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=f*g*c-x*u*c+x*l*d-o*g*d-f*l*p+o*u*p,b=m*u*c-h*g*c-m*l*d+r*g*d+h*l*p-r*u*p,v=h*x*c-m*f*c+m*o*d-r*x*d-h*o*p+r*f*p,P=m*f*l-h*x*l-m*o*u+r*x*u+h*o*g-r*f*g,E=e*y+i*b+n*v+a*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=y*R,t[1]=(x*u*a-f*g*a-x*n*d+i*g*d+f*n*p-i*u*p)*R,t[2]=(o*g*a-x*l*a+x*n*c-i*g*c-o*n*p+i*l*p)*R,t[3]=(f*l*a-o*u*a-f*n*c+i*u*c+o*n*d-i*l*d)*R,t[4]=b*R,t[5]=(h*g*a-m*u*a+m*n*d-e*g*d-h*n*p+e*u*p)*R,t[6]=(m*l*a-r*g*a-m*n*c+e*g*c+r*n*p-e*l*p)*R,t[7]=(r*u*a-h*l*a+h*n*c-e*u*c-r*n*d+e*l*d)*R,t[8]=v*R,t[9]=(m*f*a-h*x*a-m*i*d+e*x*d+h*i*p-e*f*p)*R,t[10]=(r*x*a-m*o*a+m*i*c-e*x*c-r*i*p+e*o*p)*R,t[11]=(h*o*a-r*f*a-h*i*c+e*f*c+r*i*d-e*o*d)*R,t[12]=P*R,t[13]=(h*x*n-m*f*n+m*i*u-e*x*u-h*i*g+e*f*g)*R,t[14]=(m*o*n-r*x*n-m*i*l+e*x*l+r*i*g-e*o*g)*R,t[15]=(r*f*n-h*o*n+h*i*l-e*f*l-r*i*u+e*o*u)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*r,0,c*l-n*o,h*l+n*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,f=o+o,u=a*c,d=a*h,m=a*f,x=r*h,g=r*f,p=o*f,y=l*c,b=l*h,v=l*f,P=i.x,E=i.y,R=i.z;return n[0]=(1-(x+p))*P,n[1]=(d+v)*P,n[2]=(m-b)*P,n[3]=0,n[4]=(d-v)*E,n[5]=(1-(u+p))*E,n[6]=(g+y)*E,n[7]=0,n[8]=(m+b)*R,n[9]=(g-y)*R,n[10]=(1-(u+x))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,a=us.set(n[0],n[1],n[2]).length(),r=us.set(n[4],n[5],n[6]).length(),o=us.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],Fi.copy(this);let c=1/a,h=1/r,f=1/o;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=f,Fi.elements[9]*=f,Fi.elements[10]*=f,e.setFromRotationMatrix(Fi),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,n,a,r,o=un){let l=this.elements,c=2*a/(e-t),h=2*a/(i-n),f=(e+t)/(e-t),u=(i+n)/(i-n),d,m;if(o===un)d=-(r+a)/(r-a),m=-2*r*a/(r-a);else if(o===pa)d=-r/(r-a),m=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=un){let l=this.elements,c=1/(e-t),h=1/(i-n),f=1/(r-a),u=(e+t)*c,d=(i+n)*h,m,x;if(o===un)m=(r+a)*f,x=-2*f;else if(o===pa)m=a*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},us=new C,Fi=new $t,Vd=new C(0,0,0),Gd=new C(1,1,1),Rn=new C,kr=new C,mi=new C,kh=new $t,Hh=new ii,Ve=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,a=n[0],r=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Be(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ve.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wd=0,Vh=new C,fs=new ii,on=new $t,Hr=new C,js=new C,Xd=new C,qd=new ii,Gh=new C(1,0,0),Wh=new C(0,1,0),Xh=new C(0,0,1),qh={type:"added"},$d={type:"removed"},ds={type:"childadded",child:null},Go={type:"childremoved",child:null},Re=class s extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new Ve,i=new ii,n=new C(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new $t},normalMatrix:{value:new kt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(Gh,t)}rotateY(t){return this.rotateOnAxis(Wh,t)}rotateZ(t){return this.rotateOnAxis(Xh,t)}translateOnAxis(t,e){return Vh.copy(t).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gh,t)}translateY(t){return this.translateOnAxis(Wh,t)}translateZ(t){return this.translateOnAxis(Xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Hr.copy(t):Hr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(js,Hr,this.up):on.lookAt(Hr,js,this.up),this.quaternion.setFromRotationMatrix(on),n&&(on.extractRotation(n.matrixWorld),fs.setFromRotationMatrix(on),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qh),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($d),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),on.multiply(t.parent.matrixWorld)),t.applyMatrix4(on),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(t.animations,l))}}if(e){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),u=r(t.skeletons),d=r(t.animations),m=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=n,i;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Re.DEFAULT_UP=new C(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bi=new C,ln=new C,Wo=new C,cn=new C,ps=new C,ms=new C,$h=new C,Xo=new C,qo=new C,$o=new C,Yo=new he,Zo=new he,Jo=new he,Yn=class s{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Bi.subVectors(t,e),n.cross(Bi);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){Bi.subVectors(n,e),ln.subVectors(i,e),Wo.subVectors(t,e);let r=Bi.dot(Bi),o=Bi.dot(ln),l=Bi.dot(Wo),c=ln.dot(ln),h=ln.dot(Wo),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(r*h-o*l)*u;return a.set(1-d-m,m,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,cn)===null?!1:cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getInterpolation(t,e,i,n,a,r,o,l){return this.getBarycoord(t,e,i,n,cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,cn.x),l.addScaledVector(r,cn.y),l.addScaledVector(o,cn.z),l)}static getInterpolatedAttribute(t,e,i,n,a,r){return Yo.setScalar(0),Zo.setScalar(0),Jo.setScalar(0),Yo.fromBufferAttribute(t,e),Zo.fromBufferAttribute(t,i),Jo.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Yo,a.x),r.addScaledVector(Zo,a.y),r.addScaledVector(Jo,a.z),r}static isFrontFacing(t,e,i,n){return Bi.subVectors(i,e),ln.subVectors(t,e),Bi.cross(ln).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Bi.cross(ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,a=this.c,r,o;ps.subVectors(n,i),ms.subVectors(a,i),Xo.subVectors(t,i);let l=ps.dot(Xo),c=ms.dot(Xo);if(l<=0&&c<=0)return e.copy(i);qo.subVectors(t,n);let h=ps.dot(qo),f=ms.dot(qo);if(h>=0&&f<=h)return e.copy(n);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(i).addScaledVector(ps,r);$o.subVectors(t,a);let d=ps.dot($o),m=ms.dot($o);if(m>=0&&d<=m)return e.copy(a);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(ms,o);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return $h.subVectors(a,n),o=(f-h)/(f-h+(d-m)),e.copy(n).addScaledVector($h,o);let p=1/(g+x+u);return r=x*p,o=u*p,e.copy(i).addScaledVector(ps,r).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Ko(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Yt.workingColorSpace){if(t=Ud(t,1),e=Be(e,0,1),i=Be(i,0,1),e===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=Ko(r,a,t+1/3),this.g=Ko(r,a,t),this.b=Ko(r,a,t-1/3)}return Yt.toWorkingColorSpace(this,n),this}setStyle(t,e=Ye){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let i=ju[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=dn(t.r),this.g=dn(t.g),this.b=dn(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return Yt.fromWorkingColorSpace($e.copy(this),t),Math.round(Be($e.r*255,0,255))*65536+Math.round(Be($e.g*255,0,255))*256+Math.round(Be($e.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace($e.copy(this),e);let i=$e.r,n=$e.g,a=$e.b,r=Math.max(i,n,a),o=Math.min(i,n,a),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let f=r-o;switch(c=h<=.5?f/(r+o):f/(2-r-o),r){case i:l=(n-a)/f+(n<a?6:0);break;case n:l=(a-i)/f+2;break;case a:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Ye){Yt.fromWorkingColorSpace($e.copy(this),t);let e=$e.r,i=$e.g,n=$e.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(Vr);let i=Uo(Cn.h,Vr.h,e),n=Uo(Cn.s,Vr.s,e),a=Uo(Cn.l,Vr.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new ct;ct.NAMES=ju;var Yd=0,xn=class extends Un{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Mr(),this.name="",this.blending=fn,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=pl,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fn&&(i.blending=this.blending),this.side!==Dn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==dl&&(i.blendSrc=this.blendSrc),this.blendDst!==pl&&(i.blendDst=this.blendDst),this.blendEquation!==$n&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ih&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(i.stencilFail=this.stencilFail),this.stencilZFail!==as&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(e){let a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ye=class extends xn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new C,Gr=new ot,le=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ph,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Zs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=li(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zs(e,this.array)),e}setX(t,e){return this.normalized&&(e=li(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zs(e,this.array)),e}setY(t,e){return this.normalized&&(e=li(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=li(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zs(e,this.array)),e}setW(t,e){return this.normalized&&(e=li(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=li(e,this.array),i=li(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=li(e,this.array),i=li(i,this.array),n=li(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=li(e,this.array),i=li(i,this.array),n=li(n,this.array),a=li(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ph&&(t.usage=this.usage),t}};var ya=class extends le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _a=class extends le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends le{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zd=0,Ai=new $t,jo=new Re,gs=new C,gi=new mn,Qs=new mn,ze=new C,we=class s extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?_a:ya)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new kt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,i){return Ai.makeTranslation(t,e,i),this.applyMatrix4(Ai),this}scale(t,e,i){return Ai.makeScale(t,e,i),this.applyMatrix4(Ai),this}lookAt(t){return jo.lookAt(t),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,a=t.length;n<a;n++){let r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Zt(i,3))}else{for(let i=0,n=e.count;i<n;i++){let a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let a=e[i];gi.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){let o=e[a];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(gi.min,Qs.min),gi.expandByPoint(ze),ze.addVectors(gi.max,Qs.max),gi.expandByPoint(ze)):(gi.expandByPoint(Qs.min),gi.expandByPoint(Qs.max))}gi.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)ze.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(ze));if(e)for(let a=0,r=e.length;a<r;a++){let o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ze.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(t,c),ze.add(gs)),n=Math.max(n,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new le(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new C,l[A]=new C;let c=new C,h=new C,f=new C,u=new ot,d=new ot,m=new ot,x=new C,g=new C;function p(A,S,_){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,_),u.fromBufferAttribute(a,A),d.fromBufferAttribute(a,S),m.fromBufferAttribute(a,_),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(I),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(I),o[A].add(x),o[S].add(x),o[_].add(x),l[A].add(g),l[S].add(g),l[_].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,S=y.length;A<S;++A){let _=y[A],I=_.start,L=_.count;for(let N=I,G=I+L;N<G;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new C,v=new C,P=new C,E=new C;function R(A){P.fromBufferAttribute(n,A),E.copy(P);let S=o[A];b.copy(S),b.sub(P.multiplyScalar(P.dot(S))).normalize(),v.crossVectors(E,S);let I=v.dot(l[A])<0?-1:1;r.setXYZW(A,b.x,b.y,b.z,I)}for(let A=0,S=y.length;A<S;++A){let _=y[A],I=_.start,L=_.count;for(let N=I,G=I+L;N<G;N+=3)R(t.getX(N+0)),R(t.getX(N+1)),R(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let n=new C,a=new C,r=new C,o=new C,l=new C,c=new C,h=new C,f=new C;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,m),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),h.subVectors(r,a),f.subVectors(n,a),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),f.subVectors(n,a),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new le(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let a=t.morphAttributes;for(let c in a){let h=[],f=a[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yh=new $t,Vn=new Is,Wr=new gn,Zh=new C,Xr=new C,qr=new C,$r=new C,Qo=new C,Yr=new C,Jh=new C,Zr=new C,Xt=class extends Re{constructor(t=new we,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){let o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(a&&o){Yr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],f=a[l];h!==0&&(Qo.fromBufferAttribute(f,t),r?Yr.addScaledVector(Qo,h):Yr.addScaledVector(Qo.sub(e),h))}e.add(Yr)}return e}raycast(t,e){let i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere),Wr.applyMatrix4(a),Vn.copy(t.ray).recast(t.near),!(Wr.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(Wr,Zh)===null||Vn.origin.distanceToSquared(Zh)>(t.far-t.near)**2))&&(Yh.copy(a).invert(),Vn.copy(t.ray).applyMatrix4(Yh),!(i.boundingBox!==null&&Vn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vn)))}_computeIntersections(t,e,i){let n,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=r[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,P=b;v<P;v+=3){let E=o.getX(v),R=o.getX(v+1),A=o.getX(v+2);n=Jr(this,p,t,i,c,h,f,E,R,A),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=o.getX(g),b=o.getX(g+1),v=o.getX(g+2);n=Jr(this,r,t,i,c,h,f,y,b,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=r[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,P=b;v<P;v+=3){let E=v,R=v+1,A=v+2;n=Jr(this,p,t,i,c,h,f,E,R,A),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,b=g+1,v=g+2;n=Jr(this,r,t,i,c,h,f,y,b,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Jd(s,t,e,i,n,a,r,o){let l;if(t.side===Ze?l=i.intersectTriangle(r,a,n,!0,o):l=i.intersectTriangle(n,a,r,t.side===Dn,o),l===null)return null;Zr.copy(o),Zr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Zr);return c<e.near||c>e.far?null:{distance:c,point:Zr.clone(),object:s}}function Jr(s,t,e,i,n,a,r,o,l,c){s.getVertexPosition(o,Xr),s.getVertexPosition(l,qr),s.getVertexPosition(c,$r);let h=Jd(s,t,e,i,Xr,qr,$r,Jh);if(h){let f=new C;Yn.getBarycoord(Jh,Xr,qr,$r,f),n&&(h.uv=Yn.getInterpolatedAttribute(n,o,l,c,f,new ot)),a&&(h.uv1=Yn.getInterpolatedAttribute(a,o,l,c,f,new ot)),r&&(h.normal=Yn.getInterpolatedAttribute(r,o,l,c,f,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};Yn.getNormal(Xr,qr,$r,u.normal),h.face=u,h.barycoord=f}return h}var ni=class s extends we{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};let o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,r,a,0),m("z","y","x",1,-1,i,e,-t,r,a,1),m("x","z","y",1,1,t,i,e,n,r,2),m("x","z","y",1,-1,t,i,-e,n,r,3),m("x","y","z",1,-1,t,e,i,n,a,4),m("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function m(x,g,p,y,b,v,P,E,R,A,S){let _=v/R,I=P/A,L=v/2,N=P/2,G=E/2,k=R+1,V=A+1,Q=0,X=0,nt=new C;for(let lt=0;lt<V;lt++){let Mt=lt*I-N;for(let zt=0;zt<k;zt++){let ue=zt*_-L;nt[x]=ue*y,nt[g]=Mt*b,nt[p]=G,c.push(nt.x,nt.y,nt.z),nt[x]=0,nt[g]=0,nt[p]=E>0?1:-1,h.push(nt.x,nt.y,nt.z),f.push(zt/R),f.push(1-lt/A),Q+=1}}for(let lt=0;lt<A;lt++)for(let Mt=0;Mt<R;Mt++){let zt=u+Mt+k*lt,ue=u+Mt+k*(lt+1),Z=u+(Mt+1)+k*(lt+1),at=u+(Mt+1)+k*lt;l.push(zt,ue,at),l.push(ue,Z,at),X+=6}o.addGroup(d,X,S),d+=X,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ps(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ei(s){let t={};for(let e=0;e<s.length;e++){let i=Ps(s[e]);for(let n in i)t[n]=i[n]}return t}function Kd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Qu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Nn={clone:Ps,merge:ei},jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_e=class extends xn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=Kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ma=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=un}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},In=new C,Kh=new ot,jh=new ot,Oe=class extends Ma{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,Kh,jh),e.subVectors(jh,Kh)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Do*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*n/l,e-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xs=-90,vs=1,ec=class extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Oe(xs,vs,t,e);n.layers=this.layers,this.add(n);let a=new Oe(xs,vs,t,e);a.layers=this.layers,this.add(a);let r=new Oe(xs,vs,t,e);r.layers=this.layers,this.add(r);let o=new Oe(xs,vs,t,e);o.layers=this.layers,this.add(o);let l=new Oe(xs,vs,t,e);l.layers=this.layers,this.add(l);let c=new Oe(xs,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,l]=e;for(let c of e)this.remove(c);if(t===un)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,a),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ba=class extends hi{constructor(t,e,i,n,a,r,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ts,super(t,e,i,n,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ic=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ba(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ni(5,5,5),a=new _e({name:"CubemapFromEquirect",uniforms:Ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:Ji});a.uniforms.tEquirect.value=e;let r=new Xt(n,a),o=e.minFilter;return e.minFilter===Kn&&(e.minFilter=Yi),new ec(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,n){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}},tl=new C,tp=new C,ep=new kt,Oi=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=tl.subVectors(i,e).cross(tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(tl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ep.getNormalMatrix(t),n=this.coplanarPoint(tl).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gn=new gn,Kr=new C,ur=class{constructor(t=new Oi,e=new Oi,i=new Oi,n=new Oi,a=new Oi,r=new Oi){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=un){let i=this.planes,n=t.elements,a=n[0],r=n[1],o=n[2],l=n[3],c=n[4],h=n[5],f=n[6],u=n[7],d=n[8],m=n[9],x=n[10],g=n[11],p=n[12],y=n[13],b=n[14],v=n[15];if(i[0].setComponents(l-a,u-c,g-d,v-p).normalize(),i[1].setComponents(l+a,u+c,g+d,v+p).normalize(),i[2].setComponents(l+r,u+h,g+m,v+y).normalize(),i[3].setComponents(l-r,u-h,g-m,v-y).normalize(),i[4].setComponents(l-o,u-f,g-x,v-b).normalize(),e===un)i[5].setComponents(l+o,u+f,g+x,v+b).normalize();else if(e===pa)i[5].setComponents(o,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gn)}intersectsSprite(t){return Gn.center.set(0,0,0),Gn.radius=.7071067811865476,Gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Kr.x=n.normal.x>0?t.max.x:t.min.x,Kr.y=n.normal.y>0?t.max.y:t.min.y,Kr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tf(){let s=null,t=!1,e=null,i=null;function n(a,r){e(a,r),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function ip(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let x=f[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:r}}var vi=class s extends we{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*u-r;for(let b=0;b<c;b++){let v=b*f-a;m.push(v,-y,0),x.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let b=y+c*p,v=y+c*(p+1),P=y+1+c*(p+1),E=y+1+c*p;d.push(b,v,E),d.push(v,P,E)}this.setIndex(d),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,xp=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tp=`#define PI 3.141592653589793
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
} // validated`,Ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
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
}`,Xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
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
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,em=`struct PhysicalMaterial {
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
}`,im=`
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n0=`uniform sampler2D t2D;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`#include <common>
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
}`,c0=`#if DEPTH_PACKING == 3200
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
}`,h0=`#define DISTANCE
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
}`,u0=`#define DISTANCE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,x0=`uniform vec3 diffuse;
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
}`,v0=`#define LAMBERT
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
}`,y0=`#define LAMBERT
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
}`,_0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,b0=`#define NORMAL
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
}`,S0=`#define NORMAL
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
}`,w0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,R0=`#define TOON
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
}`,C0=`#define TOON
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
}`,I0=`uniform float size;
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,N0=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:np,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:ap,alphatest_fragment:op,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:fp,begin_vertex:dp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:xp,clipping_planes_fragment:vp,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:Mp,color_fragment:bp,color_pars_fragment:Sp,color_pars_vertex:wp,color_vertex:Ep,common:Tp,cube_uv_reflection_fragment:Ap,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Cp,displacementmap_vertex:Ip,emissivemap_fragment:Pp,emissivemap_pars_fragment:Lp,colorspace_fragment:Dp,colorspace_pars_fragment:Up,envmap_fragment:Np,envmap_common_pars_fragment:zp,envmap_pars_fragment:Fp,envmap_pars_vertex:Bp,envmap_physical_pars_fragment:Zp,envmap_vertex:Op,fog_vertex:kp,fog_pars_vertex:Hp,fog_fragment:Vp,fog_pars_fragment:Gp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:Xp,lights_lambert_fragment:qp,lights_lambert_pars_fragment:$p,lights_pars_begin:Yp,lights_toon_fragment:Jp,lights_toon_pars_fragment:Kp,lights_phong_fragment:jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:tm,lights_physical_pars_fragment:em,lights_fragment_begin:im,lights_fragment_maps:nm,lights_fragment_end:sm,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:lm,map_fragment:cm,map_pars_fragment:hm,map_particle_fragment:um,map_particle_pars_fragment:fm,metalnessmap_fragment:dm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:xm,morphtarget_pars_vertex:vm,morphtarget_vertex:ym,normal_fragment_begin:_m,normal_fragment_maps:Mm,normal_pars_fragment:bm,normal_pars_vertex:Sm,normal_vertex:wm,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Cm,opaque_fragment:Im,packing:Pm,premultiplied_alpha_fragment:Lm,project_vertex:Dm,dithering_fragment:Um,dithering_pars_fragment:Nm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:Om,shadowmap_vertex:km,shadowmask_pars_fragment:Hm,skinbase_vertex:Vm,skinning_pars_vertex:Gm,skinning_vertex:Wm,skinnormal_vertex:Xm,specularmap_fragment:qm,specularmap_pars_fragment:$m,tonemapping_fragment:Ym,tonemapping_pars_fragment:Zm,transmission_fragment:Jm,transmission_pars_fragment:Km,uv_pars_fragment:jm,uv_pars_vertex:Qm,uv_vertex:t0,worldpos_vertex:e0,background_vert:i0,background_frag:n0,backgroundCube_vert:s0,backgroundCube_frag:r0,cube_vert:a0,cube_frag:o0,depth_vert:l0,depth_frag:c0,distanceRGBA_vert:h0,distanceRGBA_frag:u0,equirect_vert:f0,equirect_frag:d0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:g0,meshbasic_frag:x0,meshlambert_vert:v0,meshlambert_frag:y0,meshmatcap_vert:_0,meshmatcap_frag:M0,meshnormal_vert:b0,meshnormal_frag:S0,meshphong_vert:w0,meshphong_frag:E0,meshphysical_vert:T0,meshphysical_frag:A0,meshtoon_vert:R0,meshtoon_frag:C0,points_vert:I0,points_frag:P0,shadow_vert:L0,shadow_frag:D0,sprite_vert:U0,sprite_frag:N0},ht={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},$i={basic:{uniforms:ei([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ei([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new ct(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ei([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ei([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ei([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new ct(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ei([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ei([ht.points,ht.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ei([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ei([ht.common,ht.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ei([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ei([ht.sprite,ht.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:ei([ht.common,ht.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:ei([ht.lights,ht.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};$i.physical={uniforms:ei([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var jr={r:0,b:0,g:0},Wn=new Ve,z0=new $t;function F0(s,t,e,i,n,a,r){let o=new ct(0),l=a===!0?0:1,c,h,f=null,u=0,d=null;function m(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?e:t).get(b)),b}function x(y){let b=!1,v=m(y);v===null?p(o,l):v&&v.isColor&&(p(v,1),b=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,b){let v=m(b);v&&(v.isCubeTexture||v.mapping===Ya)?(h===void 0&&(h=new Xt(new ni(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:Ps($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Wn.copy(b.backgroundRotation),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(z0.makeRotationFromEuler(Wn)),h.material.toneMapped=Yt.getTransfer(v.colorSpace)!==ae,(f!==v||u!==v.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Xt(new vi(2,2),new _e({name:"BackgroundMaterial",uniforms:Ps($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,b){y.getRGB(jr,Qu(s)),i.buffers.color.setClear(jr.r,jr.g,jr.b,b,r)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:g}}function B0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),a=n,r=!1;function o(_,I,L,N,G){let k=!1,V=f(N,L,I);a!==V&&(a=V,c(a.object)),k=d(_,N,L,G),k&&m(_,N,L,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,v(_,I,L,N),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function f(_,I,L){let N=L.wireframe===!0,G=i[_.id];G===void 0&&(G={},i[_.id]=G);let k=G[I.id];k===void 0&&(k={},G[I.id]=k);let V=k[N];return V===void 0&&(V=u(l()),k[N]=V),V}function u(_){let I=[],L=[],N=[];for(let G=0;G<e;G++)I[G]=0,L[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:N,object:_,attributes:{},index:null}}function d(_,I,L,N){let G=a.attributes,k=I.attributes,V=0,Q=L.getAttributes();for(let X in Q)if(Q[X].location>=0){let lt=G[X],Mt=k[X];if(Mt===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(Mt=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(Mt=_.instanceColor)),lt===void 0||lt.attribute!==Mt||Mt&&lt.data!==Mt.data)return!0;V++}return a.attributesNum!==V||a.index!==N}function m(_,I,L,N){let G={},k=I.attributes,V=0,Q=L.getAttributes();for(let X in Q)if(Q[X].location>=0){let lt=k[X];lt===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(lt=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(lt=_.instanceColor));let Mt={};Mt.attribute=lt,lt&&lt.data&&(Mt.data=lt.data),G[X]=Mt,V++}a.attributes=G,a.attributesNum=V,a.index=N}function x(){let _=a.newAttributes;for(let I=0,L=_.length;I<L;I++)_[I]=0}function g(_){p(_,0)}function p(_,I){let L=a.newAttributes,N=a.enabledAttributes,G=a.attributeDivisors;L[_]=1,N[_]===0&&(s.enableVertexAttribArray(_),N[_]=1),G[_]!==I&&(s.vertexAttribDivisor(_,I),G[_]=I)}function y(){let _=a.newAttributes,I=a.enabledAttributes;for(let L=0,N=I.length;L<N;L++)I[L]!==_[L]&&(s.disableVertexAttribArray(L),I[L]=0)}function b(_,I,L,N,G,k,V){V===!0?s.vertexAttribIPointer(_,I,L,G,k):s.vertexAttribPointer(_,I,L,N,G,k)}function v(_,I,L,N){x();let G=N.attributes,k=L.getAttributes(),V=I.defaultAttributeValues;for(let Q in k){let X=k[Q];if(X.location>=0){let nt=G[Q];if(nt===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(nt=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(nt=_.instanceColor)),nt!==void 0){let lt=nt.normalized,Mt=nt.itemSize,zt=t.get(nt);if(zt===void 0)continue;let ue=zt.buffer,Z=zt.type,at=zt.bytesPerElement,Tt=Z===s.INT||Z===s.UNSIGNED_INT||nt.gpuType===qc;if(nt.isInterleavedBufferAttribute){let ft=nt.data,Dt=ft.stride,Ft=nt.offset;if(ft.isInstancedInterleavedBuffer){for(let qt=0;qt<X.locationSize;qt++)p(X.location+qt,ft.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let qt=0;qt<X.locationSize;qt++)g(X.location+qt);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let qt=0;qt<X.locationSize;qt++)b(X.location+qt,Mt/X.locationSize,Z,lt,Dt*at,(Ft+Mt/X.locationSize*qt)*at,Tt)}else{if(nt.isInstancedBufferAttribute){for(let ft=0;ft<X.locationSize;ft++)p(X.location+ft,nt.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ft=0;ft<X.locationSize;ft++)g(X.location+ft);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let ft=0;ft<X.locationSize;ft++)b(X.location+ft,Mt/X.locationSize,Z,lt,Mt*at,Mt/X.locationSize*ft*at,Tt)}}else if(V!==void 0){let lt=V[Q];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(X.location,lt);break;case 3:s.vertexAttrib3fv(X.location,lt);break;case 4:s.vertexAttrib4fv(X.location,lt);break;default:s.vertexAttrib1fv(X.location,lt)}}}}y()}function P(){A();for(let _ in i){let I=i[_];for(let L in I){let N=I[L];for(let G in N)h(N[G].object),delete N[G];delete I[L]}delete i[_]}}function E(_){if(i[_.id]===void 0)return;let I=i[_.id];for(let L in I){let N=I[L];for(let G in N)h(N[G].object),delete N[G];delete I[L]}delete i[_.id]}function R(_){for(let I in i){let L=i[I];if(L[_.id]===void 0)continue;let N=L[_.id];for(let G in N)h(N[G].object),delete N[G];delete L[_.id]}}function A(){S(),r=!0,a!==n&&(a=n,c(a.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function O0(s,t,e){let i;function n(c){i=c}function a(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function r(c,h,f){f!==0&&(s.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)r(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*u[x];e.update(m,i,1)}}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function k0(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){return!(R!==ki&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let A=R===yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==pn&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Zi&&!A)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:P,maxSamples:E}}function H0(s){let t=this,e=null,i=0,n=!1,a=!1,r=new Oi,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=s.get(f);if(!n||m===null||m.length===0||a&&!g)a?h(null):c();else{let y=a?0:i,b=y*4,v=p.clippingState||null;l.value=v,v=h(m,u,b,d);for(let P=0;P!==b;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=d;b!==x;++b,v+=4)r.copy(f[b]).applyMatrix4(y,o),r.normal.toArray(g,v),g[v+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function V0(s){let t=new WeakMap;function e(r,o){return o===bl?r.mapping=Ts:o===Sl&&(r.mapping=As),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===bl||o===Sl)if(t.has(r)){let l=t.get(r).texture;return e(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new ic(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",n),e(c.texture,r.mapping)}else return null}}return r}function n(r){let o=r.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var Ls=class extends Ma{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,a=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ms=4,Qh=[.125,.215,.35,.446,.526,.582],Zn=20,el=new Ls,tu=new ct,il=null,nl=0,sl=0,rl=!1,qn=(1+Math.sqrt(5))/2,ys=1/qn,eu=[new C(-qn,ys,0),new C(qn,ys,0),new C(-ys,0,qn),new C(ys,0,qn),new C(0,qn,-ys),new C(0,qn,ys),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){il=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,n,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(il,nl,sl),this._renderer.xr.enabled=rl,t.scissorTest=!1,Qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ts||t.mapping===As?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),il=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Yi,minFilter:Yi,generateMipmaps:!1,type:yi,format:ki,colorSpace:Ns,depthBuffer:!1},n=iu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(t,e,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G0(a)),this._blurMaterial=W0(a,t,e)}return n}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,el)}_sceneToCubeUV(t,e,i,n){let o=new Oe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(tu),h.toneMapping=Ln,h.autoClear=!1;let d=new ye({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),m=new Xt(new ni,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(tu),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let b=this._cubeSize;Qr(n,y*b,p>2?b:0,b,b),h.setRenderTarget(n),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Ts||t.mapping===As;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nu());let a=n?this._cubemapMaterial:this._equirectMaterial,r=new Xt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;Qr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,el)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let a=1;a<n;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=eu[(n-a-1)%eu.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,n,a){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",a),this._halfBlur(r,t,i,i,n,"longitudinal",a)}_halfBlur(t,e,i,n,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Xt(this._lodPlanes[n],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Zn-1),x=a/m,g=isFinite(a)?1+Math.floor(h*x):Zn;g>Zn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zn}`);let p=[],y=0;for(let R=0;R<Zn;++R){let A=R/x,S=Math.exp(-A*A/2);p.push(S),R===0?y+=S:R<g&&(y+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=m,u.mipInt.value=b-i;let v=this._sizeLods[n],P=3*v*(n>b-Ms?n-b+Ms:0),E=4*(this._cubeSize-v);Qr(e,P,E,3*v,2*v),l.setRenderTarget(e),l.render(f,el)}};function G0(s){let t=[],e=[],i=[],n=s,a=s-Ms+1+Qh.length;for(let r=0;r<a;r++){let o=Math.pow(2,n);e.push(o);let l=1/o;r>s-Ms?l=Qh[r-s+Ms-1]:r===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),b=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let E=0;E<d;E++){let R=E%3*2/3-1,A=E>2?0:-1,S=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];y.set(S,x*m*E),b.set(u,g*m*E);let _=[E,E,E,E,E,E];v.set(_,p*m*E)}let P=new we;P.setAttribute("position",new le(y,x)),P.setAttribute("uv",new le(b,g)),P.setAttribute("faceIndex",new le(v,p)),t.push(P),n>Ms&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function iu(s,t,e){let i=new He(s,t,e);return i.texture.mapping=Ya,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qr(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function W0(s,t,e){let i=new Float32Array(Zn),n=new C(0,1,0);return new _e({name:"SphericalGaussianBlur",defines:{n:Zn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function nu(){return new _e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function su(){return new _e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}function X0(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===bl||l===Sl,h=l===Ts||l===As;if(c||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Sa(s)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new Sa(s)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function q0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&sr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function $0(s,t,e,i){let n={},a=new WeakMap;function r(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}u.removeEventListener("dispose",r),delete n[u.id];let d=a.get(u);d&&(t.remove(d),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return n[u.id]===!0||(u.addEventListener("dispose",r),n[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)t.update(u[m],s.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],s.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,m=f.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let b=0,v=y.length;b<v;b+=3){let P=y[b+0],E=y[b+1],R=y[b+2];u.push(P,E,E,R,R,P)}}else if(m!==void 0){let y=m.array;x=m.version;for(let b=0,v=y.length/3-1;b<v;b+=3){let P=b+0,E=b+1,R=b+2;u.push(P,E,E,R,R,P)}}else return;let g=new(Ku(u)?_a:ya)(u,1);g.version=x;let p=a.get(f);p&&t.remove(p),a.set(f,g)}function h(f){let u=a.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Y0(s,t,e){let i;function n(u){i=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){s.drawElements(i,d,a,u*r),e.update(d,i,1)}function c(u,d,m){m!==0&&(s.drawElementsInstanced(i,d,a,u*r,m),e.update(d,i,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function f(u,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/r,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,a,u,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Z0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function J0(s,t,e){let i=new WeakMap,n=new he;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let S=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let v=o.attributes.position.count*b,P=1;v>t.maxTextureSize&&(P=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*P*4*f),R=new va(E,v,P,f);R.type=Zi,R.needsUpdate=!0;let A=b*4;for(let _=0;_<f;_++){let I=g[_],L=p[_],N=y[_],G=v*P*4*_;for(let k=0;k<I.count;k++){let V=k*A;d===!0&&(n.fromBufferAttribute(I,k),E[G+V+0]=n.x,E[G+V+1]=n.y,E[G+V+2]=n.z,E[G+V+3]=0),m===!0&&(n.fromBufferAttribute(L,k),E[G+V+4]=n.x,E[G+V+5]=n.y,E[G+V+6]=n.z,E[G+V+7]=0),x===!0&&(n.fromBufferAttribute(N,k),E[G+V+8]=n.x,E[G+V+9]=n.y,E[G+V+10]=n.z,E[G+V+11]=N.itemSize===4?n.w:1)}}u={count:f,texture:R,size:new ot(v,P)},i.set(o,u),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function K0(s,t,e,i){let n=new WeakMap;function a(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(n.get(f)!==c&&(t.update(f),n.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return f}function r(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}var wa=class extends hi{constructor(t,e,i,n,a,r,o,l,c,h=bs){if(h!==bs&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===bs&&(i=Qn),i===void 0&&h===Cs&&(i=Rs),super(null,n,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:xi,this.minFilter=l!==void 0?l:xi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ef=new hi,ru=new wa(1,1),nf=new va,sf=new tc,rf=new ba,au=[],ou=[],lu=new Float32Array(16),cu=new Float32Array(9),hu=new Float32Array(4);function zs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,a=au[n];if(a===void 0&&(a=new Float32Array(n),au[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ja(s,t){let e=ou[t];e===void 0&&(e=new Int32Array(t),ou[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function j0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function ig(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;hu.set(i),s.uniformMatrix2fv(this.addr,!1,hu),Ue(e,i)}}function ng(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;cu.set(i),s.uniformMatrix3fv(this.addr,!1,cu),Ue(e,i)}}function sg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;lu.set(i),s.uniformMatrix4fv(this.addr,!1,lu),Ue(e,i)}}function rg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function cg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function dg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?(ru.compareFunction=Ju,a=ru):a=ef,e.setTexture2D(t||a,n)}function pg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||sf,n)}function mg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||rf,n)}function gg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||nf,n)}function xg(s){switch(s){case 5126:return j0;case 35664:return Q0;case 35665:return tg;case 35666:return eg;case 35674:return ig;case 35675:return ng;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function vg(s,t){s.uniform1fv(this.addr,t)}function yg(s,t){let e=zs(t,this.size,2);s.uniform2fv(this.addr,e)}function _g(s,t){let e=zs(t,this.size,3);s.uniform3fv(this.addr,e)}function Mg(s,t){let e=zs(t,this.size,4);s.uniform4fv(this.addr,e)}function bg(s,t){let e=zs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Sg(s,t){let e=zs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function wg(s,t){let e=zs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Eg(s,t){s.uniform1iv(this.addr,t)}function Tg(s,t){s.uniform2iv(this.addr,t)}function Ag(s,t){s.uniform3iv(this.addr,t)}function Rg(s,t){s.uniform4iv(this.addr,t)}function Cg(s,t){s.uniform1uiv(this.addr,t)}function Ig(s,t){s.uniform2uiv(this.addr,t)}function Pg(s,t){s.uniform3uiv(this.addr,t)}function Lg(s,t){s.uniform4uiv(this.addr,t)}function Dg(s,t,e){let i=this.cache,n=t.length,a=Ja(e,n);De(i,a)||(s.uniform1iv(this.addr,a),Ue(i,a));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||ef,a[r])}function Ug(s,t,e){let i=this.cache,n=t.length,a=Ja(e,n);De(i,a)||(s.uniform1iv(this.addr,a),Ue(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||sf,a[r])}function Ng(s,t,e){let i=this.cache,n=t.length,a=Ja(e,n);De(i,a)||(s.uniform1iv(this.addr,a),Ue(i,a));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||rf,a[r])}function zg(s,t,e){let i=this.cache,n=t.length,a=Ja(e,n);De(i,a)||(s.uniform1iv(this.addr,a),Ue(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||nf,a[r])}function Fg(s){switch(s){case 5126:return vg;case 35664:return yg;case 35665:return _g;case 35666:return Mg;case 35674:return bg;case 35675:return Sg;case 35676:return wg;case 5124:case 35670:return Eg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Rg;case 5125:return Cg;case 36294:return Ig;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return zg}}var nc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xg(e.type)}},sc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fg(e.type)}},rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let a=0,r=n.length;a!==r;++a){let o=n[a];o.setValue(t,e[o.id],i)}}},al=/(\w+)(\])?(\[|\.)?/g;function uu(s,t){s.seq.push(t),s.map[t.id]=t}function Bg(s,t,e){let i=s.name,n=i.length;for(al.lastIndex=0;;){let a=al.exec(i),r=al.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){uu(e,c===void 0?new nc(o,s,t):new sc(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new rc(o),uu(e,f)),e=f}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let a=t.getActiveUniform(e,n),r=t.getUniformLocation(e,a.name);Bg(a,r,this)}}setValue(t,e,i,n){let a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){let o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,a=t.length;n!==a;++n){let r=t[n];r.id in e&&i.push(r)}return i}};function fu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Og=37297,kg=0;function Hg(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}var du=new kt;function Vg(s){Yt._getMatrix(du,Yt.workingColorSpace,s);let t=`mat3( ${du.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case Za:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function pu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let r=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+Hg(s.getShaderSource(t),r)}else return n}function Gg(s,t){let e=Vg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wg(s,t){let e;switch(t){case Hc:e="Linear";break;case Vc:e="Reinhard";break;case Gc:e="Cineon";break;case yr:e="ACESFilmic";break;case Wc:e="AgX";break;case Xc:e="Neutral";break;case bd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ta=new C;function Xg(){Yt.getLuminanceCoefficients(ta);let s=ta.x.toFixed(4),t=ta.y.toFixed(4),e=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function $g(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Yg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let a=s.getActiveAttrib(t,n),r=a.name,o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function rr(s){return s!==""}function mu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(s){return s.replace(Zg,Kg)}var Jg=new Map;function Kg(s,t){let e=Gt[t];if(e===void 0){let i=Jg.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ac(e)}var jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(s){return s.replace(jg,Qg)}function Qg(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function vu(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function tx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Fu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===hn&&(t="SHADOWMAP_TYPE_VSM"),t}function ex(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ts:case As:t="ENVMAP_TYPE_CUBE";break;case Ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ix(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case As:t="ENVMAP_MODE_REFRACTION";break}return t}function nx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Bu:t="ENVMAP_BLENDING_MULTIPLY";break;case _d:t="ENVMAP_BLENDING_MIX";break;case Md:t="ENVMAP_BLENDING_ADD";break}return t}function sx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function rx(s,t,e,i){let n=s.getContext(),a=e.defines,r=e.vertexShader,o=e.fragmentShader,l=tx(e),c=ex(e),h=ix(e),f=nx(e),u=sx(e),d=qg(e),m=$g(a),x=n.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),p.length>0&&(p+=`
`)):(g=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),p=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?Wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Gg("linearToOutputTexel",e.outputColorSpace),Xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),r=ac(r),r=mu(r,e),r=gu(r,e),o=ac(o),o=mu(o,e),o=gu(o,e),r=xu(r),o=xu(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+g+r,v=y+p+o,P=fu(n,n.VERTEX_SHADER,b),E=fu(n,n.FRAGMENT_SHADER,v);n.attachShader(x,P),n.attachShader(x,E),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function R(I){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(x).trim(),N=n.getShaderInfoLog(P).trim(),G=n.getShaderInfoLog(E).trim(),k=!0,V=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,P,E);else{let Q=pu(n,P,"vertex"),X=pu(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+Q+`
`+X)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||G==="")&&(V=!1);V&&(I.diagnostics={runnable:k,programLog:L,vertexShader:{log:N,prefix:g},fragmentShader:{log:G,prefix:p}})}n.deleteShader(P),n.deleteShader(E),A=new ws(n,x),S=Yg(n,x)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(x,Og)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}var ax=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new lc(t),e.set(t,i)),i}},lc=class{constructor(t){this.id=ax++,this.code=t,this.usedTimes=0}};function ox(s,t,e,i,n,a,r){let o=new hr,l=new oc,c=new Set,h=[],f=n.logarithmicDepthBuffer,u=n.vertexTextures,d=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,_,I,L,N){let G=L.fog,k=N.geometry,V=S.isMeshStandardMaterial?L.environment:null,Q=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),X=Q&&Q.mapping===Ya?Q.image.height:null,nt=m[S.type];S.precision!==null&&(d=n.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let lt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Mt=lt!==void 0?lt.length:0,zt=0;k.morphAttributes.position!==void 0&&(zt=1),k.morphAttributes.normal!==void 0&&(zt=2),k.morphAttributes.color!==void 0&&(zt=3);let ue,Z,at,Tt;if(nt){let oe=$i[nt];ue=oe.vertexShader,Z=oe.fragmentShader}else ue=S.vertexShader,Z=S.fragmentShader,l.update(S),at=l.getVertexShaderID(S),Tt=l.getFragmentShaderID(S);let ft=s.getRenderTarget(),Dt=s.state.buffers.depth.getReversed(),Ft=N.isInstancedMesh===!0,qt=N.isBatchedMesh===!0,Te=!!S.map,ee=!!S.matcap,Ie=!!Q,B=!!S.aoMap,Ei=!!S.lightMap,Kt=!!S.bumpMap,jt=!!S.normalMap,Pt=!!S.displacementMap,ge=!!S.emissiveMap,It=!!S.metalnessMap,T=!!S.roughnessMap,M=S.anisotropy>0,H=S.clearcoat>0,K=S.dispersion>0,tt=S.iridescence>0,Y=S.sheen>0,At=S.transmission>0,dt=M&&!!S.anisotropyMap,xt=H&&!!S.clearcoatMap,ie=H&&!!S.clearcoatNormalMap,st=H&&!!S.clearcoatRoughnessMap,vt=tt&&!!S.iridescenceMap,Lt=tt&&!!S.iridescenceThicknessMap,Ut=Y&&!!S.sheenColorMap,yt=Y&&!!S.sheenRoughnessMap,Qt=!!S.specularMap,Vt=!!S.specularColorMap,de=!!S.specularIntensityMap,U=At&&!!S.transmissionMap,ut=At&&!!S.thicknessMap,$=!!S.gradientMap,j=!!S.alphaMap,gt=S.alphaTest>0,pt=!!S.alphaHash,Bt=!!S.extensions,Ae=Ln;S.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Ae=s.toneMapping);let Xe={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:ue,fragmentShader:Z,defines:S.defines,customVertexShaderID:at,customFragmentShaderID:Tt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:qt,batchingColor:qt&&N._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&N.instanceColor!==null,instancingMorph:Ft&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ft===null?s.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Ns,alphaToCoverage:!!S.alphaToCoverage,map:Te,matcap:ee,envMap:Ie,envMapMode:Ie&&Q.mapping,envMapCubeUVHeight:X,aoMap:B,lightMap:Ei,bumpMap:Kt,normalMap:jt,displacementMap:u&&Pt,emissiveMap:ge,normalMapObjectSpace:jt&&S.normalMapType===Td,normalMapTangentSpace:jt&&S.normalMapType===Zu,metalnessMap:It,roughnessMap:T,anisotropy:M,anisotropyMap:dt,clearcoat:H,clearcoatMap:xt,clearcoatNormalMap:ie,clearcoatRoughnessMap:st,dispersion:K,iridescence:tt,iridescenceMap:vt,iridescenceThicknessMap:Lt,sheen:Y,sheenColorMap:Ut,sheenRoughnessMap:yt,specularMap:Qt,specularColorMap:Vt,specularIntensityMap:de,transmission:At,transmissionMap:U,thicknessMap:ut,gradientMap:$,opaque:S.transparent===!1&&S.blending===fn&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:gt,alphaHash:pt,combine:S.combine,mapUv:Te&&x(S.map.channel),aoMapUv:B&&x(S.aoMap.channel),lightMapUv:Ei&&x(S.lightMap.channel),bumpMapUv:Kt&&x(S.bumpMap.channel),normalMapUv:jt&&x(S.normalMap.channel),displacementMapUv:Pt&&x(S.displacementMap.channel),emissiveMapUv:ge&&x(S.emissiveMap.channel),metalnessMapUv:It&&x(S.metalnessMap.channel),roughnessMapUv:T&&x(S.roughnessMap.channel),anisotropyMapUv:dt&&x(S.anisotropyMap.channel),clearcoatMapUv:xt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ie&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:yt&&x(S.sheenRoughnessMap.channel),specularMapUv:Qt&&x(S.specularMap.channel),specularColorMapUv:Vt&&x(S.specularColorMap.channel),specularIntensityMapUv:de&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:ut&&x(S.thicknessMap.channel),alphaMapUv:j&&x(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(jt||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Te||j),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Dt,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:zt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Te&&S.map.isVideoTexture===!0&&Yt.getTransfer(S.map.colorSpace)===ae,decodeVideoTextureEmissive:ge&&S.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(S.emissiveMap.colorSpace)===ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ci,flipSided:S.side===Ze,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||qt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function p(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)_.push(I),_.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(y(_,S),b(_,S),_.push(s.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function y(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function b(S,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let _=m[S.type],I;if(_){let L=$i[_];I=Nn.clone(L.uniforms)}else I=S.uniforms;return I}function P(S,_){let I;for(let L=0,N=h.length;L<N;L++){let G=h[L];if(G.cacheKey===_){I=G,++I.usedTimes;break}}return I===void 0&&(I=new rx(s,_,S,a),h.push(I)),I}function E(S){if(--S.usedTimes===0){let _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:A}}function lx(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function cx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function yu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function _u(){let s=[],t=0,e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(f,u,d,m,x,g){let p=s[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},s[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function o(f,u,d,m,x,g){let p=r(f,u,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function l(f,u,d,m,x,g){let p=r(f,u,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||cx),i.length>1&&i.sort(u||yu),n.length>1&&n.sort(u||yu)}function h(){for(let f=t,u=s.length;f<u;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:o,unshift:l,finish:h,sort:c}}function hx(){let s=new WeakMap;function t(i,n){let a=s.get(i),r;return a===void 0?(r=new _u,s.set(i,[r])):n>=a.length?(r=new _u,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function ux(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new ct};break;case"SpotLight":e={position:new C,direction:new C,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":e={color:new ct,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function fx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var dx=0;function px(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mx(s){let t=new ux,e=fx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let n=new C,a=new $t,r=new $t;function o(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,b=0,v=0,P=0,E=0,R=0;c.sort(px);for(let S=0,_=c.length;S<_;S++){let I=c[S],L=I.color,N=I.intensity,G=I.distance,k=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=L.r*N,f+=L.g*N,u+=L.b*N;else if(I.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(I.sh.coefficients[V],N);R++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,X=e.get(I);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=k,i.directionalShadowMatrix[d]=I.shadow.matrix,y++}i.directional[d]=V,d++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(L).multiplyScalar(N),V.distance=G,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,i.spot[x]=V;let Q=I.shadow;if(I.map&&(i.spotLightMap[P]=I.map,P++,Q.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[x]=Q.matrix,I.castShadow){let X=e.get(I);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=k,v++}x++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(L).multiplyScalar(N),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=V,g++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let Q=I.shadow,X=e.get(I);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,X.shadowCameraNear=Q.camera.near,X.shadowCameraFar=Q.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=I.shadow.matrix,b++}i.point[m]=V,m++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(N),V.groundColor.copy(I.groundColor).multiplyScalar(N),i.hemi[p]=V,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let A=i.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==P||A.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+P-E,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,A.directionalLength=d,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=P,A.numLightProbes=R,i.version=dx++)}function l(c,h){let f=0,u=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let b=c[p];if(b.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),f++}else if(b.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),r.identity(),a.copy(b.matrixWorld),a.premultiply(g),r.extractRotation(a),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),m++}else if(b.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Mu(s){let t=new mx(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function a(h){e.push(h)}function r(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function gx(s){let t=new WeakMap;function e(n,a=0){let r=t.get(n),o;return r===void 0?(o=new Mu(s),t.set(n,[o])):a>=r.length?(o=new Mu(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var cc=class extends xn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hc=class extends xn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`;function yx(s,t,e){let i=new ur,n=new ot,a=new ot,r=new he,o=new cc({depthPacking:Ed}),l=new hc,c={},h=e.maxTextureSize,f={[Dn]:Ze,[Ze]:Dn,[ci]:ci},u=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:xx,fragmentShader:vx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new we;m.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fu;let p=this.type;this.render=function(E,R,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let S=s.getRenderTarget(),_=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Ji),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=p!==hn&&this.type===hn,G=p===hn&&this.type!==hn;for(let k=0,V=E.length;k<V;k++){let Q=E[k],X=Q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;n.copy(X.mapSize);let nt=X.getFrameExtents();if(n.multiply(nt),a.copy(X.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/nt.x),n.x=a.x*nt.x,X.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/nt.y),n.y=a.y*nt.y,X.mapSize.y=a.y)),X.map===null||N===!0||G===!0){let Mt=this.type!==hn?{minFilter:xi,magFilter:xi}:{};X.map!==null&&X.map.dispose(),X.map=new He(n.x,n.y,Mt),X.map.texture.name=Q.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let lt=X.getViewportCount();for(let Mt=0;Mt<lt;Mt++){let zt=X.getViewport(Mt);r.set(a.x*zt.x,a.y*zt.y,a.x*zt.z,a.y*zt.w),L.viewport(r),X.updateMatrices(Q,Mt),i=X.getFrustum(),v(R,A,X.camera,Q,this.type)}X.isPointLightShadow!==!0&&this.type===hn&&y(X,A),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(S,_,I)};function y(E,R){let A=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new He(n.x,n.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,A,u,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,A,d,x,null)}function b(E,R,A,S){let _=null,I=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)_=I;else if(_=A.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let L=_.uuid,N=R.uuid,G=c[L];G===void 0&&(G={},c[L]=G);let k=G[N];k===void 0&&(k=_.clone(),G[N]=k,R.addEventListener("dispose",P)),_=k}if(_.visible=R.visible,_.wireframe=R.wireframe,S===hn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:f[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=s.properties.get(_);L.light=A}return _}function v(E,R,A,S,_){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===hn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let N=t.update(E),G=E.material;if(Array.isArray(G)){let k=N.groups;for(let V=0,Q=k.length;V<Q;V++){let X=k[V],nt=G[X.materialIndex];if(nt&&nt.visible){let lt=b(E,nt,S,_);E.onBeforeShadow(s,E,R,A,N,lt,X),s.renderBufferDirect(A,null,N,lt,E,X),E.onAfterShadow(s,E,R,A,N,lt,X)}}}else if(G.visible){let k=b(E,G,S,_);E.onBeforeShadow(s,E,R,A,N,k,null),s.renderBufferDirect(A,null,N,k,E,null),E.onAfterShadow(s,E,R,A,N,k,null)}}let L=E.children;for(let N=0,G=L.length;N<G;N++)v(L[N],R,A,S,_)}function P(E){E.target.removeEventListener("dispose",P);for(let A in c){let S=c[A],_=E.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var _x={[ml]:gl,[xl]:_l,[vl]:Ml,[Es]:yl,[gl]:ml,[_l]:xl,[Ml]:vl,[yl]:Es};function Mx(s,t){function e(){let U=!1,ut=new he,$=null,j=new he(0,0,0,0);return{setMask:function(gt){$!==gt&&!U&&(s.colorMask(gt,gt,gt,gt),$=gt)},setLocked:function(gt){U=gt},setClear:function(gt,pt,Bt,Ae,Xe){Xe===!0&&(gt*=Ae,pt*=Ae,Bt*=Ae),ut.set(gt,pt,Bt,Ae),j.equals(ut)===!1&&(s.clearColor(gt,pt,Bt,Ae),j.copy(ut))},reset:function(){U=!1,$=null,j.set(-1,0,0,0)}}}function i(){let U=!1,ut=!1,$=null,j=null,gt=null;return{setReversed:function(pt){if(ut!==pt){let Bt=t.get("EXT_clip_control");ut?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let Ae=gt;gt=null,this.setClear(Ae)}ut=pt},getReversed:function(){return ut},setTest:function(pt){pt?ft(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(pt){$!==pt&&!U&&(s.depthMask(pt),$=pt)},setFunc:function(pt){if(ut&&(pt=_x[pt]),j!==pt){switch(pt){case ml:s.depthFunc(s.NEVER);break;case gl:s.depthFunc(s.ALWAYS);break;case xl:s.depthFunc(s.LESS);break;case Es:s.depthFunc(s.LEQUAL);break;case vl:s.depthFunc(s.EQUAL);break;case yl:s.depthFunc(s.GEQUAL);break;case _l:s.depthFunc(s.GREATER);break;case Ml:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=pt}},setLocked:function(pt){U=pt},setClear:function(pt){gt!==pt&&(ut&&(pt=1-pt),s.clearDepth(pt),gt=pt)},reset:function(){U=!1,$=null,j=null,gt=null,ut=!1}}}function n(){let U=!1,ut=null,$=null,j=null,gt=null,pt=null,Bt=null,Ae=null,Xe=null;return{setTest:function(oe){U||(oe?ft(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(oe){ut!==oe&&!U&&(s.stencilMask(oe),ut=oe)},setFunc:function(oe,Ui,nn){($!==oe||j!==Ui||gt!==nn)&&(s.stencilFunc(oe,Ui,nn),$=oe,j=Ui,gt=nn)},setOp:function(oe,Ui,nn){(pt!==oe||Bt!==Ui||Ae!==nn)&&(s.stencilOp(oe,Ui,nn),pt=oe,Bt=Ui,Ae=nn)},setLocked:function(oe){U=oe},setClear:function(oe){Xe!==oe&&(s.clearStencil(oe),Xe=oe)},reset:function(){U=!1,ut=null,$=null,j=null,gt=null,pt=null,Bt=null,Ae=null,Xe=null}}}let a=new e,r=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,b=null,v=null,P=null,E=null,R=new ct(0,0,0),A=0,S=!1,_=null,I=null,L=null,N=null,G=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=Q>=2);let nt=null,lt={},Mt=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),ue=new he().fromArray(Mt),Z=new he().fromArray(zt);function at(U,ut,$,j){let gt=new Uint8Array(4),pt=s.createTexture();s.bindTexture(U,pt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<$;Bt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(ut+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return pt}let Tt={};Tt[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),Tt[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Tt[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ft(s.DEPTH_TEST),r.setFunc(Es),Kt(!1),jt(wh),ft(s.CULL_FACE),B(Ji);function ft(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Dt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Ft(U,ut){return f[U]!==ut?(s.bindFramebuffer(U,ut),f[U]=ut,U===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ut),U===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function qt(U,ut){let $=d,j=!1;if(U){$=u.get(ut),$===void 0&&($=[],u.set(ut,$));let gt=U.textures;if($.length!==gt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Bt=gt.length;pt<Bt;pt++)$[pt]=s.COLOR_ATTACHMENT0+pt;$.length=gt.length,j=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,j=!0);j&&s.drawBuffers($)}function Te(U){return m!==U?(s.useProgram(U),m=U,!0):!1}let ee={[$n]:s.FUNC_ADD,[nd]:s.FUNC_SUBTRACT,[sd]:s.FUNC_REVERSE_SUBTRACT};ee[rd]=s.MIN,ee[ad]=s.MAX;let Ie={[od]:s.ZERO,[ld]:s.ONE,[cd]:s.SRC_COLOR,[dl]:s.SRC_ALPHA,[md]:s.SRC_ALPHA_SATURATE,[dd]:s.DST_COLOR,[ud]:s.DST_ALPHA,[hd]:s.ONE_MINUS_SRC_COLOR,[pl]:s.ONE_MINUS_SRC_ALPHA,[pd]:s.ONE_MINUS_DST_COLOR,[fd]:s.ONE_MINUS_DST_ALPHA,[gd]:s.CONSTANT_COLOR,[xd]:s.ONE_MINUS_CONSTANT_COLOR,[vd]:s.CONSTANT_ALPHA,[yd]:s.ONE_MINUS_CONSTANT_ALPHA};function B(U,ut,$,j,gt,pt,Bt,Ae,Xe,oe){if(U===Ji){x===!0&&(Dt(s.BLEND),x=!1);return}if(x===!1&&(ft(s.BLEND),x=!0),U!==id){if(U!==g||oe!==S){if((p!==$n||v!==$n)&&(s.blendEquation(s.FUNC_ADD),p=$n,v=$n),oe)switch(U){case fn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ke:s.blendFunc(s.ONE,s.ONE);break;case Eh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Th:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case fn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ke:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Eh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Th:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,b=null,P=null,E=null,R.set(0,0,0),A=0,g=U,S=oe}return}gt=gt||ut,pt=pt||$,Bt=Bt||j,(ut!==p||gt!==v)&&(s.blendEquationSeparate(ee[ut],ee[gt]),p=ut,v=gt),($!==y||j!==b||pt!==P||Bt!==E)&&(s.blendFuncSeparate(Ie[$],Ie[j],Ie[pt],Ie[Bt]),y=$,b=j,P=pt,E=Bt),(Ae.equals(R)===!1||Xe!==A)&&(s.blendColor(Ae.r,Ae.g,Ae.b,Xe),R.copy(Ae),A=Xe),g=U,S=!1}function Ei(U,ut){U.side===ci?Dt(s.CULL_FACE):ft(s.CULL_FACE);let $=U.side===Ze;ut&&($=!$),Kt($),U.blending===fn&&U.transparent===!1?B(Ji):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),a.setMask(U.colorWrite);let j=U.stencilWrite;o.setTest(j),j&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ge(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ft(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(U){_!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),_=U)}function jt(U){U!==td?(ft(s.CULL_FACE),U!==I&&(U===wh?s.cullFace(s.BACK):U===ed?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),I=U}function Pt(U){U!==L&&(V&&s.lineWidth(U),L=U)}function ge(U,ut,$){U?(ft(s.POLYGON_OFFSET_FILL),(N!==ut||G!==$)&&(s.polygonOffset(ut,$),N=ut,G=$)):Dt(s.POLYGON_OFFSET_FILL)}function It(U){U?ft(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function T(U){U===void 0&&(U=s.TEXTURE0+k-1),nt!==U&&(s.activeTexture(U),nt=U)}function M(U,ut,$){$===void 0&&(nt===null?$=s.TEXTURE0+k-1:$=nt);let j=lt[$];j===void 0&&(j={type:void 0,texture:void 0},lt[$]=j),(j.type!==U||j.texture!==ut)&&(nt!==$&&(s.activeTexture($),nt=$),s.bindTexture(U,ut||Tt[U]),j.type=U,j.texture=ut)}function H(){let U=lt[nt];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(U){ue.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),ue.copy(U))}function yt(U){Z.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function Qt(U,ut){let $=c.get(ut);$===void 0&&($=new WeakMap,c.set(ut,$));let j=$.get(U);j===void 0&&(j=s.getUniformBlockIndex(ut,U.name),$.set(U,j))}function Vt(U,ut){let j=c.get(ut).get(U);l.get(ut)!==j&&(s.uniformBlockBinding(ut,j,U.__bindingPointIndex),l.set(ut,j))}function de(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,lt={},f={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,b=null,v=null,P=null,E=null,R=new ct(0,0,0),A=0,S=!1,_=null,I=null,L=null,N=null,G=null,ue.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ft,disable:Dt,bindFramebuffer:Ft,drawBuffers:qt,useProgram:Te,setBlending:B,setMaterial:Ei,setFlipSided:Kt,setCullFace:jt,setLineWidth:Pt,setPolygonOffset:ge,setScissorTest:It,activeTexture:T,bindTexture:M,unbindTexture:H,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:vt,texImage3D:Lt,updateUBOMapping:Qt,uniformBlockBinding:Vt,texStorage2D:ie,texStorage3D:st,texSubImage2D:Y,texSubImage3D:At,compressedTexSubImage2D:dt,compressedTexSubImage3D:xt,scissor:Ut,viewport:yt,reset:de}}function bu(s,t,e,i){let n=bx(i);switch(e){case Gu:return s*t;case Xu:return s*t;case qu:return s*t*2;case Zc:return s*t/n.components*n.byteLength;case Jc:return s*t/n.components*n.byteLength;case $u:return s*t*2/n.components*n.byteLength;case Kc:return s*t*2/n.components*n.byteLength;case Wu:return s*t*3/n.components*n.byteLength;case ki:return s*t*4/n.components*n.byteLength;case jc:return s*t*4/n.components*n.byteLength;case la:case ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tl:case Rl:return Math.max(s,16)*Math.max(t,8)/4;case El:case Al:return Math.max(s,8)*Math.max(t,8)/2;case Cl:case Il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fa:case ql:case $l:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Yu:case Yl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Zl:case Jl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bx(s){switch(s){case pn:case ku:return{byteLength:1,components:1};case cr:case Hu:case yi:return{byteLength:2,components:1};case $c:case Yc:return{byteLength:2,components:4};case Qn:case qc:case Zi:return{byteLength:4,components:1};case Vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Sx(s,t,e,i,n,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,M){return d?new OffscreenCanvas(T,M):ga("canvas")}function x(T,M,H){let K=1,tt=It(T);if((tt.width>H||tt.height>H)&&(K=H/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(K*tt.width),At=Math.floor(K*tt.height);f===void 0&&(f=m(Y,At));let dt=M?m(Y,At):f;return dt.width=Y,dt.height=At,dt.getContext("2d").drawImage(T,0,0,Y,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+At+")."),dt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(T,M,H,K,tt=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=M;if(M===s.RED&&(H===s.FLOAT&&(Y=s.R32F),H===s.HALF_FLOAT&&(Y=s.R16F),H===s.UNSIGNED_BYTE&&(Y=s.R8)),M===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.R8UI),H===s.UNSIGNED_SHORT&&(Y=s.R16UI),H===s.UNSIGNED_INT&&(Y=s.R32UI),H===s.BYTE&&(Y=s.R8I),H===s.SHORT&&(Y=s.R16I),H===s.INT&&(Y=s.R32I)),M===s.RG&&(H===s.FLOAT&&(Y=s.RG32F),H===s.HALF_FLOAT&&(Y=s.RG16F),H===s.UNSIGNED_BYTE&&(Y=s.RG8)),M===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RG8UI),H===s.UNSIGNED_SHORT&&(Y=s.RG16UI),H===s.UNSIGNED_INT&&(Y=s.RG32UI),H===s.BYTE&&(Y=s.RG8I),H===s.SHORT&&(Y=s.RG16I),H===s.INT&&(Y=s.RG32I)),M===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),H===s.UNSIGNED_INT&&(Y=s.RGB32UI),H===s.BYTE&&(Y=s.RGB8I),H===s.SHORT&&(Y=s.RGB16I),H===s.INT&&(Y=s.RGB32I)),M===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),H===s.UNSIGNED_INT&&(Y=s.RGBA32UI),H===s.BYTE&&(Y=s.RGBA8I),H===s.SHORT&&(Y=s.RGBA16I),H===s.INT&&(Y=s.RGBA32I)),M===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),M===s.RGBA){let At=tt?Za:Yt.getTransfer(K);H===s.FLOAT&&(Y=s.RGBA32F),H===s.HALF_FLOAT&&(Y=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Y=At===ae?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(T,M){let H;return T?M===null||M===Qn||M===Rs?H=s.DEPTH24_STENCIL8:M===Zi?H=s.DEPTH32F_STENCIL8:M===cr&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qn||M===Rs?H=s.DEPTH_COMPONENT24:M===Zi?H=s.DEPTH_COMPONENT32F:M===cr&&(H=s.DEPTH_COMPONENT16),H}function P(T,M){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==xi&&T.minFilter!==Yi?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function E(T){let M=T.target;M.removeEventListener("dispose",E),A(M),M.isVideoTexture&&h.delete(M)}function R(T){let M=T.target;M.removeEventListener("dispose",R),_(M)}function A(T){let M=i.get(T);if(M.__webglInit===void 0)return;let H=T.source,K=u.get(H);if(K){let tt=K[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(T),Object.keys(K).length===0&&u.delete(H)}i.remove(T)}function S(T){let M=i.get(T);s.deleteTexture(M.__webglTexture);let H=T.source,K=u.get(H);delete K[M.__cacheKey],r.memory.textures--}function _(T){let M=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let tt=0;tt<M.__webglFramebuffer[K].length;tt++)s.deleteFramebuffer(M.__webglFramebuffer[K][tt]);else s.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)s.deleteFramebuffer(M.__webglFramebuffer[K]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=T.textures;for(let K=0,tt=H.length;K<tt;K++){let Y=i.get(H[K]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),r.memory.textures--),i.remove(H[K])}i.remove(T)}let I=0;function L(){I=0}function N(){let T=I;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),I+=1,T}function G(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function k(T,M){let H=i.get(T);if(T.isVideoTexture&&Pt(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){let K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,T,M);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+M)}function V(T,M){let H=i.get(T);if(T.version>0&&H.__version!==T.version){Z(H,T,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+M)}function Q(T,M){let H=i.get(T);if(T.version>0&&H.__version!==T.version){Z(H,T,M);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+M)}function X(T,M){let H=i.get(T);if(T.version>0&&H.__version!==T.version){at(H,T,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+M)}let nt={[jn]:s.REPEAT,[Jn]:s.CLAMP_TO_EDGE,[wl]:s.MIRRORED_REPEAT},lt={[xi]:s.NEAREST,[Sd]:s.NEAREST_MIPMAP_NEAREST,[Ur]:s.NEAREST_MIPMAP_LINEAR,[Yi]:s.LINEAR,[Po]:s.LINEAR_MIPMAP_NEAREST,[Kn]:s.LINEAR_MIPMAP_LINEAR},Mt={[Ad]:s.NEVER,[Dd]:s.ALWAYS,[Rd]:s.LESS,[Ju]:s.LEQUAL,[Cd]:s.EQUAL,[Ld]:s.GEQUAL,[Id]:s.GREATER,[Pd]:s.NOTEQUAL};function zt(T,M){if(M.type===Zi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Yi||M.magFilter===Po||M.magFilter===Ur||M.magFilter===Kn||M.minFilter===Yi||M.minFilter===Po||M.minFilter===Ur||M.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,nt[M.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,nt[M.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,nt[M.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,lt[M.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,lt[M.minFilter]),M.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,Mt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===xi||M.minFilter!==Ur&&M.minFilter!==Kn||M.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ue(T,M){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",E));let K=M.source,tt=u.get(K);tt===void 0&&(tt={},u.set(K,tt));let Y=G(M);if(Y!==T.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,H=!0),tt[Y].usedTimes++;let At=tt[T.__cacheKey];At!==void 0&&(tt[T.__cacheKey].usedTimes--,At.usedTimes===0&&S(M)),T.__cacheKey=Y,T.__webglTexture=tt[Y].texture}return H}function Z(T,M,H){let K=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=s.TEXTURE_3D);let tt=ue(T,M),Y=M.source;e.bindTexture(K,T.__webglTexture,s.TEXTURE0+H);let At=i.get(Y);if(Y.version!==At.__version||tt===!0){e.activeTexture(s.TEXTURE0+H);let dt=Yt.getPrimaries(Yt.workingColorSpace),xt=M.colorSpace===Pn?null:Yt.getPrimaries(M.colorSpace),ie=M.colorSpace===Pn||dt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let st=x(M.image,!1,n.maxTextureSize);st=ge(M,st);let vt=a.convert(M.format,M.colorSpace),Lt=a.convert(M.type),Ut=b(M.internalFormat,vt,Lt,M.colorSpace,M.isVideoTexture);zt(K,M);let yt,Qt=M.mipmaps,Vt=M.isVideoTexture!==!0,de=At.__version===void 0||tt===!0,U=Y.dataReady,ut=P(M,st);if(M.isDepthTexture)Ut=v(M.format===Cs,M.type),de&&(Vt?e.texStorage2D(s.TEXTURE_2D,1,Ut,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Ut,st.width,st.height,0,vt,Lt,null));else if(M.isDataTexture)if(Qt.length>0){Vt&&de&&e.texStorage2D(s.TEXTURE_2D,ut,Ut,Qt[0].width,Qt[0].height);for(let $=0,j=Qt.length;$<j;$++)yt=Qt[$],Vt?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,yt.width,yt.height,vt,Lt,yt.data):e.texImage2D(s.TEXTURE_2D,$,Ut,yt.width,yt.height,0,vt,Lt,yt.data);M.generateMipmaps=!1}else Vt?(de&&e.texStorage2D(s.TEXTURE_2D,ut,Ut,st.width,st.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,vt,Lt,st.data)):e.texImage2D(s.TEXTURE_2D,0,Ut,st.width,st.height,0,vt,Lt,st.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Vt&&de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Ut,Qt[0].width,Qt[0].height,st.depth);for(let $=0,j=Qt.length;$<j;$++)if(yt=Qt[$],M.format!==ki)if(vt!==null)if(Vt){if(U)if(M.layerUpdates.size>0){let gt=bu(yt.width,yt.height,M.format,M.type);for(let pt of M.layerUpdates){let Bt=yt.data.subarray(pt*gt/yt.data.BYTES_PER_ELEMENT,(pt+1)*gt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,pt,yt.width,yt.height,1,vt,Bt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,yt.width,yt.height,st.depth,vt,yt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Ut,yt.width,yt.height,st.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,yt.width,yt.height,st.depth,vt,Lt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Ut,yt.width,yt.height,st.depth,0,vt,Lt,yt.data)}else{Vt&&de&&e.texStorage2D(s.TEXTURE_2D,ut,Ut,Qt[0].width,Qt[0].height);for(let $=0,j=Qt.length;$<j;$++)yt=Qt[$],M.format!==ki?vt!==null?Vt?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,yt.width,yt.height,vt,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,yt.width,yt.height,vt,Lt,yt.data):e.texImage2D(s.TEXTURE_2D,$,Ut,yt.width,yt.height,0,vt,Lt,yt.data)}else if(M.isDataArrayTexture)if(Vt){if(de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Ut,st.width,st.height,st.depth),U)if(M.layerUpdates.size>0){let $=bu(st.width,st.height,M.format,M.type);for(let j of M.layerUpdates){let gt=st.data.subarray(j*$/st.data.BYTES_PER_ELEMENT,(j+1)*$/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,st.width,st.height,1,vt,Lt,gt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,Lt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,st.width,st.height,st.depth,0,vt,Lt,st.data);else if(M.isData3DTexture)Vt?(de&&e.texStorage3D(s.TEXTURE_3D,ut,Ut,st.width,st.height,st.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,Lt,st.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,st.width,st.height,st.depth,0,vt,Lt,st.data);else if(M.isFramebufferTexture){if(de)if(Vt)e.texStorage2D(s.TEXTURE_2D,ut,Ut,st.width,st.height);else{let $=st.width,j=st.height;for(let gt=0;gt<ut;gt++)e.texImage2D(s.TEXTURE_2D,gt,Ut,$,j,0,vt,Lt,null),$>>=1,j>>=1}}else if(Qt.length>0){if(Vt&&de){let $=It(Qt[0]);e.texStorage2D(s.TEXTURE_2D,ut,Ut,$.width,$.height)}for(let $=0,j=Qt.length;$<j;$++)yt=Qt[$],Vt?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,vt,Lt,yt):e.texImage2D(s.TEXTURE_2D,$,Ut,vt,Lt,yt);M.generateMipmaps=!1}else if(Vt){if(de){let $=It(st);e.texStorage2D(s.TEXTURE_2D,ut,Ut,$.width,$.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Lt,st)}else e.texImage2D(s.TEXTURE_2D,0,Ut,vt,Lt,st);g(M)&&p(K),At.__version=Y.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function at(T,M,H){if(M.image.length!==6)return;let K=ue(T,M),tt=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+H);let Y=i.get(tt);if(tt.version!==Y.__version||K===!0){e.activeTexture(s.TEXTURE0+H);let At=Yt.getPrimaries(Yt.workingColorSpace),dt=M.colorSpace===Pn?null:Yt.getPrimaries(M.colorSpace),xt=M.colorSpace===Pn||At===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let ie=M.isCompressedTexture||M.image[0].isCompressedTexture,st=M.image[0]&&M.image[0].isDataTexture,vt=[];for(let j=0;j<6;j++)!ie&&!st?vt[j]=x(M.image[j],!0,n.maxCubemapSize):vt[j]=st?M.image[j].image:M.image[j],vt[j]=ge(M,vt[j]);let Lt=vt[0],Ut=a.convert(M.format,M.colorSpace),yt=a.convert(M.type),Qt=b(M.internalFormat,Ut,yt,M.colorSpace),Vt=M.isVideoTexture!==!0,de=Y.__version===void 0||K===!0,U=tt.dataReady,ut=P(M,Lt);zt(s.TEXTURE_CUBE_MAP,M);let $;if(ie){Vt&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Qt,Lt.width,Lt.height);for(let j=0;j<6;j++){$=vt[j].mipmaps;for(let gt=0;gt<$.length;gt++){let pt=$[gt];M.format!==ki?Ut!==null?Vt?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,0,0,pt.width,pt.height,Ut,pt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,Qt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,0,0,pt.width,pt.height,Ut,yt,pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,Qt,pt.width,pt.height,0,Ut,yt,pt.data)}}}else{if($=M.mipmaps,Vt&&de){$.length>0&&ut++;let j=It(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Qt,j.width,j.height)}for(let j=0;j<6;j++)if(st){Vt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,vt[j].width,vt[j].height,Ut,yt,vt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qt,vt[j].width,vt[j].height,0,Ut,yt,vt[j].data);for(let gt=0;gt<$.length;gt++){let Bt=$[gt].image[j].image;Vt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,0,0,Bt.width,Bt.height,Ut,yt,Bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,Qt,Bt.width,Bt.height,0,Ut,yt,Bt.data)}}else{Vt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ut,yt,vt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qt,Ut,yt,vt[j]);for(let gt=0;gt<$.length;gt++){let pt=$[gt];Vt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,0,0,Ut,yt,pt.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,Qt,Ut,yt,pt.image[j])}}}g(M)&&p(s.TEXTURE_CUBE_MAP),Y.__version=tt.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Tt(T,M,H,K,tt,Y){let At=a.convert(H.format,H.colorSpace),dt=a.convert(H.type),xt=b(H.internalFormat,At,dt,H.colorSpace),ie=i.get(M),st=i.get(H);if(st.__renderTarget=M,!ie.__hasExternalTextures){let vt=Math.max(1,M.width>>Y),Lt=Math.max(1,M.height>>Y);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,xt,vt,Lt,M.depth,0,At,dt,null):e.texImage2D(tt,Y,xt,vt,Lt,0,At,dt,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),jt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,tt,st.__webglTexture,0,Kt(M)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,tt,st.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ft(T,M,H){if(s.bindRenderbuffer(s.RENDERBUFFER,T),M.depthBuffer){let K=M.depthTexture,tt=K&&K.isDepthTexture?K.type:null,Y=v(M.stencilBuffer,tt),At=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=Kt(M);jt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,Y,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,Y,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Y,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,T)}else{let K=M.textures;for(let tt=0;tt<K.length;tt++){let Y=K[tt],At=a.convert(Y.format,Y.colorSpace),dt=a.convert(Y.type),xt=b(Y.internalFormat,At,dt,Y.colorSpace),ie=Kt(M);H&&jt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,xt,M.width,M.height):jt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,xt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,xt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);let tt=K.__webglTexture,Y=Kt(M);if(M.depthTexture.format===bs)jt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(M.depthTexture.format===Cs)jt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ft(T){let M=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let K=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){let tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=K}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Dt(M.__webglFramebuffer,T)}else if(H){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=s.createRenderbuffer(),ft(M.__webglDepthbuffer[K],T,!1);else{let tt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),ft(M.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(T,M,H){let K=i.get(T);M!==void 0&&Tt(K.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Ft(T)}function Te(T){let M=T.texture,H=i.get(T),K=i.get(M);T.addEventListener("dispose",R);let tt=T.textures,Y=T.isWebGLCubeRenderTarget===!0,At=tt.length>1;if(At||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=M.version,r.memory.textures++),Y){H.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[dt]=[];for(let xt=0;xt<M.mipmaps.length;xt++)H.__webglFramebuffer[dt][xt]=s.createFramebuffer()}else H.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let dt=0;dt<M.mipmaps.length;dt++)H.__webglFramebuffer[dt]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(At)for(let dt=0,xt=tt.length;dt<xt;dt++){let ie=i.get(tt[dt]);ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture(),r.memory.textures++)}if(T.samples>0&&jt(T)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let dt=0;dt<tt.length;dt++){let xt=tt[dt];H.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[dt]);let ie=a.convert(xt.format,xt.colorSpace),st=a.convert(xt.type),vt=b(xt.internalFormat,ie,st,xt.colorSpace,T.isXRRenderTarget===!0),Lt=Kt(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,vt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,H.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ft(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),zt(s.TEXTURE_CUBE_MAP,M);for(let dt=0;dt<6;dt++)if(M.mipmaps&&M.mipmaps.length>0)for(let xt=0;xt<M.mipmaps.length;xt++)Tt(H.__webglFramebuffer[dt][xt],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else Tt(H.__webglFramebuffer[dt],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(M)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let dt=0,xt=tt.length;dt<xt;dt++){let ie=tt[dt],st=i.get(ie);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),zt(s.TEXTURE_2D,ie),Tt(H.__webglFramebuffer,T,ie,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,0),g(ie)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let dt=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(dt=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,K.__webglTexture),zt(dt,M),M.mipmaps&&M.mipmaps.length>0)for(let xt=0;xt<M.mipmaps.length;xt++)Tt(H.__webglFramebuffer[xt],T,M,s.COLOR_ATTACHMENT0,dt,xt);else Tt(H.__webglFramebuffer,T,M,s.COLOR_ATTACHMENT0,dt,0);g(M)&&p(dt),e.unbindTexture()}T.depthBuffer&&Ft(T)}function ee(T){let M=T.textures;for(let H=0,K=M.length;H<K;H++){let tt=M[H];if(g(tt)){let Y=y(T),At=i.get(tt).__webglTexture;e.bindTexture(Y,At),p(Y),e.unbindTexture()}}}let Ie=[],B=[];function Ei(T){if(T.samples>0){if(jt(T)===!1){let M=T.textures,H=T.width,K=T.height,tt=s.COLOR_BUFFER_BIT,Y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=i.get(T),dt=M.length>1;if(dt)for(let xt=0;xt<M.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let xt=0;xt<M.length;xt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[xt]);let ie=i.get(M[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,H,K,0,0,H,K,tt,s.NEAREST),l===!0&&(Ie.length=0,B.length=0,Ie.push(s.COLOR_ATTACHMENT0+xt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ie.push(Y),B.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let xt=0;xt<M.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,At.__webglColorRenderbuffer[xt]);let ie=i.get(M[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,ie,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Kt(T){return Math.min(n.maxSamples,T.samples)}function jt(T){let M=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Pt(T){let M=r.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function ge(T,M){let H=T.colorSpace,K=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==Ns&&H!==Pn&&(Yt.getTransfer(H)===ae?(K!==ki||tt!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function It(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=X,this.rebindTextures=qt,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Ei,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=jt}function wx(s,t){function e(i,n=Pn){let a,r=Yt.getTransfer(n);if(i===pn)return s.UNSIGNED_BYTE;if(i===$c)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Yc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Vu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ku)return s.BYTE;if(i===Hu)return s.SHORT;if(i===cr)return s.UNSIGNED_SHORT;if(i===qc)return s.INT;if(i===Qn)return s.UNSIGNED_INT;if(i===Zi)return s.FLOAT;if(i===yi)return s.HALF_FLOAT;if(i===Gu)return s.ALPHA;if(i===Wu)return s.RGB;if(i===ki)return s.RGBA;if(i===Xu)return s.LUMINANCE;if(i===qu)return s.LUMINANCE_ALPHA;if(i===bs)return s.DEPTH_COMPONENT;if(i===Cs)return s.DEPTH_STENCIL;if(i===Zc)return s.RED;if(i===Jc)return s.RED_INTEGER;if(i===$u)return s.RG;if(i===Kc)return s.RG_INTEGER;if(i===jc)return s.RGBA_INTEGER;if(i===la||i===ca||i===ha||i===ua)if(r===ae)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===la)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===la)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ha)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ua)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===El||i===Tl||i===Al||i===Rl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===El)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Al)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cl||i===Il||i===Pl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Cl||i===Il)return r===ae?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Pl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ll||i===Dl||i===Ul||i===Nl||i===zl||i===Fl||i===Bl||i===Ol||i===kl||i===Hl||i===Vl||i===Gl||i===Wl||i===Xl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ll)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ul)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ol)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xl)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fa||i===ql||i===$l)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===fa)return r===ae?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ql)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yu||i===Yl||i===Zl||i===Jl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===fa)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Yl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var uc=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},bt=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ex={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ex)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new bt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new hi,a=t.properties.get(n);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new _e({vertexShader:Tx,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dc=class extends Un{constructor(t,e){super();let i=this,n=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,x=new fc,g=e.getContextAttributes(),p=null,y=null,b=[],v=[],P=new ot,E=null,R=new Oe;R.viewport=new he;let A=new Oe;A.viewport=new he;let S=[R,A],_=new uc,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let at=b[Z];return at===void 0&&(at=new ar,b[Z]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Z){let at=b[Z];return at===void 0&&(at=new ar,b[Z]=at),at.getGripSpace()},this.getHand=function(Z){let at=b[Z];return at===void 0&&(at=new ar,b[Z]=at),at.getHandSpace()};function N(Z){let at=v.indexOf(Z.inputSource);if(at===-1)return;let Tt=b[at];Tt!==void 0&&(Tt.update(Z.inputSource,Z.frame,c||r),Tt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){n.removeEventListener("select",N),n.removeEventListener("selectstart",N),n.removeEventListener("selectend",N),n.removeEventListener("squeeze",N),n.removeEventListener("squeezestart",N),n.removeEventListener("squeezeend",N),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",k);for(let Z=0;Z<b.length;Z++){let at=v[Z];at!==null&&(v[Z]=null,b[Z].disconnect(at))}I=null,L=null,x.reset(),t.setRenderTarget(p),d=null,u=null,f=null,n=null,y=null,ue.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",N),n.addEventListener("selectstart",N),n.addEventListener("selectend",N),n.addEventListener("squeeze",N),n.addEventListener("squeezestart",N),n.addEventListener("squeezeend",N),n.addEventListener("end",G),n.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),n.renderState.layers===void 0){let at={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(n,e,at),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new He(d.framebufferWidth,d.framebufferHeight,{format:ki,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let at=null,Tt=null,ft=null;g.depth&&(ft=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=g.stencil?Cs:bs,Tt=g.stencil?Rs:Qn);let Dt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:a};f=new XRWebGLBinding(n,e),u=f.createProjectionLayer(Dt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new He(u.textureWidth,u.textureHeight,{format:ki,type:pn,depthTexture:new wa(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),ue.setContext(n),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(Z){for(let at=0;at<Z.removed.length;at++){let Tt=Z.removed[at],ft=v.indexOf(Tt);ft>=0&&(v[ft]=null,b[ft].disconnect(Tt))}for(let at=0;at<Z.added.length;at++){let Tt=Z.added[at],ft=v.indexOf(Tt);if(ft===-1){for(let Ft=0;Ft<b.length;Ft++)if(Ft>=v.length){v.push(Tt),ft=Ft;break}else if(v[Ft]===null){v[Ft]=Tt,ft=Ft;break}if(ft===-1)break}let Dt=b[ft];Dt&&Dt.connect(Tt)}}let V=new C,Q=new C;function X(Z,at,Tt){V.setFromMatrixPosition(at.matrixWorld),Q.setFromMatrixPosition(Tt.matrixWorld);let ft=V.distanceTo(Q),Dt=at.projectionMatrix.elements,Ft=Tt.projectionMatrix.elements,qt=Dt[14]/(Dt[10]-1),Te=Dt[14]/(Dt[10]+1),ee=(Dt[9]+1)/Dt[5],Ie=(Dt[9]-1)/Dt[5],B=(Dt[8]-1)/Dt[0],Ei=(Ft[8]+1)/Ft[0],Kt=qt*B,jt=qt*Ei,Pt=ft/(-B+Ei),ge=Pt*-B;if(at.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ge),Z.translateZ(Pt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Dt[10]===-1)Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let It=qt+Pt,T=Te+Pt,M=Kt-ge,H=jt+(ft-ge),K=ee*Te/T*It,tt=Ie*Te/T*It;Z.projectionMatrix.makePerspective(M,H,K,tt,It,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function nt(Z,at){at===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(at.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let at=Z.near,Tt=Z.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(Tt=x.depthFar)),_.near=A.near=R.near=at,_.far=A.far=R.far=Tt,(I!==_.near||L!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),I=_.near,L=_.far),R.layers.mask=Z.layers.mask|2,A.layers.mask=Z.layers.mask|4,_.layers.mask=R.layers.mask|A.layers.mask;let ft=Z.parent,Dt=_.cameras;nt(_,ft);for(let Ft=0;Ft<Dt.length;Ft++)nt(Dt[Ft],ft);Dt.length===2?X(_,R,A):_.projectionMatrix.copy(R.projectionMatrix),lt(Z,_,ft)};function lt(Z,at,Tt){Tt===null?Z.matrix.copy(at.matrixWorld):(Z.matrix.copy(Tt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(at.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ma*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let Mt=null;function zt(Z,at){if(h=at.getViewerPose(c||r),m=at,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ft=!1;Tt.length!==_.cameras.length&&(_.cameras.length=0,ft=!0);for(let Ft=0;Ft<Tt.length;Ft++){let qt=Tt[Ft],Te=null;if(d!==null)Te=d.getViewport(qt);else{let Ie=f.getViewSubImage(u,qt);Te=Ie.viewport,Ft===0&&(t.setRenderTargetTextures(y,Ie.colorTexture,u.ignoreDepthValues?void 0:Ie.depthStencilTexture),t.setRenderTarget(y))}let ee=S[Ft];ee===void 0&&(ee=new Oe,ee.layers.enable(Ft),ee.viewport=new he,S[Ft]=ee),ee.matrix.fromArray(qt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(qt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Te.x,Te.y,Te.width,Te.height),Ft===0&&(_.matrix.copy(ee.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ft===!0&&_.cameras.push(ee)}let Dt=n.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let Ft=f.getDepthInformation(Tt[0]);Ft&&Ft.isValid&&Ft.texture&&x.init(t,Ft,n.renderState)}}for(let Tt=0;Tt<b.length;Tt++){let ft=v[Tt],Dt=b[Tt];ft!==null&&Dt!==void 0&&Dt.update(ft,at,c||r)}Mt&&Mt(Z,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),m=null}let ue=new tf;ue.setAnimationLoop(zt),this.setAnimationLoop=function(Z){Mt=Z},this.dispose=function(){}}},Xn=new Ve,Rx=new $t;function Cx(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Qu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,y,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(g,p):p.isMeshToonMaterial?(a(g,p),f(g,p)):p.isMeshPhongMaterial?(a(g,p),h(g,p)):p.isMeshStandardMaterial?(a(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(a(g,p),m(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),x(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ze&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ze&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),b=y.envMap,v=y.envMapRotation;b&&(g.envMap.value=b,Xn.copy(v),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),g.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(Xn)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ix(s,t,e,i){let n={},a={},r=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let v=b.program;i.uniformBlockBinding(y,v)}function c(y,b){let v=n[y.id];v===void 0&&(m(y),v=h(y),n[y.id]=v,y.addEventListener("dispose",g));let P=b.program;i.updateUBOMapping(y,P);let E=t.render.frame;a[y.id]!==E&&(u(y),a[y.id]=E)}function h(y){let b=f();y.__bindingPointIndex=b;let v=s.createBuffer(),P=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,P,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function f(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let b=n[y.id],v=y.uniforms,P=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,R=v.length;E<R;E++){let A=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,_=A.length;S<_;S++){let I=A[S];if(d(I,E,S,P)===!0){let L=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],G=0;for(let k=0;k<N.length;k++){let V=N[k],Q=x(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,L+G,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,b,v,P){let E=y.value,R=b+"_"+v;if(P[R]===void 0)return typeof E=="number"||typeof E=="boolean"?P[R]=E:P[R]=E.clone(),!0;{let A=P[R];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return P[R]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function m(y){let b=y.uniforms,v=0,P=16;for(let R=0,A=b.length;R<A;R++){let S=Array.isArray(b[R])?b[R]:[b[R]];for(let _=0,I=S.length;_<I;_++){let L=S[_],N=Array.isArray(L.value)?L.value:[L.value];for(let G=0,k=N.length;G<k;G++){let V=N[G],Q=x(V),X=v%P,nt=X%Q.boundary,lt=X+nt;v+=nt,lt!==0&&P-lt<Q.storage&&(v+=P-lt),L.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=Q.storage}}}let E=v%P;return E>0&&(v+=P-E),y.__size=v,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){let b=y.target;b.removeEventListener("dispose",g);let v=r.indexOf(b.__bindingPointIndex);r.splice(v,1),s.deleteBuffer(n[b.id]),delete n[b.id],delete a[b.id]}function p(){for(let y in n)s.deleteBuffer(n[y]);r=[],n={},a={}}return{bind:l,update:c,dispose:p}}var Ea=class{constructor(t={}){let{canvas:e=Nd(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=r;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=Ln,this.toneMappingExposure=1;let v=this,P=!1,E=0,R=0,A=null,S=-1,_=null,I=new he,L=new he,N=null,G=new ct(0),k=0,V=e.width,Q=e.height,X=1,nt=null,lt=null,Mt=new he(0,0,V,Q),zt=new he(0,0,V,Q),ue=!1,Z=new ur,at=!1,Tt=!1,ft=new $t,Dt=new $t,Ft=new C,qt=new he,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function Ie(){return A===null?X:1}let B=i;function Ei(w,z){return e.getContext(w,z)}try{let w={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Oc}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),B===null){let z="webgl2";if(B=Ei(z,w),B===null)throw Ei(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Kt,jt,Pt,ge,It,T,M,H,K,tt,Y,At,dt,xt,ie,st,vt,Lt,Ut,yt,Qt,Vt,de,U;function ut(){Kt=new q0(B),Kt.init(),Vt=new wx(B,Kt),jt=new k0(B,Kt,t,Vt),Pt=new Mx(B,Kt),jt.reverseDepthBuffer&&u&&Pt.buffers.depth.setReversed(!0),ge=new Z0(B),It=new lx,T=new Sx(B,Kt,Pt,It,jt,Vt,ge),M=new V0(v),H=new X0(v),K=new ip(B),de=new B0(B,K),tt=new $0(B,K,ge,de),Y=new K0(B,tt,K,ge),Ut=new J0(B,jt,T),st=new H0(It),At=new ox(v,M,H,Kt,jt,de,st),dt=new Cx(v,It),xt=new hx,ie=new gx(Kt),Lt=new F0(v,M,H,Pt,Y,d,l),vt=new yx(v,Y,jt),U=new Ix(B,ge,jt,Pt),yt=new O0(B,Kt,ge),Qt=new Y0(B,Kt,ge),ge.programs=At.programs,v.capabilities=jt,v.extensions=Kt,v.properties=It,v.renderLists=xt,v.shadowMap=vt,v.state=Pt,v.info=ge}ut();let $=new dc(v,B);this.xr=$,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=Kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(V,Q,!1))},this.getSize=function(w){return w.set(V,Q)},this.setSize=function(w,z,W=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,Q=z,e.width=Math.floor(w*X),e.height=Math.floor(z*X),W===!0&&(e.style.width=w+"px",e.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(V*X,Q*X).floor()},this.setDrawingBufferSize=function(w,z,W){V=w,Q=z,X=W,e.width=Math.floor(w*W),e.height=Math.floor(z*W),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Mt)},this.setViewport=function(w,z,W,q){w.isVector4?Mt.set(w.x,w.y,w.z,w.w):Mt.set(w,z,W,q),Pt.viewport(I.copy(Mt).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(zt)},this.setScissor=function(w,z,W,q){w.isVector4?zt.set(w.x,w.y,w.z,w.w):zt.set(w,z,W,q),Pt.scissor(L.copy(zt).multiplyScalar(X).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(w){Pt.setScissorTest(ue=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){lt=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(w=!0,z=!0,W=!0){let q=0;if(w){let F=!1;if(A!==null){let rt=A.texture.format;F=rt===jc||rt===Kc||rt===Jc}if(F){let rt=A.texture.type,mt=rt===pn||rt===Qn||rt===cr||rt===Rs||rt===$c||rt===Yc,St=Lt.getClearColor(),wt=Lt.getClearAlpha(),Nt=St.r,Ot=St.g,Et=St.b;mt?(m[0]=Nt,m[1]=Ot,m[2]=Et,m[3]=wt,B.clearBufferuiv(B.COLOR,0,m)):(x[0]=Nt,x[1]=Ot,x[2]=Et,x[3]=wt,B.clearBufferiv(B.COLOR,0,x))}else q|=B.COLOR_BUFFER_BIT}z&&(q|=B.DEPTH_BUFFER_BIT),W&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),xt.dispose(),ie.dispose(),It.dispose(),M.dispose(),H.dispose(),Y.dispose(),de.dispose(),U.dispose(),At.dispose(),$.dispose(),$.removeEventListener("sessionstart",gh),$.removeEventListener("sessionend",xh),On.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=ge.autoReset,z=vt.enabled,W=vt.autoUpdate,q=vt.needsUpdate,F=vt.type;ut(),ge.autoReset=w,vt.enabled=z,vt.autoUpdate=W,vt.needsUpdate=q,vt.type=F}function pt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Bt(w){let z=w.target;z.removeEventListener("dispose",Bt),Ae(z)}function Ae(w){Xe(w),It.remove(w)}function Xe(w){let z=It.get(w).programs;z!==void 0&&(z.forEach(function(W){At.releaseProgram(W)}),w.isShaderMaterial&&At.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,W,q,F,rt){z===null&&(z=Te);let mt=F.isMesh&&F.matrixWorld.determinant()<0,St=Kf(w,z,W,q,F);Pt.setMaterial(q,mt);let wt=W.index,Nt=1;if(q.wireframe===!0){if(wt=tt.getWireframeAttribute(W),wt===void 0)return;Nt=2}let Ot=W.drawRange,Et=W.attributes.position,ne=Ot.start*Nt,pe=(Ot.start+Ot.count)*Nt;rt!==null&&(ne=Math.max(ne,rt.start*Nt),pe=Math.min(pe,(rt.start+rt.count)*Nt)),wt!==null?(ne=Math.max(ne,0),pe=Math.min(pe,wt.count)):Et!=null&&(ne=Math.max(ne,0),pe=Math.min(pe,Et.count));let xe=pe-ne;if(xe<0||xe===1/0)return;de.setup(F,q,St,W,wt);let oi,se=yt;if(wt!==null&&(oi=K.get(wt),se=Qt,se.setIndex(oi)),F.isMesh)q.wireframe===!0?(Pt.setLineWidth(q.wireframeLinewidth*Ie()),se.setMode(B.LINES)):se.setMode(B.TRIANGLES);else if(F.isLine){let Rt=q.linewidth;Rt===void 0&&(Rt=1),Pt.setLineWidth(Rt*Ie()),F.isLineSegments?se.setMode(B.LINES):F.isLineLoop?se.setMode(B.LINE_LOOP):se.setMode(B.LINE_STRIP)}else F.isPoints?se.setMode(B.POINTS):F.isSprite&&se.setMode(B.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)se.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))se.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Rt=F._multiDrawStarts,sn=F._multiDrawCounts,re=F._multiDrawCount,Ni=wt?K.get(wt).bytesPerElement:1,rs=It.get(q).currentProgram.getUniforms();for(let pi=0;pi<re;pi++)rs.setValue(B,"_gl_DrawID",pi),se.render(Rt[pi]/Ni,sn[pi])}else if(F.isInstancedMesh)se.renderInstances(ne,xe,F.count);else if(W.isInstancedBufferGeometry){let Rt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,sn=Math.min(W.instanceCount,Rt);se.renderInstances(ne,xe,sn)}else se.render(ne,xe)};function oe(w,z,W){w.transparent===!0&&w.side===ci&&w.forceSinglePass===!1?(w.side=Ze,w.needsUpdate=!0,Dr(w,z,W),w.side=Dn,w.needsUpdate=!0,Dr(w,z,W),w.side=ci):Dr(w,z,W)}this.compile=function(w,z,W=null){W===null&&(W=w),p=ie.get(W),p.init(z),b.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==W&&w.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let q=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let rt=F.material;if(rt)if(Array.isArray(rt))for(let mt=0;mt<rt.length;mt++){let St=rt[mt];oe(St,W,F),q.add(St)}else oe(rt,W,F),q.add(rt)}),b.pop(),p=null,q},this.compileAsync=function(w,z,W=null){let q=this.compile(w,z,W);return new Promise(F=>{function rt(){if(q.forEach(function(mt){It.get(mt).currentProgram.isReady()&&q.delete(mt)}),q.size===0){F(w);return}setTimeout(rt,10)}Kt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Ui=null;function nn(w){Ui&&Ui(w)}function gh(){On.stop()}function xh(){On.start()}let On=new tf;On.setAnimationLoop(nn),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(w){Ui=w,$.setAnimationLoop(w),w===null?On.stop():On.start()},$.addEventListener("sessionstart",gh),$.addEventListener("sessionend",xh),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(z),z=$.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,z,A),p=ie.get(w,b.length),p.init(z),b.push(p),Dt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Z.setFromProjectionMatrix(Dt),Tt=this.localClippingEnabled,at=st.init(this.clippingPlanes,Tt),g=xt.get(w,y.length),g.init(),y.push(g),$.enabled===!0&&$.isPresenting===!0){let rt=v.xr.getDepthSensingMesh();rt!==null&&Io(rt,z,-1/0,v.sortObjects)}Io(w,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(nt,lt),ee=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ee&&Lt.addToRenderList(g,w),this.info.render.frame++,at===!0&&st.beginShadows();let W=p.state.shadowsArray;vt.render(W,w,z),at===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,F=g.transmissive;if(p.setupLights(),z.isArrayCamera){let rt=z.cameras;if(F.length>0)for(let mt=0,St=rt.length;mt<St;mt++){let wt=rt[mt];yh(q,F,w,wt)}ee&&Lt.render(w);for(let mt=0,St=rt.length;mt<St;mt++){let wt=rt[mt];vh(g,w,wt,wt.viewport)}}else F.length>0&&yh(q,F,w,z),ee&&Lt.render(w),vh(g,w,z);A!==null&&(T.updateMultisampleRenderTarget(A),T.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(v,w,z),de.resetDefaultState(),S=-1,_=null,b.pop(),b.length>0?(p=b[b.length-1],at===!0&&st.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Io(w,z,W,q){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){q&&qt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);let mt=Y.update(w),St=w.material;St.visible&&g.push(w,mt,St,W,qt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){let mt=Y.update(w),St=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),qt.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),qt.copy(mt.boundingSphere.center)),qt.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(St)){let wt=mt.groups;for(let Nt=0,Ot=wt.length;Nt<Ot;Nt++){let Et=wt[Nt],ne=St[Et.materialIndex];ne&&ne.visible&&g.push(w,mt,ne,W,qt.z,Et)}}else St.visible&&g.push(w,mt,St,W,qt.z,null)}}let rt=w.children;for(let mt=0,St=rt.length;mt<St;mt++)Io(rt[mt],z,W,q)}function vh(w,z,W,q){let F=w.opaque,rt=w.transmissive,mt=w.transparent;p.setupLightsView(W),at===!0&&st.setGlobalState(v.clippingPlanes,W),q&&Pt.viewport(I.copy(q)),F.length>0&&Lr(F,z,W),rt.length>0&&Lr(rt,z,W),mt.length>0&&Lr(mt,z,W),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function yh(w,z,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new He(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?yi:pn,minFilter:Kn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let rt=p.state.transmissionRenderTarget[q.id],mt=q.viewport||I;rt.setSize(mt.z,mt.w);let St=v.getRenderTarget();v.setRenderTarget(rt),v.getClearColor(G),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),ee&&Lt.render(W);let wt=v.toneMapping;v.toneMapping=Ln;let Nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),at===!0&&st.setGlobalState(v.clippingPlanes,q),Lr(w,W,q),T.updateMultisampleRenderTarget(rt),T.updateRenderTargetMipmap(rt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Et=0,ne=z.length;Et<ne;Et++){let pe=z[Et],xe=pe.object,oi=pe.geometry,se=pe.material,Rt=pe.group;if(se.side===ci&&xe.layers.test(q.layers)){let sn=se.side;se.side=Ze,se.needsUpdate=!0,_h(xe,W,q,oi,se,Rt),se.side=sn,se.needsUpdate=!0,Ot=!0}}Ot===!0&&(T.updateMultisampleRenderTarget(rt),T.updateRenderTargetMipmap(rt))}v.setRenderTarget(St),v.setClearColor(G,k),Nt!==void 0&&(q.viewport=Nt),v.toneMapping=wt}function Lr(w,z,W){let q=z.isScene===!0?z.overrideMaterial:null;for(let F=0,rt=w.length;F<rt;F++){let mt=w[F],St=mt.object,wt=mt.geometry,Nt=q===null?mt.material:q,Ot=mt.group;St.layers.test(W.layers)&&_h(St,z,W,wt,Nt,Ot)}}function _h(w,z,W,q,F,rt){w.onBeforeRender(v,z,W,q,F,rt),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(v,z,W,q,w,rt),F.transparent===!0&&F.side===ci&&F.forceSinglePass===!1?(F.side=Ze,F.needsUpdate=!0,v.renderBufferDirect(W,z,q,F,w,rt),F.side=Dn,F.needsUpdate=!0,v.renderBufferDirect(W,z,q,F,w,rt),F.side=ci):v.renderBufferDirect(W,z,q,F,w,rt),w.onAfterRender(v,z,W,q,F,rt)}function Dr(w,z,W){z.isScene!==!0&&(z=Te);let q=It.get(w),F=p.state.lights,rt=p.state.shadowsArray,mt=F.state.version,St=At.getParameters(w,F.state,rt,z,W),wt=At.getProgramCacheKey(St),Nt=q.programs;q.environment=w.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(w.isMeshStandardMaterial?H:M).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Nt===void 0&&(w.addEventListener("dispose",Bt),Nt=new Map,q.programs=Nt);let Ot=Nt.get(wt);if(Ot!==void 0){if(q.currentProgram===Ot&&q.lightsStateVersion===mt)return bh(w,St),Ot}else St.uniforms=At.getUniforms(w),w.onBeforeCompile(St,v),Ot=At.acquireProgram(St,wt),Nt.set(wt,Ot),q.uniforms=St.uniforms;let Et=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Et.clippingPlanes=st.uniform),bh(w,St),q.needsLights=Qf(w),q.lightsStateVersion=mt,q.needsLights&&(Et.ambientLightColor.value=F.state.ambient,Et.lightProbe.value=F.state.probe,Et.directionalLights.value=F.state.directional,Et.directionalLightShadows.value=F.state.directionalShadow,Et.spotLights.value=F.state.spot,Et.spotLightShadows.value=F.state.spotShadow,Et.rectAreaLights.value=F.state.rectArea,Et.ltc_1.value=F.state.rectAreaLTC1,Et.ltc_2.value=F.state.rectAreaLTC2,Et.pointLights.value=F.state.point,Et.pointLightShadows.value=F.state.pointShadow,Et.hemisphereLights.value=F.state.hemi,Et.directionalShadowMap.value=F.state.directionalShadowMap,Et.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Et.spotShadowMap.value=F.state.spotShadowMap,Et.spotLightMatrix.value=F.state.spotLightMatrix,Et.spotLightMap.value=F.state.spotLightMap,Et.pointShadowMap.value=F.state.pointShadowMap,Et.pointShadowMatrix.value=F.state.pointShadowMatrix),q.currentProgram=Ot,q.uniformsList=null,Ot}function Mh(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=ws.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function bh(w,z){let W=It.get(w);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Kf(w,z,W,q,F){z.isScene!==!0&&(z=Te),T.resetTextureUnits();let rt=z.fog,mt=q.isMeshStandardMaterial?z.environment:null,St=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ns,wt=(q.isMeshStandardMaterial?H:M).get(q.envMap||mt),Nt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ot=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Et=!!W.morphAttributes.position,ne=!!W.morphAttributes.normal,pe=!!W.morphAttributes.color,xe=Ln;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(xe=v.toneMapping);let oi=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,se=oi!==void 0?oi.length:0,Rt=It.get(q),sn=p.state.lights;if(at===!0&&(Tt===!0||w!==_)){let Ti=w===_&&q.id===S;st.setState(q,w,Ti)}let re=!1;q.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==sn.state.version||Rt.outputColorSpace!==St||F.isBatchedMesh&&Rt.batching===!1||!F.isBatchedMesh&&Rt.batching===!0||F.isBatchedMesh&&Rt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Rt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Rt.instancing===!1||!F.isInstancedMesh&&Rt.instancing===!0||F.isSkinnedMesh&&Rt.skinning===!1||!F.isSkinnedMesh&&Rt.skinning===!0||F.isInstancedMesh&&Rt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Rt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Rt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Rt.instancingMorph===!1&&F.morphTexture!==null||Rt.envMap!==wt||q.fog===!0&&Rt.fog!==rt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==st.numPlanes||Rt.numIntersection!==st.numIntersection)||Rt.vertexAlphas!==Nt||Rt.vertexTangents!==Ot||Rt.morphTargets!==Et||Rt.morphNormals!==ne||Rt.morphColors!==pe||Rt.toneMapping!==xe||Rt.morphTargetsCount!==se)&&(re=!0):(re=!0,Rt.__version=q.version);let Ni=Rt.currentProgram;re===!0&&(Ni=Dr(q,z,F));let rs=!1,pi=!1,$s=!1,ve=Ni.getUniforms(),qi=Rt.uniforms;if(Pt.useProgram(Ni.program)&&(rs=!0,pi=!0,$s=!0),q.id!==S&&(S=q.id,pi=!0),rs||_!==w){Pt.buffers.depth.getReversed()?(ft.copy(w.projectionMatrix),Fd(ft),Bd(ft),ve.setValue(B,"projectionMatrix",ft)):ve.setValue(B,"projectionMatrix",w.projectionMatrix),ve.setValue(B,"viewMatrix",w.matrixWorldInverse);let Sn=ve.map.cameraPosition;Sn!==void 0&&Sn.setValue(B,Ft.setFromMatrixPosition(w.matrixWorld)),jt.logarithmicDepthBuffer&&ve.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ve.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,pi=!0,$s=!0)}if(F.isSkinnedMesh){ve.setOptional(B,F,"bindMatrix"),ve.setOptional(B,F,"bindMatrixInverse");let Ti=F.skeleton;Ti&&(Ti.boneTexture===null&&Ti.computeBoneTexture(),ve.setValue(B,"boneTexture",Ti.boneTexture,T))}F.isBatchedMesh&&(ve.setOptional(B,F,"batchingTexture"),ve.setValue(B,"batchingTexture",F._matricesTexture,T),ve.setOptional(B,F,"batchingIdTexture"),ve.setValue(B,"batchingIdTexture",F._indirectTexture,T),ve.setOptional(B,F,"batchingColorTexture"),F._colorsTexture!==null&&ve.setValue(B,"batchingColorTexture",F._colorsTexture,T));let Ys=W.morphAttributes;if((Ys.position!==void 0||Ys.normal!==void 0||Ys.color!==void 0)&&Ut.update(F,W,Ni),(pi||Rt.receiveShadow!==F.receiveShadow)&&(Rt.receiveShadow=F.receiveShadow,ve.setValue(B,"receiveShadow",F.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(qi.envMap.value=wt,qi.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(qi.envMapIntensity.value=z.environmentIntensity),pi&&(ve.setValue(B,"toneMappingExposure",v.toneMappingExposure),Rt.needsLights&&jf(qi,$s),rt&&q.fog===!0&&dt.refreshFogUniforms(qi,rt),dt.refreshMaterialUniforms(qi,q,X,Q,p.state.transmissionRenderTarget[w.id]),ws.upload(B,Mh(Rt),qi,T)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ws.upload(B,Mh(Rt),qi,T),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ve.setValue(B,"center",F.center),ve.setValue(B,"modelViewMatrix",F.modelViewMatrix),ve.setValue(B,"normalMatrix",F.normalMatrix),ve.setValue(B,"modelMatrix",F.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Ti=q.uniformsGroups;for(let Sn=0,wn=Ti.length;Sn<wn;Sn++){let Sh=Ti[Sn];U.update(Sh,Ni),U.bind(Sh,Ni)}}return Ni}function jf(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function Qf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,z,W){It.get(w.texture).__webglTexture=z,It.get(w.depthTexture).__webglTexture=W;let q=It.get(w);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,z){let W=It.get(w);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,W=0){A=w,E=z,R=W;let q=!0,F=null,rt=!1,mt=!1;if(w){let wt=It.get(w);if(wt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(B.FRAMEBUFFER,null),q=!1;else if(wt.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(wt.__hasExternalTextures)T.rebindTextures(w,It.get(w.texture).__webglTexture,It.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Et=w.depthTexture;if(wt.__boundDepthTexture!==Et){if(Et!==null&&It.has(Et)&&(w.width!==Et.image.width||w.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}let Nt=w.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(mt=!0);let Ot=It.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ot[z])?F=Ot[z][W]:F=Ot[z],rt=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?F=It.get(w).__webglMultisampledFramebuffer:Array.isArray(Ot)?F=Ot[W]:F=Ot,I.copy(w.viewport),L.copy(w.scissor),N=w.scissorTest}else I.copy(Mt).multiplyScalar(X).floor(),L.copy(zt).multiplyScalar(X).floor(),N=ue;if(Pt.bindFramebuffer(B.FRAMEBUFFER,F)&&q&&Pt.drawBuffers(w,F),Pt.viewport(I),Pt.scissor(L),Pt.setScissorTest(N),rt){let wt=It.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt.__webglTexture,W)}else if(mt){let wt=It.get(w.texture),Nt=z||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,wt.__webglTexture,W||0,Nt)}S=-1},this.readRenderTargetPixels=function(w,z,W,q,F,rt,mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){Pt.bindFramebuffer(B.FRAMEBUFFER,St);try{let wt=w.texture,Nt=wt.format,Ot=wt.type;if(!jt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-q&&W>=0&&W<=w.height-F&&B.readPixels(z,W,q,F,Vt.convert(Nt),Vt.convert(Ot),rt)}finally{let wt=A!==null?It.get(A).__webglFramebuffer:null;Pt.bindFramebuffer(B.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(w,z,W,q,F,rt,mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){let wt=w.texture,Nt=wt.format,Ot=wt.type;if(!jt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=w.width-q&&W>=0&&W<=w.height-F){Pt.bindFramebuffer(B.FRAMEBUFFER,St);let Et=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Et),B.bufferData(B.PIXEL_PACK_BUFFER,rt.byteLength,B.STREAM_READ),B.readPixels(z,W,q,F,Vt.convert(Nt),Vt.convert(Ot),0);let ne=A!==null?It.get(A).__webglFramebuffer:null;Pt.bindFramebuffer(B.FRAMEBUFFER,ne);let pe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await zd(B,pe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Et),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,rt),B.deleteBuffer(Et),B.deleteSync(pe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,z=null,W=0){w.isTexture!==!0&&(sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1]);let q=Math.pow(2,-W),F=Math.floor(w.image.width*q),rt=Math.floor(w.image.height*q),mt=z!==null?z.x:0,St=z!==null?z.y:0;T.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,mt,St,F,rt),Pt.unbindTexture()},this.copyTextureToTexture=function(w,z,W=null,q=null,F=0){w.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,w=arguments[1],z=arguments[2],F=arguments[3]||0,W=null);let rt,mt,St,wt,Nt,Ot,Et,ne,pe,xe=w.isCompressedTexture?w.mipmaps[F]:w.image;W!==null?(rt=W.max.x-W.min.x,mt=W.max.y-W.min.y,St=W.isBox3?W.max.z-W.min.z:1,wt=W.min.x,Nt=W.min.y,Ot=W.isBox3?W.min.z:0):(rt=xe.width,mt=xe.height,St=xe.depth||1,wt=0,Nt=0,Ot=0),q!==null?(Et=q.x,ne=q.y,pe=q.z):(Et=0,ne=0,pe=0);let oi=Vt.convert(z.format),se=Vt.convert(z.type),Rt;z.isData3DTexture?(T.setTexture3D(z,0),Rt=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(T.setTexture2DArray(z,0),Rt=B.TEXTURE_2D_ARRAY):(T.setTexture2D(z,0),Rt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let sn=B.getParameter(B.UNPACK_ROW_LENGTH),re=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ni=B.getParameter(B.UNPACK_SKIP_PIXELS),rs=B.getParameter(B.UNPACK_SKIP_ROWS),pi=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,xe.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xe.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,wt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Nt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ot);let $s=w.isDataArrayTexture||w.isData3DTexture,ve=z.isDataArrayTexture||z.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let qi=It.get(w),Ys=It.get(z),Ti=It.get(qi.__renderTarget),Sn=It.get(Ys.__renderTarget);Pt.bindFramebuffer(B.READ_FRAMEBUFFER,Ti.__webglFramebuffer),Pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Sn.__webglFramebuffer);for(let wn=0;wn<St;wn++)$s&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,It.get(w).__webglTexture,F,Ot+wn),w.isDepthTexture?(ve&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,It.get(z).__webglTexture,F,pe+wn),B.blitFramebuffer(wt,Nt,rt,mt,Et,ne,rt,mt,B.DEPTH_BUFFER_BIT,B.NEAREST)):ve?B.copyTexSubImage3D(Rt,F,Et,ne,pe+wn,wt,Nt,rt,mt):B.copyTexSubImage2D(Rt,F,Et,ne,pe+wn,wt,Nt,rt,mt);Pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ve?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Rt,F,Et,ne,pe,rt,mt,St,oi,se,xe.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Rt,F,Et,ne,pe,rt,mt,St,oi,xe.data):B.texSubImage3D(Rt,F,Et,ne,pe,rt,mt,St,oi,se,xe):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,F,Et,ne,rt,mt,oi,se,xe.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,F,Et,ne,xe.width,xe.height,oi,xe.data):B.texSubImage2D(B.TEXTURE_2D,F,Et,ne,rt,mt,oi,se,xe);B.pixelStorei(B.UNPACK_ROW_LENGTH,sn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,re),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ni),B.pixelStorei(B.UNPACK_SKIP_ROWS,rs),B.pixelStorei(B.UNPACK_SKIP_IMAGES,pi),F===0&&z.generateMipmaps&&B.generateMipmap(Rt),Pt.unbindTexture()},this.copyTextureToTexture3D=function(w,z,W=null,q=null,F=0){return w.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,w=arguments[2],z=arguments[3],F=arguments[4]||0),sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,z,W,q,F)},this.initRenderTarget=function(w){It.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),Pt.unbindTexture()},this.resetState=function(){E=0,R=0,A=null,Pt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var Ta=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ct(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Aa=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var pc=class extends hi{constructor(t=null,e=1,i=1,n,a,r,o,l,c=xi,h=xi,f,u){super(null,r,o,l,c,h,n,a,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends le{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new $t,Su=new $t,ea=[],wu=new mn,Px=new $t,tr=new Xt,er=new gn,Ge=class extends Xt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Px)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),wu.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),er.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(i),t.ray.intersectsSphere(er)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,_s),Su.multiplyMatrices(i,_s),tr.matrixWorld=Su,tr.raycast(t,ea);for(let r=0,o=ea.length;r<o;r++){let l=ea[r];l.instanceId=a,l.object=this,e.push(l)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new pc(new Float32Array(n*this.count),n,this.count,Zc,Zi));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=n*t;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var dr=class extends xn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ra=new C,Ca=new C,Eu=new $t,ir=new Is,ia=new gn,ol=new C,Tu=new C,Ia=class extends Re{constructor(t=new we,e=new dr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)Ra.fromBufferAttribute(e,n-1),Ca.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ra.distanceTo(Ca);t.setAttribute("lineDistance",new Zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(n),ia.radius+=a,t.ray.intersectsSphere(ia)===!1)return;Eu.copy(n).invert(),ir.copy(t.ray).applyMatrix4(Eu);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),y=h.getX(x+1),b=na(this,t,ir,l,p,y);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=na(this,t,ir,l,x,g);p&&e.push(p)}}else{let d=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let x=d,g=m-1;x<g;x+=c){let p=na(this,t,ir,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=na(this,t,ir,l,m-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){let o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function na(s,t,e,i,n,a){let r=s.geometry.attributes.position;if(Ra.fromBufferAttribute(r,n),Ca.fromBufferAttribute(r,a),e.distanceSqToSegment(Ra,Ca,ol,Tu)>i)return;ol.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ol);if(!(l<t.near||l>t.far))return{distance:l,point:Tu.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}var mc=class extends xn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Au=new $t,gc=new Is,sa=new gn,ra=new C,pr=class extends Re{constructor(t=new we,e=new mc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(n),sa.radius+=a,t.ray.intersectsSphere(sa)===!1)return;Au.copy(n).invert(),gc.copy(t.ray).applyMatrix4(Au);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let m=u,x=d;m<x;m++){let g=c.getX(m);ra.fromBufferAttribute(f,g),Ru(ra,g,l,n,t,e,this)}}else{let u=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let m=u,x=d;m<x;m++)ra.fromBufferAttribute(f,m),Ru(ra,m,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){let o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Ru(s,t,e,i,n,a,r){let o=gc.distanceSqToPoint(s);if(o<e){let l=new C;gc.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var vn=class extends hi{constructor(t,e,i,n,a,r,o,l,c){super(t,e,i,n,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),a+=i.distanceTo(n),e.push(a),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),n=0,a=i.length,r;e?r=e:r=t*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-r,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===r)return n/(a-1);let h=i[n],u=i[n+1]-h,d=(r-h)/u;return(n+d)/(a-1)}getTangent(t,e){let n=t-1e-4,a=t+1e-4;n<0&&(n=0),a>1&&(a=1);let r=this.getPoint(n),o=this.getPoint(a),l=e||(r.isVector2?new ot:new C);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new C,n=[],a=[],r=[],o=new C,l=new $t;for(let d=0;d<=t;d++){let m=d/t;n[d]=this.getTangentAt(m,new C)}a[0]=new C,r[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),f=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),a[0].crossVectors(n[0],o),r[0].crossVectors(n[0],a[0]);for(let d=1;d<=t;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Be(n[d-1].dot(n[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(o,m))}r[d].crossVectors(n[d],a[d])}if(e===!0){let d=Math.acos(Be(a[0].dot(a[t]),-1,1));d/=t,n[0].dot(o.crossVectors(a[0],a[t]))>0&&(d=-d);for(let m=1;m<=t;m++)a[m].applyMatrix4(l.makeRotationAxis(n[m],d*m)),r[m].crossVectors(n[m],a[m])}return{tangents:n,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},mr=class extends Ri{constructor(t=0,e=0,i=1,n=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let i=e,n=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=n;for(;a>n;)a-=n;a<Number.EPSILON&&(r?a=0:a=n),this.aClockwise===!0&&!r&&(a===n?a=-n:a=a-n);let o=this.aStartAngle+t*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xc=class extends mr{constructor(t,e,i,n,a,r){super(t,e,i,i,n,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let s=0,t=0,e=0,i=0;function n(a,r,o,l){s=a,t=o,e=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){n(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,f){let u=(r-a)/c-(o-a)/(c+h)+(o-r)/h,d=(o-r)/h-(l-r)/(h+f)+(l-o)/f;u*=h,d*=h,n(r,o,u,d)},calc:function(a){let r=a*a,o=r*a;return s+t*a+e*r+i*o}}}var aa=new C,ll=new th,cl=new th,hl=new th,vc=class extends Ri{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new C){let i=e,n=this.points,a=n.length,r=(a-(this.closed?0:1))*t,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%a]:(aa.subVectors(n[0],n[1]).add(n[0]),c=aa);let f=n[o%a],u=n[(o+1)%a];if(this.closed||o+2<a?h=n[(o+2)%a]:(aa.subVectors(n[a-1],n[a-2]).add(n[a-1]),h=aa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ll.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,x,g),cl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,x,g),hl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(ll.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),cl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),hl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(ll.calc(l),cl.calc(l),hl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new C().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cu(s,t,e,i,n){let a=(i-t)*.5,r=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+a+r)*l+(-3*e+3*i-2*a-r)*o+a*s+e}function Lx(s,t){let e=1-s;return e*e*t}function Dx(s,t){return 2*(1-s)*s*t}function Ux(s,t){return s*s*t}function or(s,t,e,i){return Lx(s,t)+Dx(s,e)+Ux(s,i)}function Nx(s,t){let e=1-s;return e*e*e*t}function zx(s,t){let e=1-s;return 3*e*e*s*t}function Fx(s,t){return 3*(1-s)*s*s*t}function Bx(s,t){return s*s*s*t}function lr(s,t,e,i,n){return Nx(s,t)+zx(s,e)+Fx(s,i)+Bx(s,n)}var Pa=class extends Ri{constructor(t=new ot,e=new ot,i=new ot,n=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ot){let i=e,n=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(lr(t,n.x,a.x,r.x,o.x),lr(t,n.y,a.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yc=class extends Ri{constructor(t=new C,e=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new C){let i=e,n=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(lr(t,n.x,a.x,r.x,o.x),lr(t,n.y,a.y,r.y,o.y),lr(t,n.z,a.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends Ri{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_c=class extends Ri{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends Ri{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){let i=e,n=this.v0,a=this.v1,r=this.v2;return i.set(or(t,n.x,a.x,r.x),or(t,n.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mc=class extends Ri{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,n=this.v0,a=this.v1,r=this.v2;return i.set(or(t,n.x,a.x,r.x),or(t,n.y,a.y,r.y),or(t,n.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let i=e,n=this.points,a=(n.length-1)*t,r=Math.floor(a),o=a-r,l=n[r===0?r:r-1],c=n[r],h=n[r>n.length-2?n.length-1:r+1],f=n[r>n.length-3?n.length-1:r+2];return i.set(Cu(o,l.x,c.x,h.x,f.x),Cu(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new ot().fromArray(n))}return this}},Iu=Object.freeze({__proto__:null,ArcCurve:xc,CatmullRomCurve3:vc,CubicBezierCurve:Pa,CubicBezierCurve3:yc,EllipseCurve:mr,LineCurve:La,LineCurve3:_c,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Mc,SplineCurve:Ua}),bc=class extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Iu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),a=0;for(;a<n.length;){if(n[a]>=i){let r=n[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,e)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,a=this.curves;n<a.length;n++){let r=a[n],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Iu[n.type]().fromJSON(n))}return this}},Sc=class extends bc{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new La(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let a=new Da(this.currentPoint.clone(),new ot(t,e),new ot(i,n));return this.curves.push(a),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,a,r){let o=new Pa(this.currentPoint.clone(),new ot(t,e),new ot(i,n),new ot(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ua(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,a,r),this}absarc(t,e,i,n,a,r){return this.absellipse(t,e,i,i,n,a,r),this}ellipse(t,e,i,n,a,r,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,a,r,o,l),this}absellipse(t,e,i,n,a,r,o,l){let c=new mr(t,e,i,n,a,r,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wc=class s extends we{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Be(n,0,Math.PI*2);let a=[],r=[],o=[],l=[],c=[],h=1/e,f=new C,u=new ot,d=new C,m=new C,x=new C,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=e;y++){let b=i+y*h*n,v=Math.sin(b),P=Math.cos(b);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*v,f.y=t[E].y,f.z=t[E].x*P,r.push(f.x,f.y,f.z),u.x=y/e,u.y=E/(t.length-1),o.push(u.x,u.y);let R=l[3*E+0]*v,A=l[3*E+1],S=l[3*E+0]*P;c.push(R,A,S)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let v=b+y*t.length,P=v,E=v+t.length,R=v+t.length+1,A=v+1;a.push(P,E,A),a.push(R,A,E)}this.setIndex(a),this.setAttribute("position",new Zt(r,3)),this.setAttribute("uv",new Zt(o,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Na=class s extends wc{constructor(t=1,e=1,i=4,n=8){let a=new Sc;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},za=class s extends we{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let a=[],r=[],o=[],l=[],c=new C,h=new ot;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ee=class s extends we{constructor(t=1,e=1,i=1,n=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),a=Math.floor(a);let h=[],f=[],u=[],d=[],m=0,x=[],g=i/2,p=0;y(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function y(){let v=new C,P=new C,E=0,R=(e-t)/i;for(let A=0;A<=a;A++){let S=[],_=A/a,I=_*(e-t)+t;for(let L=0;L<=n;L++){let N=L/n,G=N*l+o,k=Math.sin(G),V=Math.cos(G);P.x=I*k,P.y=-_*i+g,P.z=I*V,f.push(P.x,P.y,P.z),v.set(k,R,V).normalize(),u.push(v.x,v.y,v.z),d.push(N,1-_),S.push(m++)}x.push(S)}for(let A=0;A<n;A++)for(let S=0;S<a;S++){let _=x[S][A],I=x[S+1][A],L=x[S+1][A+1],N=x[S][A+1];(t>0||S!==0)&&(h.push(_,I,N),E+=3),(e>0||S!==a-1)&&(h.push(I,L,N),E+=3)}c.addGroup(p,E,0),p+=E}function b(v){let P=m,E=new ot,R=new C,A=0,S=v===!0?t:e,_=v===!0?1:-1;for(let L=1;L<=n;L++)f.push(0,g*_,0),u.push(0,_,0),d.push(.5,.5),m++;let I=m;for(let L=0;L<=n;L++){let G=L/n*l+o,k=Math.cos(G),V=Math.sin(G);R.x=S*V,R.y=g*_,R.z=S*k,f.push(R.x,R.y,R.z),u.push(0,_,0),E.x=k*.5+.5,E.y=V*.5*_+.5,d.push(E.x,E.y),m++}for(let L=0;L<n;L++){let N=P+L,G=I+L;v===!0?h.push(G,G+1,N):h.push(G+1,G,N),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ci=class s extends Ee{constructor(t=1,e=1,i=32,n=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,i,n,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gr=class s extends we{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let a=[],r=[];o(n),c(i),h(),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(a.slice(),3)),this.setAttribute("uv",new Zt(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new C,v=new C,P=new C;for(let E=0;E<e.length;E+=3)d(e[E+0],b),d(e[E+1],v),d(e[E+2],P),l(b,v,P,y)}function l(y,b,v,P){let E=P+1,R=[];for(let A=0;A<=E;A++){R[A]=[];let S=y.clone().lerp(v,A/E),_=b.clone().lerp(v,A/E),I=E-A;for(let L=0;L<=I;L++)L===0&&A===E?R[A][L]=S:R[A][L]=S.clone().lerp(_,L/I)}for(let A=0;A<E;A++)for(let S=0;S<2*(E-A)-1;S++){let _=Math.floor(S/2);S%2===0?(u(R[A][_+1]),u(R[A+1][_]),u(R[A][_])):(u(R[A][_+1]),u(R[A+1][_+1]),u(R[A+1][_]))}}function c(y){let b=new C;for(let v=0;v<a.length;v+=3)b.x=a[v+0],b.y=a[v+1],b.z=a[v+2],b.normalize().multiplyScalar(y),a[v+0]=b.x,a[v+1]=b.y,a[v+2]=b.z}function h(){let y=new C;for(let b=0;b<a.length;b+=3){y.x=a[b+0],y.y=a[b+1],y.z=a[b+2];let v=g(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;r.push(v,1-P)}m(),f()}function f(){for(let y=0;y<r.length;y+=6){let b=r[y+0],v=r[y+2],P=r[y+4],E=Math.max(b,v,P),R=Math.min(b,v,P);E>.9&&R<.1&&(b<.2&&(r[y+0]+=1),v<.2&&(r[y+2]+=1),P<.2&&(r[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function d(y,b){let v=y*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function m(){let y=new C,b=new C,v=new C,P=new C,E=new ot,R=new ot,A=new ot;for(let S=0,_=0;S<a.length;S+=9,_+=6){y.set(a[S+0],a[S+1],a[S+2]),b.set(a[S+3],a[S+4],a[S+5]),v.set(a[S+6],a[S+7],a[S+8]),E.set(r[_+0],r[_+1]),R.set(r[_+2],r[_+3]),A.set(r[_+4],r[_+5]),P.copy(y).add(b).add(v).divideScalar(3);let I=g(P);x(E,_+0,y,I),x(R,_+2,b,I),x(A,_+4,v,I)}}function x(y,b,v,P){P<0&&y.x===1&&(r[b]=y.x-1),v.x===0&&v.z===0&&(r[b]=P/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Fa=class s extends gr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Fe=class s extends gr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ba=class s extends gr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Oa=class s extends we{constructor(t=.5,e=1,i=32,n=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/n,d=new C,m=new ot;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){let p=a+g/i*r;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let x=0;x<n;x++){let g=x*(i+1);for(let p=0;p<i;p++){let y=p+g,b=y,v=y+i+1,P=y+i+2,E=y+1;o.push(b,v,E),o.push(v,P,E)}}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ii=class s extends we{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,h=[],f=new C,u=new C,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let y=[],b=p/i,v=0;p===0&&r===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){let E=P/e;f.x=-t*Math.cos(n+E*a)*Math.sin(r+b*o),f.y=t*Math.cos(r+b*o),f.z=t*Math.sin(n+E*a)*Math.sin(r+b*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(E+v,1-b),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let b=h[p][y+1],v=h[p][y],P=h[p+1][y],E=h[p+1][y+1];(p!==0||r>0)&&d.push(b,v,E),(p!==i-1||l<Math.PI)&&d.push(v,P,E)}this.setIndex(d),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xr=class s extends we{constructor(t=1,e=.4,i=12,n=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:a},i=Math.floor(i),n=Math.floor(n);let r=[],o=[],l=[],c=[],h=new C,f=new C,u=new C;for(let d=0;d<=i;d++)for(let m=0;m<=n;m++){let x=m/n*a,g=d/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/n),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=n;m++){let x=(n+1)*d+m-1,g=(n+1)*(d-1)+m-1,p=(n+1)*(d-1)+m,y=(n+1)*d+m;r.push(x,g,y),r.push(g,p,y)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ka=class extends _e{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Ce=class extends xn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zu,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function oa(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ox(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ds=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],a=e[i-1];i:{t:{let r;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<a)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=n,n=e[++i],t<n)break t}r=e.length;break e}if(!(t>=a)){let o=e[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=a,a=e[--i-1],t>=a)break t}r=i,i=0;break e}break i}for(;i<r;){let o=i+r>>>1;t<e[o]?r=o:i=o+1}if(n=e[i],a=e[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,n)}return this.interpolate_(i,a,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,a=t*n;for(let r=0;r!==n;++r)e[r]=i[a+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ec=class extends Ds{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(t,e,i){let n=this.parameterPositions,a=t-2,r=t+1,o=n[a],l=n[r];if(o===void 0)switch(this.getSettings_().endingStart){case Rh:a=t,o=2*e-i;break;case Ch:a=n.length-2,o=e+n[a]-n[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:r=t,l=2*i-e;break;case Ch:r=1,l=i+n[1]-n[0];break;default:r=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(t,e,i,n){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(n-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,y=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,b=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let P=0;P!==o;++P)a[P]=p*r[h+P]+y*r[c+P]+b*r[l+P]+v*r[f+P];return a}},Tc=class extends Ds{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),f=1-h;for(let u=0;u!==o;++u)a[u]=r[c+u]*f+r[l+u]*h;return a}},Ac=class extends Ds{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Hi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oa(e,this.TimeBufferType),this.values=oa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:oa(t.times,Array),values:oa(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ec(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case da:e=this.InterpolantFactoryMethodDiscrete;break;case Kl:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return Kl;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,a=0,r=n-1;for(;a!==n&&i[a]<t;)++a;for(;r!==-1&&i[r]>e;)--r;if(++r,a!==0||r!==n){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(n!==void 0&&Ox(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Lo,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let x=e[f+m];if(x!==e[u+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let f=o*i,u=r*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)e[l+c]=e[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=Kl;var ts=class extends Hi{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=da;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Hi{};Rc.prototype.ValueTypeName="color";var Cc=class extends Hi{};Cc.prototype.ValueTypeName="number";var Ic=class extends Ds{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)ii.slerpFlat(a,0,r,c-o,r,c,l);return a}},Ha=class extends Hi{InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Hi{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=da;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends Hi{};Pc.prototype.ValueTypeName="vector";var Lc=class{constructor(t,e,i){let n=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,a===!1&&n.onStart!==void 0&&n.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,o),r===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},kx=new Lc,Dc=class{constructor(t){this.manager=t!==void 0?t:kx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,a){i.load(t,n,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Va=class extends Us{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ul=new $t,Pu=new C,Lu=new C,vr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Pu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pu),Lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lu),e.updateMatrixWorld(),ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ul),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Uc=class extends vr{constructor(){super(new Oe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=ma*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,a=t.distance||e.far;(i!==e.fov||n!==e.aspect||a!==e.far)&&(e.fov=i,e.aspect=n,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ga=class extends Us{constructor(t,e,i=0,n=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=i,this.angle=n,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Uc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Du=new $t,nr=new C,fl=new C,Nc=class extends vr{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,a=t.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),nr.setFromMatrixPosition(t.matrixWorld),i.position.copy(nr),fl.copy(i.position),fl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(fl),i.updateMatrixWorld(),n.makeTranslation(-nr.x,-nr.y,-nr.z),Du.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du)}},Wa=class extends Us{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Nc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},zc=class extends vr{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xa=class extends Us{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new zc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var qa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Uu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Uu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Uu(){return performance.now()}var eh="\\[\\]\\.:\\/",Hx=new RegExp("["+eh+"]","g"),ih="[^"+eh+"]",Vx="[^"+eh.replace("\\.","")+"]",Gx=/((?:WC+[\/:])*)/.source.replace("WC",ih),Wx=/(WCOD+)?/.source.replace("WCOD",Vx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),$x=new RegExp("^"+Gx+Wx+Xx+qx+"$"),Yx=["material","materials","bones","map"],Fc=class{constructor(t,e,i){let n=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=i.length;n!==a;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hx,"")}static parseTrackName(t){let e=$x.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=i.nodeName.substring(n+1);Yx.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,a=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[n];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Fc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yv=new Float32Array(1);var Nu=new $t,$a=class{constructor(t,e,i=0,n=1/0){this.ray=new Is(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nu),this}intersectObject(t,e=!0,i=[]){return Bc(t,this,i,e),i.sort(zu),i}intersectObjects(t,e=!0,i=[]){for(let n=0,a=t.length;n<a;n++)Bc(t[n],this,i,e);return i.sort(zu),i}};function zu(s,t){return s.distance-t.distance}function Bc(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let a=s.children;for(let r=0,o=a.length;r<o;r++)Bc(a[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);var Ka={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var _i=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Zx=new Ls(-1,1,1,-1,0,1),nh=class extends we{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},Jx=new nh,zn=class{constructor(t){this._mesh=new Xt(Jx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Zx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Fs=class extends _i{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof _e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Nn.clone(t.uniforms),this.material=new _e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new zn(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Sr=class extends _i{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}},ja=class extends _i{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Qa=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ot);this._width=i.width,this._height=i.height,e=new He(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fs(Ka),this.copyPass.material.blending=Ji,this.clock=new qa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,a=this.passes.length;n<a;n++){let r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Sr!==void 0&&(r instanceof Sr?i=!0:r instanceof ja&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var to=class extends _i{constructor(t,e,i=null,n=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ct}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=n}};var af={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ct(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Bs=class s extends _i{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new ct(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new He(a,r,{type:yi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new He(a,r,{type:yi});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new He(a,r,{type:yi});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}let o=af;this.highPassUniforms=Nn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _e({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ot(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ka;this.copyUniforms=Nn.clone(h.uniforms),this.blendMaterial=new _e({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ke,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ct,this.oldClearAlpha=1,this.basic=new ye,this.fsQuad=new zn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,n),this.renderTargetsVertical[a].setSize(i,n),this.separableBlurMaterials[a].uniforms.invSize.value=new ot(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new _e({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new _e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Bs.BlurDirectionX=new ot(1,0);Bs.BlurDirectionY=new ot(0,1);var of={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var eo=class extends _i{constructor(){super();let t=of;this.uniforms=Nn.clone(t.uniforms),this.material=new ka({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new zn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Yt.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Gc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===yr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ct=Math.PI*2,Je=(s,t,e)=>s<t?t:s>e?e:s,is=(s,t,e)=>s+(t-s)*e,O=(s=0,t=1)=>s+Math.random()*(t-s),io=(s,t)=>Math.floor(s+Math.random()*(t-s+1));var yn=(s,t,e)=>{let i=Je((e-s)/(t-s),0,1);return i*i*(3-2*i)};function _n(s,t){let e=(t-s)%Ct;return e>Math.PI&&(e-=Ct),e<-Math.PI&&(e+=Ct),e}var ce=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-e*i)),Os=(s,t,e,i)=>s+_n(s,t)*(1-Math.exp(-e*i));function no(s){let t=s>>>0;return function(){t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function hf(s){let t=no(s),e=new Uint8Array(512),i=new Uint8Array(256);for(let l=0;l<256;l++)i[l]=l;for(let l=255;l>0;l--){let c=Math.floor(t()*(l+1)),h=i[l];i[l]=i[c],i[c]=h}for(let l=0;l<512;l++)e[l]=i[l&255];let n=new Float32Array(256);for(let l=0;l<256;l++)n[l]=t()*2-1;let a=(l,c)=>n[e[e[l&255]+c&255]];function r(l,c){let h=Math.floor(l),f=Math.floor(c),u=l-h,d=c-f,m=u*u*(3-2*u),x=d*d*(3-2*d),g=a(h,f),p=a(h+1,f),y=a(h,f+1),b=a(h+1,f+1);return g+(p-g)*m+(y-g)*x+(g-p-y+b)*m*x}function o(l,c,h=4){let f=0,u=.5,d=1;for(let m=0;m<h;m++)f+=u*r(l*d,c*d),d*=2.03,u*=.5;return f}return{n2:r,fbm:o}}var so=(()=>{try{return window.matchMedia&&matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)}catch{return!1}})();function wr(){let s=new Date,t=String(s.getMonth()+1).padStart(2,"0"),e=String(s.getDate()).padStart(2,"0");return`${s.getFullYear()}-${t}-${e}`}function uf(s,t){if(!s||!t)return 99;let e=s.split("-").map(Number),i=t.split("-").map(Number),n=new Date(e[0],e[1]-1,e[2]),a=new Date(i[0],i[1]-1,i[2]);return Math.round((a-n)/864e5)}function sh(s){return s=Math.floor(s),Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}function Mi(s){return Math.floor(s).toLocaleString("en-US")}var lf="ironhowl_save_v1",cf=()=>({coins:0,best:{score:0,wave:0},perm:{armor:0,damage:0,engine:0,magnet:0,fortune:0,reload:0},skin:"ranger",skins:["ranger"],biomeBest:{forest:0,snow:0,desert:0,volcano:0,night:0},levels:{},lastBiome:"forest",daily:{last:"",streak:0},missions:{day:"",list:[]},stats:{kills:0,runs:0,bosses:0,stars:0},settings:{quality:"auto",sfx:.8,music:.45,shake:!0},tutorial:!1}),ro={data:cf(),load(){let s=null;try{s=JSON.parse(localStorage.getItem(lf)||"null")}catch{s=null}let t=cf();if(s&&typeof s=="object"){for(let e in t)if(s[e]===void 0)s[e]=t[e];else if(t[e]&&typeof t[e]=="object"&&!Array.isArray(t[e]))for(let i in t[e])s[e][i]===void 0&&(s[e][i]=t[e][i]);this.data=s}else this.data=t;return this.data},save(){try{localStorage.setItem(lf,JSON.stringify(this.data))}catch{}}};var ao=class{constructor(){this.ctx=null,this.sfxVol=.8,this.musicVol=.45,this.last={},this.musicTimer=null,this.step=0,this.nextT=0,this.intensity=0,this.muted=!1}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{let r=window.AudioContext||window.webkitAudioContext;if(!r)return;this.ctx=new r}catch{this.ctx=null;return}let t=this.ctx;this.master=t.createGain(),this.master.gain.value=1;let e=t.createDynamicsCompressor();e.threshold.value=-12,e.ratio.value=5,e.attack.value=.003,e.release.value=.2,this.master.connect(e),e.connect(t.destination),this.sfx=t.createGain(),this.sfx.gain.value=this.sfxVol,this.sfx.connect(this.master),this.mus=t.createGain(),this.mus.gain.value=this.musicVol*.32,this.mus.connect(this.master);let i=Math.floor(t.sampleRate*1.6),n=t.createBuffer(1,i,t.sampleRate),a=n.getChannelData(0);for(let r=0;r<i;r++)a[r]=Math.random()*2-1;this.noiseBuf=n}setVolumes(t,e){this.sfxVol=t,this.musicVol=e,this.ctx&&(this.sfx.gain.value=t,this.mus.gain.value=e*.32)}setMuted(t){this.muted=t,this.ctx&&(this.master.gain.value=t?0:1)}env(t,e,i,n,a){n=Math.max(n,2e-4),t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(n,e+i),t.gain.exponentialRampToValueAtTime(1e-4,e+i+a)}noise(t,e,i,n,a,r,o,l){let c=this.ctx,h=c.createBufferSource();h.buffer=this.noiseBuf;let f=c.createBiquadFilter();f.type=i,f.frequency.setValueAtTime(n,t),f.frequency.exponentialRampToValueAtTime(Math.max(a,20),t+e),f.Q.value=r;let u=c.createGain();this.env(u,t,.004,o,e),h.connect(f),f.connect(u),u.connect(l),h.start(t,Math.random()*.4),h.stop(t+e+.05)}tone(t,e,i,n,a,r,o,l=.004){let c=this.ctx,h=c.createOscillator();h.type=i,h.frequency.setValueAtTime(n,t),a!==n&&h.frequency.exponentialRampToValueAtTime(Math.max(a,20),t+l+e);let f=c.createGain();this.env(f,t,l,r,e),h.connect(f),f.connect(o),h.start(t),h.stop(t+l+e+.05)}play(t,e=1,i=1){if(!this.ctx||this.sfxVol<=0||this.ctx.state!=="running")return;let n=this.ctx.currentTime,a={shoot:.05,hit:.035,pickup:.03,boom:.06,coin:.04,zap:.08,missile:.07,flame:.12,tree:.08,metal:.08,laser:.06}[t]||.02;if(this.last[t]&&n-this.last[t]<a)return;this.last[t]=n;let r=this.sfx,o=n+.004,l=e,c=i;switch(t){case"shoot":this.noise(o,.22,"lowpass",2600,260,.8,.55*l,r),this.tone(o,.2,"sine",160*c,42*c,.75*l,r),this.tone(o,.06,"square",420*c,120*c,.12*l,r);break;case"smallshot":this.noise(o,.08,"bandpass",3200,900,1.5,.25*l,r),this.tone(o,.06,"square",900*c,300*c,.06*l,r);break;case"boom":this.noise(o,.85,"lowpass",1800,70,.6,.95*l,r),this.tone(o,.6,"sine",95*c,28,.9*l,r);break;case"bigboom":this.noise(o,1.6,"lowpass",2400,50,.5,1*l,r),this.tone(o,1.1,"sine",72,22,1*l,r),this.noise(o+.05,.4,"highpass",3e3,800,.7,.3*l,r);break;case"hit":this.noise(o,.06,"bandpass",3200,1400,2,.28*l,r),this.tone(o,.05,"square",760*c,330*c,.07*l,r);break;case"metal":this.tone(o,.2,"square",190,80,.25*l,r),this.noise(o,.18,"bandpass",1800,600,3,.4*l,r);break;case"pickup":this.tone(o,.07,"sine",880*c,1400*c,.16*l,r);break;case"coin":this.tone(o,.05,"square",1320,1320,.08*l,r),this.tone(o+.06,.09,"square",1760,1760,.08*l,r);break;case"levelup":[523,659,784,1047,1319].forEach((h,f)=>this.tone(o+f*.065,.22,"triangle",h,h,.24*l,r));break;case"pick":[784,1175].forEach((h,f)=>this.tone(o+f*.07,.25,"triangle",h,h*1.01,.22*l,r)),this.noise(o,.5,"highpass",4e3,9e3,.5,.08*l,r);break;case"zap":this.noise(o,.2,"bandpass",4200,1300,4,.35*l,r),this.tone(o,.14,"sawtooth",1400,260,.08*l,r);break;case"laser":this.tone(o,.12,"sawtooth",1600*c,500*c,.06*l,r);break;case"missile":this.noise(o,.4,"bandpass",600,2600,1.3,.28*l,r);break;case"click":this.tone(o,.04,"sine",620,940,.15*l,r);break;case"hurt":this.tone(o,.16,"square",220,90,.18*l,r),this.noise(o,.12,"lowpass",1200,300,1,.3*l,r);break;case"tree":this.noise(o,.35,"lowpass",1100,200,.8,.28*l,r),this.tone(o,.25,"triangle",140,60,.18*l,r);break;case"alarm":for(let h=0;h<4;h++)this.tone(o+h*.42,.18,"square",440,440,.12*l,r),this.tone(o+h*.42+.2,.18,"square",330,330,.12*l,r);break;case"wave":[392,523,659].forEach((h,f)=>this.tone(o+f*.1,.4,"triangle",h,h,.2*l,r));break;case"power":[440,554,659,880,1109].forEach((h,f)=>this.tone(o+f*.05,.2,"sine",h,h,.2*l,r));break;case"jet":this.noise(o,2.2,"bandpass",260,1900,.9,.42*l,r);break;case"combo":this.tone(o,.12,"triangle",660*c,990*c,.14*l,r);break;case"buy":[660,880,1320].forEach((h,f)=>this.tone(o+f*.06,.12,"square",h,h,.08*l,r));break;case"deny":this.tone(o,.18,"square",180,140,.12*l,r);break;case"flame":this.noise(o,.16,"bandpass",500,900,.8,.22*l,r);break;case"mine":this.tone(o,.04,"sine",1800,1800,.07*l,r);break;default:break}}startMusic(t=0){this.intensity=t,!(!this.ctx||this.musicTimer)&&(this.nextT=this.ctx.currentTime+.1,this.step=0,this.musicTimer=setInterval(()=>this.sched(),25))}stopMusic(){this.musicTimer&&(clearInterval(this.musicTimer),this.musicTimer=null)}sched(){let t=this.ctx;if(!t||t.state!=="running")return;let e=60/124/4;for(;this.nextT<t.currentTime+.12;)this.note(this.step,this.nextT),this.nextT+=e,this.step=(this.step+1)%64}note(t,e){if(this.musicVol<=0)return;let i=this.mus,n=this.intensity,a=t%16,r=Math.floor(t/16),l=[55,43.65,65.41,49][r];if((n>0||r%2===1)&&(a===0||a===8||n>1&&a===10)&&this.tone(e,.22,"sine",150,42,.9,i),n>0&&(a===4||a===12)&&(this.noise(e,.16,"bandpass",1900,1200,.8,.45,i),this.tone(e,.08,"triangle",220,140,.2,i)),a%2===0&&this.noise(e,.035,"highpass",7500,7e3,.7,n>0?.13:.07,i),n>1&&a%2===1&&this.noise(e,.025,"highpass",9e3,9e3,.7,.06,i),[0,3,6,8,11,14].includes(a)){let c=a===14?l*1.5:a===11?l*2:l,h=this.ctx.createOscillator();h.type="sawtooth",h.frequency.value=c;let f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(n>0?1100:700,e),f.frequency.exponentialRampToValueAtTime(180,e+.18),f.Q.value=6;let u=this.ctx.createGain();this.env(u,e,.005,.32,.18),h.connect(f),f.connect(u),u.connect(i),h.start(e),h.stop(e+.25)}n>0&&a===0&&r%2===0&&[l*4,l*4.76,l*6,l*5.34].forEach((h,f)=>this.tone(e+f*.24,.2,"square",h,h,.045,i))}};var ff=`attribute float aSize; attribute float aAlpha; attribute vec3 aColor; uniform float uScale;
varying vec3 vColor; varying float vAlpha;
void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uScale / max(0.5, -mv.z); vColor = aColor; vAlpha = aAlpha; }`,df=`varying vec3 vColor; varying float vAlpha;
void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c) * 2.0; if (d > 1.0) discard;
  float a = pow(1.0 - d, 1.7); gl_FragColor = vec4(vColor * a * vAlpha, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Kx=`uniform sampler2D map; varying vec3 vColor; varying float vAlpha;
void main(){ vec4 t = texture2D(map, gl_PointCoord); float a = t.a * vAlpha; if (a < 0.01) discard;
  gl_FragColor = vec4(vColor * (0.75 + 0.35 * t.r), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,jx=`varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix * mv; }`,Qx=`uniform float uK; uniform float uSeed; varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ float f = clamp(dot(vN, vV), 0.0, 1.0);
  float n = sin(vP.x * 6.0 + uSeed) * sin(vP.y * 7.0 + uSeed * 1.7) * sin(vP.z * 6.5 + uSeed * 0.6) * 0.5 + 0.5;
  float heat = clamp(1.15 - uK * 1.4 + (n - 0.5) * 0.5 + f * 0.35, 0.0, 1.0);
  vec3 col = mix(vec3(1.6, 0.25, 0.04), vec3(6.5, 4.2, 1.6), heat);
  float a = (1.0 - uK) * pow(f, 0.6) * (0.55 + 0.45 * n);
  gl_FragColor = vec4(col * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function tv(){let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d");for(let i=0;i<9;i++){let n=20+Math.random()*24,a=20+Math.random()*24,r=10+Math.random()*14,o=t.createRadialGradient(n,a,0,n,a,r);o.addColorStop(0,"rgba(255,255,255,0.55)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.beginPath(),t.arc(n,a,r,0,Ct),t.fill()}return new vn(s)}function ev(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(10,8,6,0.95)"),e.addColorStop(.55,"rgba(25,18,12,0.7)"),e.addColorStop(1,"rgba(30,22,14,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);for(let n=0;n<14;n++){let a=Math.random()*Ct,r=30+Math.random()*30;t.strokeStyle="rgba(15,10,6,0.5)",t.lineWidth=2+Math.random()*4,t.beginPath(),t.moveTo(64,64),t.lineTo(64+Math.cos(a)*r,64+Math.sin(a)*r),t.stroke()}let i=new vn(s);return i.colorSpace=Ye,i}var oo=class{constructor(t,e,i,n){this.max=t,this.i=0,this.additive=e;let a=new we;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),a.setAttribute("position",new le(this.pos,3).setUsage(_r)),a.setAttribute("aColor",new le(this.col,3).setUsage(_r)),a.setAttribute("aSize",new le(this.size,1).setUsage(_r)),a.setAttribute("aAlpha",new le(this.alpha,1).setUsage(_r)),this.geo=a,this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.drag=new Float32Array(t),this.grav=new Float32Array(t),this.a0=new Float32Array(t),this.alive=0;let r={uScale:{value:500}};n&&(r.map={value:n}),this.mat=new _e({uniforms:r,vertexShader:ff,fragmentShader:e?df:Kx,transparent:!0,depthWrite:!1,blending:e?ke:fn}),this.points=new pr(a,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=e?12:11,i.add(this.points)}emit(t,e,i,n,a,r,o,l,c,h,f,u,d=1,m=0,x=0){let g=this.i;this.i=(g+1)%this.max;let p=g*3;this.life[g]<=0&&this.alive++,this.pos[p]=t,this.pos[p+1]=e,this.pos[p+2]=i,this.vel[p]=n,this.vel[p+1]=a,this.vel[p+2]=r,this.col[p]=h,this.col[p+1]=f,this.col[p+2]=u,this.life[g]=o,this.maxLife[g]=o,this.s0[g]=l,this.s1[g]=c,this.drag[g]=m,this.grav[g]=x,this.a0[g]=d,this.size[g]=l,this.alpha[g]=this.additive?d:0}update(t){if(this.alive<=0)return;let{pos:e,vel:i,life:n,maxLife:a,size:r,alpha:o,s0:l,s1:c,drag:h,grav:f,a0:u}=this,d=0;for(let x=0;x<this.max;x++){if(n[x]<=0)continue;if(n[x]-=t,n[x]<=0){r[x]=0,o[x]=0;continue}d++;let g=x*3,p=1-n[x]/a[x],y=Math.max(0,1-h[x]*t);i[g]*=y,i[g+1]=i[g+1]*y-f[x]*t,i[g+2]*=y,e[g]+=i[g]*t,e[g+1]+=i[g+1]*t,e[g+2]+=i[g+2]*t,r[x]=l[x]+(c[x]-l[x])*p,o[x]=this.additive?u[x]*Math.pow(1-p,1.4):u[x]*Math.min(1,p*7)*(1-p)}this.alive=d;let m=this.geo.attributes;m.position.needsUpdate=!0,m.aColor.needsUpdate=!0,m.aSize.needsUpdate=!0,m.aAlpha.needsUpdate=!0}},lo=class{constructor(t,e,i,n){this.scene=t,this.camera=e,this.tier=i,this.height=n||(()=>0),this.group=new bt,t.add(this.group);let a=i==="high"?1:i==="medium"?.75:.5;this.q=a,this.add=new oo(Math.floor(2600*a),!0,this.group),this.smoke=new oo(Math.floor(1500*a),!1,this.group,tv()),this.trauma=0,this.shakeOn=!0,this.debrisMax=260,this.debris=new Ge(new ni(.36,.36,.36),new Ce({color:16777215,flatShading:!0,roughness:.7,metalness:.3}),this.debrisMax),this.debris.frustumCulled=!1,this.debris.castShadow=i==="high",this.dState=[],this.di=0;let r=new $t().makeScale(0,0,0);for(let u=0;u<this.debrisMax;u++)this.debris.setMatrixAt(u,r),this.debris.setColorAt(u,new ct(3355443)),this.dState.push({life:0});this.group.add(this.debris),this.rings=[];let o=new Oa(.82,1,48).rotateX(-Math.PI/2);for(let u=0;u<16;u++){let d=new Xt(o,new ye({color:16777215,transparent:!0,blending:ke,depthWrite:!1,side:ci}));d.visible=!1,d.renderOrder=8,this.group.add(d),this.rings.push({m:d,life:0})}this.tele=[];let l=new za(1,40).rotateX(-Math.PI/2);for(let u=0;u<14;u++){let d=new bt,m=new Xt(l,new ye({color:new ct(1.4,.12,.1),transparent:!0,opacity:.22,depthWrite:!1,blending:ke})),x=new Xt(l,new ye({color:new ct(2.2,.3,.15),transparent:!0,opacity:.35,depthWrite:!1,blending:ke})),g=new Xt(o,new ye({color:new ct(3,.4,.3),transparent:!0,opacity:.9,depthWrite:!1,blending:ke,side:ci}));d.add(m,x,g),d.visible=!1,d.renderOrder=7,this.group.add(d),this.tele.push({g:d,fill:x,edge:g,life:0,max:1})}this.scorches=[],this.si=0;let c=ev(),h=new vi(1,1).rotateX(-Math.PI/2);for(let u=0;u<36;u++){let d=new Xt(h,new ye({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,opacity:.9}));d.visible=!1,d.renderOrder=2,this.group.add(d),this.scorches.push({m:d,life:0})}this.trackMax=i==="low"?200:520,this.tracks=new Ge(new vi(.62,.42).rotateX(-Math.PI/2),new ye({color:1708554,transparent:!0,opacity:.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.trackMax),this.tracks.frustumCulled=!1,this.tracks.renderOrder=1,this.tState=[],this.ti=0;for(let u=0;u<this.trackMax;u++)this.tracks.setMatrixAt(u,r),this.tState.push({life:0,x:0,y:0,z:0,a:0});this.group.add(this.tracks),this.lights=[];let f=i==="high"?3:i==="medium"?2:0;for(let u=0;u<f;u++){let d=new Wa(16755285,0,26,1.6);this.group.add(d),this.lights.push({l:d,life:0,max:1,I:0})}this.li=0,this.bolts=[];for(let u=0;u<12;u++){let d=new we;d.setAttribute("position",new le(new Float32Array(14*3),3));let m=new Ia(d,new dr({color:new ct(1.6,3.2,4.5),transparent:!0,blending:ke,depthWrite:!1}));m.frustumCulled=!1,m.visible=!1,this.group.add(m),this.bolts.push({l:m,life:0})}if(this.bi=0,this.fballs=[],i!=="low"){let u=new Fe(1,2),d=new _e({uniforms:{uK:{value:0},uSeed:{value:0}},vertexShader:jx,fragmentShader:Qx,transparent:!0,depthWrite:!1,blending:ke});for(let m=0;m<10;m++){let x=new Xt(u,d.clone());x.visible=!1,x.renderOrder=13,x.frustumCulled=!1,this.group.add(x),this.fballs.push({m:x,life:0,max:1,r:1})}}this.fbi=0,this.amb=null,this.numLayer=document.getElementById("nums"),this.nums=[];for(let u=0;u<40;u++){let d=document.createElement("span");d.style.opacity="0",this.numLayer.appendChild(d),this.nums.push({el:d,life:0,x:0,y:0,z:0,vy:0,big:1})}this.ni=0,this._v=new C,this._m=new $t,this._q=new ii,this._e=new Ve,this._s=new C,this._p=new C,this._c=new ct}setViewport(t,e){let i=t/(2*Math.tan(e*Math.PI/360));this.add.mat.uniforms.uScale.value=i,this.smoke.mat.uniforms.uScale.value=i}setAmbient(t){this.amb&&(this.group.remove(this.amb.points),this.amb.geo.dispose(),this.amb.mat.dispose(),this.amb=null);let e=t==="embers"||t==="fireflies",i=Math.floor((t==="fireflies"?140:260)*this.q),n=new we,a=new Float32Array(i*3),r=new Float32Array(i*3),o=new Float32Array(i),l=new Float32Array(i),c=t==="leaves"?[[1,.45,.12],[1,.25,.1],[1,.75,.2]]:t==="snow"?[[1,1,1]]:t==="embers"?[[4.5,1.3,.2],[5.5,2.2,.35]]:t==="fireflies"?[[2.4,3.4,.8],[1.4,3.2,1.8]]:[[.95,.8,.6]],h=[];for(let m=0;m<i;m++){a[m*3]=O(-35,35),a[m*3+1]=t==="fireflies"?O(.6,4):O(0,26),a[m*3+2]=O(-35,35);let x=c[m%c.length];r[m*3]=x[0],r[m*3+1]=x[1],r[m*3+2]=x[2],o[m]=t==="snow"?O(.18,.32):t==="leaves"?O(.25,.42):t==="embers"?O(.12,.24):t==="fireflies"?O(.2,.34):O(.08,.16),l[m]=t==="dust"?.5:.95,h.push(Math.random()*10)}n.setAttribute("position",new le(a,3)),n.setAttribute("aColor",new le(r,3)),n.setAttribute("aSize",new le(o,1)),n.setAttribute("aAlpha",new le(l,1));let f=e?df:`varying vec3 vColor; varying float vAlpha; void main(){ vec2 c = gl_PointCoord-0.5; float d = length(c)*2.0; if(d>1.0) discard; gl_FragColor = vec4(vColor, vAlpha*smoothstep(1.0,0.5,d));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,u=new _e({uniforms:{uScale:this.add.mat.uniforms.uScale},vertexShader:ff,fragmentShader:f,transparent:!0,depthWrite:!1,blending:e?ke:fn}),d=new pr(n,u);d.frustumCulled=!1,this.group.add(d),this.amb={kind:t,points:d,geo:n,mat:u,pos:a,alpha:l,n:i,seed:h}}fireball(t,e,i,n,a){if(!this.fballs.length)return;let r=this.fballs[this.fbi];this.fbi=(this.fbi+1)%this.fballs.length,r.life=a,r.max=a,r.r=n,r.m.visible=!0,r.m.position.set(t,e,i),r.m.rotation.set(O(0,6),O(0,6),0),r.m.material.uniforms.uSeed.value=O(0,100),r.m.material.uniforms.uK.value=0,r.m.scale.setScalar(n*.3)}flame(t,e,i,n,a,r=10){for(let o=0;o<3*this.q+1;o++){let l=O(-.18,.18),c=O(11,16);this.add.emit(t,e,i,(n+a*l)*c,O(-.4,1.6),(a-n*l)*c,r/c*O(.7,1),O(.5,.9),O(2.2,3.4),4.5,O(1.1,2),.25,1,.8,-1.5)}Math.random()<.35&&this.smoke.emit(t+n*r*.8,e+1,i+a*r*.8,n*2,2,a*2,1.2,1,3.5,.15,.13,.12,.5,.5,-.5)}spark(t,e,i,n,a,r,o,l=14,c=.6,h=.28){for(let f=0;f<n*this.q;f++){let u=Math.random()*Ct,d=Math.random()*1.2,m=l*(.4+Math.random()*.8);this.add.emit(t,e,i,Math.cos(u)*Math.cos(d)*m,Math.sin(d)*m+2,Math.sin(u)*Math.cos(d)*m,c*(.5+Math.random()*.7),h,h*.3,a,r,o,1,1.2,16)}}explosion(t,e,i,n=1,a="fire"){let r=this.q,o=a==="plasma"?[[1.2,3,5],[.6,2,4],[3,4,5]]:a==="toxic"?[[2.5,4.5,.8],[1.2,3,.4],[4,5,2]]:[[5,2.6,.8],[4.2,1.3,.25],[6,5,3]];this.add.emit(t,e+.5,i,0,0,0,.16,9*n,14*n,o[2][0],o[2][1],o[2][2],1),a==="fire"&&n>=.6&&this.fireball(t,e+.5*n,i,2.3*n,.38+.08*n);for(let l=0;l<18*n*r+4;l++){let c=Math.random()*Ct,h=Math.random()*1.3,f=O(3,9)*n,u=o[l%2];this.add.emit(t+O(-.4,.4)*n,e+O(0,.8)*n,i+O(-.4,.4)*n,Math.cos(c)*Math.cos(h)*f,Math.sin(h)*f*.9+1.5,Math.sin(c)*Math.cos(h)*f,O(.3,.6),O(2.4,3.6)*n,.6*n,u[0],u[1],u[2],1,3.5,-2)}for(let l=0;l<12*n*r+3;l++){let c=Math.random()*Ct,h=O(1.2,4)*n,f=O(.12,.26);this.smoke.emit(t+O(-1,1)*n,e+O(.3,1.5)*n,i+O(-1,1)*n,Math.cos(c)*h,O(2,5)*n,Math.sin(c)*h,O(1.4,2.6),O(2,3)*n,O(5,7.5)*n,f,f*.92,f*.85,.75,1.4,-.6)}this.spark(t,e+.6,i,20*n,5,3,1,18*Math.sqrt(n),.8),this.debrisBurst(t,e+.6,i,Math.floor(6*n),2762274,9*Math.sqrt(n)),this.ring(t,i,7*n,16760944,.45),n>.6&&this.scorch(t,i,4*n),this.flash(t,e+2,i,a==="plasma"?6737151:16752704,9*n,.35)}muzzle(t,e,i,n,a,r=1){this.add.emit(t,e,i,n*4,0,a*4,.07,2.8*r,1.2*r,6,4.5,2,1);for(let o=0;o<8*r;o++){let l=O(8,20),c=O(-.35,.35),h=n*l+a*c*l*.4,f=a*l-n*c*l*.4;this.add.emit(t,e,i,h,O(-.5,1.5),f,O(.06,.14),O(.9,1.6)*r,.2,5,2.6,.7,1,6,0)}for(let o=0;o<5*r*this.q+1;o++){let l=O(2,6);this.smoke.emit(t+n*.6,e,i+a*.6,n*l+O(-1,1),O(.5,2),a*l+O(-1,1),O(.6,1.2),.8*r,2.6*r,.75,.73,.7,.5,2.6,-.4)}}dust(t,e,i,n,a,r=1){for(let o=0;o<n*this.q;o++){let l=Math.random()*Ct,c=O(.5,2.5)*r;this.smoke.emit(t+O(-.6,.6),e,i+O(-.6,.6),Math.cos(l)*c,O(.6,2),Math.sin(l)*c,O(.7,1.4),O(.6,1.1),O(2,3.2),a[0],a[1],a[2],.55,1.8,-.3)}}leaves(t,e,i,n,a){for(let r=0;r<a*this.q;r++){let o=Math.random()*Ct,l=O(1,5),c=O(.8,1.15);this.smoke.emit(t+O(-1,1),e+O(-1,1),i+O(-1,1),Math.cos(o)*l,O(1,4),Math.sin(o)*l,O(1,1.8),O(.35,.55),.25,n.r*c,n.g*c,n.b*c,1,1.6,4)}}trail(t,e,i,n,a,r,o=.7,l=.18){this.add.emit(t,e,i,O(-.3,.3),O(-.3,.3),O(-.3,.3),l,o,o*.2,n,a,r,.9)}smokeTrail(t,e,i,n=1){this.smoke.emit(t,e,i,O(-.4,.4),O(.2,.8),O(-.4,.4),O(.6,1),.5*n,1.8*n,.6,.6,.62,.6,1,-.4)}fire(t,e,i,n=1){this.add.emit(t+O(-.5,.5)*n,e,i+O(-.5,.5)*n,O(-.4,.4),O(2,4),O(-.4,.4),O(.3,.6),O(1.2,2)*n,.3,4.5,1.6,.35,1,.6,-2),Math.random()<.5&&this.smoke.emit(t,e+1,i,O(-.5,.5),O(1.5,3),O(-.5,.5),O(1.2,2),1*n,3.5*n,.12,.11,.1,.6,.5,-.4)}debrisBurst(t,e,i,n,a,r=9){let o=this._c.set(a);for(let l=0;l<n;l++){let c=this.di;this.di=(this.di+1)%this.debrisMax;let h=Math.random()*Ct,f=r*O(.4,1);Object.assign(this.dState[c],{life:O(1.6,2.6),x:t,y:e,z:i,vx:Math.cos(h)*f,vy:O(5,12),vz:Math.sin(h)*f,rx:O(0,3),ry:O(0,3),rz:0,wx:O(-10,10),wy:O(-10,10),sc:O(.5,1.4)});let u=O(.75,1.2);this.debris.setColorAt(c,this._c.setRGB(o.r*u,o.g*u,o.b*u)),o.set(a)}this.debris.instanceColor&&(this.debris.instanceColor.needsUpdate=!0)}ring(t,e,i,n,a=.5){let r=this.rings.find(o=>o.life<=0)||this.rings[0];r.life=a,r.max=a,r.radius=i,r.m.visible=!0,r.m.material.color.set(n).multiplyScalar(2.5),r.m.position.set(t,this.height(t,e)+.35,e)}telegraph(t,e,i,n){let a=this.tele.find(r=>r.life<=0)||this.tele[0];return a.life=n,a.max=n,a.g.visible=!0,a.g.position.set(t,this.height(t,e)+.2,e),a.g.scale.setScalar(i),a}scorch(t,e,i){let n=this.scorches[this.si];this.si=(this.si+1)%this.scorches.length,n.life=14,n.m.visible=!0,n.m.position.set(t,this.height(t,e)+.12,e),n.m.scale.set(i*2,1,i*2),n.m.rotation.y=Math.random()*Ct,n.m.material.opacity=.9}track(t,e,i){let n=this.ti;this.ti=(this.ti+1)%this.trackMax;let a=this.tState[n];a.life=7,a.x=t,a.z=e,a.y=this.height(t,e)+.08,a.a=i,this.setTrack(n,1)}setTrack(t,e){let i=this.tState[t];this._p.set(i.x,i.y,i.z),this._q.setFromEuler(this._e.set(0,i.a,0)),this._s.set(e,1,e),this._m.compose(this._p,this._q,this._s),this.tracks.setMatrixAt(t,this._m)}flash(t,e,i,n,a,r){if(!this.lights.length)return;let o=this.lights[this.li];this.li=(this.li+1)%this.lights.length,o.l.position.set(t,e,i),o.l.color.set(n),o.I=a*12,o.life=r,o.max=r,o.l.intensity=o.I}bolt(t,e=.14){let i=this.bolts[this.bi];this.bi=(this.bi+1)%this.bolts.length;let n=i.l.geometry.attributes.position.array,a=14,[r,o,l]=t[0],[c,h,f]=t[1];for(let u=0;u<a;u++){let d=u/(a-1),m=u===0||u===a-1?0:.9;n[u*3]=r+(c-r)*d+O(-m,m),n[u*3+1]=o+(h-o)*d+O(-m,m)*.6,n[u*3+2]=l+(f-l)*d+O(-m,m),u%3===0&&this.add.emit(n[u*3],n[u*3+1],n[u*3+2],O(-1,1),O(-1,1),O(-1,1),.18,1.1,.2,1.2,2.6,4,1)}i.l.geometry.attributes.position.needsUpdate=!0,i.life=e,i.l.visible=!0}number(t,e,i,n,a="",r=1){let o=this.nums[this.ni];this.ni=(this.ni+1)%this.nums.length,o.life=.85,o.x=t+O(-.5,.5),o.y=e,o.z=i+O(-.5,.5),o.vy=5,o.big=r,o.el.textContent=n,o.el.className=a}shake(t){this.shakeOn&&(this.trauma=Math.min(1,this.trauma+t))}update(t,e,i=0,n=0){this.add.update(t),this.smoke.update(t),this.trauma=Math.max(0,this.trauma-t*1.7);let a=!1;for(let c=0;c<this.debrisMax;c++){let h=this.dState[c];if(h.life<=0)continue;a=!0,h.life-=t,h.vy-=26*t,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t,h.rx+=h.wx*t,h.ry+=h.wy*t;let f=this.height(h.x,h.z)+.15;h.y<f&&(h.y=f,h.vy*=-.32,h.vx*=.6,h.vz*=.6,h.wx*=.6,h.wy*=.6);let u=h.life<=0?0:h.sc*Math.min(1,h.life*2);this._p.set(h.x,h.y,h.z),this._q.setFromEuler(this._e.set(h.rx,h.ry,0)),this._s.setScalar(u),this._m.compose(this._p,this._q,this._s),this.debris.setMatrixAt(c,this._m)}a&&(this.debris.instanceMatrix.needsUpdate=!0);for(let c of this.rings){if(c.life<=0)continue;c.life-=t;let h=1-Math.max(0,c.life)/c.max,f=.3+(c.radius-.3)*(1-Math.pow(1-h,3));c.m.scale.set(f,1,f),c.m.material.opacity=(1-h)*.9,c.life<=0&&(c.m.visible=!1)}for(let c of this.tele){if(c.life<=0)continue;c.life-=t;let h=1-Math.max(0,c.life)/c.max;c.fill.scale.setScalar(Math.max(.01,h)),c.edge.material.opacity=.5+.5*Math.sin(h*40),c.life<=0&&(c.g.visible=!1)}for(let c of this.scorches)c.life<=0||(c.life-=t,c.life<4&&(c.m.material.opacity=Math.max(0,c.life/4)*.9),c.life<=0&&(c.m.visible=!1));let r=!1;for(let c=0;c<this.trackMax;c++){let h=this.tState[c];h.life<=0||(h.life-=t,r=!0,h.life<2&&this.setTrack(c,Math.max(1e-4,h.life/2)))}r&&(this.tracks.instanceMatrix.needsUpdate=!0);for(let c of this.lights)c.life<=0||(c.life-=t,c.l.intensity=c.life>0?c.I*(c.life/c.max):0);for(let c of this.bolts)c.life<=0||(c.life-=t,c.l.material.opacity=Math.max(0,c.life/.14),c.life<=0&&(c.l.visible=!1));if(this.amb){let c=this.amb,h=c.pos,f=performance.now()/1e3;for(let u=0;u<c.n;u++){let d=u*3,m=c.seed[u];c.kind==="snow"?(h[d+1]-=t*(2.2+m*.15),h[d]+=Math.sin(f+m)*t*.8+t*1.2):c.kind==="leaves"?(h[d+1]-=t*(1.4+m*.08),h[d]+=Math.sin(f*1.7+m)*t*1.6,h[d+2]+=Math.cos(f*1.3+m)*t*1.2):c.kind==="embers"?(h[d+1]+=t*(1.6+m*.25),h[d]+=Math.sin(f*1.3+m)*t*1.4,h[d+2]+=Math.cos(f*1.1+m)*t*.8,h[d+1]>26&&(h[d+1]-=26)):c.kind==="fireflies"?(h[d]+=Math.sin(f*.6+m)*t*.9,h[d+2]+=Math.cos(f*.5+m*1.3)*t*.9,h[d+1]=1+m%3+Math.sin(f*.8+m)*.6,c.alpha[u]=Math.max(0,Math.sin(f*2.4+m*5))):(h[d]+=t*(3+m*.3),h[d+1]+=Math.sin(f+m)*t*.3),h[d+1]<0&&(h[d+1]+=26),h[d]-i>35&&(h[d]-=70),h[d]-i<-35&&(h[d]+=70),h[d+2]-n>35&&(h[d+2]-=70),h[d+2]-n<-35&&(h[d+2]+=70)}c.points.position.y=this.height(i,n),c.geo.attributes.position.needsUpdate=!0,c.kind==="fireflies"&&(c.geo.attributes.aAlpha.needsUpdate=!0)}for(let c of this.fballs){if(c.life<=0)continue;c.life-=t;let h=Math.min(1,1-Math.max(0,c.life)/c.max);c.m.scale.setScalar(c.r*(.3+.7*(1-Math.pow(1-h,3)))),c.m.material.uniforms.uK.value=h,c.m.position.y+=t*1.5,c.life<=0&&(c.m.visible=!1)}let o=window.innerWidth,l=window.innerHeight;for(let c of this.nums){if(c.life<=0)continue;if(c.life-=t,c.y+=c.vy*t,c.vy*=.92,c.life<=0){c.el.style.opacity="0";continue}if(this._v.set(c.x,c.y,c.z).project(e),this._v.z>1){c.el.style.opacity="0";continue}let h=(this._v.x*.5+.5)*o,f=(-this._v.y*.5+.5)*l,u=.85-c.life,d=(u<.1?.6+u*6:1.2-Math.min(.2,u-.1))*c.big;c.el.style.transform=`translate(${h.toFixed(1)}px,${f.toFixed(1)}px) translate(-50%,-50%) scale(${d.toFixed(2)})`,c.el.style.opacity=String(Math.min(1,c.life*3))}}clear(){for(let e of[this.add,this.smoke])e.life.fill(0),e.size.fill(0),e.alpha.fill(0),e.alive=1,e.update(0);for(let e of this.dState)e.life=0;let t=new $t().makeScale(0,0,0);for(let e=0;e<this.debrisMax;e++)this.debris.setMatrixAt(e,t);this.debris.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.trackMax;e++)this.tState[e].life=0,this.tracks.setMatrixAt(e,t);this.tracks.instanceMatrix.needsUpdate=!0;for(let e of this.rings)e.life=0,e.m.visible=!1;for(let e of this.tele)e.life=0,e.g.visible=!1;for(let e of this.scorches)e.life=0,e.m.visible=!1;for(let e of this.nums)e.life=0,e.el.style.opacity="0";for(let e of this.lights)e.life=0,e.l.intensity=0;for(let e of this.fballs)e.life=0,e.m.visible=!1;this.trauma=0}};var me=s=>`<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`,Wt={shell:me('<path d="M8 21V10l4-7 4 7v11z"/><path d="M8 15h8"/>'),rate:me('<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4.5-5.5"/><circle cx="12" cy="17" r="1.6"/>'),multi:me('<path d="M6 20V8M12 20V4M18 20V8"/><path d="M4 20h16"/>'),boom:me('<path d="M12 3l2.2 5.5L20 7l-3 5 4 4-5.6.3L12 21l-2.4-4.7L4 16l4-4-3-5 5.8 1.5z"/>'),ricochet:me('<path d="M3 18l6-8 5 6 7-10"/><path d="M16 6h5v5"/>'),missile:me('<path d="M12 2c3 2 4 6 4 10l-4 3-4-3c0-4 1-8 4-10z"/><path d="M8 12l-3 4v3l3-2M16 12l3 4v3l-3-2"/><path d="M11 18l1 4 1-4"/>'),tesla:me('<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>'),drone:me('<rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 9L6 6M15 9l3-3M9 15l-3 3M15 15l3 3"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/>'),mine:me('<circle cx="12" cy="14" r="5"/><path d="M12 9V5M7 14H3M21 14h-4M8.5 10.5L6 8M15.5 10.5L18 8"/>'),jet:me('<path d="M12 2l2 7 7 4v2l-7-2-1 5 3 2v2l-4-1-4 1v-2l3-2-1-5-7 2v-2l7-4z"/>'),shield:me('<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/>'),armor:me('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16M9 5v14M15 5v14"/>'),engine:me('<path d="M12 22c-4 0-7-3-7-7 0-4 4-6 4-10 2 1 4 3 4 6 1-1 2-2 2-4 2 2 4 5 4 8 0 4-3 7-7 7z"/>'),repair:me('<path d="M14.5 4a4.5 4.5 0 0 0-4.3 5.8L3 17l4 4 7.2-7.2A4.5 4.5 0 0 0 20 9.5l-3 3-3.5-1-1-3.5 3-3z"/>'),magnet:me('<path d="M6 3v9a6 6 0 0 0 12 0V3"/><path d="M6 7h4M14 7h4"/>'),crit:me('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>'),coin:me('<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9.5h4.5a1.8 1.8 0 0 1 0 3.5h-3a1.8 1.8 0 0 0 0 3.5H15"/>'),heart:me('<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/>'),nuke:me('<circle cx="12" cy="12" r="2"/><path d="M12 10V3a9 9 0 0 1 7.8 4.5L13.7 11M10.3 11L4.2 7.5A9 9 0 0 1 12 3M13.7 13l6.1 3.5A9 9 0 0 1 4.2 16.5l6.1-3.5"/>'),bolt2:me('<path d="M4 14l8-12v8h8l-8 12v-8z"/>'),lock:me('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),skull:me('<path d="M12 3a8 8 0 0 0-8 8c0 3 1.5 4.5 3 5.5V20h10v-3.5c1.5-1 3-2.5 3-5.5a8 8 0 0 0-8-8z"/><circle cx="9" cy="11" r="1.6"/><circle cx="15" cy="11" r="1.6"/><path d="M10 20v-2M14 20v-2"/>'),base:me('<path d="M3 21h18M5 21V11l7-5 7 5v10"/><path d="M10 21v-5h4v5"/><path d="M12 6V2l4 1.5L12 5"/>'),bunker:me('<path d="M3 19h18M5 19v-5a7 7 0 0 1 14 0v5"/><path d="M8 13h8"/><path d="M12 7V4h5"/>'),waves:me('<path d="M2 8c3-3 5 3 8 0s5 3 8 0 3-1 4-1"/><path d="M2 14c3-3 5 3 8 0s5 3 8 0 3-1 4-1"/><path d="M2 20c3-3 5 3 8 0s5 3 8 0"/>'),pierce:me('<path d="M3 12h15"/><path d="M14 7l5 5-5 5"/><path d="M7 8v8M11 8v8"/>')},Vi=s=>`<svg viewBox="0 0 24 24" class="star ${s?"on":""}"><path d="M12 2.5l2.9 6.2 6.7.8-5 4.6 1.4 6.7L12 17.4 6 20.8l1.4-6.7-5-4.6 6.7-.8z"/></svg>`;var ns=[{id:"forest",name:"Autumn Valley",desc:"Golden forests and quiet lakes",unlock:0,ground:[8824380,10726720,12819004,7705400],sand:13941892,rock:9734009,cliff:8219742,leaves:[16743206,16730667,16758062,15913030,14172959,10274366],trunk:6175781,tree:"round",grass:[11453507,13485644,9941564,14723141],flowers:[16777215,16735370,16767050,10190335],water:2861263,skyTop:4163288,skyHor:16766888,fog:15780252,fogNear:75,fogFar:200,sun:16767403,sunI:3.1,hemiSky:13624319,hemiGround:8018484,hemiI:1.25,sunDir:[-.55,.78,.42],ambient:"leaves",dust:[.55,.45,.3],bloom:1,trees:["round","round","bush"],liquid:"water",wall:10262156,detail:.22,clouds:.7},{id:"snow",name:"Frost Pines",desc:"Frozen ridges and blizzards",unlock:6,ground:[15331832,14083313,16185853,13162728],sand:12176864,rock:7307154,cliff:8228256,leaves:[3109715,2645830,3900512,2249792],trunk:4863014,tree:"pine",grass:[13623532,12046303,15134968],flowers:null,water:5813990,skyTop:6264278,skyHor:14938106,fog:13886450,fogNear:65,fogFar:185,sun:16773596,sunI:2.35,hemiSky:14741503,hemiGround:8359846,hemiI:1.05,sunDir:[.5,.72,.48],ambient:"snow",dust:[.85,.9,.95],bloom:1.25,trees:["pine","pine","bush"],liquid:"water",wall:11450564,detail:.12,clouds:.78},{id:"desert",name:"Scorch Canyon",desc:"Red rock and burning sand",unlock:10,ground:[14856811,14196568,15647878,13208650],sand:15782810,rock:12081980,cliff:10635824,leaves:[5216837,6270543,4164154],trunk:5808208,tree:"cactus",grass:[13214042,12095306,14201962],flowers:[16735370,16767050,16747069],water:2278342,skyTop:5215712,skyHor:16766364,fog:15844750,fogNear:75,fogFar:200,sun:16769717,sunI:3.2,hemiSky:16773334,hemiGround:10509368,hemiI:1.15,sunDir:[-.4,.8,-.35],ambient:"dust",dust:[.75,.55,.35],bloom:1.05,trees:["cactus","cactus","dead"],liquid:"water",wall:13215607,detail:.2,clouds:.75},{id:"volcano",name:"Magma Wastes",desc:"Lava rivers and burning skies",unlock:16,ground:[4865850,3813934,6048318,3024934],sand:5913132,rock:3090470,cliff:2366747,leaves:[16738842,16752682,16726544],trunk:2300438,tree:"dead",grass:[4864560,5916218,3813418],flowers:null,water:16734746,skyTop:2758688,skyHor:16742970,fog:6173736,fogNear:55,fogFar:175,sun:16757894,sunI:2.3,hemiSky:16751216,hemiGround:3807762,hemiI:1,sunDir:[-.5,.7,.5],ambient:"embers",dust:[.3,.26,.24],bloom:.92,trees:["dead","dead","dead"],liquid:"lava",wall:4866106,detail:.3,clouds:.8},{id:"night",name:"Moonlit Marsh",desc:"Night raid by moonlight",unlock:21,ground:[3824178,4613434,3231789,5599295],sand:5925458,rock:5923440,cliff:3817546,leaves:[2379834,3104837,3894860,4864614],trunk:3811870,tree:"round",grass:[4155962,4880960,3495994],flowers:[10477823,14199039,16773280],water:1923712,skyTop:330268,skyHor:2241898,fog:990522,fogNear:50,fogFar:160,sun:11124991,sunI:1.5,hemiSky:4874912,hemiGround:1317926,hemiI:.75,sunDir:[.45,.75,-.4],ambient:"fireflies",dust:[.25,.3,.28],bloom:.72,trees:["round","pine","bush"],liquid:"water",wall:6975612,detail:.2,clouds:0,night:!0}],pf={weapon:"#ff7a2f",defense:"#3fd8ff",utility:"#5cf08a",special:"#b57bff"},ks=[{id:"dmg",name:"Heavy Shells",cat:"weapon",max:5,icon:Wt.shell,desc:s=>`Cannon damage +25%${s>1?` (total +${25*s}%)`:""}`},{id:"rate",name:"Autoloader",cat:"weapon",max:5,icon:Wt.rate,desc:s=>`Cannon fires 18% faster${s>1?` (total +${18*s}%)`:""}`},{id:"multi",name:"Twin Barrels",cat:"weapon",max:2,icon:Wt.multi,desc:s=>s===1?"Bolt a second barrel on: fire 2 shells":"Triple barrel: fire 3 shells in a fan"},{id:"he",name:"HE Warheads",cat:"weapon",max:4,icon:Wt.boom,desc:s=>`Shells explode on impact (radius ${(2.2+s*.8).toFixed(1)}m)`},{id:"pierce",name:"Sabot Rounds",cat:"weapon",max:3,icon:Wt.pierce,desc:s=>`Shells punch through ${s} ${s>1?"enemies":"enemy"} and keep flying`},{id:"rico",name:"Ricochet",cat:"weapon",max:3,icon:Wt.ricochet,desc:s=>`Shells bounce to ${s} more ${s>1?"targets":"target"}`},{id:"missile",name:"Missile Pod",cat:"weapon",max:5,icon:Wt.missile,desc:s=>`Homing salvo of ${1+s} missiles every ${(4.2-s*.4).toFixed(1)}s`},{id:"tesla",name:"Tesla Coil",cat:"weapon",max:5,icon:Wt.tesla,desc:s=>`Lightning chains through ${2+s} enemies`},{id:"drone",name:"Guard Drones",cat:"weapon",max:4,icon:Wt.drone,desc:s=>s<4?`${s} attack ${s>1?"drones orbit":"drone orbits"} your tank`:"Drones fire twice as fast"},{id:"mine",name:"Mine Layer",cat:"weapon",max:4,icon:Wt.mine,desc:s=>`Drop proximity mines while driving (every ${(2.6-s*.4).toFixed(1)}s)`},{id:"air",name:"Air Support",cat:"special",max:3,icon:Wt.jet,desc:s=>`Jet bombing run every ${18-s*4}s`},{id:"crit",name:"Precision Optics",cat:"special",max:4,icon:Wt.crit,desc:s=>`${10*s}% chance for 2.5x critical hits`},{id:"shield",name:"Energy Shield",cat:"defense",max:4,icon:Wt.shield,desc:s=>`Regenerating shield absorbs ${30*s} damage`},{id:"armor",name:"Armor Plating",cat:"defense",max:5,icon:Wt.armor,desc:()=>"+25 max armor and repair 25"},{id:"repair",name:"Field Repair",cat:"defense",max:3,icon:Wt.repair,desc:s=>`Regenerate ${(1.2*s).toFixed(1)} armor per second`},{id:"engine",name:"Turbo Engine",cat:"utility",max:4,icon:Wt.engine,desc:s=>`+12% speed and ${s*40} ram damage`},{id:"magnet",name:"Tractor Beam",cat:"utility",max:3,icon:Wt.magnet,desc:()=>"Pick up loot from 60% farther"}],Qv=Object.fromEntries(ks.map(s=>[s.id,s])),rh={buggy:{name:"Raider",hp:28,speed:12.5,dmg:8,fire:1.1,range:15,keep:0,xp:2,score:60,r:1.5,coin:.25,shot:"bullet"},light:{name:"Hound",hp:70,speed:7.6,dmg:11,fire:2.6,range:27,keep:19,xp:4,score:110,r:1.9,coin:.35,shot:"shell"},heavy:{name:"Juggernaut",hp:230,speed:4.6,dmg:12,fire:3.4,range:26,keep:14,xp:10,score:260,r:2.5,coin:.7,shot:"spread"},mortar:{name:"Howitzer",hp:90,speed:5.6,dmg:20,fire:4.6,range:50,keep:34,xp:8,score:220,r:2.1,coin:.6,shot:"mortar"},drone:{name:"Wasp",hp:42,speed:10.5,dmg:6,fire:1.7,range:22,keep:12,xp:5,score:160,r:1.4,coin:.4,shot:"laser",fly:!0},heli:{name:"Hornet",hp:115,speed:9.5,dmg:9,fire:3,range:30,keep:17,xp:7,score:220,r:1.9,coin:.5,shot:"rockets",fly:!0,alt:9},flame:{name:"Scorcher",hp:160,speed:8.6,dmg:30,fire:.1,range:10,keep:3,xp:7,score:220,r:2,coin:.5,shot:"flame"},bunker:{name:"Bunker",hp:650,speed:0,dmg:13,fire:2.2,range:34,keep:0,xp:22,score:900,r:3.3,coin:1,shot:"twin",static:!0},boss:{name:"BEHEMOTH",hp:2600,speed:3.8,dmg:16,fire:2.2,range:36,keep:16,xp:80,score:6e3,r:5.2,coin:1,shot:"boss"},gunship:{name:"SKY REAPER",hp:2300,speed:7,dmg:11,fire:1.8,range:40,keep:20,xp:80,score:6e3,r:4.6,coin:1,shot:"boss",fly:!0,alt:12}};rh.drone.alt=5.5;var ss={behemoth:{name:"BEHEMOTH",type:"boss",hp:1,tint:2829880},gunship:{name:"SKY REAPER",type:"gunship",hp:1,tint:3029062},titan:{name:"IRON TITAN",type:"boss",hp:1.35,tint:7031336,triple:!0},inferno:{name:"INFERNO",type:"boss",hp:1.6,tint:4004370,fire:!0},oblivion:{name:"OBLIVION",type:"gunship",hp:1.9,tint:1907246,laser:!0}},Hs=["behemoth","gunship","titan","inferno","oblivion"],ty=Hs.map(s=>ss[s].name);function mf(s){let t=s-1;return{hp:1+.17*t+.013*t*t,dmg:1+.075*t}}function ah(s){if(s%5===0){let r=["boss"],o=2+Math.floor(s/5)*2;for(let l=0;l<o;l++)r.push(l%3===2?"heavy":l%2?"light":"buggy");return s>=10&&r.push("mortar","drone","flame"),s>=15&&r.push("heli","heli"),r}let t=Math.min(6+Math.floor(s*2.7),48),e={buggy:s<6?4:2.4,light:3,heavy:s>=3?.7+s*.09:0,mortar:s>=4?.7+s*.05:0,drone:s>=6?.9+s*.07:0,flame:s>=5?.8+s*.05:0,heli:s>=8?.6+s*.05:0},i=Object.keys(e),n=i.reduce((r,o)=>r+e[o],0),a=[];for(let r=0;r<t;r++){let o=Math.random()*n;for(let l of i)if(o-=e[l],o<=0){a.push(l);break}a.length<=r&&a.push("light")}return s===1?a.map((r,o)=>o<3?"buggy":r):a}var Vs=[{id:"ranger",name:"Forest Ranger",body:6263872,dark:3824167,accent:16761405,price:0},{id:"viper",name:"Dune Viper",body:14263900,dark:9397041,accent:2741188,price:600},{id:"polar",name:"Polar Wolf",body:15266038,dark:8624560,accent:3050495,price:1200},{id:"crimson",name:"Crimson Fang",body:13578800,dark:6034454,accent:16765503,price:2e3},{id:"night",name:"Night Ops",body:3094088,dark:1448486,accent:3800968,price:3e3},{id:"royal",name:"Royal Gold",body:15777093,dark:9198098,accent:9063935,price:4500}],oh=[{id:"armor",name:"Reinforced Hull",desc:"+10% max armor",max:10,base:60,icon:Wt.armor},{id:"damage",name:"Tungsten Core",desc:"+6% damage",max:10,base:80,icon:Wt.shell},{id:"reload",name:"Quick Breech",desc:"+4% fire rate",max:8,base:90,icon:Wt.rate},{id:"engine",name:"V12 Engine",desc:"+4% speed",max:6,base:70,icon:Wt.engine},{id:"magnet",name:"Salvage Magnet",desc:"+12% pickup range",max:6,base:50,icon:Wt.magnet},{id:"fortune",name:"War Bonds",desc:"+10% coins earned",max:8,base:100,icon:Wt.coin}],lh=(s,t)=>Math.round(s.base*Math.pow(1.55,t)/10)*10,gf=[{k:"kills",sum:!0,t:s=>`Destroy ${s} enemy vehicles`,n:[40,70,110],r:[120,180,260]},{k:"wave",sum:!1,t:s=>`Reach wave ${s}`,n:[5,7,10],r:[150,220,320]},{k:"barrels",sum:!0,t:s=>`Blow up ${s} fuel barrels`,n:[8,14,20],r:[100,150,200]},{k:"trees",sum:!0,t:s=>`Knock down ${s} trees`,n:[30,60,90],r:[90,140,190]},{k:"boss",sum:!0,t:s=>`Defeat ${s} boss${s>1?"es":""}`,n:[1,1,2],r:[250,250,450]},{k:"coins",sum:!0,t:s=>`Collect ${s} coins in battle`,n:[150,300,500],r:[120,180,250]},{k:"level",sum:!1,t:s=>`Reach level ${s} in one run`,n:[8,12,16],r:[130,200,300]},{k:"stars",sum:!0,t:s=>`Earn ${s} campaign stars`,n:[3,5,8],r:[140,220,320]},{k:"helis",sum:!0,t:s=>`Shoot down ${s} helicopters or drones`,n:[8,15,25],r:[110,170,240]}],Me=(s,t,e,i,n,a={})=>({biome:s,name:t,obj:e,n:i,desc:n,...a}),Ki=[Me("forest","First Contact","waves",3,"Raiders are probing the valley. Hold the line for 3 waves."),Me("forest","Fuel Depot","destroy",3,"Three enemy bunkers guard the fuel depot. Flatten them."),Me("forest","Outpost Echo","defend",4,"Keep the radar outpost standing through 4 waves."),Me("forest","Iron Woods","waves",5,"Heavy armour is rolling through the woods. Stop it."),Me("forest","The Behemoth","boss",1,"A walking fortress is coming for the valley. Bring it down.",{boss:"behemoth"}),Me("snow","Frozen Pass","waves",4,"Hold the mountain pass in the blizzard."),Me("snow","Ice Bunkers","destroy",4,"Four bunkers dug into the ice. Crack them open."),Me("snow","Polar Station","defend",5,"Protect the polar research station for 5 waves."),Me("snow","Whiteout","waves",6,"Helicopters hunt in the snowstorm. Survive 6 waves."),Me("snow","Sky Reaper","boss",1,"A heavy gunship rules these skies. Shoot it down.",{boss:"gunship"}),Me("desert","Dust Devils","waves",5,"Fast raiders swarm the dunes."),Me("desert","Oil Field","destroy",5,"Five fortified bunkers protect the oil field."),Me("desert","Oasis Watch","defend",5,"The oasis outpost must not fall."),Me("desert","Sandstorm","waves",6,"Flame tanks lead this assault. Keep your distance."),Me("desert","Iron Titan","boss",1,"The Titan fires triple volleys. Outmanoeuvre it.",{boss:"titan"}),Me("volcano","Ash Road","waves",5,"Fight along the lava rivers."),Me("volcano","Magma Forge","destroy",5,"Destroy the forge bunkers by the lava."),Me("volcano","Last Bastion","defend",6,"Hold the last bastion for 6 waves."),Me("volcano","Firestorm","waves",7,"The whole army is coming. Survive 7 waves."),Me("volcano","Inferno","boss",1,"Inferno sets the ground on fire. Never stand still.",{boss:"inferno"}),Me("night","Silent Marsh","waves",6,"A night raid. Watch for glowing lights in the dark."),Me("night","Blackout","destroy",6,"Six bunkers hidden in the marsh. Find them and destroy them."),Me("night","Lighthouse","defend",6,"Keep the lighthouse beacon alive until dawn."),Me("night","Nightmare","waves",8,"Eight waves of everything they have left."),Me("night","Oblivion","boss",1,"The final gunship. End this war.",{boss:"oblivion"})];Ki.forEach((s,t)=>{s.id=t+1,s.chapter=Math.floor(t/5),s.base=1+Math.round(t*.85)});var xf={waves:{icon:Wt.waves,label:"Survive"},destroy:{icon:Wt.bunker,label:"Destroy bunkers"},defend:{icon:Wt.base,label:"Defend the outpost"},boss:{icon:Wt.skull,label:"Boss fight"}},co=(s,t)=>20+s.id*5+t*(30+s.id*8);function vf(s,t){let e=s.id-1;return{hp:1+.1*e+.13*t,dmg:1+.045*e+.05*t}}var Er=[60,90,130,180,240,320,600],yf={overdrive:{name:"OVERDRIVE",color:"#ff7a2f",icon:Wt.bolt2,dur:10},nuke:{name:"TACTICAL NUKE",color:"#ffcf4a",icon:Wt.nuke,dur:0},repair:{name:"REPAIR KIT",color:"#5cf08a",icon:Wt.repair,dur:0},magnet:{name:"MEGA MAGNET",color:"#3fd8ff",icon:Wt.magnet,dur:0}};function ji(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,l=new we,c=0;for(let h=0;h<s.length;++h){let f=s[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<s.length;++u){let d=s[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=s[u].attributes.position.count}l.setIndex(f)}for(let h in a){let f=_f(a[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in r){let f=r[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<r[h].length;++x)d.push(r[h][x][u]);let m=_f(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function _f(s){let t,e,i,n=-1,a=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}let r=new t(a),o=new le(r,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){let x=h.getComponent(u,m);o.setComponent(u+f,m,x)}}else r.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var Mf=new Map;function Pi(s,t){let e=Mf.get(s);return e||(e=t(),Mf.set(s,e)),e}var J=(s,t,e)=>Pi(`b${s},${t},${e}`,()=>new ni(s,t,e)),_t=(s,t,e,i)=>Pi(`c${s},${t},${e},${i}`,()=>new Ee(s,t,e,i)),Qi=(s,t=10,e=8)=>Pi(`s${s},${t},${e}`,()=>new Ii(s,t,e)),uo=(s,t=0)=>Pi(`i${s},${t}`,()=>new Fe(s,t)),Tr=(s,t,e)=>Pi(`k${s},${t},${e}`,()=>new Ci(s,t,e));function te(s,t={}){return new Ce({color:s,roughness:t.rough??.55,metalness:t.metal??.25,flatShading:t.flat??!0,emissive:t.em??0,emissiveIntensity:t.ei??1,transparent:!!t.transparent,opacity:t.opacity??1})}var si=(s,t,e)=>new ye({color:new ct(s,t,e)});function D(s,t,e,i=0,n=0,a=0,r=!0){let o=new Xt(t,e);return o.position.set(i,n,a),o.castShadow=r,s.add(o),o}var Gs=s=>(s.userData.keep=!0,s);function ui(s){let t=new Map;for(let i of[...s.children]){if(!i.isMesh||i.userData.keep)continue;i.updateMatrix();let n=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&n.deleteAttribute(r);n.attributes.uv||n.setAttribute("uv",new le(new Float32Array(n.attributes.position.count*2),2)),n.applyMatrix4(i.matrix);let a=t.get(i.material);a||(a={list:[],shadow:!1},t.set(i.material,a)),a.list.push(n),a.shadow=a.shadow||i.castShadow,s.remove(i)}let e=[];for(let[i,n]of t){let a=n.list.length===1?n.list[0]:ji(n.list,!1);n.list.length>1&&n.list.forEach(o=>o.dispose());let r=new Xt(a,i);r.castShadow=n.shadow,r.userData.merged=!0,s.add(r),e.push(r)}return e}function Ws(s){s.traverse(t=>{t.isMesh&&t.userData.merged&&t.geometry.dispose()})}function bf(s,t,e,i){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let a=new vn(n);return a.colorSpace=Ye,i&&(a.wrapS=a.wrapT=jn,a.repeat.set(i[0],i[1])),a.anisotropy=4,a}function iv(){return bf(128,32,(s,t,e)=>{s.fillStyle="#1d1f23",s.fillRect(0,0,t,e);for(let i=0;i<8;i++)s.fillStyle="#50555f",s.fillRect(i*16,2,9,e-4),s.fillStyle="#6a707b",s.fillRect(i*16+1,4,3,e-8),s.fillStyle="#0f1012",s.fillRect(i*16+9,0,2,e)},[3,1])}var ho=null;function Gi(){return ho||(ho={steel:te(2961464,{rough:.42,metal:.75}),steelLight:te(7041404,{rough:.4,metal:.7}),tread:te(2500653,{rough:.9,metal:.1}),enDark:te(2040619,{rough:.6,metal:.35}),red:si(3.2,.32,.38),redSoft:si(1.6,.15,.2),cyan:si(.5,2.2,3.2),white:si(3,2.8,2.4),orange:si(4.5,1.6,.25),green:si(.6,3.2,1),glass:te(1914192,{rough:.15,metal:.6,em:928324,ei:.8}),rotor:new ye({color:1382171,transparent:!0,opacity:.55,depthWrite:!1}),barrel:te(14168622,{rough:.4,metal:.3}),band:te(16763194,{rough:.4,metal:.3}),barrelTop:te(5902864,{rough:.6}),concrete:te(9211530,{rough:.92,metal:.02}),sand:te(12098666,{rough:1,metal:0}),charred:te(2762018,{rough:.95,metal:.2}),olive:te(6122042,{rough:.8,metal:.1}),wood:new Ce({map:bf(64,64,s=>{s.fillStyle="#a8703c",s.fillRect(0,0,64,64);for(let t=0;t<4;t++)s.fillStyle=t%2?"#b67e46":"#9c6534",s.fillRect(0,t*16,64,15),s.fillStyle="#6b4220",s.fillRect(0,t*16+15,64,1);s.strokeStyle="#5a3418",s.lineWidth=6,s.strokeRect(3,3,58,58),s.beginPath(),s.moveTo(6,6),s.lineTo(58,58),s.stroke()}),roughness:.85,metalness:0,flatShading:!0}),crateAcc:te(16763194,{rough:.35,metal:.4}),chute:te(16738859,{rough:.8,metal:0}),chute2:te(16773597,{rough:.8,metal:0}),jet:te(13226716,{rough:.35,metal:.6}),jetDark:te(3950423,{rough:.4,metal:.5}),mineMat:te(3817262,{rough:.6,metal:.5})},ho)}function Sf(s){let t=Gi(),e=new bt,i=new bt;e.add(i);let n=new bt;i.add(n);let a=te(s.body,{rough:.42,metal:.38}),r=te(s.dark,{rough:.6,metal:.3}),o=te(s.accent,{rough:.35,metal:.55}),l=iv(),c=new Ce({color:16777215,map:l,roughness:.85,metalness:.25}),h=[];D(n,J(2.3,.7,4.1),r,0,.8,0),D(n,J(2.6,.52,3.4),a,0,1.34,-.15),D(n,J(2.6,.44,1.1),a,0,1.12,1.88).rotation.x=.62,D(n,J(2.3,.5,.6),r,0,.62,2.08).rotation.x=-.5,D(n,J(2.5,.64,.3),r,0,1.04,-2.08);for(let L=0;L<4;L++)D(n,J(1.5,.05,.12),t.steel,0,1.62,-.9-L*.26,!1);for(let L of[-1,1]){D(n,J(.86,.1,4.8),a,L*1.44,1.26,0);for(let G=0;G<5;G++)D(n,J(.08,.55,.86),a,L*1.88,.98,-1.76+G*.88),D(n,J(.1,.06,.06),o,L*1.93,1.18,-1.76+G*.88,!1);D(n,J(.72,.62,4.4),c,L*1.44,.37,0);for(let G of[-2.2,2.2])D(n,_t(.38,.38,.72,10),c,L*1.44,.46,G).rotation.z=Math.PI/2;for(let G=0;G<6;G++){let k=Gs(D(i,_t(.27,.27,.08,10),o,L*1.83,.38,-1.75+G*.7,!1));k.rotation.z=Math.PI/2,h.push(k)}let N=Gs(D(i,_t(.36,.36,.1,8),t.steel,L*1.84,.5,2.18,!1));N.rotation.z=Math.PI/2,h.push(N),D(n,J(.34,.18,.12),t.white,L*.82,1.4,2.24,!1),D(n,J(.46,.06,.3),t.steel,L*.82,1.52,2.2,!1),D(n,J(.16,.16,.3),t.steel,L*.6,.55,2.4,!1),D(n,_t(.1,.13,.45,8),t.steel,L*.7,1.42,-2.14).rotation.x=Math.PI/2,D(n,J(.6,.26,1),r,L*1.44,1.44,-1.2),D(n,J(.35,.5,.22),t.olive,L*.55,1.2,-2.34),D(n,J(.1,.08,.08),o,L*.55,1.48,-2.34,!1),D(n,J(.2,.04,3),o,L*.95,1.605,-.3,!1)}ui(n);let f=new bt;f.position.set(0,1.6,-.35),i.add(f),D(f,_t(1.05,1.26,.7,8),a,0,.35,0);for(let L of[-1,1]){D(f,J(.7,.62,1.15),a,L*.6,.34,.78).rotation.y=-L*.42;for(let N=0;N<3;N++)D(f,_t(.07,.07,.34,6),t.steel,L*1.04,.66,.32+N*.17,!1).rotation.x=-.9}D(f,_t(.86,1.05,.14,8),r,0,.77,0),D(f,J(.92,.64,.6),r,0,.38,1.2),D(f,_t(.3,.34,.3,10),t.steel,-.42,.97,-.25),D(f,_t(.31,.31,.06,10),r,-.42,1.14,-.25,!1),D(f,J(.08,.08,.9),t.steel,-.42,1.22,.2,!1),D(f,J(.5,.3,.5),r,.55,.92,-.2),D(f,J(.3,.12,.06),t.cyan,.55,.96,.06,!1),D(f,J(1.7,.05,.85),t.steel,0,.55,-1.3);for(let L of[-.8,0,.8])D(f,J(.05,.38,.05),t.steel,L,.72,-1.7,!1);D(f,J(1.7,.05,.05),t.steel,0,.9,-1.7,!1),D(f,J(1.2,.28,.5),t.olive,.1,.72,-1.35);let u=new bt;u.position.set(0,.4,1.38),f.add(u);let d=[];for(let L=0;L<3;L++){let N=new bt;u.add(N),D(N,_t(.12,.16,2.9,12),t.steel,0,0,1.45).rotation.x=Math.PI/2,D(N,_t(.2,.2,.5,12),r,0,0,1.4).rotation.x=Math.PI/2,D(N,J(.36,.32,.52),r,0,0,2.95),D(N,J(.38,.06,.2),o,0,.18,2.95,!1),ui(N),N.visible=L===0,d.push(N)}let m=new bt;m.position.set(-.7,.82,-.7),f.add(m),D(m,_t(.025,.04,2.1,5),t.steel,0,1.05,0,!1),D(m,Qi(.09,8,6),new ye({color:new ct(s.accent).multiplyScalar(2.6)}),0,2.12,0,!1);let x=D(f,_t(.02,.03,1.3,4),t.steel,.75,1.4,-.75,!1);x.rotation.z=-.15;let g=new bt;g.position.set(1.3,.55,-.1),f.add(g),g.visible=!1,D(g,J(.6,.62,1.2),r,0,0,0),D(g,J(.62,.08,1.22),o,0,.33,0,!1);for(let L=0;L<6;L++)D(g,_t(.1,.1,.25,8),t.red,-.15+L%2*.3,-.18+Math.floor(L/2)*.18,.62,!1).rotation.x=Math.PI/2;ui(g),ui(f);let p=new bt;p.position.set(0,1.62,-1.55),i.add(p),p.visible=!1,D(p,_t(.24,.34,.4,8),t.steel,0,.2,0),D(p,_t(.08,.12,1.1,8),t.steel,0,.9,0);let y=te(13666884,{metal:.85,rough:.28});for(let L=0;L<3;L++)D(p,Pi("tor"+L,()=>new xr(.36-L*.07,.06,6,14)),y,0,.55+L*.28,0,!1).rotation.x=Math.PI/2;let b=Gs(D(p,uo(.26,1),t.cyan,0,1.6,0,!1));ui(p);let v=new bt;e.add(v),v.visible=!1,v.position.y=1.2;let P=new ye({color:new ct(.25,.8,1.4),transparent:!0,opacity:.13,blending:ke,depthWrite:!1}),E=new ye({color:new ct(.4,1.3,2.2),wireframe:!0,transparent:!0,opacity:.3,blending:ke,depthWrite:!1});D(v,Qi(3.5,24,16),P,0,0,0,!1),D(v,uo(3.56,2),E,0,0,0,!1);let R=new bt;R.position.set(0,1,-2.42),i.add(R),R.visible=!1,D(R,J(1.7,.42,.5),r,0,0,0);for(let L=0;L<4;L++)D(R,J(.18,.44,.52),t.band,-.6+L*.4,0,0,!1);ui(R);let A=new bt;i.add(A),A.visible=!1;for(let L of[-1,1]){D(A,J(.14,.66,3.8),r,L*1.98,1.02,0);for(let N=0;N<5;N++)D(A,J(.06,.1,.1),o,L*2.06,1.22,-1.6+N*.8,!1)}D(A,J(2.4,.5,.14),r,0,.95,2.45),ui(A);let S=new bt;i.add(S),S.visible=!1;for(let L of[-1,1])D(S,Tr(.14,.6,6),si(4,1.6,.3),L*.7,1.42,-2.58,!1).rotation.x=-Math.PI/2;let _=new Re;_.position.set(0,1.6,2.4),i.add(_);let I=new Re;return I.position.set(0,-1,16),i.add(I),{root:e,chassis:i,turret:f,barrelPivot:u,barrels:d,wheels:h,treadTex:l,antenna:m,pod:g,tesla:p,orb:b,shield:v,shMat:P,shWire:E,mines:R,armor:A,flames:S,spot:_,spotTarget:I,mats:[a,r,o,c,y],skinId:s.id}}var nv={buggy:8014638,light:4936806,heavy:3817292,mortar:5987646,drone:3291205,boss:2829880,flame:6961702,heli:3884598,bunker:8159098,gunship:3029062};function sv(s,t,e,i,n,a){let r=[];D(s,_t(.75*n,.55*n,3.4*n,8),t,0,0,.2*n).rotation.x=Math.PI/2,D(s,Tr(.75*n,1.3*n,8),t,0,0,2.55*n).rotation.x=Math.PI/2,D(s,J(.9*n,.5*n,1.1*n),i.glass,0,.45*n,1.3*n,!1),D(s,_t(.18*n,.32*n,3.2*n,6),t,0,.15*n,-2.6*n).rotation.x=Math.PI/2,D(s,J(.08*n,1*n,.7*n),e,0,.6*n,-4.1*n),D(s,J(1.4*n,.06*n,.5*n),e,0,.2*n,-3.9*n),D(s,J(2.9*n,.08*n,.6*n),e,0,-.1*n,.2*n);for(let c of[-1,1])D(s,_t(.2*n,.2*n,.95*n,8),i.steel,c*1.35*n,-.3*n,.3*n).rotation.x=Math.PI/2,D(s,_t(.12*n,.12*n,.1*n,8),i.red,c*1.35*n,-.3*n,.8*n,!1).rotation.x=Math.PI/2,D(s,J(.08*n,.08*n,2.4*n),i.steel,c*.6*n,-.85*n,.2*n,!1),D(s,J(.06*n,.5*n,.06*n),i.steel,c*.6*n,-.6*n,.8*n,!1),D(s,J(.06*n,.5*n,.06*n),i.steel,c*.6*n,-.6*n,-.4*n,!1);D(s,J(.16*n,.12*n,.12*n),i.red,0,.2*n,3.1*n,!1),D(s,J(.14*n,.14*n,.14*n),i.red,0,1.15*n,-4.15*n,!1),D(s,_t(.1*n,.12*n,.5*n,6),i.steel,0,.75*n,.2*n);let o=a?[1.5*n,-1.2*n]:[.2*n];for(let c of o){let h=new bt;h.position.set(0,1.05*n,c),s.add(h),D(h,J(7.6*n*(a?.62:1),.04*n,.32*n),i.rotor,0,0,0,!1),D(h,J(.32*n,.04*n,7.6*n*(a?.62:1)),i.rotor,0,0,0,!1),D(h,_t(.22*n,.22*n,.16*n,8),e,0,0,0,!1),r.push(h)}let l=new bt;if(l.position.set(.14*n,.6*n,-4.15*n),l.userData.ax="x",s.add(l),D(l,J(.05*n,1.3*n,.15*n),i.rotor,0,0,0,!1),D(l,J(.05*n,.15*n,1.3*n),i.rotor,0,0,0,!1),r.push(l),a){for(let c of[-1,1])D(s,_t(.16*n,.16*n,1.3*n,6),i.steel,c*.9*n,-.55*n,2*n).rotation.x=Math.PI/2;D(s,uo(.45*n,1),i.red,0,-.55*n,.4*n,!1),D(s,J(.5*n,.3*n,.2*n),i.white,0,-.35*n,2.95*n,!1)}return r}function fo(s,t){let e=Gi(),i=te(t??nv[s]??4936806,{rough:s==="bunker"?.9:.5,metal:s==="bunker"?.05:.42}),n=e.enDark.clone(),a=new bt,r=new bt;a.add(r);let o=null,l=null,c={z:2.5,y:1.6},h=[],f=[];if(s==="light"||s==="heavy"||s==="flame"){let u=s==="heavy"?1.3:s==="flame"?1.05:1;D(r,J(2*u,.6*u,3.3*u),n,0,.7*u,0),D(r,J(2.15*u,.45*u,2.7*u),i,0,1.15*u,-.1*u),D(r,J(2.15*u,.38*u,.8*u),i,0,.98*u,1.55*u).rotation.x=.6;for(let d of[-1,1])D(r,J(.62*u,.86*u,3.5*u),e.tread,d*1.2*u,.48*u,0),D(r,J(.08*u,.4*u,3.2*u),i,d*1.55*u,.8*u,0),D(r,J(.22,.12,.08),e.red,d*.6*u,1.22*u,1.36*u,!1),s==="heavy"&&D(r,J(.06,.12,3.6*u),e.redSoft,d*1.6*u,1.12*u,0,!1);if(s==="heavy"&&(D(r,J(3.4,.8,.28),n,0,.62,2.55).rotation.x=-.3),s==="flame"&&(D(r,_t(.38,.38,1.7,10),te(12600606,{rough:.5,metal:.4}),0,1.55,-1.25).rotation.z=Math.PI/2,D(r,_t(.4,.4,.18,10),e.band,0,1.55,-1.25,!1).rotation.z=Math.PI/2),o=new bt,o.position.set(0,1.37*u,-.2*u),r.add(o),D(o,_t(.8*u,.98*u,.55*u,6),i,0,.27*u,0),D(o,J(.5*u,.12,.12),e.red,0,.45*u,.72*u,!1),l=new bt,l.position.set(0,.3*u,.85*u),o.add(l),s==="flame")D(l,_t(.16,.26,1.2,10),e.steel,0,0,.6).rotation.x=Math.PI/2,D(l,_t(.2,.2,.14,10),e.orange,0,0,1.22,!1).rotation.x=Math.PI/2,c={z:(.85+1.3)*u-.2*u,y:(1.37+.3)*u};else{let d=s==="heavy"?[-.32,.32]:[0];for(let m of d)D(l,_t(.1*u,.12*u,2.1*u,8),e.steel,m,0,1.05*u).rotation.x=Math.PI/2,D(l,J(.26*u,.26*u,.32*u),n,m,0,2.1*u);c={z:(.85+2.2)*u-.2*u,y:(1.37+.3)*u}}}else if(s==="buggy"){D(r,J(1.5,.35,2.6),i,0,.78,0),D(r,J(1.3,.5,1),n,0,1.15,-.55);for(let u of[-1,1]){D(r,J(.08,.75,.08),e.steel,u*.62,1.38,.15,!1),D(r,J(.08,.75,.08),e.steel,u*.62,1.38,-1,!1),D(r,J(.08,.08,1.2),e.steel,u*.62,1.75,-.42,!1),D(r,J(.22,.12,.08),e.red,u*.45,.88,1.32,!1);for(let d of[-.95,.95]){let m=Gs(D(r,_t(.48,.48,.42,10),e.tread,u*.95,.48,d));m.rotation.z=Math.PI/2,f.push(m)}}D(r,J(1.32,.08,.08),e.steel,0,1.75,.15,!1),o=new bt,o.position.set(0,1.5,.35),r.add(o),D(o,J(.32,.3,.5),e.steel,0,0,0),l=new bt,o.add(l),D(l,_t(.06,.06,1,6),e.steel,0,0,.6).rotation.x=Math.PI/2,c={z:1.5,y:1.55}}else if(s==="mortar"){D(r,J(2,.45,4.2),n,0,.85,0),D(r,J(1.9,1.05,1.3),i,0,1.55,1.35),D(r,J(1.7,.4,.06),e.glass,0,1.78,2.01,!1),D(r,J(2,.35,2.6),i,0,1.25,-.7),D(r,J(1.4,.1,.1),e.red,0,2.12,1.35,!1);for(let u of[-1,1])for(let d of[1.4,-.4,-1.5]){let m=Gs(D(r,_t(.45,.45,.4,10),e.tread,u*1.05,.45,d));m.rotation.z=Math.PI/2,f.push(m)}o=new bt,o.position.set(0,1.45,-.8),r.add(o),D(o,_t(.55,.65,.35,8),e.steel,0,.15,0),l=new bt,l.position.y=.3,l.rotation.x=.7,o.add(l),D(l,_t(.22,.28,1.8,10),e.steel,0,.9,0),D(l,Pi("mring",()=>new xr(.24,.05,6,12)),e.red,0,1.8,0,!1).rotation.x=Math.PI/2,c={z:.4,y:3.2}}else if(s==="drone"){D(r,J(1,.35,1),i,0,0,0),D(r,Qi(.4,10,6),n,0,.2,0);for(let u=0;u<4;u++){let d=Math.PI/4+u*Math.PI/2;D(r,J(.12,.08,.9),n,Math.sin(d)*.45,.1,Math.cos(d)*.45,!1).rotation.y=d,h.push(Gs(D(r,_t(.48,.48,.03,14),e.rotor,Math.sin(d)*.85,.22,Math.cos(d)*.85,!1))),D(r,J(.1,.06,.1),e.redSoft,Math.sin(d)*.85,.12,Math.cos(d)*.85,!1)}D(r,Qi(.15,8,6),e.red,0,0,.52,!1),D(r,_t(.05,.05,.6,6),e.steel,0,-.25,.3,!1).rotation.x=Math.PI/2,c={z:.7,y:0}}else if(s==="heli"||s==="gunship"){let u=s==="gunship";h=sv(r,i,n,e,u?2.1:1,u),c={z:u?5.5:2.4,y:u?-1:-.3}}else if(s==="bunker"){D(r,_t(3.1,3.6,1.5,10),i,0,.75,0),D(r,_t(2.5,3.1,.9,10),i,0,1.95,0),D(r,_t(3.13,3.13,.16,10),e.red,0,1.38,0,!1);for(let u=0;u<14;u++){let d=u/14*Math.PI*2,m=D(r,Qi(.55,6,4),e.sand,Math.sin(d)*4,.3,Math.cos(d)*4);m.scale.set(1.3,.55,.8),m.rotation.y=d+Math.PI/2}D(r,_t(.05,.06,2.6,4),e.steel,1.6,3.4,-1.2,!1),D(r,Qi(.12,6,4),e.red,1.6,4.75,-1.2,!1),o=new bt,o.position.set(0,2.4,0),r.add(o),D(o,_t(1.1,1.45,.9,8),n,0,.45,0),D(o,J(1.2,.14,.14),e.red,0,.6,1.05,!1),l=new bt,l.position.set(0,.45,.7),o.add(l);for(let u of[-.35,.35])D(l,_t(.13,.16,2.4,8),e.steel,u,0,1.2).rotation.x=Math.PI/2,D(l,J(.3,.3,.36),n,u,0,2.4);c={z:3.3,y:2.9}}else if(s==="boss"){D(r,J(5.2,1.3,7.6),n,0,1.3,0),D(r,J(5.4,1,6.4),i,0,2.4,-.3),D(r,J(5.4,.8,1.6),i,0,2,3.5).rotation.x=.55,D(r,J(6.6,1.3,.5),n,0,1.1,4.3).rotation.x=-.3;for(let u=0;u<5;u++)D(r,Tr(.28,.9,5),e.steel,-2.6+u*1.3,1.1,4.75).rotation.x=Math.PI/2;for(let u of[-1,1])D(r,J(1.4,1.9,8),e.tread,u*3,1,0),D(r,J(.12,1,7),i,u*3.75,1.5,0),D(r,J(.08,.2,6.2),e.red,u*2.72,2.4,-.3,!1),D(r,_t(.3,.36,1.4,8),e.steel,u*1.9,3.4,-3),D(r,_t(.24,.24,.1,8),e.red,u*1.9,4.12,-3,!1);o=new bt,o.position.set(0,2.9,-.5),r.add(o),D(o,_t(1.9,2.3,1.2,8),i,0,.6,0),D(o,_t(1.5,1.9,.3,8),n,0,1.3,0),D(o,uo(.62,1),e.red,0,1.6,-.6,!1);for(let u of[-1,1]){D(o,J(.9,.9,1.8),n,u*2.3,.7,0);for(let d=0;d<4;d++)D(o,J(.22,.22,.1),e.red,u*2.3+(d%2?.2:-.2),.5+Math.floor(d/2)*.4,.92,!1)}l=new bt,l.position.set(0,.6,1.8),o.add(l);for(let u of[-.55,.55])D(l,_t(.24,.3,4.4,10),e.steel,u,0,2.2).rotation.x=Math.PI/2,D(l,J(.6,.6,.7),n,u,0,4.4);c={z:6.4,y:3.5}}return ui(r),o&&ui(o),l&&ui(l),{root:a,chassis:r,turret:o,barrelPivot:l,tip:c,mats:[i,n],rotors:h,wheels:f}}function wf(s){let t=Gi(),e=new bt,i=new bt;e.add(i);let n=te(10133647,{rough:.85,metal:.05}),a=te(4015672,{rough:.7,metal:.2}),r=te(s,{rough:.4,metal:.4});D(i,_t(5.2,5.6,.4,12),t.concrete,0,.2,0),D(i,J(4.2,2.4,3.4),n,0,1.6,0),D(i,J(4.6,.3,3.8),a,0,2.95,0),D(i,J(1,1.6,.1),a,0,1.2,1.72);for(let c of[-1.4,1.4])D(i,J(.8,.5,.08),t.cyan,c,1.9,1.72,!1);D(i,J(4.25,.18,3.45),r,0,2.6,0,!1),D(i,_t(.22,.3,3.4,6),t.steel,1.3,4.6,-.8),D(i,_t(.04,.04,3.8,4),t.steel,-1.6,4.9,.9,!1),D(i,J(1.3,.7,.04),r,-.95,6.4,.9,!1);for(let c=0;c<22;c++){let h=c/22*Math.PI*2;if(Math.abs(Math.sin(h*.5-.3))<.12)continue;let f=D(i,Qi(.6,6,4),t.sand,Math.sin(h)*6.2,.35,Math.cos(h)*6.2);f.scale.set(1.3,.6,.8),f.rotation.y=h+Math.PI/2}ui(i);let o=new bt;o.position.set(1.3,6.4,-.8),e.add(o),D(o,Pi("dish",()=>new Ii(1.3,12,6,0,Math.PI*2,0,1.1)),t.steelLight,0,0,.3).rotation.x=-Math.PI/2+.4,D(o,_t(.05,.05,1.1,4),t.steel,0,.2,.9,!1).rotation.x=Math.PI/2;let l=D(e,Qi(.22,8,6),t.green,-1.6,6.85,.9,!1);return{g:e,dish:o,beacon:l,mats:[n,a,r]}}function Ef(){let s=Gi(),t=new bt;D(t,J(2.3,.7,4),s.charred,0,.55,0),D(t,J(2.5,.5,3.2),s.charred,0,1.1,-.2).rotation.z=.08;for(let i of[-1,1])D(t,J(.7,.8,4.3),s.tread,i*1.4,.35,0).rotation.x=i*.04;return D(t,_t(.9,1.1,.6,7),s.charred,.6,1.5,.9).rotation.set(.5,.4,.9),D(t,_t(.1,.13,2.4,6),s.steel,1.8,.6,1.9).rotation.set(1.3,.6,0),ui(t),t}function po(s){let t=Gi(),e=new bt;D(e,J(.6,.22,.6),te(s,{rough:.4,metal:.5}),0,0,0),D(e,Qi(.12,8,6),t.cyan,0,0,.34,!1);let i=[];for(let n=0;n<4;n++){let a=Math.PI/4+n*Math.PI/2;i.push(D(e,_t(.28,.28,.02,12),t.rotor,Math.sin(a)*.5,.14,Math.cos(a)*.5,!1))}return{g:e,rotors:i}}function mo(){let s=Gi(),t=new bt;D(t,_t(.55,.38,6,8),s.jet,0,0,0).rotation.x=Math.PI/2,D(t,Tr(.55,1.8,8),s.jet,0,0,3.9).rotation.x=Math.PI/2,D(t,J(7.2,.14,1.7),s.jet,0,0,.2),D(t,J(2.8,.12,.8),s.jet,0,.1,-2.6),D(t,J(.14,1.3,1),s.jetDark,0,.7,-2.6),D(t,J(.6,.3,1.1),s.glass,0,.45,1.8,!1);for(let e of[-1,1])D(t,J(.5,.06,1.6),s.band,e*3,.09,.2,!1),D(t,_t(.18,.18,1.2,8),s.jetDark,e*1.8,-.3,.4).rotation.x=Math.PI/2;return D(t,Tr(.34,1.6,8),si(5,2.2,.6),0,0,-3.8,!1).rotation.x=-Math.PI/2,ui(t),t}function go(){let s=Gi(),t=new bt,e=new bt;t.add(e),D(e,J(1.5,1.5,1.5),s.wood,0,.75,0),D(e,J(1.56,.2,1.56),s.crateAcc,0,1.2,0,!1),D(e,J(1.56,.2,1.56),s.crateAcc,0,.3,0,!1),ui(e);let i=new bt;t.add(i),i.position.y=4.6;let n=8;for(let r=0;r<n;r++){let o=new Xt(Pi("chuteSeg",()=>new Ii(2.4,3,6,0,Math.PI*2/n,0,Math.PI/2.2)),r%2?s.chute:s.chute2);o.rotation.y=r*Math.PI*2/n,i.add(o)}for(let r=0;r<4;r++){let o=Math.PI/4+r*Math.PI/2,l=D(i,_t(.02,.02,3.6,3),s.steel,Math.sin(o)*1.1,-1.6,Math.cos(o)*1.1,!1);l.rotation.z=Math.sin(o)*.36,l.rotation.x=-Math.cos(o)*.36}let a=D(t,Pi("beam",()=>new Ee(.9,.9,30,16,1,!0)),new ye({color:new ct(1.6,1.2,.3),transparent:!0,opacity:.22,blending:ke,depthWrite:!1,side:ci}),0,15,0,!1);return a.visible=!1,{g:t,box:e,chute:i,beam:a}}function xo(){let s=Gi(),t=new bt;return D(t,_t(.55,.55,1.3,12),s.barrel,0,.65,0),D(t,_t(.575,.575,.18,12),s.band,0,.95,0,!1),D(t,_t(.575,.575,.18,12),s.band,0,.35,0,!1),D(t,_t(.5,.5,.04,12),s.barrelTop,0,1.31,0,!1),t}function vo(){let s=Gi(),t=new bt;return D(t,J(1.4,1.4,1.4),s.wood,0,.7,0),t}function yo(){let s=Gi(),t=new bt;D(t,_t(.5,.6,.22,10),s.mineMat,0,.11,0,!1);let e=D(t,Qi(.12,8,6),s.red,0,.27,0,!1);return{g:t,light:e}}function _o(){let s=new bt,t=si(3,.5,.6);return D(s,J(.9,.3,.3),t,0,0,0,!1),D(s,J(.3,.9,.3),t,0,0,0,!1),s}function Tf(){let s=Gi(),t=new bt;return D(t,Pi("rkb",()=>new Ee(.1,.1,.8,6).rotateX(Math.PI/2)),s.steelLight,0,0,0,!1),D(t,Pi("rkn",()=>new Ci(.1,.3,6).rotateX(Math.PI/2).translate(0,0,.55)),s.red,0,0,0,!1),t}var fe=108,Wi=98,Fn=-1.15,bi=fe+26,Ar=new C(0,1,0),Ke=new $t,Ne=new ii,hh=new ii,je=new C,Qe=new C,Af=new C,Jt=new ct,tn=new ct,rv=`
uniform float uTime; uniform float uCloud; varying vec2 vWxz;
float ih_h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ih_n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(ih_h(i), ih_h(i + vec2(1.0, 0.0)), f.x), mix(ih_h(i + vec2(0.0, 1.0)), ih_h(i + vec2(1.0, 1.0)), f.x), f.y); }
float ih_cloud(vec2 w){ vec2 p = w * 0.017 + vec2(uTime * 0.022, uTime * 0.009);
  float n = ih_n(p) * 0.62 + ih_n(p * 2.3 + 7.0) * 0.38; return mix(1.0, uCloud, smoothstep(0.5, 0.72, n)); }
`,av=`#include <project_vertex>
#ifdef USE_INSTANCING
  vWxz = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xz;
#else
  vWxz = (modelMatrix * vec4(transformed, 1.0)).xz;
#endif`;function Rf(s,t){s.uniforms.uTime=t.time,s.uniforms.uCloud=t.cloud,s.vertexShader=`varying vec2 vWxz;
`+s.vertexShader.replace("#include <project_vertex>",av),s.fragmentShader=rv+s.fragmentShader}function uh(s,t){Rf(s,t),t.cloud.value<.99&&(s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight *= ih_cloud(vWxz);
#include <opaque_fragment>`))}var ov="varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",lv=`uniform vec3 top; uniform vec3 hor; uniform vec3 bot; uniform vec3 sunDir; uniform vec3 sunCol; uniform float uNight; varying vec3 vW;
float sh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){ vec3 d = normalize(vW - cameraPosition); float y = d.y;
 vec3 c = y > 0.0 ? mix(hor, top, pow(clamp(y,0.0,1.0), 0.55)) : mix(hor, bot, clamp(-y*3.0,0.0,1.0));
 float s = max(dot(d, normalize(sunDir)), 0.0);
 c += sunCol*(pow(s, 900.0)*6.0 + pow(s, 12.0)*0.35);
 vec3 cell = floor(d * 240.0); float st = sh(cell.xy + cell.z * 7.31);
 c += vec3(step(0.9965, st) * (0.6 + 0.8 * sh(cell.zy))) * uNight * smoothstep(0.03, 0.35, y);
 gl_FragColor = vec4(c, 1.0);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function cv(s,t,e){let n=no(s),a=[{c:8,a:.5},{c:16,a:.3},{c:48,a:.2}].map(x=>({...x,l:Float32Array.from({length:x.c*x.c},()=>n())})),r=new Float32Array(256*256);for(let x=0;x<256;x++)for(let g=0;g<256;g++){let p=0;for(let y of a){let b=g/256*y.c,v=x/256*y.c,P=Math.floor(b),E=Math.floor(v),R=b-P,A=v-E;R=R*R*(3-2*R),A=A*A*(3-2*A);let S=P%y.c,_=(P+1)%y.c,I=E%y.c,L=(E+1)%y.c,N=y.l,G=y.c;p+=y.a*(N[I*G+S]*(1-R)*(1-A)+N[I*G+_]*R*(1-A)+N[L*G+S]*(1-R)*A+N[L*G+_]*R*A)}e==="desert"&&(p=p*.6+.4*(.5+.5*Math.sin((x+p*60)/256*Ct*6))),r[x*256+g]=p}let o=document.createElement("canvas");o.width=o.height=256;let l=document.createElement("canvas");l.width=l.height=256;let c=o.getContext("2d"),h=l.getContext("2d"),f=c.createImageData(256,256),u=h.createImageData(256,256),d=3.2;for(let x=0;x<256;x++)for(let g=0;g<256;g++){let p=x*256+g,y=r[p],b=n()<.04?(n()-.5)*.25:0,v=Math.max(0,Math.min(1,.9+(y-.5)*t*2.2+b*t*3));f.data[p*4]=f.data[p*4+1]=f.data[p*4+2]=Math.round(v*255),f.data[p*4+3]=255;let P=(r[x*256+(g+1)%256]-r[x*256+(g-1+256)%256])*d,E=(r[(x+1)%256*256+g]-r[(x-1+256)%256*256+g])*d,R=Math.hypot(P,E,1);u.data[p*4]=Math.round((-P/R*.5+.5)*255),u.data[p*4+1]=Math.round((-E/R*.5+.5)*255),u.data[p*4+2]=Math.round((1/R*.5+.5)*255),u.data[p*4+3]=255}c.putImageData(f,0,0),h.putImageData(u,0,0);let m=x=>{let g=new vn(x);return g.wrapS=g.wrapT=jn,g.anisotropy=8,g};return{map:m(o),normal:m(l)}}var Mo=class{constructor(t,e,i,n){this.scene=t,this.tier=i,this.env=n,this.b=ns.find(a=>a.id===e)||ns[0],this.group=new bt,t.add(this.group),this.seed=Math.floor(Math.random()*1e9),this.noise=hf(this.seed),this.rng=no(this.seed+7),this.U={time:{value:0},cloud:{value:this.b.clouds||1}},this.timeU=this.U.time,this.lakes=[],this.trees=[],this.rocks=[],this.falling=[],this.propSpots=[],this.clouds=[],this.wrecks=[],this.walls=[],this.treeSets={},this.cell=8,this.cols=Math.ceil(bi*2/this.cell),this.grid=new Map,this.treesDown=0,this.build()}rawHeight(t,e){let i=Math.sqrt(t*t+e*e),n=this.noise.fbm(t*.016+3.1,e*.016-7.7,4)*5.2;n*=.25+.75*yn(10,45,i),n+=this.noise.n2(t*.09,e*.09)*.35;for(let a of this.lakes){let r=t-a.x,o=e-a.z,l=Math.sqrt(r*r+o*o)/a.r;l<1.5&&(n-=(1-yn(.5,1.4,l))*3.6)}if(i>fe-16){let a=(i-(fe-16))/16;n+=a*a*12+Math.abs(this.noise.n2(t*.12,e*.12))*3*a}return n}buildHeightmap(){let t=bi*2+1;this.hn=t,this.hm=new Float32Array(t*t);for(let e=0;e<t;e++)for(let i=0;i<t;i++)this.hm[e*t+i]=this.rawHeight(i-bi,e-bi)}height(t,e){let i=t+bi,n=e+bi,a=this.hn;i<0&&(i=0),n<0&&(n=0),i>a-1.001&&(i=a-1.001),n>a-1.001&&(n=a-1.001);let r=i|0,o=n|0,l=i-r,c=n-o,h=o*a+r,f=this.hm,u=f[h],d=f[h+1],m=f[h+a],x=f[h+a+1];return u+(d-u)*l+(m-u)*c+(u-d-m+x)*l*c}isBlocked(t,e){return t*t+e*e>Wi*Wi||this.height(t,e)<Fn+.4}isLand(t,e,i=.6){return this.height(t,e)>Fn+i&&t*t+e*e<(fe-12)**2}addCol(t){let e=Math.floor((t.x+bi)/this.cell),i=Math.floor((t.z+bi)/this.cell),n=e+i*this.cols,a=this.grid.get(n);a||(a=[],this.grid.set(n,a)),a.push(t)}query(t,e,i,n){let a=this.cell,r=Math.floor((t-i-3+bi)/a),o=Math.floor((t+i+3+bi)/a),l=Math.floor((e-i-3+bi)/a),c=Math.floor((e+i+3+bi)/a);for(let h=l;h<=c;h++)for(let f=r;f<=o;f++){let u=this.grid.get(f+h*this.cols);if(u)for(let d=0;d<u.length;d++){let m=u[d];if(!m.alive)continue;let x=t-m.x,g=e-m.z,p=i+m.r,y=x*x+g*g;if(y<p*p&&n(m,x,g,Math.sqrt(y))===!0)return}}}near(t,e,i,n=!1){let a=!1;return this.query(t,e,i,r=>{if(!(n&&r.type==="tree"))return a=!0,!0}),a}findSpot(t,e,i,n=[]){for(let a=0;a<200;a++){let r=this.rng()*Ct,o=t+this.rng()*(e-t),l=Math.cos(r)*o,c=Math.sin(r)*o;if(!this.isLand(l,c,1)||this.near(l,c,i,!0)||n.some(f=>(f.x-l)**2+(f.z-c)**2<f.r*f.r))continue;let h=!0;for(let f=0;f<8;f++){let u=f/8*Ct;this.isLand(l+Math.cos(u)*i*.8,c+Math.sin(u)*i*.8,.6)||(h=!1)}if(h)return this.clearArea(l,c,i),{x:l,z:c}}return null}clearArea(t,e,i){this.query(t,e,i,n=>{n.type==="tree"&&(n.alive=!1,n.gone=!0,this.setTree(n))});for(let n of Object.values(this.treeSets))n.meshes.forEach(a=>a.instanceMatrix.needsUpdate=!0);this.propSpots=this.propSpots.filter(n=>(n.x-t)**2+(n.z-e)**2>(i+1)**2)}build(){let t=this.rng,i=this.b.liquid==="lava"?3+Math.floor(t()*2):2+Math.floor(t()*2);for(let n=0;n<i*10&&this.lakes.length<i;n++){let a=t()*Ct,r=36+t()*46,o=8+t()*7,l={x:Math.cos(a)*r,z:Math.sin(a)*r,r:o};this.lakes.every(c=>Math.hypot(c.x-l.x,c.z-l.z)>c.r+l.r+12)&&this.lakes.push(l)}this.buildHeightmap(),this.buildLights(),this.buildTerrain(),this.buildSky(),this.buildStructures(),this.buildTrees(),this.buildRocks(),this.buildGrass(),this.buildProps(),this.buildClouds()}buildLights(){let t=this.b;this.scene.fog=new Ta(t.fog,t.fogNear,t.fogFar),this.scene.background=new ct(t.fog),this.hemi=new Va(t.hemiSky,t.hemiGround,t.hemiI),this.group.add(this.hemi),this.sun=new Xa(t.sun,t.sunI),this.sunDir=new C(...t.sunDir).normalize(),this.sun.castShadow=this.tier!=="low";let e=this.tier==="high"?2048:1024;this.sun.shadow.mapSize.set(e,e);let i=this.sun.shadow.camera;i.left=-46,i.right=46,i.top=46,i.bottom=-46,i.near=1,i.far=220,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.06,this.group.add(this.sun),this.group.add(this.sun.target)}followSun(t,e){let i=.08984375,n=Math.round(t/i)*i,a=Math.round(e/i)*i;this.sun.position.set(n+this.sunDir.x*90,this.sunDir.y*90,a+this.sunDir.z*90),this.sun.target.position.set(n,0,a)}buildTerrain(){let t=this.b,e=bi*2,i=this.tier==="high"?180:this.tier==="medium"?140:100,n=new vi(e,e,i,i);n.rotateX(-Math.PI/2);let a=n.attributes.position,r=new Float32Array(a.count*3),o=t.ground.map(g=>new ct(g)),l=new ct(t.sand),c=new ct(t.cliff),h=new ct(t.rock),f=new ct(t.liquid==="lava"?1707272:t.sand);for(let g=0;g<a.count;g++){let p=a.getX(g),y=a.getZ(g),b=this.height(p,y);a.setY(g,b);let v=this.noise.n2(p*.045+11,y*.045-4)*.5+.5,P=this.noise.n2(p*.16,y*.16)*.5+.5;Jt.copy(o[0]).lerp(o[1],yn(.25,.75,v)),P>.62&&Jt.lerp(o[2],yn(.62,.8,P)),P<.3&&Jt.lerp(o[3],yn(.3,.12,P));let E=Math.abs(this.height(p+1,y)-this.height(p-1,y))+Math.abs(this.height(p,y+1)-this.height(p,y-1));E>1&&Jt.lerp(h,yn(1,2.4,E)*.75);let R=yn(Fn+1.1,Fn+.1,b);R>0&&Jt.lerp(t.liquid==="lava"?f:l,R);let A=Math.sqrt(p*p+y*y);A>fe-12&&Jt.lerp(c,yn(fe-12,fe+4,A));let S=(.96+this.rng()*.08)*1.1;r[g*3]=Jt.r*S,r[g*3+1]=Jt.g*S,r[g*3+2]=Jt.b*S}n.setAttribute("color",new le(r,3)),n.computeVertexNormals();let u=cv(this.seed,t.detail??.2,t.id),d=e/8;u.map.repeat.set(d,d),u.normal.repeat.set(d,d);let m=new Ce({vertexColors:!0,map:u.map,normalMap:this.tier==="low"?null:u.normal,normalScale:new ot(.85,.85),roughness:.94,metalness:0});this.tier==="low"&&u.normal.dispose(),m.onBeforeCompile=g=>uh(g,this.U),this.terrain=new Xt(n,m),this.terrain.receiveShadow=this.tier!=="low",this.group.add(this.terrain);let x;t.liquid==="lava"?(x=new Ce({color:1115395,emissive:16777215,roughness:.6,metalness:0}),x.onBeforeCompile=g=>{Rf(g,this.U),g.fragmentShader=g.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { vec2 wp = vWxz; float t = uTime;
          float n = ih_n(wp * 0.22 + vec2(t * 0.05, t * 0.03)) * 0.6 + ih_n(wp * 0.7 - t * 0.07 + 5.0) * 0.4;
          float crust = smoothstep(0.42, 0.68, n); float pulse = 0.8 + 0.2 * sin(t * 2.0 + wp.x * 0.3);
          vec3 hot = mix(vec3(5.0, 1.1, 0.12), vec3(7.5, 3.6, 0.6), ih_n(wp * 1.6 + t * 0.35)) * pulse;
          totalEmissiveRadiance = mix(hot, vec3(0.05, 0.012, 0.006), crust);
          diffuseColor.rgb = mix(vec3(0.06, 0.02, 0.01), vec3(0.09, 0.08, 0.075), crust); }`)}):(x=new Ce({color:t.water,roughness:.06,metalness:.1,transparent:!0,opacity:.86,emissive:t.water,emissiveIntensity:t.night?.05:.15}),x.onBeforeCompile=g=>{uh(g,this.U),g.fragmentShader=g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= 0.85 + 0.3 * ih_n(vWxz * 0.12 + uTime * 0.05);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          { vec2 wp = vWxz; float t = uTime;
            float a1 = wp.x * 0.42 + t * 1.2, a2 = wp.y * 0.36 - t * 0.9, a3 = (wp.x + wp.y) * 0.85 - t * 1.9;
            float nx = cos(a1) * 0.21 + cos(a3) * 0.15 + (ih_n(wp * 0.8 + t * 0.4) - 0.5) * 0.5;
            float nz = cos(a2) * 0.18 + cos(a3) * 0.15 + (ih_n(wp * 0.8 - t * 0.3 + 3.0) - 0.5) * 0.5;
            vec3 pn = normalize(vec3(-nx, 1.0, -nz));
            normal = normalize((viewMatrix * vec4(pn, 0.0)).xyz); }`)}),this.water=new Xt(new vi(fe*2,fe*2,1,1),x),this.water.rotation.x=-Math.PI/2,this.water.position.y=Fn,this.water.receiveShadow=this.tier==="high"&&t.liquid!=="lava",this.group.add(this.water)}buildSky(){let t=this.b,e=new _e({uniforms:{top:{value:new ct(t.skyTop)},hor:{value:new ct(t.skyHor)},bot:{value:new ct(t.fog)},sunDir:{value:this.sunDir.clone()},sunCol:{value:new ct(t.sun)},uNight:{value:t.night?1:0}},vertexShader:ov,fragmentShader:lv,side:Ze,depthWrite:!1,fog:!1});this.sky=new Xt(new Ii(480,32,16),e),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.group.add(this.sky)}buildStructures(){let t=this.rng,e=this.b,i=this.tier==="low",n=(u,d,m)=>{for(let x=0;x<60;x++){let g=t()*Ct,p=u+t()*(d-u),y=Math.cos(g)*p,b=Math.sin(g)*p;if(this.isLand(y,b,1)&&!this.near(y,b,m))return[y,b]}return null},a=[],r=new ct(e.wall),o=(u,d,m,x,g,p)=>{a.push({x:u,z:d,yaw:m,sx:x,sy:g,sz:p,c:Jt.copy(r).offsetHSL(0,0,(t()-.5)*.1).getHex()});let y=Math.max(1,Math.round(x/1.3));for(let b=0;b<y;b++){let v=(b+.5)/y-.5,P={x:u+Math.cos(m)*x*v,z:d-Math.sin(m)*x*v,r:Math.max(.7,p*.9),alive:!0,type:"wall"};this.addCol(P)}},l=i?4:8;for(let u=0;u<l;u++){let d=n(22,fe-22,7);if(!d)continue;let[m,x]=d,g=t()*Ct,p=6+t()*4;[[0,p/2],[Math.PI/2,p/2],[Math.PI,p/2],[-Math.PI/2,p/2]].forEach(([b,v],P)=>{if(t()<.3&&P>0)return;let E=m+Math.sin(g+b)*v,R=x+Math.cos(g+b)*v,A=t()<.5?1:2;for(let S=0;S<A;S++){let _=p/A*(.6+t()*.35),I=A===1?0:(S-.5)*(p/2),L=E+Math.cos(g+b)*I,N=R-Math.sin(g+b)*I,G=1.2+t()*2.2;o(L,N,g+b,_,G,.7),t()<.5&&a.push({x:L,z:N,yaw:g+b+.1,sx:_*.4,sy:.8,sz:.75,yOff:G,c:r.getHex()})}});for(let b=0;b<6;b++){let v=t()*Ct,P=t()*p*.7;a.push({x:m+Math.cos(v)*P,z:x+Math.sin(v)*P,yaw:t()*Ct,sx:.4+t()*.7,sy:.3+t()*.5,sz:.4+t()*.6,c:r.getHex(),tilt:!0})}}if(a.length){let u=new Ge(new ni(1,1,1),new Ce({color:16777215,roughness:.92,metalness:.02,flatShading:!0}),a.length);a.forEach((d,m)=>{let x=this.height(d.x,d.z);d.tilt?Ne.setFromEuler(new Ve(t()*.6,d.yaw,t()*.6)):Ne.setFromAxisAngle(Ar,d.yaw),je.set(d.x,x+(d.yOff||0)+d.sy/2-.3,d.z),Qe.set(d.sx,d.sy,d.sz),Ke.compose(je,Ne,Qe),u.setMatrixAt(m,Ke),u.setColorAt(m,Jt.setHex(d.c))}),u.castShadow=!i,u.receiveShadow=this.tier==="high",u.frustumCulled=!1,u.instanceMatrix.needsUpdate=!0,this.group.add(u)}let c=[],h=i?3:6;for(let u=0;u<h;u++){let d=n(20,fe-20,5);if(!d)continue;let[m,x]=d,g=t()*Ct,p=2.8+t()*.8;for(let y=0;y<2;y++)for(let b=0;b<11;b++){let v=g+b/10*Math.PI*1.25+y*.07;c.push({x:m+Math.cos(v)*p,z:x+Math.sin(v)*p,y:y*.48,yaw:-v}),y===0&&b%2===0&&this.addCol({x:m+Math.cos(v)*p,z:x+Math.sin(v)*p,r:.75,alive:!0,type:"wall"})}}if(c.length){let u=new Ge(new Ii(.55,8,5),new Ce({color:e.id==="snow"?14015456:e.id==="volcano"?6969930:12098666,roughness:1,flatShading:!0}),c.length);c.forEach((d,m)=>{Ne.setFromAxisAngle(Ar,d.yaw),je.set(d.x,this.height(d.x,d.z)+.22+d.y,d.z),Qe.set(.8,.5,1.35),Ke.compose(je,Ne,Qe),u.setMatrixAt(m,Ke)}),u.castShadow=!i,u.frustumCulled=!1,u.instanceMatrix.needsUpdate=!0,this.group.add(u)}let f=[];for(let u=0;u<(i?3:5);u++){let d=n(24,fe-18,6);if(!d)continue;let m=t()*Ct;for(let x=0;x<5;x++){let g=d[0]+Math.cos(m)*(x-2)*2.6,p=d[1]+Math.sin(m)*(x-2)*2.6;this.isLand(g,p,.8)&&(f.push({x:g,z:p,yaw:t()*Ct}),this.addCol({x:g,z:p,r:.85,alive:!0,type:"wall"}))}}if(f.length){let u=(x,g,p)=>new ni(.2,.2,2.3).rotateX(x).rotateY(g).rotateZ(p),d=ji([u(.7,0,0),u(-.7,Math.PI/2,0),u(0,0,0).rotateX(Math.PI/2).rotateZ(.7)]).translate(0,.75,0),m=new Ge(d,new Ce({color:3948357,roughness:.5,metalness:.7,flatShading:!0}),f.length);f.forEach((x,g)=>{Ne.setFromAxisAngle(Ar,x.yaw),je.set(x.x,this.height(x.x,x.z),x.z),Qe.set(1,1,1),Ke.compose(je,Ne,Qe),m.setMatrixAt(g,Ke)}),m.castShadow=!i,m.frustumCulled=!1,m.instanceMatrix.needsUpdate=!0,this.group.add(m)}for(let u=0;u<(i?2:4);u++){let d=n(25,fe-20,5);if(!d)continue;let m=Ef();m.position.set(d[0],this.height(d[0],d[1])-.15,d[1]),m.rotation.set((t()-.5)*.15,t()*Ct,(t()-.5)*.15),m.traverse(x=>{x.isMesh&&(x.castShadow=!i,x.userData.sharedMat=!0)}),this.group.add(m),this.wrecks.push({x:d[0],z:d[1],t:t()*5}),this.addCol({x:d[0],z:d[1],r:2.5,alive:!0,type:"wall"})}}treeGeos(t){return t==="pine"?[new Ee(.2,.3,1.5,6).translate(0,.75,0),ji([new Ci(2,2.6,8).translate(0,2.4,0),new Ci(1.55,2.2,8).translate(0,3.6,0)]),new Ci(1,1.9,8).translate(0,4.9,0)]:t==="cactus"?[new Ee(.42,.5,3.4,8).translate(0,1.7,0),ji([new Ee(.27,.27,1.2,7).translate(-1,2.35,0),new Ee(.25,.25,.8,7).rotateZ(Math.PI/2).translate(-.6,1.8,0),new Ee(.25,.25,1,7).translate(.95,2,0),new Ee(.23,.23,.75,7).rotateZ(Math.PI/2).translate(.58,1.55,0)]),new Fe(.34,0).translate(0,3.5,0)]:t==="dead"?[new Ee(.16,.34,3.4,6).translate(0,1.7,0),ji([new Ee(.06,.12,1.6,5).translate(0,.8,0).rotateZ(.9).translate(0,2.4,0),new Ee(.05,.1,1.3,5).translate(0,.65,0).rotateZ(-.8).translate(0,2.9,0),new Ee(.05,.1,1.1,5).translate(0,.55,0).rotateX(.9).translate(0,2,0)]),ji([new Fe(.13,0).translate(1.2,3.25,0),new Fe(.11,0).translate(-.9,3.65,0),new Fe(.12,0).translate(0,3.45,0)])]:t==="bush"?[new Fe(1,1).scale(1,.7,1).translate(0,.55,0),new Fe(.72,1).translate(.65,.5,.3),new Fe(.62,1).translate(-.55,.45,-.25)]:[new Ee(.22,.36,2.7,6).translate(0,1.35,0),new Fe(1.75,1).translate(0,3.4,0),new Fe(1.2,1).translate(.35,4.6,.15)]}buildTrees(){let t=this.rng,e=this.b,i=this.tier==="high"?360:this.tier==="medium"?270:180,n=[...new Set(e.trees)];for(let o of n){let l=Math.ceil(i*e.trees.filter(f=>f===o).length/e.trees.length)+2,c=[.9,.75,.75].map(f=>new Ce({color:16777215,flatShading:!0,roughness:f})),h=this.treeGeos(o).map((f,u)=>{let d=new Ge(f,c[u],l);return d.castShadow=this.tier!=="low",d.frustumCulled=!1,this.group.add(d),d});this.treeSets[o]={meshes:h,n:0,max:l}}let a=0,r=0;for(;a<i&&r<i*40;){r++;let o=t()*Ct,l=Math.sqrt(t())*(fe-9),c=Math.cos(o)*l,h=Math.sin(o)*l;if(l<16||!this.isLand(c,h,.7)||this.noise.fbm(c*.028+40,h*.028+9,3)<-.06&&t()>.12||this.near(c,h,2.4))continue;let u=e.trees[Math.floor(t()*e.trees.length)],d=this.treeSets[u];if(d.n>=d.max)continue;let m=u==="bush"?.8+t()*.5:.78+t()*.6,x={x:c,z:h,s:m,rot:t()*Ct,alive:!0,fall:0,fv:0,fdx:0,fdz:1,sink:0,timer:0,gone:!1,set:u,i:d.n,type:"tree",bush:u==="bush",r:(u==="cactus"?.55:u==="bush"?.9:u==="dead"?.5:.7)*m,col:new ct};this.colorTree(x,u),d.n++,this.trees.push(x),this.addCol(x),this.setTree(x),a++}for(let o of Object.values(this.treeSets))for(let l of o.meshes)l.count=o.n,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0)}colorTree(t,e){let i=this.rng,n=this.b,[a,r,o]=this.treeSets[e].meshes,l=this.treeSets[e].n,c=n.leaves,h=()=>Jt.setHex(c[Math.floor(i()*c.length)]).offsetHSL((i()-.5)*.02,0,(i()-.5)*.08);e==="cactus"?(Jt.setHex(5216837).offsetHSL(0,0,(i()-.5)*.06),a.setColorAt(l,Jt),r.setColorAt(l,Jt),t.col.copy(Jt),o.setColorAt(l,tn.setHex(n.flowers?n.flowers[Math.floor(i()*n.flowers.length)]:16735370))):e==="dead"?(Jt.setHex(n.id==="desert"?10257512:n.trunk).offsetHSL(0,0,(i()-.5)*.05),a.setColorAt(l,Jt),r.setColorAt(l,Jt),o.setColorAt(l,tn.setHex(n.id==="volcano"?16742954:6969928)),t.col.setHex(n.id==="volcano"?16738842:9075304)):e==="bush"?(h(),t.col.copy(Jt),r.setColorAt(l,Jt),tn.copy(Jt).multiplyScalar(.8),a.setColorAt(l,tn),tn.copy(Jt).offsetHSL(.02,.04,.05),n.id==="snow"&&tn.lerp(new ct(16054527),.7),o.setColorAt(l,tn)):(Jt.setHex(n.trunk).offsetHSL(0,0,(i()-.5)*.06),a.setColorAt(l,Jt),h(),r.setColorAt(l,Jt),t.col.copy(Jt),e==="pine"&&n.id==="snow"?tn.copy(Jt).lerp(new ct(16054527),.75):tn.copy(Jt).offsetHSL(.02,.05,.06),o.setColorAt(l,tn))}setTree(t){hh.setFromAxisAngle(Ar,t.rot),t.fall>0?(Af.set(t.fdz,0,-t.fdx).normalize(),Ne.setFromAxisAngle(Af,t.fall*(t.bush?.6:1.48)),Ne.multiply(hh)):Ne.copy(hh);let e=t.gone?1e-4:t.bush&&t.fall>0?t.s*Math.max(.05,1-t.fall*.7):t.s;Qe.set(e,e,e),je.set(t.x,this.height(t.x,t.z)-.15-t.sink,t.z),Ke.compose(je,Ne,Qe);for(let i of this.treeSets[t.set].meshes)i.setMatrixAt(t.i,Ke)}knockTree(t,e,i,n=!1){if(!t.alive)return!1;t.alive=!1;let a=Math.hypot(e,i)||1;t.fdx=e/a,t.fdz=i/a,t.fall=.001,t.fv=n?2.4:.8,t.timer=0,this.falling.push(t),this.treesDown++;let r=this.height(t.x,t.z);return this.b.id==="volcano"&&!t.bush?this.env.fx.spark(t.x,r+3,t.z,10,4.5,1.6,.3,6,.9):this.env.fx.leaves(t.x,r+(t.bush?1:3.2)*t.s,t.z,t.col,t.bush?10:16),this.env.audio.play("tree",t.bush?.5:.8,.8+Math.random()*.4),!0}buildRocks(){let t=this.rng,e=this.b,i=46,n=90,a=i+n,r=new Ge(new Fa(1,0),new Ce({color:16777215,flatShading:!0,roughness:.9}),a);r.castShadow=this.tier!=="low",r.receiveShadow=this.tier==="high",r.frustumCulled=!1;let o=0,l=0,c=(h,f,u,d,m,x)=>{if(Ne.setFromEuler(new Ve(t()*.6,t()*Ct,t()*.6)),je.set(h,this.height(h,f)-d*.25,f),Qe.set(u,d,m),Ke.compose(je,Ne,Qe),r.setMatrixAt(o,Ke),Jt.setHex(e.rock).offsetHSL(0,(t()-.5)*.05,(t()-.5)*.12),r.setColorAt(o,Jt),x){let g={x:h,z:f,r:Math.max(u,m)*.85,alive:!0,type:"rock"};this.rocks.push(g),this.addCol(g)}o++};for(;o<i&&l<800;){l++;let h=t()*Ct,f=18+t()*(fe-30),u=Math.cos(h)*f,d=Math.sin(h)*f;if(!this.isLand(u,d,.3)||this.near(u,d,3))continue;let m=.9+t()*1.5;c(u,d,m*(.9+t()*.5),m*(.6+t()*.5),m*(.9+t()*.5),!0)}for(let h=0;h<n&&o<a;h++){let f=h/n*Ct+t()*.05,u=fe-3+t()*10,d=Math.cos(f)*u,m=Math.sin(f)*u,x=3+t()*4;c(d,m,x*(1+t()*.4),x*(.8+t()*.9),x*(1+t()*.4),!1)}r.count=o,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),this.group.add(r)}buildGrass(){let t=this.rng,e=this.b,i=this.tier==="high"?4200:this.tier==="medium"?2200:800;(e.id==="desert"||e.id==="volcano")&&(i=Math.floor(i*.4));let n=[];for(let h=0;h<5;h++){let f=new Ci(.09,.8+h*.12,3).translate(0,.4+h*.06,0);f.rotateZ((h-2)*.25),f.rotateY(h*1.25),f.translate((h-2)*.1,0,h%2*.12-.06),n.push(f)}let a=ji(n),r=new Ce({color:16777215,roughness:1,metalness:0});r.onBeforeCompile=h=>{uh(h,this.U),h.vertexShader=`varying float vGH;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vGH = clamp(position.y / 1.1, 0.0, 1.0);
      #ifdef USE_INSTANCING
        float ph = instanceMatrix[3].x * 0.35 + instanceMatrix[3].z * 0.27;
      #else
        float ph = 0.0;
      #endif
      transformed.x += sin(uTime * 2.1 + ph) * 0.16 * position.y;
      transformed.z += cos(uTime * 1.6 + ph) * 0.1 * position.y;`).replace("varying vec2 vWxz;",`varying vec2 vWxz;
uniform float uTime;`),h.fragmentShader=`varying float vGH;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= mix(0.5, 1.18, vGH);`)};let o=new Ge(a,r,i);o.frustumCulled=!1,o.receiveShadow=this.tier==="high";let l=0,c=0;for(;l<i&&c<i*4;){c++;let h=t()*Ct,f=Math.sqrt(t())*(fe-12),u=Math.cos(h)*f,d=Math.sin(h)*f;if(!this.isLand(u,d,.5)||this.noise.n2(u*.06+20,d*.06)*.5+.5<.35&&t()<.6)continue;let x=.7+t()*.8;Ne.setFromAxisAngle(Ar,t()*Ct),je.set(u,this.height(u,d)-.05,d),Qe.set(x,x*(.7+t()*.7),x),Ke.compose(je,Ne,Qe),o.setMatrixAt(l,Ke),Jt.setHex(e.grass[Math.floor(t()*e.grass.length)]).offsetHSL(0,0,(t()-.5)*.08),o.setColorAt(l,Jt),l++}if(o.count=l,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),this.group.add(o),e.flowers&&this.tier!=="low"){let h=e.id==="desert"?120:420,f=new Ge(new Fe(.16,0).translate(0,.38,0),new Ce({color:16777215,flatShading:!0,roughness:.6,emissive:e.night?4219040:2236962,emissiveIntensity:e.night?1.4:1}),h);f.frustumCulled=!1;let u=0;for(let d=0;d<40&&u<h;d++){let m=t()*Ct,x=14+t()*(fe-30),g=Math.cos(m)*x,p=Math.sin(m)*x,y=e.flowers[Math.floor(t()*e.flowers.length)];for(let b=0;b<12&&u<h;b++){let v=g+(t()-.5)*6,P=p+(t()-.5)*6;this.isLand(v,P,.6)&&(je.set(v,this.height(v,P),P),Qe.setScalar(.8+t()*.6),Ne.identity(),Ke.compose(je,Ne,Qe),f.setMatrixAt(u,Ke),Jt.setHex(y),f.setColorAt(u,Jt),u++)}}f.count=u,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),this.group.add(f)}}buildProps(){let t=this.rng;for(let e=0;e<13;e++)for(let i=0;i<20;i++){let n=t()*Ct,a=20+t()*72,r=Math.cos(n)*a,o=Math.sin(n)*a;if(!this.isLand(r,o,.8)||this.near(r,o,4))continue;let l=2+Math.floor(t()*3);for(let c=0;c<l;c++){let h=c/l*Ct+t()*.5;this.propSpots.push({x:r+Math.cos(h)*1.5,z:o+Math.sin(h)*1.5,kind:"barrel"})}break}for(let e=0;e<18;e++)for(let i=0;i<20;i++){let n=t()*Ct,a=16+t()*76,r=Math.cos(n)*a,o=Math.sin(n)*a;if(!(!this.isLand(r,o,.8)||this.near(r,o,3))){this.propSpots.push({x:r,z:o,kind:"crate"});break}}}buildClouds(){if(this.b.night){this.cloudMesh=null;return}let t=this.rng,e=[];for(let a=0;a<5;a++)e.push(new Fe(3+t()*2.5,1).scale(1,.6,1).translate((a-2)*3.2,t()*1.2,(t()-.5)*3));let i=ji(e),n=new Ge(i,new Ce({color:this.b.id==="volcano"?5917256:16777215,flatShading:!0,roughness:1,emissive:16777215,emissiveIntensity:this.b.id==="volcano"?.05:.25}),12);n.frustumCulled=!1;for(let a=0;a<12;a++)this.clouds.push({x:(t()-.5)*300,z:(t()-.5)*300,y:55+t()*25,s:1+t()*1.4,v:1.5+t()*2});this.cloudMesh=n,this.group.add(n),this.updateClouds(0)}updateClouds(t){let e=this.cloudMesh;e&&(this.clouds.forEach((i,n)=>{i.x+=i.v*t,i.x>170&&(i.x=-170),je.set(i.x,i.y,i.z),Ne.identity(),Qe.setScalar(i.s),Ke.compose(je,Ne,Qe),e.setMatrixAt(n,Ke)}),e.instanceMatrix.needsUpdate=!0)}update(t,e,i){this.U.time.value=e;let n=new Set;for(let a=this.falling.length-1;a>=0;a--){let r=this.falling[a];if(r.timer+=t,n.add(r.set),r.fall<1){if(r.fv+=t*7,r.fall=Math.min(1,r.fall+r.fv*t),r.fall>=1&&!r.bush){let o=r.x+r.fdx*3.6*r.s,l=r.z+r.fdz*3.6*r.s;this.env.fx.leaves(o,this.height(o,l)+.8,l,r.col,10),this.env.fx.dust(o,this.height(o,l)+.3,l,6,this.b.dust)}}else r.timer>(r.bush?2:6)&&(r.sink+=t*.9,r.sink>3&&(r.gone=!0,this.falling.splice(a,1)));this.setTree(r)}for(let a of n)for(let r of this.treeSets[a].meshes)r.instanceMatrix.needsUpdate=!0;this.updateClouds(t);for(let a of this.wrecks)if(a.t-=t,a.t<=0){a.t=.22;let r=this.height(a.x,a.z);this.env.fx.smokeTrail(a.x+(Math.random()-.5),r+1.8,a.z+(Math.random()-.5),1.6),Math.random()<.3&&this.env.fx.fire(a.x,r+1.2,a.z,.6)}this.water.position.y=Fn+Math.sin(e*.8)*.05,i&&this.sky.position.copy(i.position)}dispose(){this.scene.remove(this.group),this.group.traverse(t=>{t.geometry&&!t.userData.shared&&t.geometry.dispose(),t.material&&!t.userData.sharedMat&&(Array.isArray(t.material)?t.material:[t.material]).forEach(i=>{i.map&&i.map.dispose(),i.normalMap&&i.normalMap.dispose(),i.dispose()})}),this.sun&&this.sun.shadow&&this.sun.shadow.map&&this.sun.shadow.map.dispose()}};var et=s=>document.getElementById(s),Cf=["loading","menu","biomes","garage","missions","settings","pause","levelup","gameover","daily","campaign","brief","victory"],If=[[12,72],[30,40],[50,68],[70,36],[88,60]],bo=s=>[s>>16&255,s>>8&255,s&255],Li=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Pf(s){return s==="snow"?`<svg class="art" viewBox="0 0 270 360" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f86cf"/><stop offset=".7" stop-color="#d9e9f8"/></linearGradient></defs><rect width="270" height="360" fill="url(#gs)"/><circle cx="200" cy="80" r="26" fill="#fff6e0" opacity=".9"/><path d="M0 230 L60 120 L110 200 L160 90 L230 210 L270 160 L270 360 L0 360z" fill="#b9cfe6"/><path d="M60 120 L78 152 L66 148 L52 160z M160 90 L182 132 L166 126 L150 140z" fill="#fff"/><path d="M0 270 Q135 230 270 265 L270 360 L0 360z" fill="#eef5fc"/>${[30,70,120,175,225].map((t,e)=>`<path d="M${t} ${300-e%2*14} l-18 0 l18 -46 l18 46z" fill="#2f6b4f"/><path d="M${t} ${262-e%2*14} l-12 0 l12 -26 l12 26z" fill="#e8f2fb"/>`).join("")}<path d="M0 310 Q135 290 270 312 L270 360 L0 360z" fill="#fff"/></svg>`:s==="desert"?`<svg class="art" viewBox="0 0 270 360" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7fd0"/><stop offset=".65" stop-color="#ffcf8c"/></linearGradient></defs><rect width="270" height="360" fill="url(#gd)"/><circle cx="80" cy="96" r="30" fill="#fff2c4"/><path d="M0 220 L0 170 L40 170 L52 150 L100 150 L112 220z M150 220 L162 130 L230 130 L240 160 L270 160 L270 220z" fill="#b8563a"/><path d="M0 170 L40 170 L52 150 L100 150 L104 160 L0 180z M162 130 L230 130 L232 140 L160 146z" fill="#d9734d"/><path d="M0 240 Q135 205 270 236 L270 360 L0 360z" fill="#e8b46c"/><path d="M0 290 Q135 260 270 300 L270 360 L0 360z" fill="#f2cc8a"/>${[60,190].map(t=>`<rect x="${t}" y="230" width="12" height="60" rx="6" fill="#4f9a45"/><rect x="${t-12}" y="246" width="8" height="24" rx="4" fill="#4f9a45"/><rect x="${t-12}" y="266" width="16" height="8" rx="4" fill="#4f9a45"/><rect x="${t+16}" y="240" width="8" height="20" rx="4" fill="#4f9a45"/><rect x="${t+8}" y="256" width="16" height="8" rx="4" fill="#4f9a45"/>`).join("")}</svg>`:s==="volcano"?`<svg class="art" viewBox="0 0 270 360" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e1218"/><stop offset=".7" stop-color="#ff7a3a"/></linearGradient></defs><rect width="270" height="360" fill="url(#gv)"/><path d="M60 230 L130 90 L150 90 L230 230z" fill="#2a2020"/><path d="M130 90 L150 90 L145 110 L135 110z" fill="#ff8a2a"/><path d="M138 110 L128 170 L140 150 L134 230" stroke="#ff6a1a" stroke-width="4" fill="none"/><circle cx="140" cy="80" r="16" fill="#ff9a4a" opacity=".5"/><path d="M0 250 Q135 215 270 250 L270 360 L0 360z" fill="#3a302c"/><path d="M20 300 Q100 280 160 300 T260 296 L260 312 Q160 318 100 314 T20 316z" fill="#ff5a1a"/><path d="M0 330 Q135 315 270 332 L270 360 L0 360z" fill="#2a2422"/>${[40,210].map(t=>`<path d="M${t} 300 l0 -40 M${t} 278 l-12 -12 M${t} 270 l10 -14" stroke="#1a1412" stroke-width="5" stroke-linecap="round"/>`).join("")}</svg>`:s==="night"?`<svg class="art" viewBox="0 0 270 360" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a1c"/><stop offset=".75" stop-color="#22356a"/></linearGradient></defs><rect width="270" height="360" fill="url(#gn)"/><circle cx="200" cy="80" r="26" fill="#e6eeff"/><circle cx="212" cy="74" r="24" fill="#0d1630" opacity=".25"/>${[[30,40],[80,70],[120,30],[240,140],[160,110],[60,130]].map(([t,e])=>`<circle cx="${t}" cy="${e}" r="1.6" fill="#fff"/>`).join("")}<path d="M0 240 Q90 200 170 236 T270 226 L270 360 L0 360z" fill="#1d3428"/><path d="M40 300 Q135 280 230 300 L230 312 L40 312z" fill="#1d5a80" opacity=".9"/>${[[30,250],[80,262],[210,246],[250,262]].map(([t,e])=>`<path d="M${t} ${e} l-14 0 l14 -40 l14 40z" fill="#16281e"/>`).join("")}${[[120,280],[150,262],[100,250],[180,290]].map(([t,e])=>`<circle cx="${t}" cy="${e}" r="2.5" fill="#d8ff8a"/>`).join("")}<path d="M0 320 Q135 300 270 322 L270 360 L0 360z" fill="#24402e"/></svg>`:`<svg class="art" viewBox="0 0 270 360" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f86d8"/><stop offset=".7" stop-color="#ffd2a1"/></linearGradient></defs><rect width="270" height="360" fill="url(#gf)"/><circle cx="190" cy="110" r="34" fill="#fff0c8" opacity=".9"/><path d="M0 220 Q70 170 140 210 T270 190 L270 360 L0 360z" fill="#9aa944"/><path d="M0 260 Q90 225 180 255 T270 250 L270 360 L0 360z" fill="#b3b647"/><path d="M60 300 Q135 280 220 300 L220 312 L60 312z" fill="#2ba8cf" opacity=".9"/>${[[30,230,"#ff7b26"],[70,250,"#ff4a2b"],[110,236,"#ffb52e"],[200,228,"#f2d046"],[240,246,"#d8431f"],[160,262,"#ff7b26"]].map(([t,e,i])=>`<rect x="${t-3}" y="${e}" width="6" height="26" fill="#5e3c25"/><circle cx="${t}" cy="${e-6}" r="17" fill="${i}"/><circle cx="${t+5}" cy="${e-22}" r="11" fill="${i}" opacity=".85"/>`).join("")}<path d="M0 320 Q135 300 270 322 L270 360 L0 360z" fill="#86a63c"/></svg>`}var So=class{constructor(t,e){this.save=t,this.audio=e,this.actions={},this.cache={},this.prev="menu",this.cur="loading",this.pupEls={},this.reviveCost=0,this.adRevive=!1,this.lvLock=!1,this.el={hud:et("hud"),hpFill:et("hpFill"),shFill:et("shFill"),hpText:et("hpText"),xpFill:et("xpFill"),lvl:et("lvl"),waveN:et("waveN"),waveSub:et("waveSub"),score:et("score"),runCoins:et("runCoins"),combo:et("combo"),comboX:et("comboX"),comboFill:et("comboFill"),boss:et("boss"),bossName:et("bossName"),bossFill:et("bossFill"),vig:et("vig"),flash:et("flash"),banner:et("banner"),callout:et("callout"),toast:et("toast"),pups:et("pups"),hint:et("hint"),objBar:et("objBar"),objFill:et("objFill"),mini:et("mini")},this.miniCtx=this.el.mini.getContext("2d"),this.miniBg=null,this.frame=0,this.chap=null,this.briefId=1,et("starIcon").innerHTML=Vi(!0),document.querySelectorAll("[data-back]").forEach(i=>i.addEventListener("click",()=>{this.click(),this.goBack()}))}click(){this.audio.play("click",.6)}bind(t){this.actions=t;let e=t,i=(n,a)=>et(n).addEventListener("click",r=>{r.stopPropagation(),this.click(),a()});i("playBtn",()=>this.openBiomes()),i("campBtn",()=>this.openCampaign()),i("deployBtn",()=>e.startLevel(this.briefId)),i("nextBtn",()=>e.nextLevel()),i("vRetry",()=>e.retryLevel()),i("vGarage",()=>e.toGarage()),i("vMap",()=>e.toMap()),i("garageBtn",()=>this.openGarage()),i("missBtn",()=>this.openMissions()),i("giftBtn",()=>this.openDaily()),i("setBtn",()=>this.openSettings("menu")),i("pauseBtn",()=>e.pause()),i("resumeBtn",()=>e.resume()),i("pSetBtn",()=>this.openSettings("pause")),i("quitBtn",()=>e.quit()),i("reviveBtn",()=>e.revive()),i("againBtn",()=>e.again()),i("goGarage",()=>e.toGarage()),i("goMenu",()=>e.toMenu()),i("claimBtn",()=>this.claimDaily()),et("qSeg").addEventListener("click",n=>{let a=n.target.closest("button");a&&(this.save.data.settings.quality=a.dataset.q,this.save.save(),this.renderSettings(),e.applySettings(!0),this.click())}),et("shSeg").addEventListener("click",n=>{let a=n.target.closest("button");a&&(this.save.data.settings.shake=a.dataset.s==="1",this.save.save(),this.renderSettings(),e.applySettings(!1),this.click())}),et("sfxR").addEventListener("input",n=>{this.save.data.settings.sfx=+n.target.value,e.applySettings(!1)}),et("musR").addEventListener("input",n=>{this.save.data.settings.music=+n.target.value,e.applySettings(!1)}),et("sfxR").addEventListener("change",()=>{this.save.save(),this.audio.play("click")}),et("musR").addEventListener("change",()=>this.save.save())}show(t){t!==this.cur&&(this.prev=this.cur),this.cur=t;for(let e of Cf)et(e).classList.toggle("hidden",e!==t)}hideScreens(){for(let t of Cf)et(t).classList.add("hidden");this.cur="none"}goBack(){if(this.cur==="settings"&&this.settingsFrom==="pause"){this.show("pause");return}if(this.cur==="brief"){this.openCampaign(this.chap);return}if(this.cur==="garage"&&this.garageFrom==="over"){this.actions.toMenu();return}this.actions.toMenu()}setLoad(t,e){let i=et("lfill");i&&(i.style.width=Math.round(t*100)+"%"),e&&(et("ltip").textContent=e)}showHud(t){this.el.hud.classList.toggle("hidden",!t),t||(this.el.vig.className="",this.el.vig.style.opacity="0")}openMenu(){this.show("menu"),this.showHud(!1);let t=this.save.data;et("mCoins").textContent=Mi(t.coins),et("bestLine").innerHTML=t.best.score>0?`Best score <b>${Mi(t.best.score)}</b> \xB7 Best wave <b>${t.best.wave}</b>`:"Survive the waves. Upgrade your tank. Become a legend.",et("giftDot").classList.toggle("hidden",t.daily.last===wr()),this.ensureMissions();let e=t.missions.list.some(i=>!i.claimed&&i.p>=i.n);et("missBadge").classList.toggle("hidden",!e)}openBiomes(){let t=this.save.data,e=this.unlockedLevel();et("bgrid").innerHTML=ns.map((i,n)=>{let a=e<n*5+1&&!t.biomeBest[i.id];return`<button class="bcard" data-b="${i.id}" ${a?'aria-disabled="true"':""}>${Pf(i.id)}
        ${t.biomeBest[i.id]?`<span class="bw">Best: wave ${t.biomeBest[i.id]}</span>`:""}
        <span class="bn"><b>${Li(i.name)}</b><span>${Li(i.desc)}</span></span>
        ${a?`<span class="lock"><span>${Wt.lock}Unlock chapter ${n+1}<br>in the campaign</span></span>`:""}</button>`}).join(""),et("bgrid").querySelectorAll(".bcard").forEach(i=>i.addEventListener("click",()=>{if(i.getAttribute("aria-disabled")){this.audio.play("deny"),this.toast("LOCKED");return}this.click(),this.actions.startRun(i.dataset.b)})),this.show("biomes")}unlockedLevel(){let t=this.save.data.levels,e=1;for(let i of Ki)t[i.id]&&(e=Math.max(e,i.id+1));return Math.min(e,Ki.length)}objText(t){return t.obj==="waves"?`Survive ${t.n} waves`:t.obj==="destroy"?`Destroy ${t.n} enemy bunkers`:t.obj==="defend"?`Defend the outpost for ${t.n} waves`:`Defeat ${ss[t.boss].name}`}openCampaign(t){let e=this.save.data,i=this.unlockedLevel();t==null&&(t=Math.floor((i-1)/5)),this.chap=t,et("starTotal").textContent=`${Object.values(e.levels).reduce((o,l)=>o+l,0)}/${Ki.length*3}`,et("ctabs").innerHTML=ns.map((o,l)=>{let c=l*5+1>i;return`<button class="ctab ${l===t?"on":""} ${c?"locked":""}" data-c="${l}">${c?Wt.lock:""}${l+1}. ${Li(o.name)}</button>`}).join(""),et("ctabs").querySelectorAll(".ctab").forEach(o=>o.addEventListener("click",()=>{let l=+o.dataset.c;if(l*5+1>i){this.audio.play("deny"),this.toast("FINISH THE PREVIOUS CHAPTER");return}this.click(),this.openCampaign(l)}));let n=ns[t],a=Ki.slice(t*5,t*5+5),r=If.map(([o,l])=>`${o},${l}`).join(" ");et("chap").innerHTML=Pf(n.id)+`<div class="shade"></div><svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${r}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
      <div class="cname">Chapter ${t+1}: ${Li(n.name)}<span>${Li(n.desc)}</span></div>`+a.map((o,l)=>{let c=e.levels[o.id]||0,h=o.id>i,f=o.obj==="boss",u=o.id===i&&!c,[d,m]=If[l];return`<button class="node ${f?"boss":""} ${h?"locked":""} ${u?"next":""}" style="left:${d}%;top:${m}%;animation-delay:${l*.06}s" data-l="${o.id}">
          <b>${h?Wt.lock:f?Wt.skull:o.id}</b><span class="ns">${Vi(c>0)}${Vi(c>1)}${Vi(c>2)}</span><span class="nl">${Li(o.name)}</span></button>`}).join(""),et("chap").querySelectorAll(".node").forEach(o=>o.addEventListener("click",()=>{let l=+o.dataset.l;if(l>this.unlockedLevel()){this.audio.play("deny"),this.toast("LOCKED");return}this.click(),this.openBrief(l)})),this.show("campaign")}openBrief(t){let e=Ki[t-1],i=this.save.data.levels[t]||0;this.briefId=t,this.chap=e.chapter,et("bNum").textContent=`LEVEL ${t} \xB7 CHAPTER ${e.chapter+1}`,et("bName").textContent=e.name,et("bIcon").innerHTML=xf[e.obj].icon,et("bObj").textContent=this.objText(e),et("bDesc").textContent=e.desc,et("bStars").innerHTML=Vi(i>0)+Vi(i>1)+Vi(i>2);let n=co(e,3-i);et("bRew").innerHTML=`Reward up to <i class="coin"></i><b>${n}</b> \xB7 \u2605 clear \xB7 \u2605\u2605 no revive \xB7 \u2605\u2605\u2605 half armor left`,et("bLoad").innerHTML=e.chapter>0?`Chapter bonus: start with <b>${e.chapter}</b> upgrade${e.chapter>1?"s":""}`:"",this.show("brief")}victory(t){this.showHud(!1),this.show("victory");let e=t.level;et("vSub").textContent=`LEVEL ${e.id} \xB7 ${e.name.toUpperCase()}`,et("vStars").innerHTML=Vi(!1)+Vi(!1)+Vi(!1),et("vStars").querySelectorAll(".star").forEach((r,o)=>setTimeout(()=>{r.classList.add("show"),o<t.stars&&(r.classList.add("on"),this.audio.play("combo",.8,1+o*.25))},350+o*320)),et("vNew").textContent=t.newStars>0?`+${t.newStars} NEW STAR${t.newStars>1?"S":""}`:"",et("nextBtn").classList.toggle("hidden",e.id>=Ki.length);let n=performance.now(),a=r=>{let o=Math.min(1,(r-n)/1e3),l=1-Math.pow(1-o,3);et("vKills").textContent=Math.round(t.kills*l),et("vTime").textContent=sh(t.time*l),et("vArmor").textContent=Math.round(t.hpPct*100*l)+"%",et("vScore").textContent=Mi(t.score*l),et("vCoins").textContent=Mi(t.coins*l),o<1&&this.cur==="victory"&&requestAnimationFrame(a)};requestAnimationFrame(a),setTimeout(()=>this.audio.play("buy",.7),1400)}setMinimapWorld(t){let i=document.createElement("canvas");i.width=i.height=160;let n=i.getContext("2d"),a=n.createImageData(160,160),r=t.b,o=bo(r.ground[0]),l=bo(r.ground[2]),c=bo(r.liquid==="lava"?16738842:r.water),h=bo(r.cliff);for(let f=0;f<160;f++)for(let u=0;u<160;u++){let d=(u/159*2-1)*fe,m=(f/159*2-1)*fe,x=(f*160+u)*4;if(d*d+m*m>fe*fe){a.data[x+3]=0;continue}let g=t.height(d,m),p;if(g<Fn+.4)p=c;else if(d*d+m*m>(fe-12)**2)p=h;else{let y=Math.max(.55,Math.min(1.25,.8+g*.06)),b=(Math.sin(d*.1)*Math.cos(m*.1)+1)*.25;p=[0,1,2].map(v=>(o[v]*(1-b)+l[v]*b)*y)}a.data[x]=p[0]*.8,a.data[x+1]=p[1]*.8,a.data[x+2]=p[2]*.8,a.data[x+3]=235}n.putImageData(a,0,0),n.fillStyle="rgba(0,0,0,.28)";for(let f of t.trees){let u=(f.x/fe*.5+.5)*160,d=(f.z/fe*.5+.5)*160;n.fillRect(u-1,d-1,2.2,2.2)}this.miniBg=i}drawMinimap(t){let e=this.miniCtx,i=160,n=r=>(r/fe*.5+.5)*i;e.clearRect(0,0,i,i),e.save(),e.beginPath(),e.arc(i/2,i/2,i/2-1,0,Math.PI*2),e.clip(),this.miniBg&&e.drawImage(this.miniBg,0,0),t.base&&(e.fillStyle=t.base.hp>0?"#3fd8ff":"#555",e.fillRect(n(t.base.x)-5,n(t.base.z)-5,10,10));for(let r of t.crates)e.fillStyle="#ffcf4a",e.beginPath(),e.arc(n(r.x),n(r.z),3,0,Math.PI*2),e.fill();for(let r of t.enemies){if(r.dead)continue;let o=n(r.x),l=n(r.z);if(r.type==="bunker"){e.fillStyle="#ffcf4a",e.fillRect(o-4.5,l-4.5,9,9),e.strokeStyle="#2a1a00",e.strokeRect(o-4.5,l-4.5,9,9);continue}e.fillStyle=r.boss?"#ff2040":r.fly?"#ff9aa8":"#ff3b4e",e.beginPath(),e.arc(o,l,r.boss?6:2.6,0,Math.PI*2),e.fill()}let a=t.p;if(a){let r=n(a.x),o=n(a.z),l=Math.sin(a.yaw),c=Math.cos(a.yaw),h=Math.cos(a.yaw),f=-Math.sin(a.yaw);e.fillStyle="#ffffff",e.strokeStyle="#000",e.lineWidth=1.5,e.beginPath(),e.moveTo(r+l*7,o+c*7),e.lineTo(r-l*4+h*4.5,o-c*4+f*4.5),e.lineTo(r-l*4-h*4.5,o-c*4-f*4.5),e.closePath(),e.fill(),e.stroke()}e.restore()}openGarage(t){this.garageFrom=t||"menu",this.show("garage"),this.renderGarage(),this.actions.garageView&&this.actions.garageView(!0)}renderGarage(){let t=this.save.data;document.querySelectorAll(".gCoins").forEach(e=>e.textContent=Mi(t.coins)),et("permList").innerHTML=oh.map(e=>{let i=t.perm[e.id]||0,n=i>=e.max,a=lh(e,i);return`<div class="prow"><div class="ic">${e.icon}</div><div><div class="t">${Li(e.name)}</div><div class="d">${Li(e.desc)} \xB7 Lv ${i}/${e.max}</div>
        <div class="pips">${Array.from({length:e.max},(r,o)=>`<i class="${o<i?"on":""}"></i>`).join("")}</div></div>
        <button class="btn sm ${n?"alt":""}" data-p="${e.id}" ${n||t.coins<a?"disabled":""}>${n?"MAX":`<span class="cost"><i class="coin"></i>${Mi(a)}</span>`}</button></div>`}).join(""),et("permList").querySelectorAll("[data-p]").forEach(e=>e.addEventListener("click",()=>{let i=oh.find(r=>r.id===e.dataset.p),n=t.perm[i.id]||0,a=lh(i,n);if(n>=i.max||t.coins<a){this.audio.play("deny");return}t.coins-=a,t.perm[i.id]=n+1,this.save.save(),this.audio.play("buy"),this.toast(`${i.name.toUpperCase()} LV ${n+1}`),this.renderGarage()})),et("skinList").innerHTML=Vs.map(e=>{let i=t.skins.includes(e.id),n=t.skin===e.id,a=r=>"#"+r.toString(16).padStart(6,"0");return`<button class="skin ${n?"sel":""}" data-s="${e.id}"><div class="sw" style="background:linear-gradient(135deg,${a(e.body)} 0 55%,${a(e.dark)} 55% 80%,${a(e.accent)} 80%)"></div>
        <div class="nm">${Li(e.name)}</div><div class="pr">${n?"EQUIPPED":i?"OWNED":`<i class="coin"></i>${Mi(e.price)}`}</div></button>`}).join(""),et("skinList").querySelectorAll("[data-s]").forEach(e=>e.addEventListener("click",()=>{let i=Vs.find(n=>n.id===e.dataset.s);if(t.skins.includes(i.id))this.click();else{if(t.coins<i.price){this.audio.play("deny"),this.toast("NOT ENOUGH COINS"),this.actions.previewSkin(i.id);return}t.coins-=i.price,t.skins.push(i.id),this.audio.play("buy"),this.toast(`${i.name.toUpperCase()} UNLOCKED`)}t.skin=i.id,this.save.save(),this.actions.previewSkin(i.id),this.renderGarage()}))}ensureMissions(){let t=this.save.data,e=wr();if(t.missions.day===e&&t.missions.list.length)return;let i=Math.min(2,Math.floor(t.stats.runs/6)),n=gf.slice(),a=[];for(;a.length<3&&n.length;){let r=n.splice(Math.floor(Math.random()*n.length),1)[0];a.push({k:r.k,sum:r.sum,text:r.t(r.n[i]),n:r.n[i],r:r.r[i],p:0,claimed:!1})}t.missions={day:e,list:a},this.save.save()}openMissions(){this.ensureMissions(),this.show("missions"),this.renderMissions()}renderMissions(){let t=this.save.data;et("mlist").innerHTML=t.missions.list.map((e,i)=>{let n=e.p>=e.n,a=Math.min(1,e.p/e.n);return`<div class="mis ${e.claimed?"done":""}"><div><div class="t">${Li(e.text)}</div><div class="bar"><i style="transform:scaleX(${a})"></i></div>
        <div class="rw"><i class="coin"></i>${e.r} \xB7 ${Math.min(e.p,e.n)}/${e.n}</div></div>
        <button class="btn sm ${n&&!e.claimed?"":"alt"}" data-m="${i}" ${n&&!e.claimed?"":"disabled"}>${e.claimed?"DONE":"CLAIM"}</button></div>`}).join(""),et("mlist").querySelectorAll("[data-m]").forEach(e=>e.addEventListener("click",()=>{let i=t.missions.list[+e.dataset.m];i.claimed||i.p<i.n||(i.claimed=!0,t.coins+=i.r,this.save.save(),this.audio.play("buy"),this.toast(`+${i.r} COINS`),this.renderMissions())}))}dailyState(){let t=this.save.data,e=wr(),i=t.daily.last!==e,n=i?uf(t.daily.last,e)===1?t.daily.streak+1:1:t.daily.streak;return{can:i,streak:n,idx:(n-1)%7}}openDaily(){this.show("daily"),this.renderDaily()}renderDaily(){let t=this.dailyState();et("days").innerHTML=Er.map((i,n)=>`<div class="day ${n===6?"big":""} ${n<t.idx||!t.can&&n===t.idx?"claimed":""} ${t.can&&n===t.idx?"today":""}"><b>DAY ${n+1}</b><div class="v"><i class="coin"></i>${i}</div></div>`).join("");let e=et("claimBtn");e.disabled=!t.can,e.textContent=t.can?`CLAIM ${Er[t.idx]}`:"COME BACK TOMORROW"}claimDaily(){let t=this.dailyState();if(!t.can)return;let e=this.save.data;e.daily.last=wr(),e.daily.streak=t.streak,e.coins+=Er[t.idx],this.save.save(),this.audio.play("buy"),this.toast(`+${Er[t.idx]} COINS`),this.renderDaily(),et("mCoins").textContent=Mi(e.coins),et("giftDot").classList.add("hidden")}openSettings(t){this.settingsFrom=t,this.show("settings"),this.renderSettings()}renderSettings(){let t=this.save.data.settings;et("qSeg").querySelectorAll("button").forEach(e=>e.classList.toggle("on",e.dataset.q===t.quality)),et("shSeg").querySelectorAll("button").forEach(e=>e.classList.toggle("on",e.dataset.s==="1"==!!t.shake)),et("sfxR").value=t.sfx,et("musR").value=t.music}set(t,e,i,n){this.cache[t]!==n&&(this.cache[t]=n,i==="text"?e.textContent=n:e.style[i]=n)}hud(t){let e=t.p,i=this.el;if(!e)return;let n=Math.max(0,e.hp/e.maxHp);this.set("hp",i.hpFill,"transform",`scaleX(${n.toFixed(3)})`);let a=n<.3?"low":n<.6?"mid":"";this.cache.hpc!==a&&(this.cache.hpc=a,i.hpFill.className=a,i.vig.className=a==="low"&&e.alive?"low":""),this.set("sh",i.shFill,"transform",`scaleX(${Math.min(1,e.shield/e.maxHp).toFixed(3)})`),this.set("hpt",i.hpText,"text",`${Math.ceil(e.hp)}${e.shield>.5?" +"+Math.ceil(e.shield):""}`),this.set("xp",i.xpFill,"transform",`scaleX(${Math.min(1,e.xp/e.next).toFixed(3)})`),this.set("lvl",i.lvl,"text",`LV ${e.lvl}`);let r=t.objStatus();this.set("wave",i.waveN,"text",r.title),this.set("wsub",i.waveSub,"text",r.sub);let o=r.bar!==null;if(this.cache.ob!==o&&(this.cache.ob=o,i.objBar.classList.toggle("hidden",!o)),o){this.set("obf",i.objFill,"transform",`scaleX(${Math.max(0,r.bar).toFixed(3)})`);let c=r.bar<.3?"low":"";this.cache.obc!==c&&(this.cache.obc=c,i.objFill.className=c)}++this.frame%3===0&&this.drawMinimap(t),this.set("score",i.score,"text",Mi(t.score)),this.set("rc",i.runCoins,"text",Mi(t.runCoins));let l=t.combo.mult>1;this.cache.cm!==l&&(this.cache.cm=l,i.combo.classList.toggle("on",l)),l&&(this.set("cx",i.comboX,"text",`x${t.combo.mult}`),i.comboFill.style.transform=`scaleX(${Math.max(0,t.combo.t/3.4).toFixed(3)})`);for(let c in this.pupEls){let h=this.pupEls[c],f=c==="overdrive"?t.overdrive:0;f<=0?(h.el.remove(),delete this.pupEls[c]):h.txt.textContent=`${h.name} ${Math.ceil(f)}s`}}hudReset(){this.cache={};for(let t in this.pupEls)this.pupEls[t].el.remove();this.pupEls={},this.el.callout.className="",this.el.banner.className=""}pup(t,e){if(this.pupEls[t])return;let i=document.createElement("div");i.className="pup",i.innerHTML=`<i style="background:#ff7a2f">${Wt.bolt2}</i><span></span>`,this.el.pups.appendChild(i),this.pupEls[t]={el:i,txt:i.querySelector("span"),name:"OVERDRIVE",dur:e}}banner(t,e,i){let n=this.el.banner;n.querySelector(".bt").textContent=t,n.querySelector(".bs").textContent=e,n.className=i?"boss":"",n.offsetWidth,n.classList.add("go")}callout(t){let e=this.el.callout;e.textContent=t,e.className="",e.offsetWidth,e.className="go"}toast(t){let e=this.el.toast;for(;e.children.length>2;)e.firstChild.remove();let i=document.createElement("div");i.className="tst",i.textContent=t,e.appendChild(i),setTimeout(()=>i.remove(),2400)}hurt(t){let e=this.el.vig;e.className!=="low"&&(e.style.transition="none",e.style.opacity=String(Math.min(.85,.35+t*3)),e.offsetWidth,e.style.transition="opacity .45s",e.style.opacity="0")}flash(t){let e=this.el.flash;e.style.transition="none",e.style.opacity=String(t),e.offsetWidth,e.style.transition="opacity .9s",e.style.opacity="0"}bossBar(t,e,i){this.el.boss.classList.toggle("hidden",!t),t&&(e&&(this.el.bossName.textContent=e),this.el.bossFill.style.transform=`scaleX(${Math.max(0,i??1).toFixed(3)})`)}hint(t,e=6e3){let i=this.el.hint;i.innerHTML=t,i.classList.remove("hidden"),i.style.opacity="1",clearTimeout(this.hintT),this.hintT=setTimeout(()=>{i.style.opacity="0",setTimeout(()=>i.classList.add("hidden"),700)},e)}showLevelUp(t,e,i){this.lvLock=!0,document.querySelector("#levelup .lvt").textContent=i?"LOADOUT":"LEVEL UP!",et("lvSub").textContent=i?`${i} \xB7 CHOOSE YOUR STARTING GEAR`:"CHOOSE AN UPGRADE",et("cards").innerHTML=t.map(({u:n,lvl:a},r)=>{let o=pf[n.cat]||"#ff7a2f",l=n.max>100,c=l?"BONUS":a===0?"NEW":`LV ${a} \u2192 ${a+1}`,h=l?"":`<div class="pips">${Array.from({length:Math.min(n.max,6)},(f,u)=>`<i class="${u<a+1?"on":""}"></i>`).join("")}</div>`;return`<button class="card" style="--cc:${o}" data-u="${n.id}"><span class="ctag">${c}</span><div class="ci">${n.icon}</div>
        <div><div class="cn">${Li(n.name)}</div><div class="cd">${Li(n.desc(a+1))}</div>${h}</div><span class="key">${r+1}</span></button>`}).join(""),this.lvCb=e,this.show("levelup"),setTimeout(()=>{this.lvLock=!1},450),et("cards").querySelectorAll(".card").forEach(n=>n.addEventListener("click",()=>this.pickCard(n.dataset.u)))}pickCard(t){if(this.lvLock||this.cur!=="levelup")return;this.lvLock=!0,this.hideScreens();let e=this.lvCb;this.lvCb=null,e&&e(t)}levelKey(t){let e=et("cards").querySelectorAll(".card")[t];e&&this.pickCard(e.dataset.u)}gameOver(t,e){this.showHud(!1),this.show("gameover"),et("goTitle").textContent=t.reason==="base"?"OUTPOST LOST":"DESTROYED",et("goSub").textContent=t.mode==="campaign"?`LEVEL ${t.level.id} \xB7 ${t.level.name.toUpperCase()}`:`YOU REACHED WAVE ${t.wave}`,et("againBtn").textContent=t.mode==="campaign"?"RETRY":"PLAY AGAIN",et("newBest").classList.toggle("hidden",!t.best);let i=this.save.data;this.reviveCost=150+t.wave*15;let n=et("reviveBtn");if(!e)n.classList.add("hidden");else if(n.classList.remove("hidden"),this.adRevive)n.disabled=!1,n.innerHTML="REVIVE \xB7 WATCH AD";else{let o=i.coins+t.coins>=this.reviveCost;n.disabled=!o,n.innerHTML=`REVIVE <span class="cost"><i class="coin"></i>${this.reviveCost}</span>`}let a=performance.now(),r=o=>{let l=Math.min(1,(o-a)/1e3),c=1-Math.pow(1-l,3);et("sWave").textContent=Math.round(t.wave*c),et("sKills").textContent=Math.round(t.kills*c),et("sScore").textContent=Mi(t.score*c),et("sTime").textContent=sh(t.time*c),et("sCoins").textContent=Mi(t.coins*c),l<1&&this.cur==="gameover"&&requestAnimationFrame(r)};requestAnimationFrame(r),t.coins>0&&setTimeout(()=>this.audio.play("buy",.7),600)}};var Lf=s=>Math.floor(7+(s-1)*6+Math.pow(s-1,1.55)*1.6),Df={1:[.45,2.8,.9],5:[.5,1.9,3.4],20:[2.4,.8,3.4]},hv={1:.8,5:1.1,20:1.55},uv={buggy:2.2,light:2.6,heavy:3.4,mortar:3,drone:1,boss:6.5,heli:1.4,flame:2.7,bunker:4.8,gunship:2.6},Uf={heal:{id:"heal",name:"Field Overhaul",cat:"defense",max:999,icon:Wt.repair,desc:()=>"Repair 50% of your armor"},cash:{id:"cash",name:"War Chest",cat:"utility",max:999,icon:Wt.coin,desc:()=>"+60 coins right now"}},Si=class{constructor(t,e,i){this.make=t,this.parent=i,this.free=[];for(let n=0;n<e;n++){let a=t();a.visible=!1,i.add(a),this.free.push(a)}}get(){let t=this.free.pop();return t||(t=this.make(),this.parent.add(t)),t.visible=!0,t}put(t){t.visible=!1,this.free.push(t)}},wo=class{constructor(t){this.scene=t.scene,this.camera=t.camera,this.fx=t.fx,this.audio=t.audio,this.ui=t.ui,this.save=t.save,this.tier=t.tier,this.root=new bt,this.scene.add(this.root),this.state="menu",this.world=null,this.model=null,this.worldUsed=!1,this.mode="survival",this.level=null,this.enemies=[],this.shells=[],this.eshells=[],this.missiles=[],this.mortars=[],this.mines=[],this.drones=[],this.gems=[],this.coins=[],this.hearts=[],this.props=[],this.crates=[],this.bombs=[],this.fires=[],this.pools=[],this.slowT=0,this.slowScale=1,this.time=0,this.p=null,this.lv={},this.s={},this.air=null,this.base=null,this.spot=null;for(let e of ks)this.lv[e.id]=0;this.buildPools()}buildPools(){let t=this.root,e=new Ee(.15,.15,1.4,6).rotateX(Math.PI/2),i=new Ee(.07,.07,2.2,5).rotateX(Math.PI/2),n=new Ii(.22,6,4),a=(m,x)=>()=>new Xt(m,x),r=new Ee(.13,.13,1,6).rotateX(Math.PI/2),o=new Ci(.13,.35,6).rotateX(Math.PI/2).translate(0,0,.67),l=new ni(.5,.04,.22).translate(0,0,-.4),c=new ni(.04,.5,.22).translate(0,0,-.4),h=te(15658734,{metal:.5}),f=te(16726832),u=te(3355443);this.pool={pShell:new Si(a(e,si(5,3.4,1.2)),60,t),pDrone:new Si(a(i,si(1,3,5)),30,t),eShell:new Si(a(e,si(5,.7,.45)),40,t),eLaser:new Si(a(i,si(4,.4,3.6)),30,t),eBullet:new Si(a(n,si(5,2.4,.5)),40,t),eRocket:new Si(()=>Tf(),16,t),mortar:new Si(a(new Ii(.42,8,6),te(2763306,{em:16720384,ei:.7})),20,t),bomb:new Si(a(new Na(.28,.7,3,6).rotateX(Math.PI/2),te(3488320,{metal:.6})),16,t),missile:new Si(()=>{let m=new bt;return m.add(new Xt(r,h),new Xt(o,f),new Xt(l,u),new Xt(c,u)),m},24,t),mine:new Si(()=>{let m=yo();return m.g.userData.light=m.light,m.g},14,t),heart:new Si(()=>_o(),8,t)},this.gemMesh=new Ge(new Ba(.42,0),new ye({color:16777215}),500),this.coinMesh=new Ge(new Ee(.46,.46,.12,14).rotateX(Math.PI/2),new Ce({color:16762941,metalness:.9,roughness:.25,emissive:8016384,emissiveIntensity:.7}),260);let d=new ct(1,1,1);for(let m=0;m<500;m++)this.gemMesh.setColorAt(m,d);for(let m of[this.gemMesh,this.coinMesh])m.count=0,m.frustumCulled=!1,t.add(m);this.hpBg=new ye({color:724242,transparent:!0,opacity:.75,depthTest:!1}),this.hpFg=new ye({color:new ct(2.2,.25,.3),depthTest:!1}),this.hpFgGold=new ye({color:new ct(2.6,1.6,.3),depthTest:!1}),this.hpBgGeo=new vi(2.5,.32),this.hpFgGeo=new vi(2.36,.2).translate(1.18,0,0),this._m=new $t,this._q=new ii,this._e=new Ve,this._v=new C,this._s=new C}loadWorld(t){this.world&&this.world.dispose(),this.world=new Mo(this.scene,t,this.tier,{fx:this.fx,audio:this.audio}),this.fx.height=(e,i)=>this.world.height(e,i),this.fx.setAmbient(this.world.b.ambient),this.worldUsed=!1,this.onWorld&&this.onWorld(this.world)}setModel(t){if(this.model&&(this.root.remove(this.model.root),Ws(this.model.root),this.model.mats.forEach(e=>e.dispose()),this.model.treadTex.dispose()),this.skin=Vs.find(e=>e.id===t)||Vs[0],this.model=Sf(this.skin),this.root.add(this.model.root),this.tier==="low"&&this.model.root.traverse(e=>{e.isMesh&&(e.castShadow=!1)}),this.spot=null,this.world&&this.world.b.night){let e=new Ga(16773328,140,52,.6,.5,1.2);this.model.spot.add(e),e.target=this.model.spotTarget,this.spot=e}}showcase(t,e){(!this.world||this.world.b.id!==t||this.worldUsed)&&this.loadWorld(t),this.clearRun(),this.setModel(e);for(let n of ks)this.lv[n.id]=0;let i=this.world.height(0,0);this.model.root.position.set(0,i,0),this.model.root.rotation.set(0,.5,0),this.state="menu"}previewSkin(t){let e=this.model?this.model.root.rotation.y:0;this.setModel(t);let i=this.world.height(0,0);this.model.root.position.set(0,i,0),this.model.root.rotation.y=e}clearRun(){for(let t of this.enemies)this.removeEnemy(t);this.enemies=[];for(let t of this.shells)this.pool[t.kind].put(t.mesh);for(let t of this.eshells)this.pool[t.kind].put(t.mesh);for(let t of this.missiles)this.pool.missile.put(t.mesh);for(let t of this.mortars)this.pool.mortar.put(t.mesh);for(let t of this.mines)this.pool.mine.put(t.mesh);for(let t of this.bombs)this.pool.bomb.put(t.mesh);for(let t of this.hearts)this.pool.heart.put(t.mesh);for(let t of this.drones)this.root.remove(t.g);for(let t of this.props)t.mesh&&this.root.remove(t.mesh);for(let t of this.crates)this.root.remove(t.m.g);this.base&&(this.root.remove(this.base.m.g),Ws(this.base.m.g),this.base=null),this.shells=[],this.eshells=[],this.missiles=[],this.mortars=[],this.mines=[],this.bombs=[],this.hearts=[],this.drones=[],this.props=[],this.crates=[],this.fires=[],this.gems=[],this.coins=[],this.pools=[],this.gemMesh.count=0,this.coinMesh.count=0,this.air&&(this.air.mesh.visible=!1,this.air=null),this.bossE=null,this.ui.bossBar(!1),this.fx.clear()}startRun(t){this.begin({biome:t,level:null})}startLevel(t){let e=Ki[t-1];this.begin({biome:e.biome,level:e})}begin({biome:t,level:e}){(!this.world||this.world.b.id!==t||this.worldUsed)&&this.loadWorld(t),this.worldUsed=!0,this.biome=t,this.level=e,this.mode=e?"campaign":"survival",this.clearRun(),this.setModel(this.save.data.skin);for(let a of ks)this.lv[a.id]=0;let i=e&&e.obj==="defend"?10:0,n=this.world.height(0,i);this.p={x:0,z:i,y:n,yaw:0,vx:0,vz:0,speed:0,prevSpeed:0,aim:0,hp:100,maxHp:100,shield:0,shieldT:0,shieldFlash:0,xp:0,lvl:1,next:Lf(1),alive:!0,inv:1.5,blink:!1,fireT:.6,recoil:0,pitch:0,roll:0,squat:0,trackT:0,dustT:0,exT:0,antA:0,antV:0,target:null,turretFly:null},this.computeStats(),this.p.hp=this.p.maxHp=this.s.maxHp,this.wave=0,this.queue=[],this.spawnT=0,this.waveActive=!1,this.intermission=1.6,this.crateT=24,this.missT=2,this.teslaT=1,this.mineT=1,this.airT=6,this.poolT=0,this.score=0,this.kills=0,this.runCoins=0,this.time=0,this.pending=0,this.revived=!1,this.deathT=0,this.slowT=0,this.winT=0,this.endReason="",this.combo={n:0,t:0,mult:1},this.multi=[],this.bestMulti=0,this.overdrive=0,this.megaMagnet=0,this.counters={kills:0,trees:0,barrels:0,boss:0,coins:0,helis:0},this.bossE=null,this.bossCount=0,this.obj={type:e?e.obj:"survival",n:e?e.n:0,left:0,trickleT:6},this.startPicks=e?e.chapter:0,this.setupProps(),e&&e.obj==="defend"&&this.setupBase(),e&&e.obj==="destroy"&&this.setupBunkers(e.n),this.applyParts(),this.state="play"}setupProps(){for(let t of this.world.propSpots){let e=t.kind==="barrel"?xo():vo(),i=this.world.height(t.x,t.z);e.position.set(t.x,i-.05,t.z),e.rotation.y=O(0,Ct),this.tier!=="low"&&e.traverse(n=>{n.isMesh&&(n.castShadow=!0)}),this.root.add(e),this.props.push({x:t.x,z:t.z,y:i,kind:t.kind,mesh:e,alive:!0,r:t.kind==="barrel"?.7:.95,fuse:-1})}}setupBase(){this.world.clearArea(0,0,7.5);let t=wf(this.skin.accent);this.tier!=="low"&&t.g.traverse(n=>{n.isMesh&&n.material!==void 0&&(n.castShadow=!0)});let e=this.world.height(0,0);t.g.position.set(0,e-.1,0),this.root.add(t.g);let i=1400*(1+.08*(this.level.id-1));this.base={x:0,z:0,y:e,hp:i,max:i,m:t,r:5,flash:0,smokeT:0},this.world.addCol({x:0,z:0,r:4.2,alive:!0,type:"wall"}),this.props=this.props.filter(n=>n.x*n.x+n.z*n.z<90?(this.root.remove(n.mesh),!1):!0)}setupBunkers(t){let e=[{x:0,z:0,r:26}];for(let i=0;i<t;i++){let n=this.world.findSpot(30,86,6,e);n&&(e.push({x:n.x,z:n.z,r:26}),this.props=this.props.filter(a=>(a.x-n.x)**2+(a.z-n.z)**2<64?(this.root.remove(a.mesh),!1):!0),this.spawnEnemy("bunker",0,null,{x:n.x,z:n.z}))}this.obj.left=this.enemies.filter(i=>i.type==="bunker").length,this.obj.n=this.obj.left}computeStats(){let t=this.lv,e=this.save.data.perm,i=this.s;i.dmg=26*(1+.25*t.dmg)*(1+.06*e.damage),i.fireInt=.6/((1+.18*t.rate)*(1+.04*e.reload)),i.speed=11.5*(1+.12*t.engine)*(1+.04*e.engine),i.turn=3.4,i.barrels=1+t.multi,i.he=t.he?2.2+t.he*.8:0,i.rico=t.rico,i.pierce=t.pierce,i.missileN=1+t.missile,i.missileInt=4.2-.4*t.missile,i.teslaN=2+t.tesla,i.teslaInt=2.4-.22*t.tesla,i.teslaDmg=22+9*t.tesla,i.drones=Math.min(3,t.drone),i.droneRate=t.drone>=4?.34:.68,i.mineInt=2.6-.4*t.mine,i.mineDmg=70+22*t.mine,i.airInt=18-4*t.air,i.crit=.1*t.crit,i.shieldMax=30*t.shield,i.maxHp=Math.round((100+25*t.armor)*(1+.1*e.armor)),i.regen=1.2*t.repair,i.magnet=5.5*(1+.6*t.magnet)*(1+.12*e.magnet),i.ram=40*t.engine,i.range=38,i.shellSpeed=60,i.coinMul=1+.1*e.fortune,this.p&&(this.p.maxHp=i.maxHp)}applyParts(){let t=this.model,e=this.lv;if(!t)return;t.pod.visible=e.missile>0,t.tesla.visible=e.tesla>0,t.mines.visible=e.mine>0,t.armor.visible=e.armor>=2,t.flames.visible=e.engine>0;let i=1+e.multi,n=i===1?[0]:i===2?[-.3,.3]:[-.55,0,.55];for(t.barrels.forEach((a,r)=>{a.visible=r<i,r<i&&(a.position.x=n[r])});this.p&&this.drones.length<this.s.drones;){let a=po(this.skin.accent);this.root.add(a.g),this.drones.push({g:a.g,rotors:a.rotors,x:this.p.x,y:this.p.y+4,z:this.p.z,cd:O(0,.5)})}}scaleNow(){return this.mode==="campaign"?vf(this.level,Math.max(0,this.wave-1)):mf(Math.max(1,this.wave))}compWave(t){let e=this.level.base+t;e%5===0&&(e+=1);let i=8+this.level.chapter*3+t*2,n=ah(e);for(let a=n.length-1;a>0;a--){let r=Math.floor(Math.random()*(a+1));[n[a],n[r]]=[n[r],n[a]]}return n.slice(0,i)}slowmo(t,e){this.slowScale=t,this.slowT=e}update(t,e){this.slowT>0&&(this.slowT-=t);let i=t*(this.slowT>0?this.slowScale:1);if(this.time+=i,this.startPicks>0&&this.time>.7&&this.p.alive){this.pending+=this.startPicks,this.startPicks=0,this.loadout=!0,this.openLevelUp();return}this.updatePlayer(i,e,t),this.p.alive&&this.updateWeapons(i),this.updateShells(i),this.updateEnemies(i),this.updateEShells(i),this.updateMortars(i),this.updateMissiles(i),this.updateMines(i),this.updateDrones(i),this.updatePickups(i),this.updateProps(i),this.updateCrates(i),this.updateAir(i),this.updateFires(i),this.updatePools(i),this.updateBase(i),this.p.alive&&!this.winT&&this.updateObjective(i),this.updateCombo(i),this.world.update(i,this.time,this.camera),this.overdrive>0&&(this.overdrive-=i),this.megaMagnet>0&&(this.megaMagnet-=i),this.winT>0&&(this.winT-=t,this.winT<=0&&(this.winT=0,this.finishLevel()))}idle(t){this.time+=t;let e=this.model;if(!(!e||!this.world)){if(e.turret.rotation.y=Math.sin(this.time*.4)*.6,e.chassis.position.y=Math.sin(this.time*24)*.01,e.antenna.rotation.x=Math.sin(this.time*2.2)*.05,Math.random()<t*8){let i=e.root,n=i.rotation.y;this.fx.smokeTrail(i.position.x-Math.sin(n)*2.4+Math.cos(n)*.7,i.position.y+1.5,i.position.z-Math.cos(n)*2.4-Math.sin(n)*.7,.6)}this.world.update(t,this.time,this.camera)}}autoTarget(t){let e=this.p,i=null,n=1e9,a=this.s.range*this.s.range;for(let r of this.enemies){if(r.dead)continue;let o=r.x-e.x,l=r.z-e.z,c=o*o+l*l;c>a||t!==null&&Math.abs(_n(t,Math.atan2(o,l)))>.32||(r.type==="bunker"&&(c*=1.6),c<n&&(n=c,i=r))}return i}updatePlayer(t,e,i){let n=this.p,a=this.s,r=this.world,o=this.model;if(!n.alive){if(this.deathT-=i,this.endReason!=="base"&&Math.random()<.6&&this.fx.fire(n.x,n.y+1.6,n.z,1.2),n.turretFly){let A=n.turretFly;A.vy-=22*t,o.turret.position.y+=A.vy*t,o.turret.position.z+=A.vz*t,o.turret.rotation.x+=A.spin*t,o.turret.rotation.z+=A.spin*.6*t,o.turret.position.y<.6&&(o.turret.position.y=.6,A.vy=Math.abs(A.vy)*.25,A.spin*=.5,A.vz*=.5)}this.deathT<=0&&this.state==="play"&&this.endRun("destroyed");return}n.inv=Math.max(0,n.inv-t);let l=Math.min(1,Math.hypot(e.mx,e.mz)),c=0;if(l>.12){let A=Math.atan2(e.mx,e.mz),S=_n(n.yaw,A);n.yaw+=Je(S,-a.turn*t,a.turn*t),c=l*Je(Math.cos(S)*1.25,.15,1)}let h=a.speed*c*(this.overdrive>0?1.15:1);n.speed=ce(n.speed,h,h>n.speed?2.8:4,t);let f=Math.sin(n.yaw),u=Math.cos(n.yaw);n.vx=ce(n.vx,f*n.speed,7,t),n.vz=ce(n.vz,u*n.speed,7,t);let d=n.x+n.vx*t,m=n.z+n.vz*t;r.isBlocked(d,n.z)&&(d=n.x,n.vx*=-.2),r.isBlocked(d,m)&&(m=n.z,n.vz*=-.2);let x=Math.hypot(n.vx,n.vz);r.query(d,m,1.9,(A,S,_,I)=>{if(A.type==="tree"&&(x>3||A.bush&&x>1)){r.knockTree(A,n.vx,n.vz,x>8)&&(this.counters.trees++,A.bush||(n.speed*=.88,this.fx.shake(.05)));return}let L=1.9+A.r-I;if(L>0&&I>.001){d+=S/I*L,m+=_/I*L;let N=(n.vx*S+n.vz*_)/I;N<0&&(n.vx-=N*S/I,n.vz-=N*_/I)}}),r.isBlocked(d,m)||(n.x=d,n.z=m),n.y=r.height(n.x,n.z);let g=(r.height(n.x+f*1.8,n.z+u*1.8)-r.height(n.x-f*1.8,n.z-u*1.8))/3.6,p=Math.cos(n.yaw),y=-Math.sin(n.yaw),b=(r.height(n.x+p*1.3,n.z+y*1.3)-r.height(n.x-p*1.3,n.z-y*1.3))/2.6;n.pitch=ce(n.pitch,-Math.atan(g),8,t),n.roll=ce(n.roll,Math.atan(b),8,t);let v=(n.speed-n.prevSpeed)/Math.max(t,.001);n.prevSpeed=n.speed,n.squat=ce(n.squat,Je(v*.01,-.07,.07),6,t);let P=e.aimActive?Math.atan2(e.ax,e.az):null,E=this.autoTarget(P);P===null&&(P=E?Math.atan2(E.x-n.x,E.z-n.z):n.aim),n.aim=Os(n.aim,P,12,t),n.target=E,n.fireT-=t;let R=E&&Math.abs(_n(n.aim,Math.atan2(E.x-n.x,E.z-n.z)))<.3;if(n.fireT<=0&&(e.fire||R)&&(this.firePlayer(),n.fireT=a.fireInt*(this.overdrive>0?1/2.2:1)),a.regen>0&&(n.hp=Math.min(n.maxHp,n.hp+a.regen*t)),a.shieldMax>0&&(n.shieldT-=t,n.shieldT<=0&&(n.shield=Math.min(a.shieldMax,n.shield+14*t))),n.shieldFlash=Math.max(0,n.shieldFlash-t*3),n.trackT+=x*t,n.trackT>.75&&(n.trackT=0,this.fx.track(n.x+p*1.43,n.z+y*1.43,n.yaw),this.fx.track(n.x-p*1.43,n.z-y*1.43,n.yaw)),n.dustT-=t,x>4&&n.dustT<=0&&(n.dustT=.07,this.fx.dust(n.x-f*2.2+p*O(-1.4,1.4),n.y+.3,n.z-u*2.2+y*O(-1.4,1.4),1,r.b.dust,.6)),n.exT-=t,n.exT<=0){n.exT=.12;for(let A of[-1,1])this.fx.smokeTrail(n.x-f*2.4+p*.7*A,n.y+1.55,n.z-u*2.4+y*.7*A,.55);this.lv.engine>0&&x>5&&this.fx.trail(n.x-f*2.7,n.y+1.45,n.z-u*2.7,4,1.6,.3,.8,.12)}this.syncPlayerModel(t,v)}syncPlayerModel(t,e){let i=this.p,n=this.model;n.root.position.set(i.x,i.y,i.z),n.root.rotation.set(i.pitch+i.squat,i.yaw,i.roll,"YXZ"),n.turret.rotation.y=_n(i.yaw,i.aim),i.recoil=Math.max(0,i.recoil-t*5);for(let r of n.barrels)r.position.z=-i.recoil*.55;n.chassis.position.y=Math.sin(this.time*30)*.015*Math.min(1,Math.abs(i.speed)/6),n.treadTex.offset.x-=i.speed*t*.12;for(let r of n.wheels)r.rotation.x+=i.speed*t*2.8;i.antV+=(-i.antA*90-i.antV*5-e*.05)*t,i.antA+=i.antV*t,n.antenna.rotation.x=Je(i.antA,-.5,.5);let a=this.s.shieldMax>0&&i.shield>.5;if(n.shield.visible=a,a){let r=i.shield/this.s.shieldMax;n.shMat.opacity=.05+.09*r+i.shieldFlash*.4,n.shWire.opacity=.12+.2*r+i.shieldFlash*.6,n.shield.rotation.y+=t*.4}n.orb.scale.setScalar(1+.18*Math.sin(this.time*14)),n.root.visible=i.blink&&i.inv>0?Math.floor(this.time*16)%2===0:!0}firePlayer(){let t=this.p,e=this.s,i=e.barrels,n=i===1?[0]:i===2?[-.3,.3]:[-.55,0,.55],a=i===3?[-.11,0,.11]:i===2?[-.025,.025]:[0],r=Math.cos(t.aim),o=Math.sin(t.aim);for(let l=0;l<i;l++){let c=t.aim+a[l],h=t.x+o*3.6+r*n[l],f=t.z+r*3.6-o*n[l],u=t.y+2.05;this.spawnShell(h,u,f,c,e.shellSpeed,e.dmg,"pShell",e.range),this.fx.muzzle(h,u,f,Math.sin(c),Math.cos(c),1)}this.fx.flash(t.x+o*3.6,t.y+2.4,t.z+r*3.6,16756832,3,.08),t.recoil=1,this.fx.shake(.045),t.vx-=o*1,t.vz-=r*1,this.audio.play("shoot",.65,O(.92,1.08)*(i>1?.92:1))}spawnShell(t,e,i,n,a,r,o,l){let c=this.pool[o].get();c.position.set(t,e,i),c.rotation.set(0,n,0);let h=o==="pShell";this.shells.push({x:t,y:e,z:i,vx:Math.sin(n)*a,vz:Math.cos(n)*a,speed:a,life:l/a,dmg:r,kind:o,mesh:c,rico:h?this.s.rico:0,he:h?this.s.he:0,pierce:h?this.s.pierce:0,hit:[]})}damagePlayer(t,e=!1){let i=this.p;if(!(!i.alive||i.inv>0||this.state!=="play"||this.winT)){if(i.shieldT=3,i.shield>0){let n=Math.min(i.shield,t);if(i.shield-=n,t-=n,i.shieldFlash=1,e||this.audio.play("zap",.3),t<=0)return}i.hp-=t,e||(this.fx.number(i.x,i.y+3.4,i.z,"-"+Math.round(t),"pl",1),this.audio.play("hurt",.8),this.fx.shake(.1+t*.006),this.ui.hurt(t/i.maxHp)),i.hp<=0&&this.playerDie()}}playerDie(){let t=this.p;t.hp=0,t.alive=!1,t.speed=0,t.vx=t.vz=0,this.fx.explosion(t.x,t.y+1,t.z,2.2),this.fx.debrisBurst(t.x,t.y+1.5,t.z,18,this.skin.body,13),this.fx.shake(.9),this.audio.play("bigboom",1),this.slowmo(.25,1.1),t.turretFly={vy:15,vz:O(-3,3),spin:O(4,8)},this.deathT=2.4,this.model.shield.visible=!1,this.model.mats[0].color.multiplyScalar(.35),this.model.mats[1].color.multiplyScalar(.35),this.spot&&(this.spot.intensity=0),this.audio.stopMusic(),this.ui.bossBar(!1)}revive(){let t=this.p,e=this.model;t.alive=!0,t.hp=t.maxHp*.6,t.inv=3,t.blink=!0,this.revived=!0,t.turretFly=null,e.turret.position.set(0,1.6,-.35),e.turret.rotation.set(0,0,0);let i=this.skin;e.mats[0].color.setHex(i.body),e.mats[1].color.setHex(i.dark),this.spot&&(this.spot.intensity=140),this.state="play",this.nukeBlast(t.x,t.z,22,500,!1),this.audio.startMusic(this.bossE?2:1),this.bossE&&!this.bossE.dead&&this.ui.bossBar(!0,this.bossE.name,this.bossE.hp/this.bossE.maxHp)}damageBase(t){let e=this.base;if(!(!e||e.hp<=0||this.winT||this.state!=="play")&&(e.hp-=t,e.flash=.15,e.hp<=0)){e.hp=0;for(let i=0;i<4;i++)setTimeout(()=>this.fx.explosion(e.x+O(-3,3),e.y+O(1,4),e.z+O(-3,3),2),i*180);this.fx.explosion(e.x,e.y+2,e.z,3),this.audio.play("bigboom",1),this.fx.shake(.8),this.slowmo(.3,1),e.m.g.visible=!1,this.fires.push({x:e.x,y:e.y+1,z:e.z,t:30,k:2.5}),this.endReason="base",this.deathT=2.2,this.p.alive=!1,this.p.turretFly=null,this.ui.callout("OUTPOST LOST")}}updateBase(t){let e=this.base;!e||e.hp<=0||(e.m.dish.rotation.y+=t*1.2,e.m.beacon.scale.setScalar(Math.sin(this.time*5)>0?1.4:.6),e.flash=Math.max(0,e.flash-t),e.m.mats[0].emissive.setRGB(e.flash>0?.8:0,e.flash>0?.2:0,0),e.smokeT-=t,e.hp<e.max*.6&&e.smokeT<=0&&(e.smokeT=.15,this.fx.smokeTrail(e.x+O(-1.5,1.5),e.y+3.2,e.z+O(-1,1),1.8),e.hp<e.max*.3&&this.fx.fire(e.x+O(-1.5,1.5),e.y+2.8,e.z+O(-1,1),.8)))}nearestEnemy(t,e,i,n,a=!0){let r=null,o=i*i;for(let l of this.enemies){if(l.dead||n&&n.includes(l)||!a&&l.fly)continue;let c=l.x-t,h=l.z-e,f=c*c+h*h;f<o&&(o=f,r=l)}return r}updateWeapons(t){let e=this.s,i=this.p,n=this.lv;if(n.missile&&(this.missT-=t,this.missT<=0&&this.enemies.length)){this.missT=e.missileInt;let a=this.enemies.filter(r=>!r.dead).sort((r,o)=>(r.x-i.x)**2+(r.z-i.z)**2-((o.x-i.x)**2+(o.z-i.z)**2));for(let r=0;r<e.missileN;r++)this.spawnMissile(r,a.length?a[r%a.length]:null)}if(n.tesla&&(this.teslaT-=t,this.teslaT<=0)){let a=i.x-Math.sin(i.yaw)*1.5,r=i.z-Math.cos(i.yaw)*1.5,o=this.nearestEnemy(a,r,17);if(o){this.teslaT=e.teslaInt;let l=[],c=[a,i.y+3.2,r];for(let h=0;h<e.teslaN&&o;h++){let f=[o.x,o.y+(o.fly?0:1.2),o.z];this.fx.bolt([c,f]),this.fx.spark(f[0],f[1],f[2],6,1.2,2.6,4,8,.4),l.push(o),this.hitEnemy(o,e.teslaDmg,"tesla"),c=f,o=this.nearestEnemy(f[0],f[2],12,l)}this.audio.play("zap",.7),this.fx.flash(a,i.y+3.5,r,6737151,4,.15)}else this.teslaT=.3}if(n.mine&&(this.mineT-=t,this.mineT<=0&&Math.hypot(i.vx,i.vz)>2)){this.mineT=e.mineInt;let a=i.x-Math.sin(i.yaw)*2.8,r=i.z-Math.cos(i.yaw)*2.8,o=this.pool.mine.get();if(o.position.set(a,this.world.height(a,r),r),this.mines.push({x:a,z:r,arm:.6,mesh:o,t:0}),this.mines.length>14){let l=this.mines.shift();this.pool.mine.put(l.mesh)}this.audio.play("mine",.5)}n.air&&(this.airT-=t,this.airT<=0&&!this.air&&this.enemies.length>=2&&(this.airT=e.airInt,this.callAirstrike()))}spawnMissile(t,e){let i=this.p,n=i.aim,a=t%2?1:-1,r=i.x+Math.cos(n)*1.3+Math.sin(n)*.4,o=i.z-Math.sin(n)*1.3+Math.cos(n)*.4,l=i.y+2.3,c=this.pool.missile.get();c.position.set(r,l,o),c.visible=!1,this.missiles.push({x:r,y:l,z:o,vx:Math.sin(n)*6+Math.cos(n)*a*5,vy:9+O(0,3),vz:Math.cos(n)*6-Math.sin(n)*a*5,target:e,life:4.5,delay:t*.09,dmg:this.s.dmg*1.25,mesh:c,sp:16})}callAirstrike(){let t=null,e=-1;for(let r of this.enemies){if(r.dead)continue;let o=0;for(let l of this.enemies)!l.dead&&(l.x-r.x)**2+(l.z-r.z)**2<100&&o++;o>e&&(e=o,t=r)}if(!t)return;this.jetMesh||(this.jetMesh=mo(),this.root.add(this.jetMesh));let i=O(0,Ct),n=Math.sin(i),a=Math.cos(i);this.air={x:t.x-n*95,z:t.z-a*95,dx:n,dz:a,tx:t.x,tz:t.z,dropT:0,traveled:0,mesh:this.jetMesh},this.jetMesh.visible=!0,this.jetMesh.rotation.set(0,i,0),this.ui.toast("AIR SUPPORT INBOUND"),this.audio.play("jet",.9)}updateAir(t){for(let r=this.bombs.length-1;r>=0;r--){let o=this.bombs[r];o.vy-=30*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.mesh.position.set(o.x,o.y,o.z),o.mesh.rotation.x=Je(-o.vy*.04,-1.4,.4);let l=this.world.height(o.x,o.z);o.y<=l+.3&&(this.explode(o.x,l+.4,o.z,5.4,o.dmg,{k:1.35}),this.pool.bomb.put(o.mesh),this.bombs.splice(r,1))}let e=this.air;if(!e)return;let i=58;e.x+=e.dx*i*t,e.z+=e.dz*i*t,e.traveled+=i*t;let n=this.world.height(e.x,e.z)*.2+24;e.mesh.position.set(e.x,n,e.z),e.mesh.rotation.z=Math.sin(e.traveled*.05)*.15,this.fx.trail(e.x-e.dx*4,n,e.z-e.dz*4,4,1.8,.5,1.4,.25);let a=(e.x-e.tx)*e.dx+(e.z-e.tz)*e.dz;if(a>-18&&a<16&&(e.dropT-=t,e.dropT<=0)){e.dropT=.14;let r=this.pool.bomb.get();r.rotation.set(0,Math.atan2(e.dx,e.dz),0),this.bombs.push({x:e.x,y:n-1,z:e.z,vx:e.dx*22,vy:-2,vz:e.dz*22,mesh:r,dmg:(150+60*this.lv.air)*(1+.06*this.save.data.perm.damage)})}e.traveled>200&&(e.mesh.visible=!1,this.air=null)}updateShells(t){let e=this.world;for(let i=this.shells.length-1;i>=0;i--){let n=this.shells[i];n.life-=t,n.x+=n.vx*t,n.z+=n.vz*t;let a=e.height(n.x,n.z)+.7;n.y<a&&(n.y=ce(n.y,a+.6,10,t)),n.mesh.position.set(n.x,n.y,n.z),n.kind==="pShell"?(this.fx.trail(n.x,n.y,n.z,4,2.4,.9,.75,.16),this.fx.trail(n.x-n.vx*t*.5,n.y,n.z-n.vz*t*.5,3,1.6,.6,.6,.12)):this.fx.trail(n.x,n.y,n.z,.8,2.2,4,.45,.1);let r=!1,o=null;for(let l of this.enemies){if(l.dead||n.hit.includes(l))continue;let c=l.r+.45,h=l.x-n.x,f=l.z-n.z;if(h*h+f*f<c*c){o=l;break}}if(o)if(n.hit.push(o),this.fx.spark(n.x,n.y,n.z,8,5,3.2,1.2,12,.4),this.hitEnemy(o,n.dmg,n.kind==="pShell"?"shell":"drone"),n.he&&this.explode(n.x,n.y,n.z,n.he,n.dmg*.55,{k:.5+n.he*.12,noPlayer:!0}),n.pierce>0)n.pierce--,n.life+=.15;else if(n.rico>0){let l=this.nearestEnemy(n.x,n.z,22,n.hit);if(l){let c=Math.atan2(l.x-n.x,l.z-n.z);n.vx=Math.sin(c)*n.speed,n.vz=Math.cos(c)*n.speed,n.life=24/n.speed+.1,n.rico--,n.mesh.rotation.y=c,this.fx.ring(n.x,n.z,2,16765040,.25)}else r=!0}else r=!0;if(!r){let l=!1;e.query(n.x,n.z,.3,c=>{if(c.type==="tree"){e.knockTree(c,n.vx,n.vz,!0)&&this.counters.trees++;return}return l=!0,!0}),l&&(this.fx.spark(n.x,n.y,n.z,10,4,3,1.4,10,.4),n.he&&this.explode(n.x,n.y,n.z,n.he,n.dmg*.55,{k:.5,noPlayer:!0}),r=!0)}if(!r)for(let l of this.props){if(!l.alive)continue;let c=l.x-n.x,h=l.z-n.z;if(c*c+h*h<(l.r+.4)**2){l.kind==="barrel"?this.blowBarrel(l):this.breakCrate(l),r=!0;break}}!r&&n.life<=0&&(n.he&&this.explode(n.x,n.y,n.z,n.he,n.dmg*.5,{k:.45,noPlayer:!0}),r=!0),r&&(this.pool[n.kind].put(n.mesh),this.shells.splice(i,1))}}spawnEShell(t,e,i,n,a,r,o){let l=this.pool[o].get();l.position.set(t,e,i),l.rotation.set(0,n,0),this.eshells.push({x:t,y:e,z:i,vx:Math.sin(n)*a,vy:0,vz:Math.cos(n)*a,life:2.2,dmg:r,kind:o,mesh:l})}spawnERocket(t,e,i,n,a,r){let o=this.world.height(n,a)+1,l=n-t,c=o-e,h=a-i,f=Math.hypot(l,c,h)||1,u=30,d=this.pool.eRocket.get();d.position.set(t,e,i),this._v.set(t+l,e+c,i+h),d.lookAt(this._v),this.eshells.push({x:t,y:e,z:i,vx:l/f*u,vy:c/f*u,vz:h/f*u,life:f/u+.05,dmg:r,kind:"eRocket",mesh:d,splash:2.8})}hitsBase(t,e,i=0){let n=this.base;return n&&n.hp>0&&(n.x-t)**2+(n.z-e)**2<(n.r+i)**2}updateEShells(t){let e=this.p,i=this.world;for(let n=this.eshells.length-1;n>=0;n--){let a=this.eshells[n];if(a.life-=t,a.x+=a.vx*t,a.z+=a.vz*t,a.kind==="eRocket")a.y+=a.vy*t,this.fx.smokeTrail(a.x,a.y,a.z,.5),this.fx.trail(a.x,a.y,a.z,5,1.6,.3,.6,.1);else{let c=i.height(a.x,a.z)+.8;a.y<c&&(a.y=ce(a.y,c+.5,10,t))}a.mesh.position.set(a.x,a.y,a.z),a.kind==="eShell"?this.fx.trail(a.x,a.y,a.z,4,.6,.3,.7,.14):a.kind==="eLaser"&&this.fx.trail(a.x,a.y,a.z,3,.3,3,.5,.1);let r=!1,o=e.x-a.x,l=e.z-a.z;a.kind==="eRocket"?(a.life<=0||e.alive&&o*o+l*l<4.2&&Math.abs(a.y-e.y-1.2)<2||a.y<i.height(a.x,a.z))&&(this.explode(a.x,a.y,a.z,a.splash,a.dmg,{hurtPlayer:!0,hurtEnemies:!1,k:.6,base:!0}),r=!0):(a.life<=0&&(r=!0),!r&&e.alive&&o*o+l*l<4.2&&(this.damagePlayer(a.dmg),this.fx.spark(a.x,a.y,a.z,10,5,1.2,.6,10,.4),a.kind==="eShell"&&this.fx.explosion(a.x,a.y,a.z,.35),r=!0),!r&&this.hitsBase(a.x,a.z)&&(this.damageBase(a.dmg),this.fx.spark(a.x,a.y,a.z,8,5,1.2,.6,10,.4),a.kind==="eShell"&&this.fx.explosion(a.x,a.y,a.z,.35),r=!0),r||(i.query(a.x,a.z,.25,c=>{if(c.type==="tree"){i.knockTree(c,a.vx,a.vz,!1);return}return r=!0,!0}),r&&this.fx.spark(a.x,a.y,a.z,6,4,1,.5,8,.3))),r&&(this.pool[a.kind].put(a.mesh),this.eshells.splice(n,1))}}updateMortars(t){for(let e=this.mortars.length-1;e>=0;e--){let i=this.mortars[e];i.t+=t;let n=Math.min(1,i.t/i.T),a=this.world.height(i.tx,i.tz),r=is(i.sx,i.tx,n),o=is(i.sz,i.tz,n),l=is(i.sy,a,n)+Math.sin(n*Math.PI)*i.arc;i.mesh.position.set(r,l,o),i.fire?this.fx.fire(r,l,o,.7):this.fx.trail(r,l,o,4,.8,.2,.9,.2),Math.random()<.5&&this.fx.smokeTrail(r,l,o,.7),n>=1&&(this.explode(i.tx,a+.5,i.tz,i.r,i.dmg,{hurtPlayer:!0,hurtEnemies:!1,k:1.15,base:!0}),i.fire&&this.pools.push({x:i.tx,z:i.tz,r:3.4,t:6,dps:i.dmg*.9,tick:0}),this.pool.mortar.put(i.mesh),this.mortars.splice(e,1))}}updatePools(t){let e=this.p;for(let i=this.pools.length-1;i>=0;i--){let n=this.pools[i];n.t-=t,n.tick-=t;let a=this.world.height(n.x,n.z);if(Math.random()<t*30){let r=O(0,Ct),o=Math.sqrt(Math.random())*n.r;this.fx.fire(n.x+Math.cos(r)*o,a+.3,n.z+Math.sin(r)*o,.8*Math.min(1,n.t))}n.tick<=0&&(n.tick=.25,e.alive&&(e.x-n.x)**2+(e.z-n.z)**2<(n.r+1.2)**2&&(this.damagePlayer(n.dps*.25,!0),this.ui.hurt(.03))),n.t<=0&&this.pools.splice(i,1)}}updateMissiles(t){let e=this.world;for(let i=this.missiles.length-1;i>=0;i--){let n=this.missiles[i];if(n.delay>0)if(n.delay-=t,n.delay<=0)n.mesh.visible=!0,this.audio.play("missile",.5);else continue;if(n.life-=t,(!n.target||n.target.dead)&&(n.target=this.nearestEnemy(n.x,n.z,40)),n.sp=Math.min(44,n.sp+t*40),n.target){let a=n.target,r=a.x-n.x,o=a.y+(a.fly?0:1)-n.y,l=a.z-n.z,c=Math.hypot(r,o,l)||1,h=1-Math.exp(-(n.life<4?5:1.5)*t);if(n.vx=is(n.vx,r/c*n.sp,h),n.vy=is(n.vy,o/c*n.sp,h),n.vz=is(n.vz,l/c*n.sp,h),c<1.7+(a.r>3?2:0)){this.explode(n.x,n.y,n.z,3.4,n.dmg,{k:.8,noPlayer:!0}),this.pool.missile.put(n.mesh),this.missiles.splice(i,1);continue}}else n.vy-=6*t;n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.mesh.position.set(n.x,n.y,n.z),this._v.set(n.x+n.vx,n.y+n.vy,n.z+n.vz),n.mesh.lookAt(this._v),this.fx.trail(n.x,n.y,n.z,5,2.2,.5,.8,.12),this.fx.smokeTrail(n.x-n.vx*.02,n.y,n.z-n.vz*.02,.6),(n.life<=0||n.y<e.height(n.x,n.z)+.2)&&(this.explode(n.x,n.y,n.z,3.4,n.dmg,{k:.8,noPlayer:!0}),this.pool.missile.put(n.mesh),this.missiles.splice(i,1))}}updateMines(t){for(let e=this.mines.length-1;e>=0;e--){let i=this.mines[e];i.arm-=t,i.t+=t;let n=i.mesh.userData.light;if(n&&n.scale.setScalar(i.arm>0?.6:Math.sin(i.t*10)>0?1.4:.5),i.arm>0)continue;let a=!1;for(let r of this.enemies)if(!(r.dead||r.fly)&&(r.x-i.x)**2+(r.z-i.z)**2<(r.r+1.6)**2){a=!0;break}a&&(this.explode(i.x,i.mesh.position.y+.4,i.z,4.4,this.s.mineDmg,{k:1.1,noPlayer:!0}),this.pool.mine.put(i.mesh),this.mines.splice(e,1))}}updateDrones(t){let e=this.p,i=this.drones.length;i&&this.drones.forEach((n,a)=>{let r=this.time*1.7+a*Ct/i,o=e.x+Math.sin(r)*3.9,l=e.z+Math.cos(r)*3.9,c=e.y+3.8+Math.sin(this.time*3+a)*.3;n.x=ce(n.x,o,8,t),n.y=ce(n.y,c,8,t),n.z=ce(n.z,l,8,t),n.g.position.set(n.x,n.y,n.z),n.g.rotation.y=r+Math.PI/2;for(let h of n.rotors)h.rotation.y+=t*40;if(n.cd-=t,n.cd<=0&&e.alive){let h=this.nearestEnemy(n.x,n.z,24);if(h){n.cd=this.s.droneRate;let f=Math.atan2(h.x-n.x,h.z-n.z);this.spawnShell(n.x,n.y-.3,n.z,f,62,this.s.dmg*.38,"pDrone",26),this.fx.add.emit(n.x,n.y,n.z,0,0,0,.06,1.4,.4,1,3,5,1),this.audio.play("laser",.25,1.3)}else n.cd=.25}})}hitEnemy(t,e,i){if(t.dead)return;let n=Math.random()<this.s.crit,a=e*(n?2.5:1);t.hp-=a,t.flash=.1,t.hpShow=2.5,this.fx.number(t.x,t.y+t.top,t.z,Math.round(a),n?"crit":"",n?1.25:1),i!=="tesla"&&this.audio.play("hit",.45,O(.9,1.25)),t.boss&&this.ui.bossBar(!0,t.name,Math.max(0,t.hp/t.maxHp)),t.hp<=0&&this.killEnemy(t)}explode(t,e,i,n,a,r={}){let o=r.k||1;this.fx.explosion(t,e,i,o),this.audio.play(o>1.6?"bigboom":"boom",Math.min(1,.55+o*.25),O(.85,1.1));let l=this.p,c=Math.hypot(l.x-t,l.z-i);if(this.fx.shake(Je(.35*o*(1-c/45),0,.6)),r.hurtEnemies!==!1)for(let f of this.enemies){if(f.dead)continue;let u=Math.hypot(f.x-t,f.z-i);u<n+f.r&&this.hitEnemy(f,a*(1-.45*Math.min(1,u/(n+f.r))),"boom")}r.hurtPlayer&&c<n+1.6&&this.damagePlayer(a*(1-.4*Math.min(1,c/(n+1.6)))*(r.playerMul||1)),r.base&&this.hitsBase(t,i,n)&&this.damageBase(a*.8);for(let f of this.props)f.alive&&f.kind==="barrel"&&f.fuse<0&&(f.x-t)**2+(f.z-i)**2<(n+1.2)**2&&(f.fuse=O(.1,.25));let h=this.world;h.query(t,i,n*.7,(f,u,d)=>{f.type==="tree"&&h.knockTree(f,-u||.1,-d||.1,!0)&&this.counters.trees++})}nukeBlast(t,e,i,n,a=!0){a&&this.ui.flash(1),this.fx.ring(t,e,i,16777215,.8),this.fx.ring(t,e,i*.6,16765040,.6),this.fx.shake(.8),this.audio.play("bigboom",1);for(let r of this.enemies){if(r.dead)continue;if(Math.hypot(r.x-t,r.z-e)<i&&(this.fx.explosion(r.x,r.y+1,r.z,1),this.hitEnemy(r,r.boss||r.type==="bunker"?n*.4:n,"boom"),!r.dead&&!r.static)){let l=Math.atan2(r.x-t,r.z-e);r.x+=Math.sin(l)*4,r.z+=Math.cos(l)*4}}}spawnPoint(t,e,i){let n=this.p,a=this.world;for(let r=0;r<18;r++){let o=t+O(-.45,.45)+(r>6?r*.7:0),l=O(e,i),c=n.x+Math.sin(o)*l,h=n.z+Math.cos(o)*l;if(c*c+h*h<(Wi-4)**2&&a.isLand(c,h,.7)&&!a.near(c,h,3))return[c,h]}for(let r=0;r<40;r++){let o=O(0,Ct),l=O(30,Wi-6),c=Math.sin(o)*l,h=Math.cos(o)*l;if(a.isLand(c,h,.7)&&(c-n.x)**2+(h-n.z)**2>600)return[c,h]}return[0,0]}spawnEnemy(t,e,i=null,n={}){let a=rh[t],r=this.scaleNow(),o,l;n.x!==void 0?(o=n.x,l=n.z):i?(o=i[0]+O(-4,4),l=i[1]+O(-4,4)):[o,l]=this.spawnPoint(e,44,54);let c=fo(t,n.tint);this.tier==="low"&&c.root.traverse(g=>{g.isMesh&&(g.castShadow=!1)}),this.root.add(c.root);let h=new bt,f=new Xt(this.hpBgGeo,this.hpBg),u=new Xt(this.hpFgGeo,t==="bunker"?this.hpFgGold:this.hpFg);u.position.set(-1.18,0,.01),f.renderOrder=20,u.renderOrder=21,h.add(f,u),h.visible=!1,this.root.add(h),t==="bunker"&&h.scale.setScalar(1.4);let d=this.world.height(o,l),m=a.hp*r.hp*(n.hpMul||1),x={type:t,def:a,x:o,z:l,y:a.fly?d+a.alt+4:d,yaw:Math.atan2(this.p.x-o,this.p.z-l),aim:0,vx:0,vz:0,speed:0,hp:m,maxHp:m,dmg:a.dmg*r.dmg,r:a.r,cd:O(1.2,a.fire+1),charge:0,model:c,bar:h,fg:u,flash:0,flashOn:!1,side:Math.random()<.5?-1:1,fly:!!a.fly,static:!!a.static,t:O(0,10),pitch:0,roll:0,hpShow:t==="bunker"?1e9:0,ramCd:0,top:uv[t],dead:!1,trackT:0,color:c.mats[0].color.getHex(),tb:!1};return x.aim=x.yaw,this.base&&!x.fly&&!x.static&&Math.random()<.45&&(x.tb=!0),i&&this.fx.dust(o,d+.5,l,10,this.world.b.dust,2),x.static&&(c.root.position.set(o,d,l),c.root.rotation.y=O(0,Ct),x.yaw=c.root.rotation.y,this.world.addCol(x.col={x:o,z:l,r:x.r*.9,alive:!0,type:"wall"})),this.enemies.push(x),x}spawnBoss(t,e){let i=ss[e]||ss.behemoth,n=this.spawnEnemy(i.type,t,null,{tint:i.tint,hpMul:i.hp*(this.mode==="survival"?1+this.bossCount*.45:1)});n.boss=!0,n.bcfg=i,n.name=i.name,n.atkT=3.5,n.atk=0,n.enraged=!1,n.charging=0,n.windup=0,n.volley=0,n.sweep=0,this.bossCount++,this.bossE=n,this.ui.bossBar(!0,n.name,1),this.audio.startMusic(2),this.audio.intensity=2,this.ui.banner(n.name,"BOSS INCOMING",!0),this.audio.play("alarm",.8)}removeEnemy(t){this.root.remove(t.model.root),this.root.remove(t.bar),t.model.mats.forEach(e=>e.dispose()),Ws(t.model.root),t.col&&(t.col.alive=!1)}killEnemy(t){if(t.dead)return;t.dead=!0;let e=!!t.boss,i=e?3.4:t.type==="bunker"?2.4:t.type==="heavy"?1.7:t.type==="buggy"?1:1.25,n=t.fly?t.y:t.y+1;this.fx.explosion(t.x,n,t.z,i),this.fx.debrisBurst(t.x,n+.5,t.z,Math.floor(7*i),t.color,11);let a=Math.hypot(this.p.x-t.x,this.p.z-t.z);this.fx.shake(Je(.2*i*(1-a/50),.04,.7)),this.audio.play(e||t.type==="bunker"?"bigboom":"boom",.85,O(.85,1.1)),t.fly?(this.fx.debrisBurst(t.x,t.y,t.z,8,3355443,6),this.counters.helis++):this.fires.push({x:t.x,y:t.y+1,z:t.z,t:e?6:t.type==="bunker"?8:2.6,k:e||t.type==="bunker"?2:1});for(let h of this.enemies){if(h.dead||h===t)continue;Math.hypot(h.x-t.x,h.z-t.z)<3.2*i+h.r&&this.hitEnemy(h,18*i,"boom")}let r=this.world;r.query(t.x,t.z,2.6*i,(h,f,u)=>{h.type==="tree"&&r.knockTree(h,-f||.1,-u||.1,!0)&&this.counters.trees++}),this.spawnXP(t.x,t.z,t.def.xp),Math.random()<t.def.coin&&this.spawnCoins(t.x,t.z,e?40:t.type==="bunker"?12:io(1,t.type==="heavy"?4:2)),Math.random()<(e||t.type==="bunker"?1:.035)&&this.spawnHeart(t.x,t.z),this.kills++,this.counters.kills++,this.combo.n++,this.combo.t=3.4;let o=this.combo.mult;this.combo.mult=Math.min(5,1+Math.floor(this.combo.n/5)*.5),this.combo.mult>o&&this.audio.play("combo",.6,1+this.combo.mult*.05),this.score+=t.def.score*this.combo.mult;let l={10:"KILLING SPREE",20:"UNSTOPPABLE",35:"GODLIKE",50:"IRONHOWL!"}[this.combo.n];this.multi.push(this.time),this.multi=this.multi.filter(h=>this.time-h<.55);let c=this.multi.length;if(t.type==="bunker")this.obj.left=Math.max(0,this.obj.left-1),this.ui.callout("BUNKER DESTROYED"),this.slowmo(.35,.4);else if(c>=2&&c>this.bestMulti){let h=c===2?"DOUBLE KILL":c===3?"TRIPLE KILL":c===4?"QUAD KILL":"RAMPAGE!";this.ui.callout(h),this.bestMulti=c,c>=4&&this.slowmo(.35,.35)}else l&&this.ui.callout(l);if(c<=1&&(this.bestMulti=0),e){this.counters.boss++,this.bossE=null,this.ui.bossBar(!1),this.ui.callout(`${t.name} DESTROYED`),this.ui.flash(.6),this.slowmo(.2,1.4),this.audio.startMusic(1),this.audio.intensity=1;for(let h=0;h<4;h++)this.fires.push({x:t.x+O(-3,3),y:t.y+2,z:t.z+O(-3,3),t:5,k:1.5});setTimeout(()=>{this.state==="play"&&this.fx.explosion(t.x+O(-3,3),t.y+2,t.z+O(-3,3),2)},250)}}enemyFire(t,e){let i=this.p,n=t.def,a=t.model.tip,r=t.aim,o=t.x+Math.sin(r)*a.z,l=t.z+Math.cos(r)*a.z,c=t.y+a.y,h=t.tb&&this.base?this.base.x:i.x,f=t.tb&&this.base?this.base.z:i.z;switch(n.shot){case"bullet":for(let u=0;u<2;u++)this.spawnEShell(o,c,l,r+O(-.07,.07)+u*.04,34,t.dmg,"eBullet");this.fx.muzzle(o,c,l,Math.sin(r),Math.cos(r),.4),this.audio.play("smallshot",.4);break;case"shell":this.spawnEShell(o,c,l,r,30,t.dmg,"eShell"),this.fx.muzzle(o,c,l,Math.sin(r),Math.cos(r),.8),this.audio.play("shoot",.32,.75);break;case"twin":for(let u of[-.35,.35]){let d=o+Math.cos(r)*u,m=l-Math.sin(r)*u;this.spawnEShell(d,c,m,r,31,t.dmg,"eShell"),this.fx.muzzle(d,c,m,Math.sin(r),Math.cos(r),.8)}this.audio.play("shoot",.4,.7);break;case"spread":for(let u of[-.17,0,.17])this.spawnEShell(o,c,l,r+u,27,t.dmg,"eShell");this.fx.muzzle(o,c,l,Math.sin(r),Math.cos(r),1.1),this.audio.play("shoot",.4,.6),this.fx.shake(.04);break;case"laser":this.spawnEShell(t.x,t.y-.2,t.z,r,44,t.dmg,"eLaser"),this.audio.play("laser",.35,.8);break;case"rockets":for(let u of[-1,1]){let d=t.x+Math.cos(t.yaw)*1.35*u+Math.sin(t.yaw)*.6,m=t.z-Math.sin(t.yaw)*1.35*u+Math.cos(t.yaw)*.6,x=e/30;this.spawnERocket(d,t.y-.3,m,h+(t.tb?0:i.vx*x)+O(-1.5,1.5),f+(t.tb?0:i.vz*x)+O(-1.5,1.5),t.dmg)}this.audio.play("missile",.5,1.2);break;case"flame":{this.fx.flame(o,c,l,Math.sin(r),Math.cos(r),11),this.audio.play("flame",.35);let u=Math.atan2(i.x-t.x,i.z-t.z),d=Math.hypot(i.x-t.x,i.z-t.z);i.alive&&d<12.5&&Math.abs(_n(r,u))<.32&&(this.damagePlayer(t.dmg*.1,!0),Math.random()<.3&&this.ui.hurt(.04)),this.base&&this.hitsBase(t.x+Math.sin(r)*8,t.z+Math.cos(r)*8,3)&&this.damageBase(t.dmg*.1);let m=this.world;m.query(t.x+Math.sin(r)*6,t.z+Math.cos(r)*6,3,x=>{x.type==="tree"&&m.knockTree(x,Math.sin(r),Math.cos(r),!1)});break}case"mortar":{let u=t.tb?0:1.1,d=h+i.vx*u*(t.tb?0:1)+O(-2.5,2.5),m=f+i.vz*u*(t.tb?0:1)+O(-2.5,2.5);this.lobMortar(t.x,t.y+3,t.z,d,m,1.75,4.4,t.dmg),this.fx.muzzle(t.x,t.y+3.4,t.z,0,0,.9),this.audio.play("shoot",.45,.55);break}case"boss":if(t.type==="gunship"){for(let u of[-1,1]){let d=t.x+Math.cos(t.yaw)*1.9*u+Math.sin(t.yaw)*4,m=t.z-Math.sin(t.yaw)*1.9*u+Math.cos(t.yaw)*4;this.spawnERocket(d,t.y-1,m,i.x+O(-2,2),i.z+O(-2,2),t.dmg*1.2)}this.audio.play("missile",.6,.9)}else{let u=t.bcfg&&t.bcfg.triple?[-.14,0,.14]:[-.08,.08];for(let d of[-.55,.55]){let m=o+Math.cos(r)*d,x=l-Math.sin(r)*d;for(let g of u)this.spawnEShell(m,c,x,r+g,32,t.dmg,"eShell");this.fx.muzzle(m,c,x,Math.sin(r),Math.cos(r),1.5)}this.audio.play("shoot",.7,.5),this.fx.shake(.12)}break;default:break}}lobMortar(t,e,i,n,a,r,o,l,c=!1){if(n*n+a*a>(Wi+4)**2){let f=(Wi-2)/Math.hypot(n,a);n*=f,a*=f}let h=this.pool.mortar.get();h.position.set(t,e,i),this.fx.telegraph(n,a,o,r),this.mortars.push({sx:t,sy:e,sz:i,tx:n,tz:a,t:0,T:r,arc:14+Math.hypot(n-t,a-i)*.15,r:o,dmg:l,mesh:h,fire:c})}bossAI(t,e,i,n){let a=this.p,r=t.bcfg||{};!t.enraged&&t.hp<t.maxHp*.5&&(t.enraged=!0,this.ui.callout("ENRAGED!"),this.audio.play("alarm",.7),this.fx.ring(t.x,t.z,16,16724032,.7));let o=t.enraged?.65:1;if(t.type==="gunship"){if(t.sweep>0&&(t.sweep-=e,t.sT=(t.sT||0)-e,t.sT<=0)){t.sT=r.laser?.14:.075;let l=n+Math.sin(t.sweep*3)*.55,c=t.x+Math.sin(t.yaw)*4.5,h=t.z+Math.cos(t.yaw)*4.5;this.spawnEShell(c,t.y-1.2,h,l,r.laser?46:38,t.dmg*(r.laser?.9:.55),r.laser?"eLaser":"eBullet"),this.audio.play(r.laser?"laser":"smallshot",.35)}if(t.atkT-=e,t.atkT<=0){let l=t.atk%3;if(t.atk++,t.atkT=5*o,l===0)t.sweep=2.4,this.ui.toast(r.laser?"LASER SWEEP!":"MINIGUN!");else if(l===1){let c=t.enraged?12:9;for(let h=0;h<c;h++){let f=O(0,Ct),u=h===0?0:O(3,12);this.lobMortar(t.x,t.y,t.z,a.x+a.vx*.8+Math.sin(f)*u,a.z+a.vz*.8+Math.cos(f)*u,1.3+h*.09,3.6,t.dmg*1.3)}this.audio.play("missile",.8,.7),this.ui.toast("INCOMING BARRAGE!")}else{for(let c=0;c<(t.enraged?4:3);c++)this.spawnEnemy(c===2&&r.laser?"heli":"drone",0,[t.x,t.z]);this.ui.toast("DRONES DEPLOYED!")}}return null}if(t.windup>0)return t.windup-=e,t.speed=ce(t.speed,0,6,e),Math.random()<.6&&this.fx.trail(t.x,t.y+4,t.z,4,.4,.3,2.5,.2),t.windup<=0&&(t.charging=1.5,t.chargeYaw=n,this.audio.play("jet",.5)),null;if(t.charging>0)return t.charging-=e,t.yaw=Os(t.yaw,t.chargeYaw,2,e),t.speed=t.def.speed*5,Math.random()<.8&&this.fx.dust(t.x-Math.sin(t.yaw)*4,t.y+.5,t.z-Math.cos(t.yaw)*4,2,this.world.b.dust,2),r.fire&&Math.random()<.5&&this.pools.push({x:t.x-Math.sin(t.yaw)*4,z:t.z-Math.cos(t.yaw)*4,r:2.2,t:4,dps:t.dmg*.6,tick:0}),"charge";if(t.atkT-=e,t.atkT<=0){let l=t.atk%4;if(t.atk++,t.atkT=4.6*o,l===0)t.cd=0,t.volley=t.enraged?4:3;else if(l===1){let c=t.enraged?11:8;for(let h=0;h<c;h++){let f=O(0,Ct),u=h===0?0:O(3,11);this.lobMortar(t.x,t.y+5,t.z,a.x+a.vx*.8+Math.sin(f)*u,a.z+a.vz*.8+Math.cos(f)*u,1.4+h*.1,3.6,t.dmg*1.1,!!r.fire)}this.audio.play("missile",.8,.7),this.ui.toast(r.fire?"FIRE RAIN!":"INCOMING BARRAGE!")}else if(l===2&&i>9)t.windup=.9,this.fx.ring(t.x,t.z,8,16719920,.6),this.audio.play("alarm",.4);else{for(let c=0;c<(t.enraged?4:3);c++)this.spawnEnemy(r.fire&&c===0?"flame":c%2?"buggy":"light",0,[t.x+Math.sin(t.yaw+Math.PI)*6,t.z+Math.cos(t.yaw+Math.PI)*6]);this.ui.toast("REINFORCEMENTS!")}}return t.volley>0&&(t.vT=(t.vT||0)-e,t.vT<=0&&(t.vT=.38,t.volley--,this.enemyFire(t,i))),null}updateEnemies(t){let e=this.p,i=this.world,n=this.base,a=!1;for(let r of this.enemies){if(r.dead){a=!0;continue}let o=r.def;r.t+=t,r.cd-=t,r.ramCd-=t,r.flash=Math.max(0,r.flash-t),r.static||(r.hpShow-=t),r.tb&&(!n||n.hp<=0)&&(r.tb=!1);let l=r.tb?n.x:e.x,c=r.tb?n.z:e.z,h=l-r.x,f=c-r.z,u=Math.hypot(h,f)||.001,d=Math.atan2(h,f),m=r.tb?o.keep+4:o.keep,x=0,g=0,p=o.speed,y=null;if(r.boss&&(y=this.bossAI(r,t,u,d)),!r.static)if(y==="charge")x=Math.sin(r.yaw),g=Math.cos(r.yaw),p=o.speed*5;else if(r.type==="buggy"){let k=d+Math.sin(r.t*1.3+r.side)*.35;x=Math.sin(k),g=Math.cos(k)}else if(r.fly){let k=d+Math.PI+r.side*.9+Math.sin(r.t*(r.type==="gunship"?.25:.5))*.6,V=l+Math.sin(k)*m,Q=c+Math.cos(k)*m;x=V-r.x,g=Q-r.z;let X=Math.hypot(x,g)||1;p=o.speed*Je(X/6,.2,1),x/=X,g/=X}else u>m+5?(x=h/u,g=f/u):u<m-5?(x=-h/u*.7,g=-f/u*.7,p*=.6):(x=f/u*r.side,g=-h/u*r.side,p*=.55,Math.random()<t*.25&&(r.side*=-1)),r.boss&&u<11&&(x=0,g=0);if(!r.static)for(let k of this.enemies){if(k===r||k.dead||k.fly!==r.fly)continue;let V=r.x-k.x,Q=r.z-k.z,X=r.r+k.r+.6,nt=V*V+Q*Q;if(nt<X*X&&nt>1e-4){let lt=Math.sqrt(nt),Mt=(X-lt)/X;x+=V/lt*Mt*1.6,g+=Q/lt*Mt*1.6}}let b=Math.hypot(x,g);if(r.static)r.vx=0,r.vz=0;else if(r.fly){let k=b>.01?1/b:0;r.vx=ce(r.vx,x*k*p,3,t),r.vz=ce(r.vz,g*k*p,3,t),r.yaw=Os(r.yaw,d,r.type==="gunship"?1.5:4,t)}else{if(b>.05){let k=Math.atan2(x,g);y!=="charge"&&(r.yaw=Os(r.yaw,k,r.type==="buggy"?5:2.6,t)),r.speed=ce(r.speed,p*Math.min(1,b)*Je(Math.cos(_n(r.yaw,k))*1.2,.2,1),2.5,t)}else r.speed=ce(r.speed,0,3,t);r.vx=Math.sin(r.yaw)*r.speed,r.vz=Math.cos(r.yaw)*r.speed}let v=r.x+r.vx*t,P=r.z+r.vz*t;if(!r.fly&&!r.static){i.isBlocked(v,r.z)&&(v=r.x),i.isBlocked(v,P)&&(P=r.z);let k=r.type==="heavy"||r.boss||r.speed>9;i.query(v,P,r.r,(V,Q,X,nt)=>{if(V.type==="tree"&&(k||V.bush)){i.knockTree(V,r.vx||Q,r.vz||X,!0);return}let lt=r.r+V.r-nt;lt>0&&nt>.001&&(v+=Q/nt*lt,P+=X/nt*lt)})}else if(r.fly){let k=Math.hypot(v,P);k>Wi&&(v*=Wi/k,P*=Wi/k)}if(r.x=v,r.z=P,!r.fly&&!r.static&&e.alive){let k=r.r+1.9,V=r.x-e.x,Q=r.z-e.z,X=V*V+Q*Q;if(X<k*k){let nt=Math.sqrt(X)||.01,lt=k-nt;if(r.x+=V/nt*lt*.75,r.z+=Q/nt*lt*.75,e.x-=V/nt*lt*.25,e.z-=Q/nt*lt*.25,r.ramCd<=0){r.ramCd=.8;let Mt=Math.hypot(e.vx-r.vx,e.vz-r.vz);(r.type==="buggy"||y==="charge")&&this.damagePlayer(r.dmg*(y==="charge"?2.2:1.3)),this.s.ram>0&&Mt>4&&this.hitEnemy(r,this.s.ram*(Mt/10),"ram"),this.fx.spark((r.x+e.x)/2,e.y+1,(r.z+e.z)/2,12,5,3,1,10,.4),this.audio.play("metal",.6)}}}n&&!r.fly&&r.type==="buggy"&&r.ramCd<=0&&this.hitsBase(r.x,r.z,r.r)&&(r.ramCd=1,this.damageBase(r.dmg*1.5),this.fx.spark(r.x,r.y+1,r.z,10,5,3,1,10,.4));let E=i.height(r.x,r.z);if(r.fly){r.y=ce(r.y,E+o.alt+Math.sin(r.t*2)*.4,2.5,t);let k=r.vx*Math.sin(r.yaw)+r.vz*Math.cos(r.yaw),V=r.vx*Math.cos(r.yaw)-r.vz*Math.sin(r.yaw);r.pitch=ce(r.pitch,Je(k*.03,-.35,.35),4,t),r.roll=ce(r.roll,Je(-V*.05,-.45,.45),4,t),r.speed=Math.hypot(r.vx,r.vz)}else if(!r.static){r.y=E;let k=Math.sin(r.yaw),V=Math.cos(r.yaw),Q=r.r*.7,X=(i.height(r.x+k*Q,r.z+V*Q)-i.height(r.x-k*Q,r.z-V*Q))/(2*Q);r.pitch=ce(r.pitch,-Math.atan(X),6,t);let nt=Math.cos(r.yaw),lt=-Math.sin(r.yaw),Mt=(i.height(r.x+nt,r.z+lt)-i.height(r.x-nt,r.z-lt))/2;if(r.roll=ce(r.roll,Math.atan(Mt),6,t),r.trackT+=r.speed*t,r.trackT>1.1&&r.type!=="buggy"&&r.type!=="mortar"&&this.tier!=="low"){r.trackT=0;let zt=r.r*.6;this.fx.track(r.x+nt*zt,r.z+lt*zt,r.yaw),this.fx.track(r.x-nt*zt,r.z-lt*zt,r.yaw)}r.speed>5&&Math.random()<t*8&&this.fx.dust(r.x-k*r.r,E+.3,r.z-V*r.r,1,i.b.dust,.5)}r.fly&&Math.random()<t*6&&this.fx.dust(r.x+O(-2,2),E+.3,r.z+O(-2,2),1,i.b.dust,1.5);let R=r.tb?0:e.vx,A=r.tb?0:e.vz,S=o.shot==="laser"||o.shot==="flame"?.1:u/30*.55,_=Math.atan2(l+R*S-r.x,c+A*S-r.z);r.aim=Os(r.aim,_,r.boss?1.6:r.type==="flame"?5:3.5,t);let I=e.alive&&u<o.range+(r.tb?4:0);if(!r.boss&&I&&r.cd<=0&&r.charge<=0&&(r.charge=r.type==="flame"?.001:r.type==="buggy"||r.type==="drone"?.25:.55,r.cd=o.fire*(r.type==="flame"?1:O(.85,1.2))),r.boss&&I&&r.cd<=0&&!r.volley&&!r.sweep&&y!=="charge"&&!r.windup&&(r.cd=o.fire*(r.enraged?.6:1),r.charge=.5),r.charge>0){r.charge-=t;let k=r.model.tip,V=r.aim;r.type!=="flame"&&Math.random()<.7&&this.fx.add.emit(r.x+Math.sin(V)*k.z,r.y+k.y,r.z+Math.cos(V)*k.z,0,.5,0,.12,1.2+(.55-r.charge)*2,.3,4,.5,.3,1),r.charge<=0&&e.alive&&this.enemyFire(r,u)}let L=r.model;L.root.position.set(r.x,r.y,r.z),r.static||L.root.rotation.set(r.pitch,r.yaw,r.roll,"YXZ"),L.turret&&(L.turret.rotation.y=r.type==="drone"?0:_n(r.yaw,r.aim));for(let k of L.rotors)k.userData.ax==="x"?k.rotation.x+=t*50:k.rotation.y+=t*45;for(let k of L.wheels)k.rotation.x+=r.speed*t*2.2;let N=r.flash>0;if(N!==r.flashOn){r.flashOn=N;for(let k of L.mats)k.emissive.setRGB(N?1:0,N?.9:0,N?.8:0),k.emissiveIntensity=N?1.6:1}let G=r.hpShow>0&&!r.boss;r.bar.visible=G,G&&(r.bar.position.set(r.x,r.y+r.top+.7,r.z),r.bar.quaternion.copy(this.camera.quaternion),r.fg.scale.x=Math.max(.001,r.hp/r.maxHp))}if(a){for(let r of this.enemies)r.dead&&this.removeEnemy(r);this.enemies=this.enemies.filter(r=>!r.dead)}}spawnXP(t,e,i){for(;i>0;){let n=i>=20?20:i>=5?5:1;if(i-=n,this.gems.length>=480){this.addXP(n);continue}let a=O(0,Ct),r=O(1.5,4.5);this.gems.push({x:t,z:e,y:this.world.height(t,e)+1.2,vx:Math.sin(a)*r,vz:Math.cos(a)*r,vy:O(5,9),v:n,mag:!1,ms:0,ph:O(0,Ct)})}}spawnCoins(t,e,i){for(let n=0;n<i;n++){if(this.coins.length>=250){this.collectCoin(1);continue}let a=O(0,Ct),r=O(1.5,i>10?9:4.5);this.coins.push({x:t,z:e,y:this.world.height(t,e)+1.2,vx:Math.sin(a)*r,vz:Math.cos(a)*r,vy:O(6,11),mag:!1,ms:0,ph:O(0,Ct)})}}spawnHeart(t,e){let i=this.pool.heart.get();this.hearts.push({x:t,z:e,y:this.world.height(t,e)+1.2,mesh:i,t:25})}addXP(t){let e=this.p;for(e.xp+=t;e.xp>=e.next;)e.xp-=e.next,e.lvl++,e.next=Lf(e.lvl),this.pending++;this.pending>0&&this.state==="play"&&e.alive&&!this.winT&&this.openLevelUp()}collectCoin(t){this.runCoins+=t,this.counters.coins+=t}moveLoot(t,e,i){let n=this.p;if(t.mag){t.ms=Math.min(55,t.ms+e*60);let a=n.x-t.x,r=n.y+1.2-t.y,o=n.z-t.z,l=Math.hypot(a,r,o)||1;if(t.x+=a/l*t.ms*e,t.y+=r/l*t.ms*e,t.z+=o/l*t.ms*e,l<1.6)return!0}else{t.vy-=22*e,t.x+=t.vx*e,t.z+=t.vz*e,t.y+=t.vy*e,t.vx*=.96,t.vz*=.96;let a=this.world.height(t.x,t.z)+.7;t.y<a&&(t.y=a,t.vy=Math.abs(t.vy)*.3,t.vx*=.6,t.vz*=.6);let r=n.x-t.x,o=n.z-t.z;n.alive&&(r*r+o*o<i||this.megaMagnet>0||this.winT>0)&&(t.mag=!0)}return!1}updatePickups(t){let e=this.s.magnet*this.s.magnet,i=this.time,n=0;for(let a=this.gems.length-1;a>=0;a--){let r=this.gems[a];this.p.alive&&this.moveLoot(r,t,e)&&(this.gems.splice(a,1),this.addXP(r.v),this.audio.play("pickup",.35,1+Math.min(.6,this.combo.n*.01)+(r.v>1?.2:0)),this.fx.add.emit(r.x,r.y,r.z,0,1,0,.18,1.2,.2,...Df[r.v],1))}for(let a of this.gems){this._q.setFromEuler(this._e.set(0,i*2.4+a.ph,0)),this._v.set(a.x,a.y+Math.sin(i*3+a.ph)*.15,a.z),this._s.setScalar(hv[a.v]),this._m.compose(this._v,this._q,this._s),this.gemMesh.setMatrixAt(n,this._m);let r=Df[a.v];this.gemMesh.instanceColor.setXYZ(n,r[0],r[1],r[2]),n++}this.gemMesh.count=n,this.gemMesh.instanceMatrix.needsUpdate=!0,this.gemMesh.instanceColor.needsUpdate=!0,n=0;for(let a=this.coins.length-1;a>=0;a--)this.p.alive&&this.moveLoot(this.coins[a],t,e*1.3)&&(this.coins.splice(a,1),this.collectCoin(1),this.audio.play("coin",.3));for(let a of this.coins)this._q.setFromEuler(this._e.set(0,i*4+a.ph,0)),this._v.set(a.x,a.y+.1,a.z),this._s.setScalar(1),this._m.compose(this._v,this._q,this._s),this.coinMesh.setMatrixAt(n++,this._m);this.coinMesh.count=n,this.coinMesh.instanceMatrix.needsUpdate=!0;for(let a=this.hearts.length-1;a>=0;a--){let r=this.hearts[a];r.t-=t,r.mesh.position.set(r.x,this.world.height(r.x,r.z)+1.3+Math.sin(i*3)*.2,r.z),r.mesh.rotation.y=i*2;let o=this.p.x-r.x,l=this.p.z-r.z;if(this.p.alive&&o*o+l*l<6){let c=this.p.maxHp*.25;this.p.hp=Math.min(this.p.maxHp,this.p.hp+c),this.fx.number(this.p.x,this.p.y+3.5,this.p.z,"+"+Math.round(c),"heal",1.2),this.audio.play("power",.5),this.fx.ring(this.p.x,this.p.z,4,6090890,.4),this.pool.heart.put(r.mesh),this.hearts.splice(a,1);continue}r.t<=0&&(this.pool.heart.put(r.mesh),this.hearts.splice(a,1))}}blowBarrel(t){t.alive&&(t.alive=!1,this.root.remove(t.mesh),this.counters.barrels++,this.explode(t.x,t.y+.7,t.z,6.8,120*(1+.08*(Math.max(1,this.wave)-1)),{hurtPlayer:!0,playerMul:.12,k:1.55}),this.fx.debrisBurst(t.x,t.y+1,t.z,8,14168622,12),this.fires.push({x:t.x,y:t.y+.4,z:t.z,t:3,k:1}))}breakCrate(t){t.alive&&(t.alive=!1,this.root.remove(t.mesh),this.fx.debrisBurst(t.x,t.y+.8,t.z,10,11038780,8),this.fx.dust(t.x,t.y+.5,t.z,6,[.6,.45,.3],1.5),this.audio.play("tree",.7,1.4),this.spawnCoins(t.x,t.z,io(3,6)),Math.random()<.35&&this.spawnXP(t.x,t.z,5),Math.random()<.15&&this.spawnHeart(t.x,t.z))}updateProps(t){let e=this.p;for(let i of this.props)if(i.alive){if(i.fuse>0&&(i.fuse-=t,i.fuse<=0)){this.blowBarrel(i);continue}if(e.alive){let n=i.x-e.x,a=i.z-e.z;n*n+a*a<(i.r+1.9)**2&&(i.kind==="barrel"?this.blowBarrel(i):this.breakCrate(i))}}}dropSupply(){let t=this.p,e=0,i=0,n=!1;for(let c=0;c<20&&!n;c++){let h=O(0,Ct),f=O(12,24);e=t.x+Math.sin(h)*f,i=t.z+Math.cos(h)*f,n=e*e+i*i<(Wi-6)**2&&this.world.isLand(e,i,.8)&&!this.world.near(e,i,2,!0)}if(!n)return;let a=go();this.tier==="low"&&a.g.traverse(c=>{c.isMesh&&(c.castShadow=!1)});let r=this.world.height(e,i);a.g.position.set(e,r+30,i),this.root.add(a.g);let o=Math.random(),l=o<.34?"overdrive":o<.6?"repair":o<.8?"magnet":"nuke";this.crates.push({x:e,z:i,gy:r,y:r+30,m:a,kind:l,landed:!1,t:0}),this.ui.toast("SUPPLY DROP INBOUND"),this.fx.telegraph(e,i,2.2,6)}updateCrates(t){let e=this.p;for(let i=this.crates.length-1;i>=0;i--){let n=this.crates[i];n.t+=t,n.landed?(n.m.chute.scale.setScalar(Math.max(.001,1-n.t*1.5)),n.m.chute.position.y=4.6-n.t*3,n.m.box.rotation.y+=t*.6):(n.y-=t*5,n.m.g.rotation.z=Math.sin(n.t*1.5)*.12,n.m.g.rotation.x=Math.cos(n.t*1.2)*.1,n.y<=n.gy&&(n.y=n.gy,n.landed=!0,n.t=0,n.m.g.rotation.set(0,0,0),n.m.beam.visible=!0,this.fx.dust(n.x,n.gy+.3,n.z,10,this.world.b.dust,2),this.audio.play("tree",.6,.7))),n.m.g.position.set(n.x,n.y,n.z);let a=e.x-n.x,r=e.z-n.z;if(n.landed&&e.alive&&a*a+r*r<9){this.root.remove(n.m.g),Ws(n.m.g),this.crates.splice(i,1),this.applyPowerup(n.kind);continue}n.landed&&n.t>30&&(this.root.remove(n.m.g),Ws(n.m.g),this.crates.splice(i,1))}}applyPowerup(t){let e=yf[t],i=this.p;if(this.ui.toast(e.name),this.audio.play("power",.9),this.fx.ring(i.x,i.z,6,16764746,.5),t==="overdrive")this.overdrive=e.dur,this.ui.pup("overdrive",e.dur);else if(t==="repair"){let n=i.maxHp*.5;i.hp=Math.min(i.maxHp,i.hp+n),this.fx.number(i.x,i.y+3.5,i.z,"+"+Math.round(n),"heal",1.3),this.base&&this.base.hp>0&&(this.base.hp=Math.min(this.base.max,this.base.hp+this.base.max*.25))}else t==="magnet"?this.megaMagnet=2.5:t==="nuke"&&this.nukeBlast(i.x,i.z,48,650)}updateFires(t){for(let e=this.fires.length-1;e>=0;e--){let i=this.fires[e];i.t-=t,Math.random()<t*22&&this.fx.fire(i.x,i.y,i.z,i.k*Math.min(1,i.t)),i.t<=0&&this.fires.splice(e,1)}}startWave(t){this.wave=t,this.spawnT=.8,this.waveActive=!0;let e=this.mode==="campaign";if(e?this.queue=this.obj.type==="boss"?[]:this.compWave(t-1):this.queue=ah(t),e&&this.obj.type==="boss"){this.spawnBoss(O(0,Ct),this.level.boss);for(let a=0;a<2+this.level.chapter;a++)this.queue.push(a%2?"light":"buggy");this.waveTotal=this.queue.length+1;return}let i=!e&&t%5===0;this.waveTotal=this.queue.length;let n=e?`WAVE ${t}/${this.obj.n}`:i?"BOSS WAVE":`WAVE ${t}`;this.ui.banner(n,i?`${ss[Hs[this.bossCount%Hs.length]].name} IS COMING`:`${this.waveTotal} HOSTILES INBOUND`,i),this.audio.play(i?"alarm":"wave",.7),this.audio.startMusic(i?2:1),this.audio.intensity=i?2:1}spawnFromQueue(){let t=this.enemies.filter(i=>!i.static).length,e=Math.min(9+this.wave*1.5+(this.level?this.level.chapter*2:0),28);if(this.queue.length&&this.spawnT<=0&&t<e){let i=Math.min(this.queue.length,io(2,3+Math.floor((this.level?this.level.base:this.wave)/4))),n=O(0,Ct);for(let a=0;a<i;a++){let r=this.queue.shift();r==="boss"?this.spawnBoss(n,Hs[this.bossCount%Hs.length]):this.spawnEnemy(r,n+a*.12)}this.spawnT=Math.max(1.1,3-(this.level?this.level.base:this.wave)*.09)}}updateObjective(t){let e=this.mode==="campaign",i=this.obj;if(this.crateT-=t,this.crateT<=0&&(this.crateT=O(30,42),this.dropSupply()),e&&i.type==="destroy"){this.wave===0&&(this.wave=1,this.ui.banner(`DESTROY ${i.n} BUNKERS`,"FOLLOW THE GOLD ARROWS",!1),this.audio.play("wave",.7),this.audio.startMusic(1),this.audio.intensity=1),i.trickleT-=t,this.spawnT-=t,i.trickleT<=0&&(i.trickleT=Math.max(5,9-this.level.chapter),this.queue.length<4&&this.queue.push(...this.compWave(Math.floor(this.time/40)).slice(0,3))),this.spawnFromQueue(),i.left<=0&&this.winLevel();return}if(this.intermission>0){this.intermission-=t,this.intermission<=0&&this.startWave(this.wave+1);return}this.spawnT-=t,this.spawnFromQueue();let n=this.enemies.filter(a=>!a.static).length;if(!this.queue.length&&n===0&&this.waveActive){if(this.waveActive=!1,e&&(i.type==="boss"||this.wave>=i.n)){this.winLevel();return}let a=8+(e?this.level.base+this.wave:this.wave)*4;this.collectCoin(a),this.ui.banner(e?`WAVE ${this.wave}/${i.n} CLEARED`:`WAVE ${this.wave} CLEARED`,`+${a} COINS`,!1),this.audio.play("wave",.8),this.intermission=3.6,this.audio.intensity=0,!e&&this.wave%5===0&&this.dropSupply()}}objStatus(){let t=this.obj,e=this.queue.length+this.enemies.filter(o=>!o.static&&!o.dead).length;if(this.mode!=="campaign")return{title:this.wave>0?`WAVE ${this.wave}`:"GET READY",sub:this.intermission>0?"Next wave incoming":`${e} ${e===1?"hostile":"hostiles"} left`,bar:null};let i=this.level,n=`LEVEL ${i.id}`;if(t.type==="destroy")return{title:n,sub:`Bunkers ${t.n-t.left}/${t.n}`,bar:null};if(t.type==="boss")return{title:n,sub:this.bossE?`Destroy ${this.bossE.name}`:"Boss incoming",bar:null};let a=Math.max(1,this.wave),r=this.intermission>0&&this.wave>0?`Wave ${a}/${t.n} cleared`:`Wave ${a}/${t.n} \xB7 ${e} left`;return{title:n,sub:r,bar:t.type==="defend"&&this.base?this.base.hp/this.base.max:null}}updateCombo(t){this.combo.n>0&&(this.combo.t-=t,this.combo.t<=0&&(this.combo.n=0,this.combo.mult=1))}rollChoices(){let t=ks.filter(n=>this.lv[n.id]<n.max),e=[],i=t.map(n=>({u:n,w:(n.cat==="weapon"&&this.p.lvl<=4?1.7:1)*(this.lv[n.id]>0?1.25:1)}));for(;e.length<3&&i.length;){let n=i.reduce((o,l)=>o+l.w,0),a=Math.random()*n,r=0;for(;r<i.length-1&&(a-=i[r].w,!(a<=0));r++);e.push(i[r].u),i.splice(r,1)}return e.length<3&&e.push(Uf.heal),e.length<3&&e.push(Uf.cash),e.map(n=>({u:n,lvl:n.max>100?0:this.lv[n.id]}))}openLevelUp(){this.state="levelup",this.audio.play("levelup",.8),this.fx.ring(this.p.x,this.p.z,8,4184319,.6),this.ui.showLevelUp(this.rollChoices(),t=>this.pickUpgrade(t),this.loadout?`LOADOUT ${this.level?this.level.chapter-this.pending+1:1}/${this.level?this.level.chapter:1}`:null)}pickUpgrade(t){let e=this.p;if(t==="heal")e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.5);else if(t==="cash")this.collectCoin(60);else{this.lv[t]++;let i=this.s.maxHp;this.computeStats(),t==="armor"&&(e.hp=Math.min(e.maxHp,e.hp+(this.s.maxHp-i)+25)),t==="shield"&&(e.shield=this.s.shieldMax),this.applyParts()}this.pending--,this.audio.play("pick",.8),this.fx.ring(e.x,e.z,12,16764746,.6),this.fx.spark(e.x,e.y+2,e.z,30,4,3,1,14,.8);for(let i of this.enemies){if(i.static||i.fly||i.boss)continue;let n=i.x-e.x,a=i.z-e.z,r=Math.hypot(n,a);r<12&&r>.1&&(i.x+=n/r*(12-r)*.4,i.z+=a/r*(12-r)*.4)}if(this.pending>0){this.openLevelUp();return}this.loadout=!1,this.state="play",e.inv=Math.max(e.inv,.8)}winLevel(){if(!this.winT){this.winT=2.6,this.p.inv=99,this.ui.banner("MISSION COMPLETE",this.level.name.toUpperCase(),!1),this.audio.play("levelup",1),this.slowmo(.4,.8),this.ui.flash(.35);for(let t of this.enemies)t.dead||(this.fx.explosion(t.x,t.y+1,t.z,1),t.hp=0,t.dead=!0);this.megaMagnet=3}}finishLevel(){this.state="won";let t=this.p,e=this.level,i=this.save.data,n=1+(this.revived?0:1)+(!this.revived&&t.hp/t.maxHp>=.5?1:0),a=i.levels[e.id]||0,r=Math.max(0,n-a),o=co(e,r);this.result={mode:"campaign",level:e,stars:n,prevStars:a,newStars:r,reward:o,kills:this.kills,score:Math.round(this.score),time:this.time,coins:Math.round(this.runCoins*this.s.coinMul)+o,hpPct:t.hp/t.maxHp,wave:this.wave,levelUp:t.lvl,best:!1},this.audio.stopMusic(),this.ui.victory(this.result)}endRun(t="destroyed"){this.state="over";let e=this.endReason||t,i=Math.round(this.runCoins*this.s.coinMul),n=this.mode==="survival"&&this.score>this.save.data.best.score;this.result={mode:this.mode,level:this.level,reason:e,wave:this.wave,kills:this.kills,score:Math.round(this.score),time:this.time,coins:i,best:n,levelUp:this.p.lvl},this.ui.gameOver(this.result,!this.revived&&e!=="base")}commitResult(){let t=this.save.data,e=this.result;if(!(!e||e.committed)){e.committed=!0,t.coins+=e.coins,e.mode==="survival"&&(e.score>t.best.score&&(t.best.score=e.score),e.wave>t.best.wave&&(t.best.wave=e.wave),e.wave>(t.biomeBest[this.biome]||0)&&(t.biomeBest[this.biome]=e.wave)),e.stars&&(t.levels[e.level.id]=Math.max(t.levels[e.level.id]||0,e.stars),t.stats.stars=Object.values(t.levels).reduce((i,n)=>i+n,0)),t.stats.kills+=e.kills,t.stats.runs++,t.stats.bosses+=this.counters.boss;for(let i of t.missions.list){if(i.claimed)continue;let n={kills:this.counters.kills,barrels:this.counters.barrels,trees:this.counters.trees,boss:this.counters.boss,coins:this.counters.coins,wave:e.mode==="survival"?e.wave:0,level:e.levelUp,stars:e.newStars||0,helis:this.counters.helis}[i.k]||0;i.p=i.sum?i.p+n:Math.max(i.p,n)}this.save.save()}}};var fv={uniforms:{tDiffuse:{value:null},sat:{value:1.2},vig:{value:.34},tint:{value:new C(1,1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float sat; uniform float vig; uniform vec3 tint; varying vec2 vUv;
  void main(){ vec4 c = texture2D(tDiffuse, vUv); float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
    c.rgb = max(mix(vec3(l), c.rgb, sat), 0.0) * tint; vec2 d = vUv - 0.5; c.rgb *= 1.0 - dot(d, d) * vig * 2.0; gl_FragColor = c; }`},dv={forest:[1.03,1,.96],snow:[.97,1,1.04],desert:[1.04,1,.94]};ro.load();var Le=ro,Mn=Le.data.settings,be=new ao;be.setVolumes(Mn.sfx,Mn.music);var Wf=()=>Mn.quality!=="auto"?Mn.quality:so?"medium":"high",fi=Wf(),Rr=1,Ao=document.getElementById("c"),Xi=new Ea({canvas:Ao,antialias:!1,powerPreference:"high-performance",stencil:!1});Xi.toneMapping=yr;Xi.toneMappingExposure=1.06;Xi.shadowMap.enabled=!0;Xi.shadowMap.type=kc;var Bn=new Aa,ti=new Oe(50,innerWidth/innerHeight,.5,900);ti.position.set(0,30,20);var bn=new lo(Bn,ti,fi,()=>0);bn.shakeOn=Mn.shake;var Ht=new So(Le,be),it=new wo({scene:Bn,camera:ti,fx:bn,audio:be,ui:Ht,save:ro,tier:fi});it.onWorld=s=>Ht.setMinimapWorld(s);var ai=null,Cr=null,Ir=null;function Xf(){if(ai&&(ai.dispose(),ai=null,Cr=null,Ir=null),fi==="low")return;let s=Xi.getDrawingBufferSize(new ot),t=new He(Math.max(1,s.x),Math.max(1,s.y),{type:yi,samples:fi==="high"?4:0});ai=new Qa(Xi,t),ai.addPass(new to(Bn,ti)),Cr=new Bs(new ot(s.x,s.y),fi==="high"?.6:.5,.5,1),ai.addPass(Cr),Ir=new Fs(fv),ai.addPass(Ir),ai.addPass(new eo),qs()}function qs(){let s=it.world&&it.world.b;if(s&&(Cr&&(Cr.threshold=s.bloom),Ir)){let t=dv[s.id]||[1,1,1];Ir.uniforms.tint.value.set(t[0],t[1],t[2])}}function Ro(){let s=innerWidth,t=innerHeight,e=fi==="high"?1.75:fi==="medium"?1.35:1,i=Math.max(.6,Math.min(window.devicePixelRatio||1,e)*Rr);Xi.setPixelRatio(i),Xi.setSize(s,t,!1),ti.aspect=s/t,ti.updateProjectionMatrix(),ai&&(ai.setPixelRatio(i),ai.setSize(s,t)),bn.setViewport(t*i,ti.fov)}function qf(){it.tier=fi,it.world&&it.world.sun&&(it.world.sun.castShadow=fi!=="low"),Xf(),Ro()}addEventListener("resize",Ro);var di={ok:!1,api:null,load(){return new Promise(s=>{let t=!1,e=()=>{t||(t=!0,s())};try{let i=document.createElement("script");i.src="https://sdk.crazygames.com/crazygames-sdk-v3.js",i.async=!0,i.onload=async()=>{try{let n=window.CrazyGames&&window.CrazyGames.SDK;n&&(await n.init(),n.environment!=="disabled"&&(this.api=n,this.ok=!0))}catch{this.ok=!1}e()},i.onerror=e,document.head.appendChild(i),setTimeout(e,3e3)}catch{e()}})},g(s){try{this.ok&&this.api.game[s]()}catch{}},ad(s){return new Promise(t=>{if(!this.ok){t(!1);return}try{this.api.ad.requestAd(s,{adStarted:()=>be.setMuted(!0),adFinished:()=>{be.setMuted(!1),t(!0)},adError:()=>{be.setMuted(!1),t(!1)}})}catch{be.setMuted(!1),t(!1)}})}},wi={},ri={mx:0,mz:0,ax:0,az:1,aimActive:!1,fire:!1},Di={x:0,y:0,down:!1,last:-1e9},We={L:{id:null,ox:0,oy:0,x:0,y:0,el:document.getElementById("stickL")},R:{id:null,ox:0,oy:0,x:0,y:0,el:document.getElementById("stickR")}},Nf=new $a,zf=new Oi(new C(0,1,0),0),fh=new C,Ff=new ot;addEventListener("keydown",s=>{wi[s.code]=!0,be.init(),(s.code==="Escape"||s.code==="KeyP")&&(it.state==="play"?Co():it.state==="paused"&&Ht.cur==="pause"&&Zf()),Ht.cur==="levelup"&&/^Digit[123]$/.test(s.code)&&Ht.levelKey(+s.code.slice(5)-1),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s.code)&&s.preventDefault()});addEventListener("keyup",s=>{wi[s.code]=!1});addEventListener("blur",()=>{for(let s in wi)wi[s]=!1;Di.down=!1,it.state==="play"&&Co()});function $f(s){return We.L.id===s?We.L:We.R.id===s?We.R:null}addEventListener("pointerdown",s=>{if(be.init(),!be.musicTimer&&it.state==="menu"&&be.startMusic(0),s.pointerType==="mouse"){s.target===Ao&&(Di.down=!0,Di.last=performance.now());return}if(it.state!=="play"||s.target!==Ao)return;let t=s.clientX<innerWidth*.5?We.L:We.R;t.id===null&&(t.id=s.pointerId,t.ox=s.clientX,t.oy=s.clientY,t.x=t.y=0,t.el.style.left=t.ox+"px",t.el.style.top=t.oy+"px",t.el.classList.add("on"),t.el.firstElementChild.style.transform="")});addEventListener("pointermove",s=>{if(s.pointerType==="mouse"){Di.x=s.clientX,Di.y=s.clientY,Di.last=performance.now();return}let t=$f(s.pointerId);if(!t)return;let e=s.clientX-t.ox,i=s.clientY-t.oy,n=Math.hypot(e,i),a=56;n>a&&(e*=a/n,i*=a/n,t===We.L&&n>a*1.6&&(t.ox=s.clientX-e,t.oy=s.clientY-i,t.el.style.left=t.ox+"px",t.el.style.top=t.oy+"px")),t.x=e/a,t.y=i/a,t.el.firstElementChild.style.transform=`translate(${e}px,${i}px)`});var Yf=s=>{if(s.pointerType==="mouse"){Di.down=!1;return}let t=$f(s.pointerId);t&&(t.id=null,t.x=t.y=0,t.el.classList.remove("on"))};addEventListener("pointerup",Yf);addEventListener("pointercancel",Yf);Ao.addEventListener("contextmenu",s=>s.preventDefault());function pv(){for(let s of[We.L,We.R])s.id=null,s.x=s.y=0,s.el.classList.remove("on")}function mv(){let s=(wi.KeyD||wi.ArrowRight?1:0)-(wi.KeyA||wi.ArrowLeft?1:0),t=(wi.KeyS||wi.ArrowDown?1:0)-(wi.KeyW||wi.ArrowUp?1:0),e=Math.hypot(s,t);e>0&&(s/=e,t/=e),We.L.id!==null&&(s=We.L.x,t=We.L.y),ri.mx=s,ri.mz=t,ri.fire=Di.down||!!wi.Space,ri.aimActive=!1;let i=it.p;We.R.id!==null&&Math.hypot(We.R.x,We.R.y)>.25?(ri.ax=We.R.x,ri.az=We.R.y,ri.aimActive=!0,ri.fire=!0):i&&(Di.down||performance.now()-Di.last<2500)&&(Ff.set(Di.x/innerWidth*2-1,-(Di.y/innerHeight)*2+1),Nf.setFromCamera(Ff,ti),zf.constant=-(i.y+1.5),Nf.ray.intersectPlane(zf,fh)&&(ri.ax=fh.x-i.x,ri.az=fh.z-i.z,ri.aimActive=Math.hypot(ri.ax,ri.az)>1))}function Co(){it.state==="play"&&(it.state="paused",pv(),Ht.show("pause"),di.g("gameplayStop"),be.intensity=0)}function Zf(){it.state==="paused"&&(Ht.hideScreens(),it.state="play",di.g("gameplayStart"),be.intensity=it.bossE?2:1)}function Bf(s){Ht.hideScreens(),Ht.hudReset(),Ht.showHud(!0),it.startRun(s),qs(),Le.data.lastBiome=s,Le.save(),be.startMusic(1),di.g("gameplayStart"),Pr.snap=!0,Le.data.tutorial||(Ht.hint(so?"Left thumb: <b>drive</b> \xB7 Right thumb: <b>aim</b> \xB7 Your cannon fires automatically":"<b>WASD</b> drive \xB7 <b>Mouse</b> aim \xB7 Cannon fires automatically \xB7 Hold <b>click</b> to force fire \xB7 <b>Esc</b> pause",8e3),Le.data.tutorial=!0,Le.save())}function dh(s){Ht.hideScreens(),Ht.hudReset(),Ht.showHud(!0),it.startLevel(s),qs(),Le.data.lastBiome=it.biome,Le.save(),be.startMusic(1),di.g("gameplayStart"),Pr.snap=!0;let t=it.level;setTimeout(()=>{(it.state==="play"||it.state==="levelup")&&Ht.banner(`LEVEL ${t.id}: ${t.name.toUpperCase()}`,Ht.objText(t).toUpperCase(),t.obj==="boss")},150),Le.data.tutorial||(Ht.hint(so?"Left thumb: <b>drive</b> \xB7 Right thumb: <b>aim</b> \xB7 Your cannon fires automatically":"<b>WASD</b> drive \xB7 <b>Mouse</b> aim \xB7 Cannon fires automatically \xB7 Hold <b>click</b> to force fire \xB7 <b>Esc</b> pause",8e3),Le.data.tutorial=!0,Le.save())}function Of(){(it.state==="over"||it.state==="won")&&it.commitResult();let s=it.level?it.level.chapter:void 0;it.showcase(Le.data.lastBiome||"forest",Le.data.skin),qs(),Ht.showHud(!1),Ht.openCampaign(s),be.intensity=0,be.startMusic(0)}function kf(){(it.state==="over"||it.state==="won")&&it.commitResult(),it.showcase(Le.data.lastBiome||"forest",Le.data.skin),qs(),Ht.openMenu(),be.intensity=0,be.startMusic(0)}var ph=0;async function Xs(s){it.commitResult(),di.g("gameplayStop"),ph++,di.ok&&ph>=2&&(ph=0,await di.ad("midgame")),s()}function Hf(){Ht.hideScreens(),Ht.showHud(!0),it.revive(),di.g("gameplayStart")}Ht.bind({startRun:Bf,pause:Co,resume:Zf,quit:()=>{it.revived=!0,it.endRun(),di.g("gameplayStop")},revive:()=>{if(Ht.adRevive){di.ad("rewarded").then(i=>i?Hf():Ht.toast("AD NOT AVAILABLE"));return}let s=Le.data,t=Ht.reviveCost,e=Math.round(it.runCoins*it.s.coinMul);if(s.coins+e<t){be.play("deny");return}e>=t?it.runCoins-=t/it.s.coinMul:(it.runCoins=0,s.coins-=t-e,Le.save()),Hf()},again:()=>Xs(()=>it.mode==="campaign"?dh(it.level.id):Bf(it.biome||"forest")),startLevel:dh,nextLevel:()=>Xs(()=>{let s=Math.min(25,it.level.id+1);Of(),Ht.openBrief(s)}),retryLevel:()=>Xs(()=>dh(it.level.id)),toMap:()=>Xs(Of),toMenu:()=>Xs(kf),toGarage:()=>Xs(()=>{kf(),Ht.openGarage("over")}),previewSkin:s=>it.previewSkin(s),applySettings:s=>{be.setVolumes(Mn.sfx,Mn.music),bn.shakeOn=Mn.shake,s&&(fi=Wf(),Rr=1,qf(),Ht.toast(`GRAPHICS: ${fi.toUpperCase()} (FULL EFFECT ON NEXT BATTLE)`))}});document.addEventListener("visibilitychange",()=>{document.hidden?(it.state==="play"&&Co(),(it.state==="over"||it.state==="won")&&it.commitResult(),be.ctx&&be.ctx.suspend().catch(()=>{})):be.ctx&&be.ctx.resume().catch(()=>{})});addEventListener("pagehide",()=>{(it.state==="over"||it.state==="won")&&it.commitResult()});var Pr={x:0,y:30,z:20,tx:0,ty:0,tz:0,snap:!0,orbit:.6};function gv(s){let t=Pr,e=performance.now()/1e3,i,n,a,r,o,l,c=5;if(it.p&&(it.state==="play"||it.state==="paused"||it.state==="levelup"||it.state==="over"||it.state==="won")){let x=it.p,g=innerHeight>innerWidth*1.1,y=(1+Math.hypot(x.vx,x.vz)*.007)*(g?1.42:1)*(it.bossE?1.14:1)*(x.alive?1:.8),b=Math.sin(x.aim)*2.2,v=Math.cos(x.aim)*2.2;r=x.x+b+x.vx*.22,l=x.z+v+x.vz*.22,o=x.y,i=r,n=o+23*y,a=l+15.5*y,c=6}else{let x=it.world,g=x?x.height(0,0):0,p=Ht.cur==="garage";t.orbit+=s*(p?.18:.1);let y=p?10.5:14.5,b=p?4.2:6.2;i=Math.sin(t.orbit)*y,a=Math.cos(t.orbit)*y,n=g+b,r=0,l=0,o=g+(p?innerWidth>720?-3:-4.2:.6),c=3}t.snap&&(t.x=i,t.y=n,t.z=a,t.tx=r,t.ty=o,t.tz=l,t.snap=!1),t.x=ce(t.x,i,c,s),t.y=ce(t.y,n,c,s),t.z=ce(t.z,a,c,s),t.tx=ce(t.tx,r,c*1.4,s),t.ty=ce(t.ty,o,c*1.4,s),t.tz=ce(t.tz,l,c*1.4,s);let h=bn.trauma*bn.trauma,f=h*1.4,u=f*(Math.sin(e*37.1)+Math.sin(e*61.7)*.5),d=f*(Math.sin(e*43.3+1)*.6),m=f*(Math.sin(e*29.9+2)+Math.sin(e*71.3)*.4);ti.position.set(t.x+u,t.y+d,t.z+m),ti.lookAt(t.tx+u*.4,t.ty+1,t.tz+m*.4),it.world&&it.world.followSun(t.tx,t.tz)}var en={el:document.getElementById("ind"),pool:[],v:new C,n:0};for(let s=0;s<8;s++){let t=document.createElement("div");t.className="ind",t.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 2l9 19-9-5-9 5z"/></svg>',t.style.display="none",en.el.appendChild(t),en.pool.push(t)}function xv(){let s=0;if(it.state==="play"&&it.p){let t=it.p,e=[];for(let r of it.enemies){if(r.dead)continue;let o=(r.x-t.x)**2+(r.z-t.z)**2;(o<5e3||r.boss||r.type==="bunker")&&e.push([r.x,r.y+1,r.z,r.boss?"boss":r.type==="bunker"?"obj":"",r.boss||r.type==="bunker"?-1:o])}it.base&&it.base.hp>0&&e.push([it.base.x,it.base.y+2,it.base.z,"base",-2]);for(let r of it.crates)e.push([r.x,r.y+1,r.z,"crate",0]);e.sort((r,o)=>r[4]-o[4]);let i=innerWidth,n=innerHeight,a=en.v;for(let r of e){if(s>=en.pool.length)break;if(a.set(r[0],r[1],r[2]).project(ti),a.z<1&&Math.abs(a.x)<.96&&Math.abs(a.y)<.96)continue;let o=a.x,l=a.y;a.z>1&&(o=-o,l=-l);let c=Math.max(Math.abs(o),Math.abs(l))||1;o/=c,l/=c;let h=Je((o*.5+.5)*i,26,i-26),f=Je((-l*.5+.5)*n,120,n-26),u=en.pool[s++];u.style.display="",u.className="ind "+r[3],u.style.transform=`translate(${h.toFixed(1)}px,${f.toFixed(1)}px) rotate(${(Math.atan2(-l,o)+Math.PI/2).toFixed(3)}rad)`}}if(s!==en.n||s<en.n)for(let t=s;t<en.pool.length;t++)en.pool[t].style.display="none";en.n=s}var Vf=performance.now(),Eo=0,mh=0,To=0;function Jf(s){requestAnimationFrame(Jf);let t=(s-Vf)/1e3;Vf=s,t>.1&&(t=.1),t<=0&&(t=.001),mv();let e=it.state;e==="play"?(it.update(t,ri),Ht.hud(it)):e==="menu"?it.idle(t):(e==="over"||e==="won")&&(it.world.update(t,it.time+=t,ti),e==="over"&&it.endReason!=="base"&&Math.random()<.5&&it.p&&bn.fire(it.p.x,it.p.y+1.6,it.p.z,1));let n=e==="levelup"||e==="paused"?0:t*(it.slowT>0?it.slowScale:1),a=it.p&&e!=="menu"?it.p:{x:0,z:0};if(bn.update(n,ti,a.x,a.z),gv(t),xv(),ai?ai.render(t):Xi.render(Bn,ti),e==="play"&&Mn.quality==="auto"&&(Eo+=t,mh++,Eo>3)){let r=mh/Eo;Eo=0,mh=0,r<40?(To++,To>=1&&(To=0,Rr>.72?(Rr-=.14,Ro()):fi!=="low"&&(fi=fi==="high"?"medium":"low",Rr=1,qf()))):To=0}}var Gf=()=>new Promise(s=>requestAnimationFrame(()=>s()));async function vv(){Ht.setLoad(.25,"Building the battlefield\u2026"),await Gf(),Xf(),Ro(),it.showcase(Le.data.lastBiome||"forest",Le.data.skin),qs(),Ht.setLoad(.6,"Fuelling the tanks\u2026"),await Gf();let s=new bt;s.position.set(0,-200,0),Bn.add(s);for(let t of["buggy","light","heavy","mortar","drone","boss"])s.add(fo(t).root);s.add(mo(),go().g,xo(),vo(),yo().g,_o(),po(16777215).g);try{Xi.compile(Bn,ti)}catch{}ai?ai.render(.016):Xi.render(Bn,ti),Bn.remove(s),Ht.setLoad(.85,"Arming the cannons\u2026"),await Promise.race([di.load(),new Promise(t=>setTimeout(t,1200))]),Ht.adRevive=di.ok,di.g("loadingStop"),Ht.setLoad(1,"Ready!"),await new Promise(t=>setTimeout(t,200)),Pr.snap=!0,Ht.openMenu(),Ht.dailyState().can&&setTimeout(()=>{Ht.cur==="menu"&&Ht.openDaily()},700),requestAnimationFrame(Jf)}vv().catch(s=>{let t=document.getElementById("err");t&&(t.style.display="block",t.textContent="Error: "+(s&&s.stack||s))});window.__ironhowl={game:it,fx:bn,ui:Ht,input:ri,sdk:di,camState:Pr};
