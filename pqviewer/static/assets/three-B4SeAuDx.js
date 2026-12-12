import{c as kr,N as Ht,S as Wr,V as lt,C as $e,F as Qa,M as It,a as Ce,R as Xr,w as Nn,W as Gi,b as Gt,d as ot,L as un,H as $t,U as Vt,D as Ft,B as Rt,e as _n,f as zn,p as Yr,E as Kr,g as Ye,P as On,A as qr,h as qn,i as Ut,j as vn,k as bi,l as ln,m as gn,n as Ci,o as jr,q as en,r as Gn,s as Zr,t as $r,u as Bt,O as Qr,v as Jr,x as eo,y as to,z as no,G as io,I as ao,J as ro,K as ui,Q as pi,T as oo,X as so,Y as lo,Z as co,_ as pn,$ as fo,a0 as uo,a1 as Sn,a2 as jn,a3 as tn,a4 as xn,a5 as po,a6 as jt,a7 as ho,a8 as mo,a9 as _o,aa as vo,ab as Ja,ac as go,ad as So,ae as Eo,af as er,ag as He,ah as Mo,ai as To,aj as xo,ak as Et,al as kn,am as mn,an as Lt,ao as tr,ap as mt,aq as Ot,ar as Hn,as as nr,at as ir,au as ar,av as Ao,aw as Ro,ax as bo,ay as rr,az as qt,aA as Co,aB as Po,aC as wo,aD as or,aE as Do,aF as sr,aG as lr,aH as Zn,aI as $n,aJ as Qn,aK as Jn,aL as Ze,aM as Hi,aN as Vi,aO as zi,aP as ki,aQ as Wi,aR as Xi,aS as Yi,aT as Ki,aU as qi,aV as ji,aW as Zi,aX as $i,aY as Qi,aZ as Ji,a_ as ea,a$ as ta,b0 as na,b1 as ia,b2 as aa,b3 as ra,b4 as oa,b5 as ei,b6 as sa,b7 as la,b8 as yo,b9 as ca,ba as fa,bb as da,bc as hi,bd as mi,be as _i,bf as vi,bg as gi,bh as Si,bi as Ei,bj as Uo,bk as ua,bl as Lo,bm as Fn,bn as cr,bo as pa,bp as ha,bq as Mi,br as Ti,bs as xi,bt as Io,bu as fr,bv as Dt,bw as Wn,bx as No,by as Oo,bz as dr,bA as ur,bB as ma,bC as pr,bD as hr,bE as _a,bF as mr,bG as En,bH as cn,bI as _r,bJ as Fo,bK as Bo,bL as Go,bM as Ho,bN as va,bO as Vo,bP as zo,bQ as vr,bR as gr,bS as Sr,bT as Er,bU as Mr,bV as Tr,bW as xr,bX as ko,bY as Wo,bZ as Xo,b_ as gt,b$ as Yo,c0 as Ko,c1 as qo,c2 as jo,c3 as Zo,c4 as $o,c5 as on,c6 as nn,c7 as ga,c8 as Sa,c9 as Qo,ca as Ar,cb as Vn,cc as Rr,cd as Jo,ce as es,cf as ts,cg as Ai,ch as an,ci as ns,cj as Pi,ck as br,cl as is}from"./three-core-CyFjlkaX.js";function Cr(){let e=null,t=!1,n=null,i=null;function r(a,f){n(a,f),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function as(e){const t=new WeakMap;function n(l,x){const m=l.array,g=l.usage,_=m.byteLength,M=e.createBuffer();e.bindBuffer(x,M),e.bufferData(x,m,g),l.onUploadCallback();let S;if(m instanceof Float32Array)S=e.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=e.HALF_FLOAT;else if(m instanceof Uint16Array)l.isFloat16BufferAttribute?S=e.HALF_FLOAT:S=e.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=e.SHORT;else if(m instanceof Uint32Array)S=e.UNSIGNED_INT;else if(m instanceof Int32Array)S=e.INT;else if(m instanceof Int8Array)S=e.BYTE;else if(m instanceof Uint8Array)S=e.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:M,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:l.version,size:_}}function i(l,x,m){const g=x.array,_=x.updateRanges;if(e.bindBuffer(m,l),_.length===0)e.bufferSubData(m,0,g);else{_.sort((S,U)=>S.start-U.start);let M=0;for(let S=1;S<_.length;S++){const U=_[M],P=_[S];P.start<=U.start+U.count+1?U.count=Math.max(U.count,P.start+P.count-U.start):(++M,_[M]=P)}_.length=M+1;for(let S=0,U=_.length;S<U;S++){const P=_[S];e.bufferSubData(m,P.start*g.BYTES_PER_ELEMENT,g,P.start,P.count)}x.clearUpdateRanges()}x.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const x=t.get(l);x&&(e.deleteBuffer(x.buffer),t.delete(l))}function f(l,x){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const g=t.get(l);(!g||g.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const m=t.get(l);if(m===void 0)t.set(l,n(l,x));else if(m.version<l.version){if(m.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(m.buffer,l,x),m.version=l.version}}return{get:r,remove:a,update:f}}var rs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,os=`#ifdef USE_ALPHAHASH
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
#endif`,ss=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ls=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ds=`#ifdef USE_AOMAP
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
#endif`,us=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ps=`#ifdef USE_BATCHING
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
#endif`,hs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ms=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_s=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vs=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gs=`#ifdef USE_IRIDESCENCE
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
#endif`,Ss=`#ifdef USE_BUMPMAP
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
#endif`,Es=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ms=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ts=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,As=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cs=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ps=`#define PI 3.141592653589793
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
} // validated`,ws=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ds=`vec3 transformedNormal = objectNormal;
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
#endif`,ys=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Us=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ls=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Is=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ns="gl_FragColor = linearToOutputTexel( gl_FragColor );",Os=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fs=`#ifdef USE_ENVMAP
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
#endif`,Bs=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gs=`#ifdef USE_ENVMAP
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
#endif`,Hs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vs=`#ifdef USE_ENVMAP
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
#endif`,zs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ks=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ws=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ys=`#ifdef USE_GRADIENTMAP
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
}`,Ks=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qs=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,js=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zs=`uniform bool receiveShadow;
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
#endif`,$s=`#ifdef USE_ENVMAP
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
#endif`,Qs=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Js=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,el=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nl=`PhysicalMaterial material;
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
#endif`,il=`struct PhysicalMaterial {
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
}`,al=`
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
#endif`,rl=`#if defined( RE_IndirectDiffuse )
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
#endif`,ol=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ll=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cl=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ul=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hl=`#if defined( USE_POINTS_UV )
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
#endif`,ml=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_l=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,El=`#ifdef USE_MORPHTARGETS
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
#endif`,Ml=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Al=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cl=`#ifdef USE_NORMALMAP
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
#endif`,Pl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ul=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ll=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Il=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ol=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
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
#endif`,Vl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kl=`float getShadowMask() {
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
}`,Wl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xl=`#ifdef USE_SKINNING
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
#endif`,Yl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kl=`#ifdef USE_SKINNING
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
#endif`,ql=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$l=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ql=`#ifdef USE_TRANSMISSION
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
#endif`,Jl=`#ifdef USE_TRANSMISSION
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
#endif`,ec=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ic=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ac=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rc=`uniform sampler2D t2D;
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
}`,oc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fc=`#include <common>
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
}`,dc=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,uc=`#define DISTANCE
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
}`,pc=`#define DISTANCE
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
}`,hc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_c=`uniform float scale;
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
}`,vc=`uniform vec3 diffuse;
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
}`,gc=`#include <common>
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
}`,Sc=`uniform vec3 diffuse;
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
}`,Ec=`#define LAMBERT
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
}`,Mc=`#define LAMBERT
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
}`,Tc=`#define MATCAP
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
}`,xc=`#define MATCAP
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
}`,Ac=`#define NORMAL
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
}`,Rc=`#define NORMAL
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
}`,bc=`#define PHONG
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
}`,Cc=`#define PHONG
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
}`,Pc=`#define STANDARD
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
}`,wc=`#define STANDARD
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
}`,Dc=`#define TOON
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
}`,yc=`#define TOON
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
}`,Uc=`uniform float size;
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
}`,Lc=`uniform vec3 diffuse;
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
}`,Ic=`#include <common>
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
}`,Nc=`uniform vec3 color;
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
}`,Oc=`uniform float rotation;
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
}`,Fc=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:rs,alphahash_pars_fragment:os,alphamap_fragment:ss,alphamap_pars_fragment:ls,alphatest_fragment:cs,alphatest_pars_fragment:fs,aomap_fragment:ds,aomap_pars_fragment:us,batching_pars_vertex:ps,batching_vertex:hs,begin_vertex:ms,beginnormal_vertex:_s,bsdfs:vs,iridescence_fragment:gs,bumpmap_pars_fragment:Ss,clipping_planes_fragment:Es,clipping_planes_pars_fragment:Ms,clipping_planes_pars_vertex:Ts,clipping_planes_vertex:xs,color_fragment:As,color_pars_fragment:Rs,color_pars_vertex:bs,color_vertex:Cs,common:Ps,cube_uv_reflection_fragment:ws,defaultnormal_vertex:Ds,displacementmap_pars_vertex:ys,displacementmap_vertex:Us,emissivemap_fragment:Ls,emissivemap_pars_fragment:Is,colorspace_fragment:Ns,colorspace_pars_fragment:Os,envmap_fragment:Fs,envmap_common_pars_fragment:Bs,envmap_pars_fragment:Gs,envmap_pars_vertex:Hs,envmap_physical_pars_fragment:$s,envmap_vertex:Vs,fog_vertex:zs,fog_pars_vertex:ks,fog_fragment:Ws,fog_pars_fragment:Xs,gradientmap_pars_fragment:Ys,lightmap_pars_fragment:Ks,lights_lambert_fragment:qs,lights_lambert_pars_fragment:js,lights_pars_begin:Zs,lights_toon_fragment:Qs,lights_toon_pars_fragment:Js,lights_phong_fragment:el,lights_phong_pars_fragment:tl,lights_physical_fragment:nl,lights_physical_pars_fragment:il,lights_fragment_begin:al,lights_fragment_maps:rl,lights_fragment_end:ol,logdepthbuf_fragment:sl,logdepthbuf_pars_fragment:ll,logdepthbuf_pars_vertex:cl,logdepthbuf_vertex:fl,map_fragment:dl,map_pars_fragment:ul,map_particle_fragment:pl,map_particle_pars_fragment:hl,metalnessmap_fragment:ml,metalnessmap_pars_fragment:_l,morphinstance_vertex:vl,morphcolor_vertex:gl,morphnormal_vertex:Sl,morphtarget_pars_vertex:El,morphtarget_vertex:Ml,normal_fragment_begin:Tl,normal_fragment_maps:xl,normal_pars_fragment:Al,normal_pars_vertex:Rl,normal_vertex:bl,normalmap_pars_fragment:Cl,clearcoat_normal_fragment_begin:Pl,clearcoat_normal_fragment_maps:wl,clearcoat_pars_fragment:Dl,iridescence_pars_fragment:yl,opaque_fragment:Ul,packing:Ll,premultiplied_alpha_fragment:Il,project_vertex:Nl,dithering_fragment:Ol,dithering_pars_fragment:Fl,roughnessmap_fragment:Bl,roughnessmap_pars_fragment:Gl,shadowmap_pars_fragment:Hl,shadowmap_pars_vertex:Vl,shadowmap_vertex:zl,shadowmask_pars_fragment:kl,skinbase_vertex:Wl,skinning_pars_vertex:Xl,skinning_vertex:Yl,skinnormal_vertex:Kl,specularmap_fragment:ql,specularmap_pars_fragment:jl,tonemapping_fragment:Zl,tonemapping_pars_fragment:$l,transmission_fragment:Ql,transmission_pars_fragment:Jl,uv_pars_fragment:ec,uv_pars_vertex:tc,uv_vertex:nc,worldpos_vertex:ic,background_vert:ac,background_frag:rc,backgroundCube_vert:oc,backgroundCube_frag:sc,cube_vert:lc,cube_frag:cc,depth_vert:fc,depth_frag:dc,distanceRGBA_vert:uc,distanceRGBA_frag:pc,equirect_vert:hc,equirect_frag:mc,linedashed_vert:_c,linedashed_frag:vc,meshbasic_vert:gc,meshbasic_frag:Sc,meshlambert_vert:Ec,meshlambert_frag:Mc,meshmatcap_vert:Tc,meshmatcap_frag:xc,meshnormal_vert:Ac,meshnormal_frag:Rc,meshphong_vert:bc,meshphong_frag:Cc,meshphysical_vert:Pc,meshphysical_frag:wc,meshtoon_vert:Dc,meshtoon_frag:yc,points_vert:Uc,points_frag:Lc,shadow_vert:Ic,shadow_frag:Nc,sprite_vert:Oc,sprite_frag:Fc},ae={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},St={basic:{uniforms:gt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:gt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:gt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:gt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:gt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:gt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:gt([ae.points,ae.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:gt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:gt([ae.common,ae.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:gt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:gt([ae.sprite,ae.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:gt([ae.common,ae.displacementmap,{referencePosition:{value:new Ce},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:gt([ae.lights,ae.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};St.physical={uniforms:gt([St.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};const An={r:0,b:0,g:0},Wt=new pr,Bc=new It;function Gc(e,t,n,i,r,a,f){const l=new $e(0);let x=a===!0?0:1,m,g,_=null,M=0,S=null;function U(R){let v=R.isScene===!0?R.background:null;return v&&v.isTexture&&(v=(R.backgroundBlurriness>0?n:t).get(v)),v}function P(R){let v=!1;const O=U(R);O===null?o(l,x):O&&O.isColor&&(o(O,1),v=!0);const w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,f):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(e.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function d(R,v){const O=U(v);O&&(O.isCubeTexture||O.mapping===Wn)?(g===void 0&&(g=new Lt(new ur(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:ma(St.backgroundCube.uniforms),vertexShader:St.backgroundCube.vertexShader,fragmentShader:St.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(w,L,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(g)),Wt.copy(v.backgroundRotation),Wt.x*=-1,Wt.y*=-1,Wt.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Wt.y*=-1,Wt.z*=-1),g.material.uniforms.envMap.value=O,g.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(Bc.makeRotationFromEuler(Wt)),g.material.toneMapped=ot.getTransfer(O.colorSpace)!==Ze,(_!==O||M!==O.version||S!==e.toneMapping)&&(g.material.needsUpdate=!0,_=O,M=O.version,S=e.toneMapping),g.layers.enableAll(),R.unshift(g,g.geometry,g.material,0,0,null)):O&&O.isTexture&&(m===void 0&&(m=new Lt(new ar(2,2),new Et({name:"BackgroundMaterial",uniforms:ma(St.background.uniforms),vertexShader:St.background.vertexShader,fragmentShader:St.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=O,m.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,m.material.toneMapped=ot.getTransfer(O.colorSpace)!==Ze,O.matrixAutoUpdate===!0&&O.updateMatrix(),m.material.uniforms.uvTransform.value.copy(O.matrix),(_!==O||M!==O.version||S!==e.toneMapping)&&(m.material.needsUpdate=!0,_=O,M=O.version,S=e.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null))}function o(R,v){R.getRGB(An,dr(e)),i.buffers.color.setClear(An.r,An.g,An.b,v,f)}function y(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return l},setClearColor:function(R,v=1){l.set(R),x=v,o(l,x)},getClearAlpha:function(){return x},setClearAlpha:function(R){x=R,o(l,x)},render:P,addToRenderList:d,dispose:y}}function Hc(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=M(null);let a=r,f=!1;function l(u,T,V,W,k){let Z=!1;const X=_(W,V,T);a!==X&&(a=X,m(a.object)),Z=S(u,W,V,k),Z&&U(u,W,V,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(Z||f)&&(f=!1,v(u,T,V,W),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function x(){return e.createVertexArray()}function m(u){return e.bindVertexArray(u)}function g(u){return e.deleteVertexArray(u)}function _(u,T,V){const W=V.wireframe===!0;let k=i[u.id];k===void 0&&(k={},i[u.id]=k);let Z=k[T.id];Z===void 0&&(Z={},k[T.id]=Z);let X=Z[W];return X===void 0&&(X=M(x()),Z[W]=X),X}function M(u){const T=[],V=[],W=[];for(let k=0;k<n;k++)T[k]=0,V[k]=0,W[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:V,attributeDivisors:W,object:u,attributes:{},index:null}}function S(u,T,V,W){const k=a.attributes,Z=T.attributes;let X=0;const ne=V.getAttributes();for(const G in ne)if(ne[G].location>=0){const ge=k[G];let we=Z[G];if(we===void 0&&(G==="instanceMatrix"&&u.instanceMatrix&&(we=u.instanceMatrix),G==="instanceColor"&&u.instanceColor&&(we=u.instanceColor)),ge===void 0||ge.attribute!==we||we&&ge.data!==we.data)return!0;X++}return a.attributesNum!==X||a.index!==W}function U(u,T,V,W){const k={},Z=T.attributes;let X=0;const ne=V.getAttributes();for(const G in ne)if(ne[G].location>=0){let ge=Z[G];ge===void 0&&(G==="instanceMatrix"&&u.instanceMatrix&&(ge=u.instanceMatrix),G==="instanceColor"&&u.instanceColor&&(ge=u.instanceColor));const we={};we.attribute=ge,ge&&ge.data&&(we.data=ge.data),k[G]=we,X++}a.attributes=k,a.attributesNum=X,a.index=W}function P(){const u=a.newAttributes;for(let T=0,V=u.length;T<V;T++)u[T]=0}function d(u){o(u,0)}function o(u,T){const V=a.newAttributes,W=a.enabledAttributes,k=a.attributeDivisors;V[u]=1,W[u]===0&&(e.enableVertexAttribArray(u),W[u]=1),k[u]!==T&&(e.vertexAttribDivisor(u,T),k[u]=T)}function y(){const u=a.newAttributes,T=a.enabledAttributes;for(let V=0,W=T.length;V<W;V++)T[V]!==u[V]&&(e.disableVertexAttribArray(V),T[V]=0)}function R(u,T,V,W,k,Z,X){X===!0?e.vertexAttribIPointer(u,T,V,k,Z):e.vertexAttribPointer(u,T,V,W,k,Z)}function v(u,T,V,W){P();const k=W.attributes,Z=V.getAttributes(),X=T.defaultAttributeValues;for(const ne in Z){const G=Z[ne];if(G.location>=0){let se=k[ne];if(se===void 0&&(ne==="instanceMatrix"&&u.instanceMatrix&&(se=u.instanceMatrix),ne==="instanceColor"&&u.instanceColor&&(se=u.instanceColor)),se!==void 0){const ge=se.normalized,we=se.itemSize,Ie=t.get(se);if(Ie===void 0)continue;const et=Ie.buffer,Ve=Ie.type,z=Ie.bytesPerElement,re=Ve===e.INT||Ve===e.UNSIGNED_INT||se.gpuType===rr;if(se.isInterleavedBufferAttribute){const $=se.data,Se=$.stride,Ee=se.offset;if($.isInstancedInterleavedBuffer){for(let Ae=0;Ae<G.locationSize;Ae++)o(G.location+Ae,$.meshPerAttribute);u.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ae=0;Ae<G.locationSize;Ae++)d(G.location+Ae);e.bindBuffer(e.ARRAY_BUFFER,et);for(let Ae=0;Ae<G.locationSize;Ae++)R(G.location+Ae,we/G.locationSize,Ve,ge,Se*z,(Ee+we/G.locationSize*Ae)*z,re)}else{if(se.isInstancedBufferAttribute){for(let $=0;$<G.locationSize;$++)o(G.location+$,se.meshPerAttribute);u.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let $=0;$<G.locationSize;$++)d(G.location+$);e.bindBuffer(e.ARRAY_BUFFER,et);for(let $=0;$<G.locationSize;$++)R(G.location+$,we/G.locationSize,Ve,ge,we*z,we/G.locationSize*$*z,re)}}else if(X!==void 0){const ge=X[ne];if(ge!==void 0)switch(ge.length){case 2:e.vertexAttrib2fv(G.location,ge);break;case 3:e.vertexAttrib3fv(G.location,ge);break;case 4:e.vertexAttrib4fv(G.location,ge);break;default:e.vertexAttrib1fv(G.location,ge)}}}}y()}function O(){B();for(const u in i){const T=i[u];for(const V in T){const W=T[V];for(const k in W)g(W[k].object),delete W[k];delete T[V]}delete i[u]}}function w(u){if(i[u.id]===void 0)return;const T=i[u.id];for(const V in T){const W=T[V];for(const k in W)g(W[k].object),delete W[k];delete T[V]}delete i[u.id]}function L(u){for(const T in i){const V=i[T];if(V[u.id]===void 0)continue;const W=V[u.id];for(const k in W)g(W[k].object),delete W[k];delete V[u.id]}}function B(){p(),f=!0,a!==r&&(a=r,m(a.object))}function p(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:B,resetDefaultState:p,dispose:O,releaseStatesOfGeometry:w,releaseStatesOfProgram:L,initAttributes:P,enableAttribute:d,disableUnusedAttributes:y}}function Vc(e,t,n){let i;function r(m){i=m}function a(m,g){e.drawArrays(i,m,g),n.update(g,i,1)}function f(m,g,_){_!==0&&(e.drawArraysInstanced(i,m,g,_),n.update(g,i,_))}function l(m,g,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,m,0,g,0,_);let S=0;for(let U=0;U<_;U++)S+=g[U];n.update(S,i,1)}function x(m,g,_,M){if(_===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let U=0;U<m.length;U++)f(m[U],g[U],M[U]);else{S.multiDrawArraysInstancedWEBGL(i,m,0,g,0,M,0,_);let U=0;for(let P=0;P<_;P++)U+=g[P]*M[P];n.update(U,i,1)}}this.setMode=r,this.render=a,this.renderInstances=f,this.renderMultiDraw=l,this.renderMultiDrawInstances=x}function zc(e,t,n,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function f(L){return!(L!==Ut&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(L){const B=L===$t&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Vt&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==qt&&!B)}function x(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const g=x(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const _=n.logarithmicDepthBuffer===!0,M=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),S=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),U=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),o=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),R=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),O=U>0,w=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:x,textureFormatReadable:f,textureTypeReadable:l,precision:m,logarithmicDepthBuffer:_,reversedDepthBuffer:M,maxTextures:S,maxVertexTextures:U,maxTextureSize:P,maxCubemapSize:d,maxAttributes:o,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:v,vertexTextures:O,maxSamples:w}}function kc(e){const t=this;let n=null,i=0,r=!1,a=!1;const f=new er,l=new He,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(_,M){const S=_.length!==0||M||i!==0||r;return r=M,i=_.length,S},this.beginShadows=function(){a=!0,g(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(_,M){n=g(_,M,0)},this.setState=function(_,M,S){const U=_.clippingPlanes,P=_.clipIntersection,d=_.clipShadows,o=e.get(_);if(!r||U===null||U.length===0||a&&!d)a?g(null):m();else{const y=a?0:i,R=y*4;let v=o.clippingState||null;x.value=v,v=g(U,M,R,S);for(let O=0;O!==R;++O)v[O]=n[O];o.clippingState=v,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=y}};function m(){x.value!==n&&(x.value=n,x.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function g(_,M,S,U){const P=_!==null?_.length:0;let d=null;if(P!==0){if(d=x.value,U!==!0||d===null){const o=S+P*4,y=M.matrixWorldInverse;l.getNormalMatrix(y),(d===null||d.length<o)&&(d=new Float32Array(o));for(let R=0,v=S;R!==P;++R,v+=4)f.copy(_[R]).applyMatrix4(y,l),f.normal.toArray(d,v),d[v+3]=f.constant}x.value=d,x.needsUpdate=!0}return t.numPlanes=P,t.numIntersection=0,d}}function Wc(e){let t=new WeakMap;function n(f,l){return l===Ti?f.mapping=En:l===xi&&(f.mapping=cn),f}function i(f){if(f&&f.isTexture){const l=f.mapping;if(l===Ti||l===xi)if(t.has(f)){const x=t.get(f).texture;return n(x,f.mapping)}else{const x=f.image;if(x&&x.height>0){const m=new Io(x.height);return m.fromEquirectangularTexture(e,f),t.set(f,m),f.addEventListener("dispose",r),n(m.texture,f.mapping)}else return null}}return f}function r(f){const l=f.target;l.removeEventListener("dispose",r);const x=t.get(l);x!==void 0&&(t.delete(l),x.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const rn=4,Ea=[.125,.215,.35,.446,.526,.582],Kt=20,ti=new _r,Ma=new $e;let ni=null,ii=0,ai=0,ri=!1;const Yt=(1+Math.sqrt(5))/2,Jt=1/Yt,Ta=[new Ce(-Yt,Jt,0),new Ce(Yt,Jt,0),new Ce(-Jt,0,Yt),new Ce(Jt,0,Yt),new Ce(0,Yt,-Jt),new Ce(0,Yt,Jt),new Ce(-1,1,-1),new Ce(1,1,-1),new Ce(-1,1,1),new Ce(1,1,1)],Xc=new Ce;class xa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,a={}){const{size:f=256,position:l=Xc}=a;ni=this._renderer.getRenderTarget(),ii=this._renderer.getActiveCubeFace(),ai=this._renderer.getActiveMipmapLevel(),ri=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const x=this._allocateTargets();return x.depthBuffer=!0,this._sceneToCubeUV(t,i,r,x,l),n>0&&this._blur(x,0,0,n),this._applyPMREM(x),this._cleanup(x),x}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ba(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ra(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ni,ii,ai),this._renderer.xr.enabled=ri,t.scissorTest=!1,Rn(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===En||t.mapping===cn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ni=this._renderer.getRenderTarget(),ii=this._renderer.getActiveCubeFace(),ai=this._renderer.getActiveMipmapLevel(),ri=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:$t,format:Ut,colorSpace:zn,depthBuffer:!1},r=Aa(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Aa(t,n,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yc(a)),this._blurMaterial=Kc(a,t,n)}return r}_compileMaterial(t){const n=new Lt(this._lodPlanes[0],t);this._renderer.compile(n,ti)}_sceneToCubeUV(t,n,i,r,a){const x=new On(90,1,n,i),m=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],_=this._renderer,M=_.autoClear,S=_.toneMapping;_.getClearColor(Ma),_.toneMapping=Ht,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(r),_.clearDepth(),_.setRenderTarget(null));const P=new Fo({name:"PMREM.Background",side:Rt,depthWrite:!1,depthTest:!1}),d=new Lt(new ur,P);let o=!1;const y=t.background;y?y.isColor&&(P.color.copy(y),t.background=null,o=!0):(P.color.copy(Ma),o=!0);for(let R=0;R<6;R++){const v=R%3;v===0?(x.up.set(0,m[R],0),x.position.set(a.x,a.y,a.z),x.lookAt(a.x+g[R],a.y,a.z)):v===1?(x.up.set(0,0,m[R]),x.position.set(a.x,a.y,a.z),x.lookAt(a.x,a.y+g[R],a.z)):(x.up.set(0,m[R],0),x.position.set(a.x,a.y,a.z),x.lookAt(a.x,a.y,a.z+g[R]));const O=this._cubeSize;Rn(r,v*O,R>2?O:0,O,O),_.setRenderTarget(r),o&&_.render(d,x),_.render(t,x)}d.geometry.dispose(),d.material.dispose(),_.toneMapping=S,_.autoClear=M,t.background=y}_textureToCubeUV(t,n){const i=this._renderer,r=t.mapping===En||t.mapping===cn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ba()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ra());const a=r?this._cubemapMaterial:this._equirectMaterial,f=new Lt(this._lodPlanes[0],a),l=a.uniforms;l.envMap.value=t;const x=this._cubeSize;Rn(n,0,0,3*x,2*x),i.setRenderTarget(n),i.render(f,ti)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const f=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),l=Ta[(r-a-1)%Ta.length];this._blur(t,a-1,a,f,l)}n.autoClear=i}_blur(t,n,i,r,a){const f=this._pingPongRenderTarget;this._halfBlur(t,f,n,i,r,"latitudinal",a),this._halfBlur(f,t,i,i,r,"longitudinal",a)}_halfBlur(t,n,i,r,a,f,l){const x=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,_=new Lt(this._lodPlanes[r],m),M=m.uniforms,S=this._sizeLods[i]-1,U=isFinite(a)?Math.PI/(2*S):2*Math.PI/(2*Kt-1),P=a/U,d=isFinite(a)?1+Math.floor(g*P):Kt;d>Kt&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Kt}`);const o=[];let y=0;for(let L=0;L<Kt;++L){const B=L/P,p=Math.exp(-B*B/2);o.push(p),L===0?y+=p:L<d&&(y+=2*p)}for(let L=0;L<o.length;L++)o[L]=o[L]/y;M.envMap.value=t.texture,M.samples.value=d,M.weights.value=o,M.latitudinal.value=f==="latitudinal",l&&(M.poleAxis.value=l);const{_lodMax:R}=this;M.dTheta.value=U,M.mipInt.value=R-i;const v=this._sizeLods[r],O=3*v*(r>R-rn?r-R+rn:0),w=4*(this._cubeSize-v);Rn(n,O,w,3*v,2*v),x.setRenderTarget(n),x.render(_,ti)}}function Yc(e){const t=[],n=[],i=[];let r=e;const a=e-rn+1+Ea.length;for(let f=0;f<a;f++){const l=Math.pow(2,r);n.push(l);let x=1/l;f>e-rn?x=Ea[f-e+rn-1]:f===0&&(x=0),i.push(x);const m=1/(l-2),g=-m,_=1+m,M=[g,g,_,g,_,_,g,g,_,_,g,_],S=6,U=6,P=3,d=2,o=1,y=new Float32Array(P*U*S),R=new Float32Array(d*U*S),v=new Float32Array(o*U*S);for(let w=0;w<S;w++){const L=w%3*2/3-1,B=w>2?0:-1,p=[L,B,0,L+2/3,B,0,L+2/3,B+1,0,L,B,0,L+2/3,B+1,0,L,B+1,0];y.set(p,P*U*w),R.set(M,d*U*w);const u=[w,w,w,w,w,w];v.set(u,o*U*w)}const O=new kn;O.setAttribute("position",new mn(y,P)),O.setAttribute("uv",new mn(R,d)),O.setAttribute("faceIndex",new mn(v,o)),t.push(O),r>rn&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Aa(e,t,n){const i=new Gt(e,t,n);return i.texture.mapping=Wn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rn(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function Kc(e,t,n){const i=new Float32Array(Kt),r=new Ce(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:Kt,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:wi(),fragmentShader:`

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
		`,blending:mt,depthTest:!1,depthWrite:!1})}function Ra(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wi(),fragmentShader:`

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
		`,blending:mt,depthTest:!1,depthWrite:!1})}function ba(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mt,depthTest:!1,depthWrite:!1})}function wi(){return`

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
	`}function qc(e){let t=new WeakMap,n=null;function i(l){if(l&&l.isTexture){const x=l.mapping,m=x===Ti||x===xi,g=x===En||x===cn;if(m||g){let _=t.get(l);const M=_!==void 0?_.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==M)return n===null&&(n=new xa(e)),_=m?n.fromEquirectangular(l,_):n.fromCubemap(l,_),_.texture.pmremVersion=l.pmremVersion,t.set(l,_),_.texture;if(_!==void 0)return _.texture;{const S=l.image;return m&&S&&S.height>0||g&&S&&r(S)?(n===null&&(n=new xa(e)),_=m?n.fromEquirectangular(l):n.fromCubemap(l),_.texture.pmremVersion=l.pmremVersion,t.set(l,_),l.addEventListener("dispose",a),_.texture):null}}}return l}function r(l){let x=0;const m=6;for(let g=0;g<m;g++)l[g]!==void 0&&x++;return x===m}function a(l){const x=l.target;x.removeEventListener("dispose",a);const m=t.get(x);m!==void 0&&(t.delete(x),m.dispose())}function f(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function jc(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Nn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Zc(e,t,n,i){const r={},a=new WeakMap;function f(_){const M=_.target;M.index!==null&&t.remove(M.index);for(const U in M.attributes)t.remove(M.attributes[U]);M.removeEventListener("dispose",f),delete r[M.id];const S=a.get(M);S&&(t.remove(S),a.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,n.memory.geometries--}function l(_,M){return r[M.id]===!0||(M.addEventListener("dispose",f),r[M.id]=!0,n.memory.geometries++),M}function x(_){const M=_.attributes;for(const S in M)t.update(M[S],e.ARRAY_BUFFER)}function m(_){const M=[],S=_.index,U=_.attributes.position;let P=0;if(S!==null){const y=S.array;P=S.version;for(let R=0,v=y.length;R<v;R+=3){const O=y[R+0],w=y[R+1],L=y[R+2];M.push(O,w,w,L,L,O)}}else if(U!==void 0){const y=U.array;P=U.version;for(let R=0,v=y.length/3-1;R<v;R+=3){const O=R+0,w=R+1,L=R+2;M.push(O,w,w,L,L,O)}}else return;const d=new(Ho(M)?Bo:Go)(M,1);d.version=P;const o=a.get(_);o&&t.remove(o),a.set(_,d)}function g(_){const M=a.get(_);if(M){const S=_.index;S!==null&&M.version<S.version&&m(_)}else m(_);return a.get(_)}return{get:l,update:x,getWireframeAttribute:g}}function $c(e,t,n){let i;function r(M){i=M}let a,f;function l(M){a=M.type,f=M.bytesPerElement}function x(M,S){e.drawElements(i,S,a,M*f),n.update(S,i,1)}function m(M,S,U){U!==0&&(e.drawElementsInstanced(i,S,a,M*f,U),n.update(S,i,U))}function g(M,S,U){if(U===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,S,0,a,M,0,U);let d=0;for(let o=0;o<U;o++)d+=S[o];n.update(d,i,1)}function _(M,S,U,P){if(U===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let o=0;o<M.length;o++)m(M[o]/f,S[o],P[o]);else{d.multiDrawElementsInstancedWEBGL(i,S,0,a,M,0,P,0,U);let o=0;for(let y=0;y<U;y++)o+=S[y]*P[y];n.update(o,i,1)}}this.setMode=r,this.setIndex=l,this.render=x,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function Qc(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,f,l){switch(n.calls++,f){case e.TRIANGLES:n.triangles+=l*(a/3);break;case e.LINES:n.lines+=l*(a/2);break;case e.LINE_STRIP:n.lines+=l*(a-1);break;case e.LINE_LOOP:n.lines+=l*a;break;case e.POINTS:n.points+=l*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function Jc(e,t,n){const i=new WeakMap,r=new lt;function a(f,l,x){const m=f.morphTargetInfluences,g=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,_=g!==void 0?g.length:0;let M=i.get(l);if(M===void 0||M.count!==_){let p=function(){L.dispose(),i.delete(l),l.removeEventListener("dispose",p)};M!==void 0&&M.texture.dispose();const S=l.morphAttributes.position!==void 0,U=l.morphAttributes.normal!==void 0,P=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],o=l.morphAttributes.normal||[],y=l.morphAttributes.color||[];let R=0;S===!0&&(R=1),U===!0&&(R=2),P===!0&&(R=3);let v=l.attributes.position.count*R,O=1;v>t.maxTextureSize&&(O=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const w=new Float32Array(v*O*4*_),L=new fr(w,v,O,_);L.type=qt,L.needsUpdate=!0;const B=R*4;for(let u=0;u<_;u++){const T=d[u],V=o[u],W=y[u],k=v*O*4*u;for(let Z=0;Z<T.count;Z++){const X=Z*B;S===!0&&(r.fromBufferAttribute(T,Z),w[k+X+0]=r.x,w[k+X+1]=r.y,w[k+X+2]=r.z,w[k+X+3]=0),U===!0&&(r.fromBufferAttribute(V,Z),w[k+X+4]=r.x,w[k+X+5]=r.y,w[k+X+6]=r.z,w[k+X+7]=0),P===!0&&(r.fromBufferAttribute(W,Z),w[k+X+8]=r.x,w[k+X+9]=r.y,w[k+X+10]=r.z,w[k+X+11]=W.itemSize===4?r.w:1)}}M={count:_,texture:L,size:new Ye(v,O)},i.set(l,M),l.addEventListener("dispose",p)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)x.getUniforms().setValue(e,"morphTexture",f.morphTexture,n);else{let S=0;for(let P=0;P<m.length;P++)S+=m[P];const U=l.morphTargetsRelative?1:1-S;x.getUniforms().setValue(e,"morphTargetBaseInfluence",U),x.getUniforms().setValue(e,"morphTargetInfluences",m)}x.getUniforms().setValue(e,"morphTargetsTexture",M.texture,n),x.getUniforms().setValue(e,"morphTargetsTextureSize",M.size)}return{update:a}}function ef(e,t,n,i){let r=new WeakMap;function a(x){const m=i.render.frame,g=x.geometry,_=t.get(x,g);if(r.get(_)!==m&&(t.update(_),r.set(_,m)),x.isInstancedMesh&&(x.hasEventListener("dispose",l)===!1&&x.addEventListener("dispose",l),r.get(x)!==m&&(n.update(x.instanceMatrix,e.ARRAY_BUFFER),x.instanceColor!==null&&n.update(x.instanceColor,e.ARRAY_BUFFER),r.set(x,m))),x.isSkinnedMesh){const M=x.skeleton;r.get(M)!==m&&(M.update(),r.set(M,m))}return _}function f(){r=new WeakMap}function l(x){const m=x.target;m.removeEventListener("dispose",l),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:a,dispose:f}}const Pr=new hr,Ca=new Ci(1,1),wr=new fr,Dr=new Wo,yr=new ko,Pa=[],wa=[],Da=new Float32Array(16),ya=new Float32Array(9),Ua=new Float32Array(4);function fn(e,t,n){const i=e[0];if(i<=0||i>0)return e;const r=t*n;let a=Pa[r];if(a===void 0&&(a=new Float32Array(r),Pa[r]=a),t!==0){i.toArray(a,0);for(let f=1,l=0;f!==t;++f)l+=n,e[f].toArray(a,l)}return a}function ct(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function ft(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Xn(e,t){let n=wa[t];n===void 0&&(n=new Int32Array(t),wa[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function tf(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function nf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ct(n,t))return;e.uniform2fv(this.addr,t),ft(n,t)}}function af(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ct(n,t))return;e.uniform3fv(this.addr,t),ft(n,t)}}function rf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ct(n,t))return;e.uniform4fv(this.addr,t),ft(n,t)}}function of(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(ct(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ft(n,t)}else{if(ct(n,i))return;Ua.set(i),e.uniformMatrix2fv(this.addr,!1,Ua),ft(n,i)}}function sf(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(ct(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ft(n,t)}else{if(ct(n,i))return;ya.set(i),e.uniformMatrix3fv(this.addr,!1,ya),ft(n,i)}}function lf(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(ct(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ft(n,t)}else{if(ct(n,i))return;Da.set(i),e.uniformMatrix4fv(this.addr,!1,Da),ft(n,i)}}function cf(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ff(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ct(n,t))return;e.uniform2iv(this.addr,t),ft(n,t)}}function df(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ct(n,t))return;e.uniform3iv(this.addr,t),ft(n,t)}}function uf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ct(n,t))return;e.uniform4iv(this.addr,t),ft(n,t)}}function pf(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ct(n,t))return;e.uniform2uiv(this.addr,t),ft(n,t)}}function mf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ct(n,t))return;e.uniform3uiv(this.addr,t),ft(n,t)}}function _f(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ct(n,t))return;e.uniform4uiv(this.addr,t),ft(n,t)}}function vf(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?(Ca.compareFunction=Ja,a=Ca):a=Pr,n.setTexture2D(t||a,r)}function gf(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||Dr,r)}function Sf(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||yr,r)}function Ef(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||wr,r)}function Mf(e){switch(e){case 5126:return tf;case 35664:return nf;case 35665:return af;case 35666:return rf;case 35674:return of;case 35675:return sf;case 35676:return lf;case 5124:case 35670:return cf;case 35667:case 35671:return ff;case 35668:case 35672:return df;case 35669:case 35673:return uf;case 5125:return pf;case 36294:return hf;case 36295:return mf;case 36296:return _f;case 35678:case 36198:case 36298:case 36306:case 35682:return vf;case 35679:case 36299:case 36307:return gf;case 35680:case 36300:case 36308:case 36293:return Sf;case 36289:case 36303:case 36311:case 36292:return Ef}}function Tf(e,t){e.uniform1fv(this.addr,t)}function xf(e,t){const n=fn(t,this.size,2);e.uniform2fv(this.addr,n)}function Af(e,t){const n=fn(t,this.size,3);e.uniform3fv(this.addr,n)}function Rf(e,t){const n=fn(t,this.size,4);e.uniform4fv(this.addr,n)}function bf(e,t){const n=fn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Cf(e,t){const n=fn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Pf(e,t){const n=fn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wf(e,t){e.uniform1iv(this.addr,t)}function Df(e,t){e.uniform2iv(this.addr,t)}function yf(e,t){e.uniform3iv(this.addr,t)}function Uf(e,t){e.uniform4iv(this.addr,t)}function Lf(e,t){e.uniform1uiv(this.addr,t)}function If(e,t){e.uniform2uiv(this.addr,t)}function Nf(e,t){e.uniform3uiv(this.addr,t)}function Of(e,t){e.uniform4uiv(this.addr,t)}function Ff(e,t,n){const i=this.cache,r=t.length,a=Xn(n,r);ct(i,a)||(e.uniform1iv(this.addr,a),ft(i,a));for(let f=0;f!==r;++f)n.setTexture2D(t[f]||Pr,a[f])}function Bf(e,t,n){const i=this.cache,r=t.length,a=Xn(n,r);ct(i,a)||(e.uniform1iv(this.addr,a),ft(i,a));for(let f=0;f!==r;++f)n.setTexture3D(t[f]||Dr,a[f])}function Gf(e,t,n){const i=this.cache,r=t.length,a=Xn(n,r);ct(i,a)||(e.uniform1iv(this.addr,a),ft(i,a));for(let f=0;f!==r;++f)n.setTextureCube(t[f]||yr,a[f])}function Hf(e,t,n){const i=this.cache,r=t.length,a=Xn(n,r);ct(i,a)||(e.uniform1iv(this.addr,a),ft(i,a));for(let f=0;f!==r;++f)n.setTexture2DArray(t[f]||wr,a[f])}function Vf(e){switch(e){case 5126:return Tf;case 35664:return xf;case 35665:return Af;case 35666:return Rf;case 35674:return bf;case 35675:return Cf;case 35676:return Pf;case 5124:case 35670:return wf;case 35667:case 35671:return Df;case 35668:case 35672:return yf;case 35669:case 35673:return Uf;case 5125:return Lf;case 36294:return If;case 36295:return Nf;case 36296:return Of;case 35678:case 36198:case 36298:case 36306:case 35682:return Ff;case 35679:case 36299:case 36307:return Bf;case 35680:case 36300:case 36308:case 36293:return Gf;case 36289:case 36303:case 36311:case 36292:return Hf}}class zf{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Mf(n.type)}}class kf{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Vf(n.type)}}class Wf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const r=this.seq;for(let a=0,f=r.length;a!==f;++a){const l=r[a];l.setValue(t,n[l.id],i)}}}const oi=/(\w+)(\])?(\[|\.)?/g;function La(e,t){e.seq.push(t),e.map[t.id]=t}function Xf(e,t,n){const i=e.name,r=i.length;for(oi.lastIndex=0;;){const a=oi.exec(i),f=oi.lastIndex;let l=a[1];const x=a[2]==="]",m=a[3];if(x&&(l=l|0),m===void 0||m==="["&&f+2===r){La(n,m===void 0?new zf(l,e,t):new kf(l,e,t));break}else{let _=n.map[l];_===void 0&&(_=new Wf(l),La(n,_)),n=_}}}class Bn{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(n,r),f=t.getUniformLocation(n,a.name);Xf(a,f,this)}}setValue(t,n,i,r){const a=this.map[n];a!==void 0&&a.setValue(t,i,r)}setOptional(t,n,i){const r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let a=0,f=n.length;a!==f;++a){const l=n[a],x=i[l.id];x.needsUpdate!==!1&&l.setValue(t,x.value,r)}}static seqWithValue(t,n){const i=[];for(let r=0,a=t.length;r!==a;++r){const f=t[r];f.id in n&&i.push(f)}return i}}function Ia(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const Yf=37297;let Kf=0;function qf(e,t){const n=e.split(`
`),i=[],r=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let f=r;f<a;f++){const l=f+1;i.push(`${l===t?">":" "} ${l}: ${n[f]}`)}return i.join(`
`)}const Na=new He;function jf(e){ot._getMatrix(Na,ot.workingColorSpace,e);const t=`mat3( ${Na.elements.map(n=>n.toFixed(4))} )`;switch(ot.getTransfer(e)){case mr:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Oa(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const f=/ERROR: 0:(\d+)/.exec(a);if(f){const l=parseInt(f[1]);return n.toUpperCase()+`

`+a+`

`+qf(e.getShaderSource(t),l)}else return a}function Zf(e,t){const n=jf(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function $f(e,t){let n;switch(t){case xr:n="Linear";break;case Tr:n="Reinhard";break;case Mr:n="Cineon";break;case Er:n="ACESFilmic";break;case Sr:n="AgX";break;case gr:n="Neutral";break;case vr:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const bn=new Ce;function Qf(){ot.getLuminanceCoefficients(bn);const e=bn.x.toFixed(4),t=bn.y.toFixed(4),n=bn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hn).join(`
`)}function ed(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function td(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(t,r),f=a.name;let l=1;a.type===e.FLOAT_MAT2&&(l=2),a.type===e.FLOAT_MAT3&&(l=3),a.type===e.FLOAT_MAT4&&(l=4),n[f]={type:a.type,location:e.getAttribLocation(t,f),locationSize:l}}return n}function hn(e){return e!==""}function Fa(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ba(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const nd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ri(e){return e.replace(nd,ad)}const id=new Map;function ad(e,t){let n=Ne[t];if(n===void 0){const i=id.get(t);if(i!==void 0)n=Ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ri(n)}const rd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ga(e){return e.replace(rd,od)}function od(e,t,n,i){let r="";for(let a=parseInt(t);a<parseInt(n);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Ha(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sd(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===tr?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===zo?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Ot&&(t="SHADOWMAP_TYPE_VSM"),t}function ld(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case En:case cn:t="ENVMAP_TYPE_CUBE";break;case Wn:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cd(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===cn&&(t="ENVMAP_MODE_REFRACTION"),t}function fd(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case qo:t="ENVMAP_BLENDING_MULTIPLY";break;case Ko:t="ENVMAP_BLENDING_MIX";break;case Yo:t="ENVMAP_BLENDING_ADD";break}return t}function dd(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function ud(e,t,n,i){const r=e.getContext(),a=n.defines;let f=n.vertexShader,l=n.fragmentShader;const x=sd(n),m=ld(n),g=cd(n),_=fd(n),M=dd(n),S=Jf(n),U=ed(a),P=r.createProgram();let d,o,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,U].filter(hn).join(`
`),d.length>0&&(d+=`
`),o=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,U].filter(hn).join(`
`),o.length>0&&(o+=`
`)):(d=[Ha(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,U,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+x:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hn).join(`
`),o=[Ha(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,U,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+g:"",n.envMap?"#define "+_:"",M?"#define CUBEUV_TEXEL_WIDTH "+M.texelWidth:"",M?"#define CUBEUV_TEXEL_HEIGHT "+M.texelHeight:"",M?"#define CUBEUV_MAX_MIP "+M.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+x:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ht?"#define TONE_MAPPING":"",n.toneMapping!==Ht?Ne.tonemapping_pars_fragment:"",n.toneMapping!==Ht?$f("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Zf("linearToOutputTexel",n.outputColorSpace),Qf(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(hn).join(`
`)),f=Ri(f),f=Fa(f,n),f=Ba(f,n),l=Ri(l),l=Fa(l,n),l=Ba(l,n),f=Ga(f),l=Ga(l),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,o=["#define varying in",n.glslVersion===va?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+o);const R=y+d+f,v=y+o+l,O=Ia(r,r.VERTEX_SHADER,R),w=Ia(r,r.FRAGMENT_SHADER,v);r.attachShader(P,O),r.attachShader(P,w),n.index0AttributeName!==void 0?r.bindAttribLocation(P,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(P,0,"position"),r.linkProgram(P);function L(T){if(e.debug.checkShaderErrors){const V=r.getProgramInfoLog(P)||"",W=r.getShaderInfoLog(O)||"",k=r.getShaderInfoLog(w)||"",Z=V.trim(),X=W.trim(),ne=k.trim();let G=!0,se=!0;if(r.getProgramParameter(P,r.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,P,O,w);else{const ge=Oa(r,O,"vertex"),we=Oa(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(P,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+Z+`
`+ge+`
`+we)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(X===""||ne==="")&&(se=!1);se&&(T.diagnostics={runnable:G,programLog:Z,vertexShader:{log:X,prefix:d},fragmentShader:{log:ne,prefix:o}})}r.deleteShader(O),r.deleteShader(w),B=new Bn(r,P),p=td(r,P)}let B;this.getUniforms=function(){return B===void 0&&L(this),B};let p;this.getAttributes=function(){return p===void 0&&L(this),p};let u=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return u===!1&&(u=r.getProgramParameter(P,Yf)),u},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(P),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Kf++,this.cacheKey=t,this.usedTimes=1,this.program=P,this.vertexShader=O,this.fragmentShader=w,this}let pd=0;class hd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),a=this._getShaderStage(i),f=this._getShaderCacheForMaterial(t);return f.has(r)===!1&&(f.add(r),r.usedTimes++),f.has(a)===!1&&(f.add(a),a.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new md(t),n.set(t,i)),i}}class md{constructor(t){this.id=pd++,this.code=t,this.usedTimes=0}}function _d(e,t,n,i,r,a,f){const l=new Vo,x=new hd,m=new Set,g=[],_=r.logarithmicDepthBuffer,M=r.vertexTextures;let S=r.precision;const U={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function P(p){return m.add(p),p===0?"uv":`uv${p}`}function d(p,u,T,V,W){const k=V.fog,Z=W.geometry,X=p.isMeshStandardMaterial?V.environment:null,ne=(p.isMeshStandardMaterial?n:t).get(p.envMap||X),G=ne&&ne.mapping===Wn?ne.image.height:null,se=U[p.type];p.precision!==null&&(S=r.getMaxPrecision(p.precision),S!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",S,"instead."));const ge=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,we=ge!==void 0?ge.length:0;let Ie=0;Z.morphAttributes.position!==void 0&&(Ie=1),Z.morphAttributes.normal!==void 0&&(Ie=2),Z.morphAttributes.color!==void 0&&(Ie=3);let et,Ve,z,re;if(se){const ke=St[se];et=ke.vertexShader,Ve=ke.fragmentShader}else et=p.vertexShader,Ve=p.fragmentShader,x.update(p),z=x.getVertexShaderID(p),re=x.getFragmentShaderID(p);const $=e.getRenderTarget(),Se=e.state.buffers.depth.getReversed(),Ee=W.isInstancedMesh===!0,Ae=W.isBatchedMesh===!0,tt=!!p.map,Oe=!!p.matcap,E=!!ne,ze=!!p.aoMap,Te=!!p.lightMap,Be=!!p.bumpMap,Me=!!p.normalMap,We=!!p.displacementMap,ce=!!p.emissiveMap,Ue=!!p.metalnessMap,at=!!p.roughnessMap,Qe=p.anisotropy>0,h=p.clearcoat>0,s=p.dispersion>0,D=p.iridescence>0,H=p.sheen>0,K=p.transmission>0,F=Qe&&!!p.anisotropyMap,pe=h&&!!p.clearcoatMap,ee=h&&!!p.clearcoatNormalMap,de=h&&!!p.clearcoatRoughnessMap,_e=D&&!!p.iridescenceMap,Q=D&&!!p.iridescenceThicknessMap,oe=H&&!!p.sheenColorMap,be=H&&!!p.sheenRoughnessMap,ve=!!p.specularMap,ie=!!p.specularColorMap,De=!!p.specularIntensityMap,A=K&&!!p.transmissionMap,q=K&&!!p.thicknessMap,te=!!p.gradientMap,ue=!!p.alphaMap,j=p.alphaTest>0,Y=!!p.alphaHash,me=!!p.extensions;let Le=Ht;p.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Le=e.toneMapping);const je={shaderID:se,shaderType:p.type,shaderName:p.name,vertexShader:et,fragmentShader:Ve,defines:p.defines,customVertexShaderID:z,customFragmentShaderID:re,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:S,batching:Ae,batchingColor:Ae&&W._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&W.instanceColor!==null,instancingMorph:Ee&&W.morphTexture!==null,supportsVertexTextures:M,outputColorSpace:$===null?e.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:zn,alphaToCoverage:!!p.alphaToCoverage,map:tt,matcap:Oe,envMap:E,envMapMode:E&&ne.mapping,envMapCubeUVHeight:G,aoMap:ze,lightMap:Te,bumpMap:Be,normalMap:Me,displacementMap:M&&We,emissiveMap:ce,normalMapObjectSpace:Me&&p.normalMapType===Oo,normalMapTangentSpace:Me&&p.normalMapType===No,metalnessMap:Ue,roughnessMap:at,anisotropy:Qe,anisotropyMap:F,clearcoat:h,clearcoatMap:pe,clearcoatNormalMap:ee,clearcoatRoughnessMap:de,dispersion:s,iridescence:D,iridescenceMap:_e,iridescenceThicknessMap:Q,sheen:H,sheenColorMap:oe,sheenRoughnessMap:be,specularMap:ve,specularColorMap:ie,specularIntensityMap:De,transmission:K,transmissionMap:A,thicknessMap:q,gradientMap:te,opaque:p.transparent===!1&&p.blending===Fn&&p.alphaToCoverage===!1,alphaMap:ue,alphaTest:j,alphaHash:Y,combine:p.combine,mapUv:tt&&P(p.map.channel),aoMapUv:ze&&P(p.aoMap.channel),lightMapUv:Te&&P(p.lightMap.channel),bumpMapUv:Be&&P(p.bumpMap.channel),normalMapUv:Me&&P(p.normalMap.channel),displacementMapUv:We&&P(p.displacementMap.channel),emissiveMapUv:ce&&P(p.emissiveMap.channel),metalnessMapUv:Ue&&P(p.metalnessMap.channel),roughnessMapUv:at&&P(p.roughnessMap.channel),anisotropyMapUv:F&&P(p.anisotropyMap.channel),clearcoatMapUv:pe&&P(p.clearcoatMap.channel),clearcoatNormalMapUv:ee&&P(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&P(p.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&P(p.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&P(p.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&P(p.sheenColorMap.channel),sheenRoughnessMapUv:be&&P(p.sheenRoughnessMap.channel),specularMapUv:ve&&P(p.specularMap.channel),specularColorMapUv:ie&&P(p.specularColorMap.channel),specularIntensityMapUv:De&&P(p.specularIntensityMap.channel),transmissionMapUv:A&&P(p.transmissionMap.channel),thicknessMapUv:q&&P(p.thicknessMap.channel),alphaMapUv:ue&&P(p.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Me||Qe),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Z.attributes.uv&&(tt||ue),fog:!!k,useFog:p.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:p.flatShading===!0&&p.wireframe===!1,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Se,skinning:W.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ie,numDirLights:u.directional.length,numPointLights:u.point.length,numSpotLights:u.spot.length,numSpotLightMaps:u.spotLightMap.length,numRectAreaLights:u.rectArea.length,numHemiLights:u.hemi.length,numDirLightShadows:u.directionalShadowMap.length,numPointLightShadows:u.pointShadowMap.length,numSpotLightShadows:u.spotShadowMap.length,numSpotLightShadowsWithMaps:u.numSpotLightShadowsWithMaps,numLightProbes:u.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&T.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:tt&&p.map.isVideoTexture===!0&&ot.getTransfer(p.map.colorSpace)===Ze,decodeVideoTextureEmissive:ce&&p.emissiveMap.isVideoTexture===!0&&ot.getTransfer(p.emissiveMap.colorSpace)===Ze,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ft,flipSided:p.side===Rt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:me&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&p.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return je.vertexUv1s=m.has(1),je.vertexUv2s=m.has(2),je.vertexUv3s=m.has(3),m.clear(),je}function o(p){const u=[];if(p.shaderID?u.push(p.shaderID):(u.push(p.customVertexShaderID),u.push(p.customFragmentShaderID)),p.defines!==void 0)for(const T in p.defines)u.push(T),u.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(y(u,p),R(u,p),u.push(e.outputColorSpace)),u.push(p.customProgramCacheKey),u.join()}function y(p,u){p.push(u.precision),p.push(u.outputColorSpace),p.push(u.envMapMode),p.push(u.envMapCubeUVHeight),p.push(u.mapUv),p.push(u.alphaMapUv),p.push(u.lightMapUv),p.push(u.aoMapUv),p.push(u.bumpMapUv),p.push(u.normalMapUv),p.push(u.displacementMapUv),p.push(u.emissiveMapUv),p.push(u.metalnessMapUv),p.push(u.roughnessMapUv),p.push(u.anisotropyMapUv),p.push(u.clearcoatMapUv),p.push(u.clearcoatNormalMapUv),p.push(u.clearcoatRoughnessMapUv),p.push(u.iridescenceMapUv),p.push(u.iridescenceThicknessMapUv),p.push(u.sheenColorMapUv),p.push(u.sheenRoughnessMapUv),p.push(u.specularMapUv),p.push(u.specularColorMapUv),p.push(u.specularIntensityMapUv),p.push(u.transmissionMapUv),p.push(u.thicknessMapUv),p.push(u.combine),p.push(u.fogExp2),p.push(u.sizeAttenuation),p.push(u.morphTargetsCount),p.push(u.morphAttributeCount),p.push(u.numDirLights),p.push(u.numPointLights),p.push(u.numSpotLights),p.push(u.numSpotLightMaps),p.push(u.numHemiLights),p.push(u.numRectAreaLights),p.push(u.numDirLightShadows),p.push(u.numPointLightShadows),p.push(u.numSpotLightShadows),p.push(u.numSpotLightShadowsWithMaps),p.push(u.numLightProbes),p.push(u.shadowMapType),p.push(u.toneMapping),p.push(u.numClippingPlanes),p.push(u.numClipIntersection),p.push(u.depthPacking)}function R(p,u){l.disableAll(),u.supportsVertexTextures&&l.enable(0),u.instancing&&l.enable(1),u.instancingColor&&l.enable(2),u.instancingMorph&&l.enable(3),u.matcap&&l.enable(4),u.envMap&&l.enable(5),u.normalMapObjectSpace&&l.enable(6),u.normalMapTangentSpace&&l.enable(7),u.clearcoat&&l.enable(8),u.iridescence&&l.enable(9),u.alphaTest&&l.enable(10),u.vertexColors&&l.enable(11),u.vertexAlphas&&l.enable(12),u.vertexUv1s&&l.enable(13),u.vertexUv2s&&l.enable(14),u.vertexUv3s&&l.enable(15),u.vertexTangents&&l.enable(16),u.anisotropy&&l.enable(17),u.alphaHash&&l.enable(18),u.batching&&l.enable(19),u.dispersion&&l.enable(20),u.batchingColor&&l.enable(21),u.gradientMap&&l.enable(22),p.push(l.mask),l.disableAll(),u.fog&&l.enable(0),u.useFog&&l.enable(1),u.flatShading&&l.enable(2),u.logarithmicDepthBuffer&&l.enable(3),u.reversedDepthBuffer&&l.enable(4),u.skinning&&l.enable(5),u.morphTargets&&l.enable(6),u.morphNormals&&l.enable(7),u.morphColors&&l.enable(8),u.premultipliedAlpha&&l.enable(9),u.shadowMapEnabled&&l.enable(10),u.doubleSided&&l.enable(11),u.flipSided&&l.enable(12),u.useDepthPacking&&l.enable(13),u.dithering&&l.enable(14),u.transmission&&l.enable(15),u.sheen&&l.enable(16),u.opaque&&l.enable(17),u.pointsUvs&&l.enable(18),u.decodeVideoTexture&&l.enable(19),u.decodeVideoTextureEmissive&&l.enable(20),u.alphaToCoverage&&l.enable(21),p.push(l.mask)}function v(p){const u=U[p.type];let T;if(u){const V=St[u];T=Dt.clone(V.uniforms)}else T=p.uniforms;return T}function O(p,u){let T;for(let V=0,W=g.length;V<W;V++){const k=g[V];if(k.cacheKey===u){T=k,++T.usedTimes;break}}return T===void 0&&(T=new ud(e,u,p,a),g.push(T)),T}function w(p){if(--p.usedTimes===0){const u=g.indexOf(p);g[u]=g[g.length-1],g.pop(),p.destroy()}}function L(p){x.remove(p)}function B(){x.dispose()}return{getParameters:d,getProgramCacheKey:o,getUniforms:v,acquireProgram:O,releaseProgram:w,releaseShaderCache:L,programs:g,dispose:B}}function vd(){let e=new WeakMap;function t(f){return e.has(f)}function n(f){let l=e.get(f);return l===void 0&&(l={},e.set(f,l)),l}function i(f){e.delete(f)}function r(f,l,x){e.get(f)[l]=x}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:a}}function gd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Va(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function za(){const e=[];let t=0;const n=[],i=[],r=[];function a(){t=0,n.length=0,i.length=0,r.length=0}function f(_,M,S,U,P,d){let o=e[t];return o===void 0?(o={id:_.id,object:_,geometry:M,material:S,groupOrder:U,renderOrder:_.renderOrder,z:P,group:d},e[t]=o):(o.id=_.id,o.object=_,o.geometry=M,o.material=S,o.groupOrder=U,o.renderOrder=_.renderOrder,o.z=P,o.group=d),t++,o}function l(_,M,S,U,P,d){const o=f(_,M,S,U,P,d);S.transmission>0?i.push(o):S.transparent===!0?r.push(o):n.push(o)}function x(_,M,S,U,P,d){const o=f(_,M,S,U,P,d);S.transmission>0?i.unshift(o):S.transparent===!0?r.unshift(o):n.unshift(o)}function m(_,M){n.length>1&&n.sort(_||gd),i.length>1&&i.sort(M||Va),r.length>1&&r.sort(M||Va)}function g(){for(let _=t,M=e.length;_<M;_++){const S=e[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:n,transmissive:i,transparent:r,init:a,push:l,unshift:x,finish:g,sort:m}}function Sd(){let e=new WeakMap;function t(i,r){const a=e.get(i);let f;return a===void 0?(f=new za,e.set(i,[f])):r>=a.length?(f=new za,a.push(f)):f=a[r],f}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ed(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new Ce,color:new $e};break;case"SpotLight":n={position:new Ce,direction:new Ce,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Ce,color:new $e,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Ce,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":n={color:new $e,position:new Ce,halfWidth:new Ce,halfHeight:new Ce};break}return e[t.id]=n,n}}}function Md(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let Td=0;function xd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Ad(e){const t=new Ed,n=Md(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)i.probe.push(new Ce);const r=new Ce,a=new It,f=new It;function l(m){let g=0,_=0,M=0;for(let p=0;p<9;p++)i.probe[p].set(0,0,0);let S=0,U=0,P=0,d=0,o=0,y=0,R=0,v=0,O=0,w=0,L=0;m.sort(xd);for(let p=0,u=m.length;p<u;p++){const T=m[p],V=T.color,W=T.intensity,k=T.distance,Z=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)g+=V.r*W,_+=V.g*W,M+=V.b*W;else if(T.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(T.sh.coefficients[X],W);L++}else if(T.isDirectionalLight){const X=t.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const ne=T.shadow,G=n.get(T);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,i.directionalShadow[S]=G,i.directionalShadowMap[S]=Z,i.directionalShadowMatrix[S]=T.shadow.matrix,y++}i.directional[S]=X,S++}else if(T.isSpotLight){const X=t.get(T);X.position.setFromMatrixPosition(T.matrixWorld),X.color.copy(V).multiplyScalar(W),X.distance=k,X.coneCos=Math.cos(T.angle),X.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),X.decay=T.decay,i.spot[P]=X;const ne=T.shadow;if(T.map&&(i.spotLightMap[O]=T.map,O++,ne.updateMatrices(T),T.castShadow&&w++),i.spotLightMatrix[P]=ne.matrix,T.castShadow){const G=n.get(T);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,i.spotShadow[P]=G,i.spotShadowMap[P]=Z,v++}P++}else if(T.isRectAreaLight){const X=t.get(T);X.color.copy(V).multiplyScalar(W),X.halfWidth.set(T.width*.5,0,0),X.halfHeight.set(0,T.height*.5,0),i.rectArea[d]=X,d++}else if(T.isPointLight){const X=t.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),X.distance=T.distance,X.decay=T.decay,T.castShadow){const ne=T.shadow,G=n.get(T);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,G.shadowCameraNear=ne.camera.near,G.shadowCameraFar=ne.camera.far,i.pointShadow[U]=G,i.pointShadowMap[U]=Z,i.pointShadowMatrix[U]=T.shadow.matrix,R++}i.point[U]=X,U++}else if(T.isHemisphereLight){const X=t.get(T);X.skyColor.copy(T.color).multiplyScalar(W),X.groundColor.copy(T.groundColor).multiplyScalar(W),i.hemi[o]=X,o++}}d>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=_,i.ambient[2]=M;const B=i.hash;(B.directionalLength!==S||B.pointLength!==U||B.spotLength!==P||B.rectAreaLength!==d||B.hemiLength!==o||B.numDirectionalShadows!==y||B.numPointShadows!==R||B.numSpotShadows!==v||B.numSpotMaps!==O||B.numLightProbes!==L)&&(i.directional.length=S,i.spot.length=P,i.rectArea.length=d,i.point.length=U,i.hemi.length=o,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=v+O-w,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=L,B.directionalLength=S,B.pointLength=U,B.spotLength=P,B.rectAreaLength=d,B.hemiLength=o,B.numDirectionalShadows=y,B.numPointShadows=R,B.numSpotShadows=v,B.numSpotMaps=O,B.numLightProbes=L,i.version=Td++)}function x(m,g){let _=0,M=0,S=0,U=0,P=0;const d=g.matrixWorldInverse;for(let o=0,y=m.length;o<y;o++){const R=m[o];if(R.isDirectionalLight){const v=i.directional[_];v.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),_++}else if(R.isSpotLight){const v=i.spot[S];v.position.setFromMatrixPosition(R.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),S++}else if(R.isRectAreaLight){const v=i.rectArea[U];v.position.setFromMatrixPosition(R.matrixWorld),v.position.applyMatrix4(d),f.identity(),a.copy(R.matrixWorld),a.premultiply(d),f.extractRotation(a),v.halfWidth.set(R.width*.5,0,0),v.halfHeight.set(0,R.height*.5,0),v.halfWidth.applyMatrix4(f),v.halfHeight.applyMatrix4(f),U++}else if(R.isPointLight){const v=i.point[M];v.position.setFromMatrixPosition(R.matrixWorld),v.position.applyMatrix4(d),M++}else if(R.isHemisphereLight){const v=i.hemi[P];v.direction.setFromMatrixPosition(R.matrixWorld),v.direction.transformDirection(d),P++}}}return{setup:l,setupView:x,state:i}}function ka(e){const t=new Ad(e),n=[],i=[];function r(g){m.camera=g,n.length=0,i.length=0}function a(g){n.push(g)}function f(g){i.push(g)}function l(){t.setup(n)}function x(g){t.setupView(n,g)}const m={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:m,setupLights:l,setupLightsView:x,pushLight:a,pushShadow:f}}function Rd(e){let t=new WeakMap;function n(r,a=0){const f=t.get(r);let l;return f===void 0?(l=new ka(e),t.set(r,[l])):a>=f.length?(l=new ka(e),f.push(l)):l=f[a],l}function i(){t=new WeakMap}return{get:n,dispose:i}}const bd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cd=`uniform sampler2D shadow_pass;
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
}`;function Pd(e,t,n){let i=new Qa;const r=new Ye,a=new Ye,f=new lt,l=new Mo({depthPacking:To}),x=new xo,m={},g=n.maxTextureSize,_={[_n]:Rt,[Rt]:_n,[Ft]:Ft},M=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:bd,fragmentShader:Cd}),S=M.clone();S.defines.HORIZONTAL_PASS=1;const U=new kn;U.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const P=new Lt(U,M),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let o=this.type;this.render=function(w,L,B){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;const p=e.getRenderTarget(),u=e.getActiveCubeFace(),T=e.getActiveMipmapLevel(),V=e.state;V.setBlending(mt),V.buffers.depth.getReversed()?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const W=o!==Ot&&this.type===Ot,k=o===Ot&&this.type!==Ot;for(let Z=0,X=w.length;Z<X;Z++){const ne=w[Z],G=ne.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const se=G.getFrameExtents();if(r.multiply(se),a.copy(G.mapSize),(r.x>g||r.y>g)&&(r.x>g&&(a.x=Math.floor(g/se.x),r.x=a.x*se.x,G.mapSize.x=a.x),r.y>g&&(a.y=Math.floor(g/se.y),r.y=a.y*se.y,G.mapSize.y=a.y)),G.map===null||W===!0||k===!0){const we=this.type!==Ot?{minFilter:jt,magFilter:jt}:{};G.map!==null&&G.map.dispose(),G.map=new Gt(r.x,r.y,we),G.map.texture.name=ne.name+".shadowMap",G.camera.updateProjectionMatrix()}e.setRenderTarget(G.map),e.clear();const ge=G.getViewportCount();for(let we=0;we<ge;we++){const Ie=G.getViewport(we);f.set(a.x*Ie.x,a.y*Ie.y,a.x*Ie.z,a.y*Ie.w),V.viewport(f),G.updateMatrices(ne,we),i=G.getFrustum(),v(L,B,G.camera,ne,this.type)}G.isPointLightShadow!==!0&&this.type===Ot&&y(G,B),G.needsUpdate=!1}o=this.type,d.needsUpdate=!1,e.setRenderTarget(p,u,T)};function y(w,L){const B=t.update(P);M.defines.VSM_SAMPLES!==w.blurSamples&&(M.defines.VSM_SAMPLES=w.blurSamples,S.defines.VSM_SAMPLES=w.blurSamples,M.needsUpdate=!0,S.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Gt(r.x,r.y)),M.uniforms.shadow_pass.value=w.map.texture,M.uniforms.resolution.value=w.mapSize,M.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(L,null,B,M,P,null),S.uniforms.shadow_pass.value=w.mapPass.texture,S.uniforms.resolution.value=w.mapSize,S.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(L,null,B,S,P,null)}function R(w,L,B,p){let u=null;const T=B.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)u=T;else if(u=B.isPointLight===!0?x:l,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const V=u.uuid,W=L.uuid;let k=m[V];k===void 0&&(k={},m[V]=k);let Z=k[W];Z===void 0&&(Z=u.clone(),k[W]=Z,L.addEventListener("dispose",O)),u=Z}if(u.visible=L.visible,u.wireframe=L.wireframe,p===Ot?u.side=L.shadowSide!==null?L.shadowSide:L.side:u.side=L.shadowSide!==null?L.shadowSide:_[L.side],u.alphaMap=L.alphaMap,u.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,u.map=L.map,u.clipShadows=L.clipShadows,u.clippingPlanes=L.clippingPlanes,u.clipIntersection=L.clipIntersection,u.displacementMap=L.displacementMap,u.displacementScale=L.displacementScale,u.displacementBias=L.displacementBias,u.wireframeLinewidth=L.wireframeLinewidth,u.linewidth=L.linewidth,B.isPointLight===!0&&u.isMeshDistanceMaterial===!0){const V=e.properties.get(u);V.light=B}return u}function v(w,L,B,p,u){if(w.visible===!1)return;if(w.layers.test(L.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&u===Ot)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld);const W=t.update(w),k=w.material;if(Array.isArray(k)){const Z=W.groups;for(let X=0,ne=Z.length;X<ne;X++){const G=Z[X],se=k[G.materialIndex];if(se&&se.visible){const ge=R(w,se,p,u);w.onBeforeShadow(e,w,L,B,W,ge,G),e.renderBufferDirect(B,null,W,ge,w,G),w.onAfterShadow(e,w,L,B,W,ge,G)}}}else if(k.visible){const Z=R(w,k,p,u);w.onBeforeShadow(e,w,L,B,W,Z,null),e.renderBufferDirect(B,null,W,Z,w,null),w.onAfterShadow(e,w,L,B,W,Z,null)}}const V=w.children;for(let W=0,k=V.length;W<k;W++)v(V[W],L,B,p,u)}function O(w){w.target.removeEventListener("dispose",O);for(const B in m){const p=m[B],u=w.target.uuid;u in p&&(p[u].dispose(),delete p[u])}}}const wd={[Ei]:Si,[gi]:mi,[vi]:hi,[Gn]:_i,[Si]:Ei,[mi]:gi,[hi]:vi,[_i]:Gn};function Dd(e,t){function n(){let A=!1;const q=new lt;let te=null;const ue=new lt(0,0,0,0);return{setMask:function(j){te!==j&&!A&&(e.colorMask(j,j,j,j),te=j)},setLocked:function(j){A=j},setClear:function(j,Y,me,Le,je){je===!0&&(j*=Le,Y*=Le,me*=Le),q.set(j,Y,me,Le),ue.equals(q)===!1&&(e.clearColor(j,Y,me,Le),ue.copy(q))},reset:function(){A=!1,te=null,ue.set(-1,0,0,0)}}}function i(){let A=!1,q=!1,te=null,ue=null,j=null;return{setReversed:function(Y){if(q!==Y){const me=t.get("EXT_clip_control");Y?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),q=Y;const Le=j;j=null,this.setClear(Le)}},getReversed:function(){return q},setTest:function(Y){Y?$(e.DEPTH_TEST):Se(e.DEPTH_TEST)},setMask:function(Y){te!==Y&&!A&&(e.depthMask(Y),te=Y)},setFunc:function(Y){if(q&&(Y=wd[Y]),ue!==Y){switch(Y){case Ei:e.depthFunc(e.NEVER);break;case Si:e.depthFunc(e.ALWAYS);break;case gi:e.depthFunc(e.LESS);break;case Gn:e.depthFunc(e.LEQUAL);break;case vi:e.depthFunc(e.EQUAL);break;case _i:e.depthFunc(e.GEQUAL);break;case mi:e.depthFunc(e.GREATER);break;case hi:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=Y}},setLocked:function(Y){A=Y},setClear:function(Y){j!==Y&&(q&&(Y=1-Y),e.clearDepth(Y),j=Y)},reset:function(){A=!1,te=null,ue=null,j=null,q=!1}}}function r(){let A=!1,q=null,te=null,ue=null,j=null,Y=null,me=null,Le=null,je=null;return{setTest:function(ke){A||(ke?$(e.STENCIL_TEST):Se(e.STENCIL_TEST))},setMask:function(ke){q!==ke&&!A&&(e.stencilMask(ke),q=ke)},setFunc:function(ke,Nt,bt){(te!==ke||ue!==Nt||j!==bt)&&(e.stencilFunc(ke,Nt,bt),te=ke,ue=Nt,j=bt)},setOp:function(ke,Nt,bt){(Y!==ke||me!==Nt||Le!==bt)&&(e.stencilOp(ke,Nt,bt),Y=ke,me=Nt,Le=bt)},setLocked:function(ke){A=ke},setClear:function(ke){je!==ke&&(e.clearStencil(ke),je=ke)},reset:function(){A=!1,q=null,te=null,ue=null,j=null,Y=null,me=null,Le=null,je=null}}}const a=new n,f=new i,l=new r,x=new WeakMap,m=new WeakMap;let g={},_={},M=new WeakMap,S=[],U=null,P=!1,d=null,o=null,y=null,R=null,v=null,O=null,w=null,L=new $e(0,0,0),B=0,p=!1,u=null,T=null,V=null,W=null,k=null;const Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ne=0;const G=e.getParameter(e.VERSION);G.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=ne>=1):G.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=ne>=2);let se=null,ge={};const we=e.getParameter(e.SCISSOR_BOX),Ie=e.getParameter(e.VIEWPORT),et=new lt().fromArray(we),Ve=new lt().fromArray(Ie);function z(A,q,te,ue){const j=new Uint8Array(4),Y=e.createTexture();e.bindTexture(A,Y),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let me=0;me<te;me++)A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY?e.texImage3D(q,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,j):e.texImage2D(q+me,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,j);return Y}const re={};re[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),f.setClear(1),l.setClear(0),$(e.DEPTH_TEST),f.setFunc(Gn),Be(!1),Me(ua),$(e.CULL_FACE),ze(mt);function $(A){g[A]!==!0&&(e.enable(A),g[A]=!0)}function Se(A){g[A]!==!1&&(e.disable(A),g[A]=!1)}function Ee(A,q){return _[A]!==q?(e.bindFramebuffer(A,q),_[A]=q,A===e.DRAW_FRAMEBUFFER&&(_[e.FRAMEBUFFER]=q),A===e.FRAMEBUFFER&&(_[e.DRAW_FRAMEBUFFER]=q),!0):!1}function Ae(A,q){let te=S,ue=!1;if(A){te=M.get(q),te===void 0&&(te=[],M.set(q,te));const j=A.textures;if(te.length!==j.length||te[0]!==e.COLOR_ATTACHMENT0){for(let Y=0,me=j.length;Y<me;Y++)te[Y]=e.COLOR_ATTACHMENT0+Y;te.length=j.length,ue=!0}}else te[0]!==e.BACK&&(te[0]=e.BACK,ue=!0);ue&&e.drawBuffers(te)}function tt(A){return U!==A?(e.useProgram(A),U=A,!0):!1}const Oe={[Bt]:e.FUNC_ADD,[$r]:e.FUNC_SUBTRACT,[Zr]:e.FUNC_REVERSE_SUBTRACT};Oe[jo]=e.MIN,Oe[Zo]=e.MAX;const E={[pn]:e.ZERO,[co]:e.ONE,[lo]:e.SRC_COLOR,[so]:e.SRC_ALPHA,[oo]:e.SRC_ALPHA_SATURATE,[pi]:e.DST_COLOR,[ui]:e.DST_ALPHA,[ro]:e.ONE_MINUS_SRC_COLOR,[ao]:e.ONE_MINUS_SRC_ALPHA,[io]:e.ONE_MINUS_DST_COLOR,[no]:e.ONE_MINUS_DST_ALPHA,[to]:e.CONSTANT_COLOR,[eo]:e.ONE_MINUS_CONSTANT_COLOR,[Jr]:e.CONSTANT_ALPHA,[Qr]:e.ONE_MINUS_CONSTANT_ALPHA};function ze(A,q,te,ue,j,Y,me,Le,je,ke){if(A===mt){P===!0&&(Se(e.BLEND),P=!1);return}if(P===!1&&($(e.BLEND),P=!0),A!==cr){if(A!==d||ke!==p){if((o!==Bt||v!==Bt)&&(e.blendEquation(e.FUNC_ADD),o=Bt,v=Bt),ke)switch(A){case Fn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Mi:e.blendFunc(e.ONE,e.ONE);break;case ha:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case pa:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case Fn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Mi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ha:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}y=null,R=null,O=null,w=null,L.set(0,0,0),B=0,d=A,p=ke}return}j=j||q,Y=Y||te,me=me||ue,(q!==o||j!==v)&&(e.blendEquationSeparate(Oe[q],Oe[j]),o=q,v=j),(te!==y||ue!==R||Y!==O||me!==w)&&(e.blendFuncSeparate(E[te],E[ue],E[Y],E[me]),y=te,R=ue,O=Y,w=me),(Le.equals(L)===!1||je!==B)&&(e.blendColor(Le.r,Le.g,Le.b,je),L.copy(Le),B=je),d=A,p=!1}function Te(A,q){A.side===Ft?Se(e.CULL_FACE):$(e.CULL_FACE);let te=A.side===Rt;q&&(te=!te),Be(te),A.blending===Fn&&A.transparent===!1?ze(mt):ze(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),f.setFunc(A.depthFunc),f.setTest(A.depthTest),f.setMask(A.depthWrite),a.setMask(A.colorWrite);const ue=A.stencilWrite;l.setTest(ue),ue&&(l.setMask(A.stencilWriteMask),l.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),l.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ce(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?$(e.SAMPLE_ALPHA_TO_COVERAGE):Se(e.SAMPLE_ALPHA_TO_COVERAGE)}function Be(A){u!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),u=A)}function Me(A){A!==Uo?($(e.CULL_FACE),A!==T&&(A===ua?e.cullFace(e.BACK):A===Lo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Se(e.CULL_FACE),T=A}function We(A){A!==V&&(X&&e.lineWidth(A),V=A)}function ce(A,q,te){A?($(e.POLYGON_OFFSET_FILL),(W!==q||k!==te)&&(e.polygonOffset(q,te),W=q,k=te)):Se(e.POLYGON_OFFSET_FILL)}function Ue(A){A?$(e.SCISSOR_TEST):Se(e.SCISSOR_TEST)}function at(A){A===void 0&&(A=e.TEXTURE0+Z-1),se!==A&&(e.activeTexture(A),se=A)}function Qe(A,q,te){te===void 0&&(se===null?te=e.TEXTURE0+Z-1:te=se);let ue=ge[te];ue===void 0&&(ue={type:void 0,texture:void 0},ge[te]=ue),(ue.type!==A||ue.texture!==q)&&(se!==te&&(e.activeTexture(te),se=te),e.bindTexture(A,q||re[A]),ue.type=A,ue.texture=q)}function h(){const A=ge[se];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function s(){try{e.compressedTexImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function D(){try{e.compressedTexImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function H(){try{e.texSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function K(){try{e.texSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function F(){try{e.compressedTexSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function pe(){try{e.compressedTexSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ee(){try{e.texStorage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function de(){try{e.texStorage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function _e(){try{e.texImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Q(){try{e.texImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function oe(A){et.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),et.copy(A))}function be(A){Ve.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),Ve.copy(A))}function ve(A,q){let te=m.get(q);te===void 0&&(te=new WeakMap,m.set(q,te));let ue=te.get(A);ue===void 0&&(ue=e.getUniformBlockIndex(q,A.name),te.set(A,ue))}function ie(A,q){const ue=m.get(q).get(A);x.get(q)!==ue&&(e.uniformBlockBinding(q,ue,A.__bindingPointIndex),x.set(q,ue))}function De(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),f.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),g={},se=null,ge={},_={},M=new WeakMap,S=[],U=null,P=!1,d=null,o=null,y=null,R=null,v=null,O=null,w=null,L=new $e(0,0,0),B=0,p=!1,u=null,T=null,V=null,W=null,k=null,et.set(0,0,e.canvas.width,e.canvas.height),Ve.set(0,0,e.canvas.width,e.canvas.height),a.reset(),f.reset(),l.reset()}return{buffers:{color:a,depth:f,stencil:l},enable:$,disable:Se,bindFramebuffer:Ee,drawBuffers:Ae,useProgram:tt,setBlending:ze,setMaterial:Te,setFlipSided:Be,setCullFace:Me,setLineWidth:We,setPolygonOffset:ce,setScissorTest:Ue,activeTexture:at,bindTexture:Qe,unbindTexture:h,compressedTexImage2D:s,compressedTexImage3D:D,texImage2D:_e,texImage3D:Q,updateUBOMapping:ve,uniformBlockBinding:ie,texStorage2D:ee,texStorage3D:de,texSubImage2D:H,texSubImage3D:K,compressedTexSubImage2D:F,compressedTexSubImage3D:pe,scissor:oe,viewport:be,reset:De}}function yd(e,t,n,i,r,a,f){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ye,g=new WeakMap;let _;const M=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function U(h,s){return S?new OffscreenCanvas(h,s):Xo("canvas")}function P(h,s,D){let H=1;const K=Qe(h);if((K.width>D||K.height>D)&&(H=D/Math.max(K.width,K.height)),H<1)if(typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap||typeof VideoFrame<"u"&&h instanceof VideoFrame){const F=Math.floor(H*K.width),pe=Math.floor(H*K.height);_===void 0&&(_=U(F,pe));const ee=s?U(F,pe):_;return ee.width=F,ee.height=pe,ee.getContext("2d").drawImage(h,0,0,F,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+F+"x"+pe+")."),ee}else return"data"in h&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),h;return h}function d(h){return h.generateMipmaps}function o(h){e.generateMipmap(h)}function y(h){return h.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:h.isWebGL3DRenderTarget?e.TEXTURE_3D:h.isWebGLArrayRenderTarget||h.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function R(h,s,D,H,K=!1){if(h!==null){if(e[h]!==void 0)return e[h];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+h+"'")}let F=s;if(s===e.RED&&(D===e.FLOAT&&(F=e.R32F),D===e.HALF_FLOAT&&(F=e.R16F),D===e.UNSIGNED_BYTE&&(F=e.R8)),s===e.RED_INTEGER&&(D===e.UNSIGNED_BYTE&&(F=e.R8UI),D===e.UNSIGNED_SHORT&&(F=e.R16UI),D===e.UNSIGNED_INT&&(F=e.R32UI),D===e.BYTE&&(F=e.R8I),D===e.SHORT&&(F=e.R16I),D===e.INT&&(F=e.R32I)),s===e.RG&&(D===e.FLOAT&&(F=e.RG32F),D===e.HALF_FLOAT&&(F=e.RG16F),D===e.UNSIGNED_BYTE&&(F=e.RG8)),s===e.RG_INTEGER&&(D===e.UNSIGNED_BYTE&&(F=e.RG8UI),D===e.UNSIGNED_SHORT&&(F=e.RG16UI),D===e.UNSIGNED_INT&&(F=e.RG32UI),D===e.BYTE&&(F=e.RG8I),D===e.SHORT&&(F=e.RG16I),D===e.INT&&(F=e.RG32I)),s===e.RGB_INTEGER&&(D===e.UNSIGNED_BYTE&&(F=e.RGB8UI),D===e.UNSIGNED_SHORT&&(F=e.RGB16UI),D===e.UNSIGNED_INT&&(F=e.RGB32UI),D===e.BYTE&&(F=e.RGB8I),D===e.SHORT&&(F=e.RGB16I),D===e.INT&&(F=e.RGB32I)),s===e.RGBA_INTEGER&&(D===e.UNSIGNED_BYTE&&(F=e.RGBA8UI),D===e.UNSIGNED_SHORT&&(F=e.RGBA16UI),D===e.UNSIGNED_INT&&(F=e.RGBA32UI),D===e.BYTE&&(F=e.RGBA8I),D===e.SHORT&&(F=e.RGBA16I),D===e.INT&&(F=e.RGBA32I)),s===e.RGB&&D===e.UNSIGNED_INT_5_9_9_9_REV&&(F=e.RGB9_E5),s===e.RGBA){const pe=K?mr:ot.getTransfer(H);D===e.FLOAT&&(F=e.RGBA32F),D===e.HALF_FLOAT&&(F=e.RGBA16F),D===e.UNSIGNED_BYTE&&(F=pe===Ze?e.SRGB8_ALPHA8:e.RGBA8),D===e.UNSIGNED_SHORT_4_4_4_4&&(F=e.RGBA4),D===e.UNSIGNED_SHORT_5_5_5_1&&(F=e.RGB5_A1)}return(F===e.R16F||F===e.R32F||F===e.RG16F||F===e.RG32F||F===e.RGBA16F||F===e.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function v(h,s){let D;return h?s===null||s===gn||s===ln?D=e.DEPTH24_STENCIL8:s===qt?D=e.DEPTH32F_STENCIL8:s===Hn&&(D=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===gn||s===ln?D=e.DEPTH_COMPONENT24:s===qt?D=e.DEPTH_COMPONENT32F:s===Hn&&(D=e.DEPTH_COMPONENT16),D}function O(h,s){return d(h)===!0||h.isFramebufferTexture&&h.minFilter!==jt&&h.minFilter!==tn?Math.log2(Math.max(s.width,s.height))+1:h.mipmaps!==void 0&&h.mipmaps.length>0?h.mipmaps.length:h.isCompressedTexture&&Array.isArray(h.image)?s.mipmaps.length:1}function w(h){const s=h.target;s.removeEventListener("dispose",w),B(s),s.isVideoTexture&&g.delete(s)}function L(h){const s=h.target;s.removeEventListener("dispose",L),u(s)}function B(h){const s=i.get(h);if(s.__webglInit===void 0)return;const D=h.source,H=M.get(D);if(H){const K=H[s.__cacheKey];K.usedTimes--,K.usedTimes===0&&p(h),Object.keys(H).length===0&&M.delete(D)}i.remove(h)}function p(h){const s=i.get(h);e.deleteTexture(s.__webglTexture);const D=h.source,H=M.get(D);delete H[s.__cacheKey],f.memory.textures--}function u(h){const s=i.get(h);if(h.depthTexture&&(h.depthTexture.dispose(),i.remove(h.depthTexture)),h.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(s.__webglFramebuffer[H]))for(let K=0;K<s.__webglFramebuffer[H].length;K++)e.deleteFramebuffer(s.__webglFramebuffer[H][K]);else e.deleteFramebuffer(s.__webglFramebuffer[H]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[H])}else{if(Array.isArray(s.__webglFramebuffer))for(let H=0;H<s.__webglFramebuffer.length;H++)e.deleteFramebuffer(s.__webglFramebuffer[H]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let H=0;H<s.__webglColorRenderbuffer.length;H++)s.__webglColorRenderbuffer[H]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[H]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const D=h.textures;for(let H=0,K=D.length;H<K;H++){const F=i.get(D[H]);F.__webglTexture&&(e.deleteTexture(F.__webglTexture),f.memory.textures--),i.remove(D[H])}i.remove(h)}let T=0;function V(){T=0}function W(){const h=T;return h>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+h+" texture units while this GPU supports only "+r.maxTextures),T+=1,h}function k(h){const s=[];return s.push(h.wrapS),s.push(h.wrapT),s.push(h.wrapR||0),s.push(h.magFilter),s.push(h.minFilter),s.push(h.anisotropy),s.push(h.internalFormat),s.push(h.format),s.push(h.type),s.push(h.generateMipmaps),s.push(h.premultiplyAlpha),s.push(h.flipY),s.push(h.unpackAlignment),s.push(h.colorSpace),s.join()}function Z(h,s){const D=i.get(h);if(h.isVideoTexture&&Ue(h),h.isRenderTargetTexture===!1&&h.isExternalTexture!==!0&&h.version>0&&D.__version!==h.version){const H=h.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(D,h,s);return}}else h.isExternalTexture&&(D.__webglTexture=h.sourceTexture?h.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,D.__webglTexture,e.TEXTURE0+s)}function X(h,s){const D=i.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&D.__version!==h.version){re(D,h,s);return}n.bindTexture(e.TEXTURE_2D_ARRAY,D.__webglTexture,e.TEXTURE0+s)}function ne(h,s){const D=i.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&D.__version!==h.version){re(D,h,s);return}n.bindTexture(e.TEXTURE_3D,D.__webglTexture,e.TEXTURE0+s)}function G(h,s){const D=i.get(h);if(h.version>0&&D.__version!==h.version){$(D,h,s);return}n.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+s)}const se={[Sn]:e.REPEAT,[uo]:e.CLAMP_TO_EDGE,[fo]:e.MIRRORED_REPEAT},ge={[jt]:e.NEAREST,[po]:e.NEAREST_MIPMAP_NEAREST,[xn]:e.NEAREST_MIPMAP_LINEAR,[tn]:e.LINEAR,[jn]:e.LINEAR_MIPMAP_NEAREST,[un]:e.LINEAR_MIPMAP_LINEAR},we={[Eo]:e.NEVER,[So]:e.ALWAYS,[go]:e.LESS,[Ja]:e.LEQUAL,[vo]:e.EQUAL,[_o]:e.GEQUAL,[mo]:e.GREATER,[ho]:e.NOTEQUAL};function Ie(h,s){if(s.type===qt&&t.has("OES_texture_float_linear")===!1&&(s.magFilter===tn||s.magFilter===jn||s.magFilter===xn||s.magFilter===un||s.minFilter===tn||s.minFilter===jn||s.minFilter===xn||s.minFilter===un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(h,e.TEXTURE_WRAP_S,se[s.wrapS]),e.texParameteri(h,e.TEXTURE_WRAP_T,se[s.wrapT]),(h===e.TEXTURE_3D||h===e.TEXTURE_2D_ARRAY)&&e.texParameteri(h,e.TEXTURE_WRAP_R,se[s.wrapR]),e.texParameteri(h,e.TEXTURE_MAG_FILTER,ge[s.magFilter]),e.texParameteri(h,e.TEXTURE_MIN_FILTER,ge[s.minFilter]),s.compareFunction&&(e.texParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(h,e.TEXTURE_COMPARE_FUNC,we[s.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===jt||s.minFilter!==xn&&s.minFilter!==un||s.type===qt&&t.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const D=t.get("EXT_texture_filter_anisotropic");e.texParameterf(h,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,r.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function et(h,s){let D=!1;h.__webglInit===void 0&&(h.__webglInit=!0,s.addEventListener("dispose",w));const H=s.source;let K=M.get(H);K===void 0&&(K={},M.set(H,K));const F=k(s);if(F!==h.__cacheKey){K[F]===void 0&&(K[F]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,D=!0),K[F].usedTimes++;const pe=K[h.__cacheKey];pe!==void 0&&(K[h.__cacheKey].usedTimes--,pe.usedTimes===0&&p(s)),h.__cacheKey=F,h.__webglTexture=K[F].texture}return D}function Ve(h,s,D){return Math.floor(Math.floor(h/D)/s)}function z(h,s,D,H){const F=h.updateRanges;if(F.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,s.width,s.height,D,H,s.data);else{F.sort((Q,oe)=>Q.start-oe.start);let pe=0;for(let Q=1;Q<F.length;Q++){const oe=F[pe],be=F[Q],ve=oe.start+oe.count,ie=Ve(be.start,s.width,4),De=Ve(oe.start,s.width,4);be.start<=ve+1&&ie===De&&Ve(be.start+be.count-1,s.width,4)===ie?oe.count=Math.max(oe.count,be.start+be.count-oe.start):(++pe,F[pe]=be)}F.length=pe+1;const ee=e.getParameter(e.UNPACK_ROW_LENGTH),de=e.getParameter(e.UNPACK_SKIP_PIXELS),_e=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,s.width);for(let Q=0,oe=F.length;Q<oe;Q++){const be=F[Q],ve=Math.floor(be.start/4),ie=Math.ceil(be.count/4),De=ve%s.width,A=Math.floor(ve/s.width),q=ie,te=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,De),e.pixelStorei(e.UNPACK_SKIP_ROWS,A),n.texSubImage2D(e.TEXTURE_2D,0,De,A,q,te,D,H,s.data)}h.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ee),e.pixelStorei(e.UNPACK_SKIP_PIXELS,de),e.pixelStorei(e.UNPACK_SKIP_ROWS,_e)}}function re(h,s,D){let H=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(H=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(H=e.TEXTURE_3D);const K=et(h,s),F=s.source;n.bindTexture(H,h.__webglTexture,e.TEXTURE0+D);const pe=i.get(F);if(F.version!==pe.__version||K===!0){n.activeTexture(e.TEXTURE0+D);const ee=ot.getPrimaries(ot.workingColorSpace),de=s.colorSpace===en?null:ot.getPrimaries(s.colorSpace),_e=s.colorSpace===en||ee===de?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Q=P(s.image,!1,r.maxTextureSize);Q=at(s,Q);const oe=a.convert(s.format,s.colorSpace),be=a.convert(s.type);let ve=R(s.internalFormat,oe,be,s.colorSpace,s.isVideoTexture);Ie(H,s);let ie;const De=s.mipmaps,A=s.isVideoTexture!==!0,q=pe.__version===void 0||K===!0,te=F.dataReady,ue=O(s,Q);if(s.isDepthTexture)ve=v(s.format===vn,s.type),q&&(A?n.texStorage2D(e.TEXTURE_2D,1,ve,Q.width,Q.height):n.texImage2D(e.TEXTURE_2D,0,ve,Q.width,Q.height,0,oe,be,null));else if(s.isDataTexture)if(De.length>0){A&&q&&n.texStorage2D(e.TEXTURE_2D,ue,ve,De[0].width,De[0].height);for(let j=0,Y=De.length;j<Y;j++)ie=De[j],A?te&&n.texSubImage2D(e.TEXTURE_2D,j,0,0,ie.width,ie.height,oe,be,ie.data):n.texImage2D(e.TEXTURE_2D,j,ve,ie.width,ie.height,0,oe,be,ie.data);s.generateMipmaps=!1}else A?(q&&n.texStorage2D(e.TEXTURE_2D,ue,ve,Q.width,Q.height),te&&z(s,Q,oe,be)):n.texImage2D(e.TEXTURE_2D,0,ve,Q.width,Q.height,0,oe,be,Q.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){A&&q&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ue,ve,De[0].width,De[0].height,Q.depth);for(let j=0,Y=De.length;j<Y;j++)if(ie=De[j],s.format!==Ut)if(oe!==null)if(A){if(te)if(s.layerUpdates.size>0){const me=_a(ie.width,ie.height,s.format,s.type);for(const Le of s.layerUpdates){const je=ie.data.subarray(Le*me/ie.data.BYTES_PER_ELEMENT,(Le+1)*me/ie.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,Le,ie.width,ie.height,1,oe,je)}s.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,ie.width,ie.height,Q.depth,oe,ie.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,j,ve,ie.width,ie.height,Q.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else A?te&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,ie.width,ie.height,Q.depth,oe,be,ie.data):n.texImage3D(e.TEXTURE_2D_ARRAY,j,ve,ie.width,ie.height,Q.depth,0,oe,be,ie.data)}else{A&&q&&n.texStorage2D(e.TEXTURE_2D,ue,ve,De[0].width,De[0].height);for(let j=0,Y=De.length;j<Y;j++)ie=De[j],s.format!==Ut?oe!==null?A?te&&n.compressedTexSubImage2D(e.TEXTURE_2D,j,0,0,ie.width,ie.height,oe,ie.data):n.compressedTexImage2D(e.TEXTURE_2D,j,ve,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):A?te&&n.texSubImage2D(e.TEXTURE_2D,j,0,0,ie.width,ie.height,oe,be,ie.data):n.texImage2D(e.TEXTURE_2D,j,ve,ie.width,ie.height,0,oe,be,ie.data)}else if(s.isDataArrayTexture)if(A){if(q&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ue,ve,Q.width,Q.height,Q.depth),te)if(s.layerUpdates.size>0){const j=_a(Q.width,Q.height,s.format,s.type);for(const Y of s.layerUpdates){const me=Q.data.subarray(Y*j/Q.data.BYTES_PER_ELEMENT,(Y+1)*j/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Y,Q.width,Q.height,1,oe,be,me)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,oe,be,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,ve,Q.width,Q.height,Q.depth,0,oe,be,Q.data);else if(s.isData3DTexture)A?(q&&n.texStorage3D(e.TEXTURE_3D,ue,ve,Q.width,Q.height,Q.depth),te&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,oe,be,Q.data)):n.texImage3D(e.TEXTURE_3D,0,ve,Q.width,Q.height,Q.depth,0,oe,be,Q.data);else if(s.isFramebufferTexture){if(q)if(A)n.texStorage2D(e.TEXTURE_2D,ue,ve,Q.width,Q.height);else{let j=Q.width,Y=Q.height;for(let me=0;me<ue;me++)n.texImage2D(e.TEXTURE_2D,me,ve,j,Y,0,oe,be,null),j>>=1,Y>>=1}}else if(De.length>0){if(A&&q){const j=Qe(De[0]);n.texStorage2D(e.TEXTURE_2D,ue,ve,j.width,j.height)}for(let j=0,Y=De.length;j<Y;j++)ie=De[j],A?te&&n.texSubImage2D(e.TEXTURE_2D,j,0,0,oe,be,ie):n.texImage2D(e.TEXTURE_2D,j,ve,oe,be,ie);s.generateMipmaps=!1}else if(A){if(q){const j=Qe(Q);n.texStorage2D(e.TEXTURE_2D,ue,ve,j.width,j.height)}te&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,be,Q)}else n.texImage2D(e.TEXTURE_2D,0,ve,oe,be,Q);d(s)&&o(H),pe.__version=F.version,s.onUpdate&&s.onUpdate(s)}h.__version=s.version}function $(h,s,D){if(s.image.length!==6)return;const H=et(h,s),K=s.source;n.bindTexture(e.TEXTURE_CUBE_MAP,h.__webglTexture,e.TEXTURE0+D);const F=i.get(K);if(K.version!==F.__version||H===!0){n.activeTexture(e.TEXTURE0+D);const pe=ot.getPrimaries(ot.workingColorSpace),ee=s.colorSpace===en?null:ot.getPrimaries(s.colorSpace),de=s.colorSpace===en||pe===ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const _e=s.isCompressedTexture||s.image[0].isCompressedTexture,Q=s.image[0]&&s.image[0].isDataTexture,oe=[];for(let Y=0;Y<6;Y++)!_e&&!Q?oe[Y]=P(s.image[Y],!0,r.maxCubemapSize):oe[Y]=Q?s.image[Y].image:s.image[Y],oe[Y]=at(s,oe[Y]);const be=oe[0],ve=a.convert(s.format,s.colorSpace),ie=a.convert(s.type),De=R(s.internalFormat,ve,ie,s.colorSpace),A=s.isVideoTexture!==!0,q=F.__version===void 0||H===!0,te=K.dataReady;let ue=O(s,be);Ie(e.TEXTURE_CUBE_MAP,s);let j;if(_e){A&&q&&n.texStorage2D(e.TEXTURE_CUBE_MAP,ue,De,be.width,be.height);for(let Y=0;Y<6;Y++){j=oe[Y].mipmaps;for(let me=0;me<j.length;me++){const Le=j[me];s.format!==Ut?ve!==null?A?te&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me,0,0,Le.width,Le.height,ve,Le.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me,De,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?te&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me,0,0,Le.width,Le.height,ve,ie,Le.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me,De,Le.width,Le.height,0,ve,ie,Le.data)}}}else{if(j=s.mipmaps,A&&q){j.length>0&&ue++;const Y=Qe(oe[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ue,De,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(Q){A?te&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,oe[Y].width,oe[Y].height,ve,ie,oe[Y].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,De,oe[Y].width,oe[Y].height,0,ve,ie,oe[Y].data);for(let me=0;me<j.length;me++){const je=j[me].image[Y].image;A?te&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me+1,0,0,je.width,je.height,ve,ie,je.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me+1,De,je.width,je.height,0,ve,ie,je.data)}}else{A?te&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ve,ie,oe[Y]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,De,ve,ie,oe[Y]);for(let me=0;me<j.length;me++){const Le=j[me];A?te&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me+1,0,0,ve,ie,Le.image[Y]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me+1,De,ve,ie,Le.image[Y])}}}d(s)&&o(e.TEXTURE_CUBE_MAP),F.__version=K.version,s.onUpdate&&s.onUpdate(s)}h.__version=s.version}function Se(h,s,D,H,K,F){const pe=a.convert(D.format,D.colorSpace),ee=a.convert(D.type),de=R(D.internalFormat,pe,ee,D.colorSpace),_e=i.get(s),Q=i.get(D);if(Q.__renderTarget=s,!_e.__hasExternalTextures){const oe=Math.max(1,s.width>>F),be=Math.max(1,s.height>>F);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?n.texImage3D(K,F,de,oe,be,s.depth,0,pe,ee,null):n.texImage2D(K,F,de,oe,be,0,pe,ee,null)}n.bindFramebuffer(e.FRAMEBUFFER,h),ce(s)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,H,K,Q.__webglTexture,0,We(s)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,H,K,Q.__webglTexture,F),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(h,s,D){if(e.bindRenderbuffer(e.RENDERBUFFER,h),s.depthBuffer){const H=s.depthTexture,K=H&&H.isDepthTexture?H.type:null,F=v(s.stencilBuffer,K),pe=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=We(s);ce(s)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ee,F,s.width,s.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,F,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,F,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,h)}else{const H=s.textures;for(let K=0;K<H.length;K++){const F=H[K],pe=a.convert(F.format,F.colorSpace),ee=a.convert(F.type),de=R(F.internalFormat,pe,ee,F.colorSpace),_e=We(s);D&&ce(s)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e,de,s.width,s.height):ce(s)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e,de,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,de,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ae(h,s){if(s&&s.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,h),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const H=i.get(s.depthTexture);H.__renderTarget=s,(!H.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),Z(s.depthTexture,0);const K=H.__webglTexture,F=We(s);if(s.depthTexture.format===bi)ce(s)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0,F):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0);else if(s.depthTexture.format===vn)ce(s)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0,F):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function tt(h){const s=i.get(h),D=h.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==h.depthTexture){const H=h.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),H){const K=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,H.removeEventListener("dispose",K)};H.addEventListener("dispose",K),s.__depthDisposeCallback=K}s.__boundDepthTexture=H}if(h.depthTexture&&!s.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");const H=h.texture.mipmaps;H&&H.length>0?Ae(s.__webglFramebuffer[0],h):Ae(s.__webglFramebuffer,h)}else if(D){s.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(n.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[H]),s.__webglDepthbuffer[H]===void 0)s.__webglDepthbuffer[H]=e.createRenderbuffer(),Ee(s.__webglDepthbuffer[H],h,!1);else{const K=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,F=s.__webglDepthbuffer[H];e.bindRenderbuffer(e.RENDERBUFFER,F),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,F)}}else{const H=h.texture.mipmaps;if(H&&H.length>0?n.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),Ee(s.__webglDepthbuffer,h,!1);else{const K=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,F=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,F),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,F)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(h,s,D){const H=i.get(h);s!==void 0&&Se(H.__webglFramebuffer,h,h.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),D!==void 0&&tt(h)}function E(h){const s=h.texture,D=i.get(h),H=i.get(s);h.addEventListener("dispose",L);const K=h.textures,F=h.isWebGLCubeRenderTarget===!0,pe=K.length>1;if(pe||(H.__webglTexture===void 0&&(H.__webglTexture=e.createTexture()),H.__version=s.version,f.memory.textures++),F){D.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(s.mipmaps&&s.mipmaps.length>0){D.__webglFramebuffer[ee]=[];for(let de=0;de<s.mipmaps.length;de++)D.__webglFramebuffer[ee][de]=e.createFramebuffer()}else D.__webglFramebuffer[ee]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){D.__webglFramebuffer=[];for(let ee=0;ee<s.mipmaps.length;ee++)D.__webglFramebuffer[ee]=e.createFramebuffer()}else D.__webglFramebuffer=e.createFramebuffer();if(pe)for(let ee=0,de=K.length;ee<de;ee++){const _e=i.get(K[ee]);_e.__webglTexture===void 0&&(_e.__webglTexture=e.createTexture(),f.memory.textures++)}if(h.samples>0&&ce(h)===!1){D.__webglMultisampledFramebuffer=e.createFramebuffer(),D.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let ee=0;ee<K.length;ee++){const de=K[ee];D.__webglColorRenderbuffer[ee]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,D.__webglColorRenderbuffer[ee]);const _e=a.convert(de.format,de.colorSpace),Q=a.convert(de.type),oe=R(de.internalFormat,_e,Q,de.colorSpace,h.isXRRenderTarget===!0),be=We(h);e.renderbufferStorageMultisample(e.RENDERBUFFER,be,oe,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.RENDERBUFFER,D.__webglColorRenderbuffer[ee])}e.bindRenderbuffer(e.RENDERBUFFER,null),h.depthBuffer&&(D.__webglDepthRenderbuffer=e.createRenderbuffer(),Ee(D.__webglDepthRenderbuffer,h,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(F){n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture),Ie(e.TEXTURE_CUBE_MAP,s);for(let ee=0;ee<6;ee++)if(s.mipmaps&&s.mipmaps.length>0)for(let de=0;de<s.mipmaps.length;de++)Se(D.__webglFramebuffer[ee][de],h,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,de);else Se(D.__webglFramebuffer[ee],h,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);d(s)&&o(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(pe){for(let ee=0,de=K.length;ee<de;ee++){const _e=K[ee],Q=i.get(_e);let oe=e.TEXTURE_2D;(h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(oe=h.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(oe,Q.__webglTexture),Ie(oe,_e),Se(D.__webglFramebuffer,h,_e,e.COLOR_ATTACHMENT0+ee,oe,0),d(_e)&&o(oe)}n.unbindTexture()}else{let ee=e.TEXTURE_2D;if((h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(ee=h.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ee,H.__webglTexture),Ie(ee,s),s.mipmaps&&s.mipmaps.length>0)for(let de=0;de<s.mipmaps.length;de++)Se(D.__webglFramebuffer[de],h,s,e.COLOR_ATTACHMENT0,ee,de);else Se(D.__webglFramebuffer,h,s,e.COLOR_ATTACHMENT0,ee,0);d(s)&&o(ee),n.unbindTexture()}h.depthBuffer&&tt(h)}function ze(h){const s=h.textures;for(let D=0,H=s.length;D<H;D++){const K=s[D];if(d(K)){const F=y(h),pe=i.get(K).__webglTexture;n.bindTexture(F,pe),o(F),n.unbindTexture()}}}const Te=[],Be=[];function Me(h){if(h.samples>0){if(ce(h)===!1){const s=h.textures,D=h.width,H=h.height;let K=e.COLOR_BUFFER_BIT;const F=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=i.get(h),ee=s.length>1;if(ee)for(let _e=0;_e<s.length;_e++)n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);const de=h.texture.mipmaps;de&&de.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let _e=0;_e<s.length;_e++){if(h.resolveDepthBuffer&&(h.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),h.stencilBuffer&&h.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),ee){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[_e]);const Q=i.get(s[_e]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Q,0)}e.blitFramebuffer(0,0,D,H,0,0,D,H,K,e.NEAREST),x===!0&&(Te.length=0,Be.length=0,Te.push(e.COLOR_ATTACHMENT0+_e),h.depthBuffer&&h.resolveDepthBuffer===!1&&(Te.push(F),Be.push(F),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Be)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ee)for(let _e=0;_e<s.length;_e++){n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,pe.__webglColorRenderbuffer[_e]);const Q=i.get(s[_e]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,Q,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(h.depthBuffer&&h.resolveDepthBuffer===!1&&x){const s=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function We(h){return Math.min(r.maxSamples,h.samples)}function ce(h){const s=i.get(h);return h.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function Ue(h){const s=f.render.frame;g.get(h)!==s&&(g.set(h,s),h.update())}function at(h,s){const D=h.colorSpace,H=h.format,K=h.type;return h.isCompressedTexture===!0||h.isVideoTexture===!0||D!==zn&&D!==en&&(ot.getTransfer(D)===Ze?(H!==Ut||K!==Vt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),s}function Qe(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement?(m.width=h.naturalWidth||h.width,m.height=h.naturalHeight||h.height):typeof VideoFrame<"u"&&h instanceof VideoFrame?(m.width=h.displayWidth,m.height=h.displayHeight):(m.width=h.width,m.height=h.height),m}this.allocateTextureUnit=W,this.resetTextureUnits=V,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=ne,this.setTextureCube=G,this.rebindTextures=Oe,this.setupRenderTarget=E,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ce}function Ud(e,t){function n(i,r=en){let a;const f=ot.getTransfer(r);if(i===Vt)return e.UNSIGNED_BYTE;if(i===nr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ir)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ao)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ro)return e.BYTE;if(i===bo)return e.SHORT;if(i===Hn)return e.UNSIGNED_SHORT;if(i===rr)return e.INT;if(i===gn)return e.UNSIGNED_INT;if(i===qt)return e.FLOAT;if(i===$t)return e.HALF_FLOAT;if(i===Co)return e.ALPHA;if(i===Po)return e.RGB;if(i===Ut)return e.RGBA;if(i===bi)return e.DEPTH_COMPONENT;if(i===vn)return e.DEPTH_STENCIL;if(i===wo)return e.RED;if(i===or)return e.RED_INTEGER;if(i===Do)return e.RG;if(i===sr)return e.RG_INTEGER;if(i===lr)return e.RGBA_INTEGER;if(i===Zn||i===$n||i===Qn||i===Jn)if(f===Ze)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Zn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$n)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Zn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$n)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qn)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jn)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hi||i===Vi||i===zi||i===ki)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Hi)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vi)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zi)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ki)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wi||i===Xi||i===Yi)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Wi||i===Xi)return f===Ze?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Yi)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ki||i===qi||i===ji||i===Zi||i===$i||i===Qi||i===Ji||i===ea||i===ta||i===na||i===ia||i===aa||i===ra||i===oa)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ki)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qi)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ji)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zi)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$i)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qi)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ji)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ea)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ta)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===na)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ia)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===aa)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ra)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oa)return f===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ei||i===sa||i===la)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===ei)return f===Ze?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sa)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===la)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yo||i===ca||i===fa||i===da)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===ei)return a.COMPRESSED_RED_RGTC1_EXT;if(i===ca)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fa)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===da)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ln?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}class Ur extends hr{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}}const Ld=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Id=`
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

}`;class Nd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new Ur(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Et({vertexShader:Ld,fragmentShader:Id,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Lt(new ar(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Od extends Kr{constructor(t,n){super();const i=this;let r=null,a=1,f=null,l="local-floor",x=1,m=null,g=null,_=null,M=null,S=null,U=null;const P=new Nd,d={},o=n.getContextAttributes();let y=null,R=null;const v=[],O=[],w=new Ye;let L=null;const B=new On;B.viewport=new lt;const p=new On;p.viewport=new lt;const u=[B,p],T=new qr;let V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let re=v[z];return re===void 0&&(re=new qn,v[z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(z){let re=v[z];return re===void 0&&(re=new qn,v[z]=re),re.getGripSpace()},this.getHand=function(z){let re=v[z];return re===void 0&&(re=new qn,v[z]=re),re.getHandSpace()};function k(z){const re=O.indexOf(z.inputSource);if(re===-1)return;const $=v[re];$!==void 0&&($.update(z.inputSource,z.frame,m||f),$.dispatchEvent({type:z.type,data:z.inputSource}))}function Z(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",X);for(let z=0;z<v.length;z++){const re=O[z];re!==null&&(O[z]=null,v[z].disconnect(re))}V=null,W=null,P.reset();for(const z in d)delete d[z];t.setRenderTarget(y),S=null,M=null,_=null,r=null,R=null,Ve.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){l=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(z){m=z},this.getBaseLayer=function(){return M!==null?M:S},this.getBinding=function(){return _},this.getFrame=function(){return U},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",X),o.xrCompatible!==!0&&await n.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(w),typeof XRWebGLBinding<"u"&&(_=new XRWebGLBinding(r,n)),_!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,Se=null,Ee=null;o.depth&&(Ee=o.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,$=o.stencil?vn:bi,Se=o.stencil?ln:gn);const Ae={colorFormat:n.RGBA8,depthFormat:Ee,scaleFactor:a};M=_.createProjectionLayer(Ae),r.updateRenderState({layers:[M]}),t.setPixelRatio(1),t.setSize(M.textureWidth,M.textureHeight,!1),R=new Gt(M.textureWidth,M.textureHeight,{format:Ut,type:Vt,depthTexture:new Ci(M.textureWidth,M.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:o.stencil,colorSpace:t.outputColorSpace,samples:o.antialias?4:0,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}else{const $={antialias:o.antialias,alpha:!0,depth:o.depth,stencil:o.stencil,framebufferScaleFactor:a};S=new XRWebGLLayer(r,n,$),r.updateRenderState({baseLayer:S}),t.setPixelRatio(1),t.setSize(S.framebufferWidth,S.framebufferHeight,!1),R=new Gt(S.framebufferWidth,S.framebufferHeight,{format:Ut,type:Vt,colorSpace:t.outputColorSpace,stencilBuffer:o.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(x),m=null,f=await r.requestReferenceSpace(l),Ve.setContext(r),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return P.getDepthTexture()};function X(z){for(let re=0;re<z.removed.length;re++){const $=z.removed[re],Se=O.indexOf($);Se>=0&&(O[Se]=null,v[Se].disconnect($))}for(let re=0;re<z.added.length;re++){const $=z.added[re];let Se=O.indexOf($);if(Se===-1){for(let Ae=0;Ae<v.length;Ae++)if(Ae>=O.length){O.push($),Se=Ae;break}else if(O[Ae]===null){O[Ae]=$,Se=Ae;break}if(Se===-1)break}const Ee=v[Se];Ee&&Ee.connect($)}}const ne=new Ce,G=new Ce;function se(z,re,$){ne.setFromMatrixPosition(re.matrixWorld),G.setFromMatrixPosition($.matrixWorld);const Se=ne.distanceTo(G),Ee=re.projectionMatrix.elements,Ae=$.projectionMatrix.elements,tt=Ee[14]/(Ee[10]-1),Oe=Ee[14]/(Ee[10]+1),E=(Ee[9]+1)/Ee[5],ze=(Ee[9]-1)/Ee[5],Te=(Ee[8]-1)/Ee[0],Be=(Ae[8]+1)/Ae[0],Me=tt*Te,We=tt*Be,ce=Se/(-Te+Be),Ue=ce*-Te;if(re.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Ue),z.translateZ(ce),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Ee[10]===-1)z.projectionMatrix.copy(re.projectionMatrix),z.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const at=tt+ce,Qe=Oe+ce,h=Me-Ue,s=We+(Se-Ue),D=E*Oe/Qe*at,H=ze*Oe/Qe*at;z.projectionMatrix.makePerspective(h,s,D,H,at,Qe),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function ge(z,re){re===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(re.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let re=z.near,$=z.far;P.texture!==null&&(P.depthNear>0&&(re=P.depthNear),P.depthFar>0&&($=P.depthFar)),T.near=p.near=B.near=re,T.far=p.far=B.far=$,(V!==T.near||W!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),V=T.near,W=T.far),T.layers.mask=z.layers.mask|6,B.layers.mask=T.layers.mask&3,p.layers.mask=T.layers.mask&5;const Se=z.parent,Ee=T.cameras;ge(T,Se);for(let Ae=0;Ae<Ee.length;Ae++)ge(Ee[Ae],Se);Ee.length===2?se(T,B,p):T.projectionMatrix.copy(B.projectionMatrix),we(z,T,Se)};function we(z,re,$){$===null?z.matrix.copy(re.matrixWorld):(z.matrix.copy($.matrixWorld),z.matrix.invert(),z.matrix.multiply(re.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(re.projectionMatrix),z.projectionMatrixInverse.copy(re.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=jr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(M===null&&S===null))return x},this.setFoveation=function(z){x=z,M!==null&&(M.fixedFoveation=z),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=z)},this.hasDepthSensing=function(){return P.texture!==null},this.getDepthSensingMesh=function(){return P.getMesh(T)},this.getCameraTexture=function(z){return d[z]};let Ie=null;function et(z,re){if(g=re.getViewerPose(m||f),U=re,g!==null){const $=g.views;S!==null&&(t.setRenderTargetFramebuffer(R,S.framebuffer),t.setRenderTarget(R));let Se=!1;$.length!==T.cameras.length&&(T.cameras.length=0,Se=!0);for(let Oe=0;Oe<$.length;Oe++){const E=$[Oe];let ze=null;if(S!==null)ze=S.getViewport(E);else{const Be=_.getViewSubImage(M,E);ze=Be.viewport,Oe===0&&(t.setRenderTargetTextures(R,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(R))}let Te=u[Oe];Te===void 0&&(Te=new On,Te.layers.enable(Oe),Te.viewport=new lt,u[Oe]=Te),Te.matrix.fromArray(E.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(E.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(ze.x,ze.y,ze.width,ze.height),Oe===0&&(T.matrix.copy(Te.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Se===!0&&T.cameras.push(Te)}const Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){const Oe=_.getDepthInformation($[0]);Oe&&Oe.isValid&&Oe.texture&&P.init(Oe,r.renderState)}if(Ee&&Ee.includes("camera-access")&&(t.state.unbindTexture(),_))for(let Oe=0;Oe<$.length;Oe++){const E=$[Oe].camera;if(E){let ze=d[E];ze||(ze=new Ur,d[E]=ze);const Te=_.getCameraImage(E);ze.sourceTexture=Te}}}for(let $=0;$<v.length;$++){const Se=O[$],Ee=v[$];Se!==null&&Ee!==void 0&&Ee.update(Se,re,m||f)}Ie&&Ie(z,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),U=null}const Ve=new Cr;Ve.setAnimationLoop(et),this.setAnimationLoop=function(z){Ie=z},this.dispose=function(){}}}const Xt=new pr,Fd=new It;function Bd(e,t){function n(d,o){d.matrixAutoUpdate===!0&&d.updateMatrix(),o.value.copy(d.matrix)}function i(d,o){o.color.getRGB(d.fogColor.value,dr(e)),o.isFog?(d.fogNear.value=o.near,d.fogFar.value=o.far):o.isFogExp2&&(d.fogDensity.value=o.density)}function r(d,o,y,R,v){o.isMeshBasicMaterial||o.isMeshLambertMaterial?a(d,o):o.isMeshToonMaterial?(a(d,o),_(d,o)):o.isMeshPhongMaterial?(a(d,o),g(d,o)):o.isMeshStandardMaterial?(a(d,o),M(d,o),o.isMeshPhysicalMaterial&&S(d,o,v)):o.isMeshMatcapMaterial?(a(d,o),U(d,o)):o.isMeshDepthMaterial?a(d,o):o.isMeshDistanceMaterial?(a(d,o),P(d,o)):o.isMeshNormalMaterial?a(d,o):o.isLineBasicMaterial?(f(d,o),o.isLineDashedMaterial&&l(d,o)):o.isPointsMaterial?x(d,o,y,R):o.isSpriteMaterial?m(d,o):o.isShadowMaterial?(d.color.value.copy(o.color),d.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function a(d,o){d.opacity.value=o.opacity,o.color&&d.diffuse.value.copy(o.color),o.emissive&&d.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(d.map.value=o.map,n(o.map,d.mapTransform)),o.alphaMap&&(d.alphaMap.value=o.alphaMap,n(o.alphaMap,d.alphaMapTransform)),o.bumpMap&&(d.bumpMap.value=o.bumpMap,n(o.bumpMap,d.bumpMapTransform),d.bumpScale.value=o.bumpScale,o.side===Rt&&(d.bumpScale.value*=-1)),o.normalMap&&(d.normalMap.value=o.normalMap,n(o.normalMap,d.normalMapTransform),d.normalScale.value.copy(o.normalScale),o.side===Rt&&d.normalScale.value.negate()),o.displacementMap&&(d.displacementMap.value=o.displacementMap,n(o.displacementMap,d.displacementMapTransform),d.displacementScale.value=o.displacementScale,d.displacementBias.value=o.displacementBias),o.emissiveMap&&(d.emissiveMap.value=o.emissiveMap,n(o.emissiveMap,d.emissiveMapTransform)),o.specularMap&&(d.specularMap.value=o.specularMap,n(o.specularMap,d.specularMapTransform)),o.alphaTest>0&&(d.alphaTest.value=o.alphaTest);const y=t.get(o),R=y.envMap,v=y.envMapRotation;R&&(d.envMap.value=R,Xt.copy(v),Xt.x*=-1,Xt.y*=-1,Xt.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Xt.y*=-1,Xt.z*=-1),d.envMapRotation.value.setFromMatrix4(Fd.makeRotationFromEuler(Xt)),d.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=o.reflectivity,d.ior.value=o.ior,d.refractionRatio.value=o.refractionRatio),o.lightMap&&(d.lightMap.value=o.lightMap,d.lightMapIntensity.value=o.lightMapIntensity,n(o.lightMap,d.lightMapTransform)),o.aoMap&&(d.aoMap.value=o.aoMap,d.aoMapIntensity.value=o.aoMapIntensity,n(o.aoMap,d.aoMapTransform))}function f(d,o){d.diffuse.value.copy(o.color),d.opacity.value=o.opacity,o.map&&(d.map.value=o.map,n(o.map,d.mapTransform))}function l(d,o){d.dashSize.value=o.dashSize,d.totalSize.value=o.dashSize+o.gapSize,d.scale.value=o.scale}function x(d,o,y,R){d.diffuse.value.copy(o.color),d.opacity.value=o.opacity,d.size.value=o.size*y,d.scale.value=R*.5,o.map&&(d.map.value=o.map,n(o.map,d.uvTransform)),o.alphaMap&&(d.alphaMap.value=o.alphaMap,n(o.alphaMap,d.alphaMapTransform)),o.alphaTest>0&&(d.alphaTest.value=o.alphaTest)}function m(d,o){d.diffuse.value.copy(o.color),d.opacity.value=o.opacity,d.rotation.value=o.rotation,o.map&&(d.map.value=o.map,n(o.map,d.mapTransform)),o.alphaMap&&(d.alphaMap.value=o.alphaMap,n(o.alphaMap,d.alphaMapTransform)),o.alphaTest>0&&(d.alphaTest.value=o.alphaTest)}function g(d,o){d.specular.value.copy(o.specular),d.shininess.value=Math.max(o.shininess,1e-4)}function _(d,o){o.gradientMap&&(d.gradientMap.value=o.gradientMap)}function M(d,o){d.metalness.value=o.metalness,o.metalnessMap&&(d.metalnessMap.value=o.metalnessMap,n(o.metalnessMap,d.metalnessMapTransform)),d.roughness.value=o.roughness,o.roughnessMap&&(d.roughnessMap.value=o.roughnessMap,n(o.roughnessMap,d.roughnessMapTransform)),o.envMap&&(d.envMapIntensity.value=o.envMapIntensity)}function S(d,o,y){d.ior.value=o.ior,o.sheen>0&&(d.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),d.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(d.sheenColorMap.value=o.sheenColorMap,n(o.sheenColorMap,d.sheenColorMapTransform)),o.sheenRoughnessMap&&(d.sheenRoughnessMap.value=o.sheenRoughnessMap,n(o.sheenRoughnessMap,d.sheenRoughnessMapTransform))),o.clearcoat>0&&(d.clearcoat.value=o.clearcoat,d.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(d.clearcoatMap.value=o.clearcoatMap,n(o.clearcoatMap,d.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,n(o.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(d.clearcoatNormalMap.value=o.clearcoatNormalMap,n(o.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===Rt&&d.clearcoatNormalScale.value.negate())),o.dispersion>0&&(d.dispersion.value=o.dispersion),o.iridescence>0&&(d.iridescence.value=o.iridescence,d.iridescenceIOR.value=o.iridescenceIOR,d.iridescenceThicknessMinimum.value=o.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=o.iridescenceThicknessRange[1],o.iridescenceMap&&(d.iridescenceMap.value=o.iridescenceMap,n(o.iridescenceMap,d.iridescenceMapTransform)),o.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=o.iridescenceThicknessMap,n(o.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),o.transmission>0&&(d.transmission.value=o.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),o.transmissionMap&&(d.transmissionMap.value=o.transmissionMap,n(o.transmissionMap,d.transmissionMapTransform)),d.thickness.value=o.thickness,o.thicknessMap&&(d.thicknessMap.value=o.thicknessMap,n(o.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=o.attenuationDistance,d.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(d.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(d.anisotropyMap.value=o.anisotropyMap,n(o.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=o.specularIntensity,d.specularColor.value.copy(o.specularColor),o.specularColorMap&&(d.specularColorMap.value=o.specularColorMap,n(o.specularColorMap,d.specularColorMapTransform)),o.specularIntensityMap&&(d.specularIntensityMap.value=o.specularIntensityMap,n(o.specularIntensityMap,d.specularIntensityMapTransform))}function U(d,o){o.matcap&&(d.matcap.value=o.matcap)}function P(d,o){const y=t.get(o).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Gd(e,t,n,i){let r={},a={},f=[];const l=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function x(y,R){const v=R.program;i.uniformBlockBinding(y,v)}function m(y,R){let v=r[y.id];v===void 0&&(U(y),v=g(y),r[y.id]=v,y.addEventListener("dispose",d));const O=R.program;i.updateUBOMapping(y,O);const w=t.render.frame;a[y.id]!==w&&(M(y),a[y.id]=w)}function g(y){const R=_();y.__bindingPointIndex=R;const v=e.createBuffer(),O=y.__size,w=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,O,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,R,v),v}function _(){for(let y=0;y<l;y++)if(f.indexOf(y)===-1)return f.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function M(y){const R=r[y.id],v=y.uniforms,O=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,R);for(let w=0,L=v.length;w<L;w++){const B=Array.isArray(v[w])?v[w]:[v[w]];for(let p=0,u=B.length;p<u;p++){const T=B[p];if(S(T,w,p,O)===!0){const V=T.__offset,W=Array.isArray(T.value)?T.value:[T.value];let k=0;for(let Z=0;Z<W.length;Z++){const X=W[Z],ne=P(X);typeof X=="number"||typeof X=="boolean"?(T.__data[0]=X,e.bufferSubData(e.UNIFORM_BUFFER,V+k,T.__data)):X.isMatrix3?(T.__data[0]=X.elements[0],T.__data[1]=X.elements[1],T.__data[2]=X.elements[2],T.__data[3]=0,T.__data[4]=X.elements[3],T.__data[5]=X.elements[4],T.__data[6]=X.elements[5],T.__data[7]=0,T.__data[8]=X.elements[6],T.__data[9]=X.elements[7],T.__data[10]=X.elements[8],T.__data[11]=0):(X.toArray(T.__data,k),k+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,V,T.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function S(y,R,v,O){const w=y.value,L=R+"_"+v;if(O[L]===void 0)return typeof w=="number"||typeof w=="boolean"?O[L]=w:O[L]=w.clone(),!0;{const B=O[L];if(typeof w=="number"||typeof w=="boolean"){if(B!==w)return O[L]=w,!0}else if(B.equals(w)===!1)return B.copy(w),!0}return!1}function U(y){const R=y.uniforms;let v=0;const O=16;for(let L=0,B=R.length;L<B;L++){const p=Array.isArray(R[L])?R[L]:[R[L]];for(let u=0,T=p.length;u<T;u++){const V=p[u],W=Array.isArray(V.value)?V.value:[V.value];for(let k=0,Z=W.length;k<Z;k++){const X=W[k],ne=P(X),G=v%O,se=G%ne.boundary,ge=G+se;v+=se,ge!==0&&O-ge<ne.storage&&(v+=O-ge),V.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=ne.storage}}}const w=v%O;return w>0&&(v+=O-w),y.__size=v,y.__cache={},this}function P(y){const R={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(R.boundary=4,R.storage=4):y.isVector2?(R.boundary=8,R.storage=8):y.isVector3||y.isColor?(R.boundary=16,R.storage=12):y.isVector4?(R.boundary=16,R.storage=16):y.isMatrix3?(R.boundary=48,R.storage=48):y.isMatrix4?(R.boundary=64,R.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),R}function d(y){const R=y.target;R.removeEventListener("dispose",d);const v=f.indexOf(R.__bindingPointIndex);f.splice(v,1),e.deleteBuffer(r[R.id]),delete r[R.id],delete a[R.id]}function o(){for(const y in r)e.deleteBuffer(r[y]);f=[],r={},a={}}return{bind:x,update:m,dispose:o}}class pu{constructor(t={}){const{canvas:n=kr(),context:i=null,depth:r=!0,stencil:a=!1,alpha:f=!1,antialias:l=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:M=!1}=t;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=f;const U=new Uint32Array(4),P=new Int32Array(4);let d=null,o=null;const y=[],R=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ht,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let O=!1;this._outputColorSpace=Wr;let w=0,L=0,B=null,p=-1,u=null;const T=new lt,V=new lt;let W=null;const k=new $e(0);let Z=0,X=n.width,ne=n.height,G=1,se=null,ge=null;const we=new lt(0,0,X,ne),Ie=new lt(0,0,X,ne);let et=!1;const Ve=new Qa;let z=!1,re=!1;const $=new It,Se=new Ce,Ee=new lt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function Oe(){return B===null?G:1}let E=i;function ze(c,b){return n.getContext(c,b)}try{const c={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:x,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Xr}`),n.addEventListener("webglcontextlost",te,!1),n.addEventListener("webglcontextrestored",ue,!1),n.addEventListener("webglcontextcreationerror",j,!1),E===null){const b="webgl2";if(E=ze(b,c),E===null)throw ze(b)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(c){throw console.error("THREE.WebGLRenderer: "+c.message),c}let Te,Be,Me,We,ce,Ue,at,Qe,h,s,D,H,K,F,pe,ee,de,_e,Q,oe,be,ve,ie,De;function A(){Te=new jc(E),Te.init(),ve=new Ud(E,Te),Be=new zc(E,Te,t,ve),Me=new Dd(E,Te),Be.reversedDepthBuffer&&M&&Me.buffers.depth.setReversed(!0),We=new Qc(E),ce=new vd,Ue=new yd(E,Te,Me,ce,Be,ve,We),at=new Wc(v),Qe=new qc(v),h=new as(E),ie=new Hc(E,h),s=new Zc(E,h,We,ie),D=new ef(E,s,h,We),Q=new Jc(E,Be,Ue),ee=new kc(ce),H=new _d(v,at,Qe,Te,Be,ie,ee),K=new Bd(v,ce),F=new Sd,pe=new Rd(Te),_e=new Gc(v,at,Qe,Me,D,S,x),de=new Pd(v,D,Be),De=new Gd(E,We,Be,Me),oe=new Vc(E,Te,We),be=new $c(E,Te,We),We.programs=H.programs,v.capabilities=Be,v.extensions=Te,v.properties=ce,v.renderLists=F,v.shadowMap=de,v.state=Me,v.info=We}A();const q=new Od(v,E);this.xr=q,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const c=Te.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){const c=Te.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(c){c!==void 0&&(G=c,this.setSize(X,ne,!1))},this.getSize=function(c){return c.set(X,ne)},this.setSize=function(c,b,I=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=c,ne=b,n.width=Math.floor(c*G),n.height=Math.floor(b*G),I===!0&&(n.style.width=c+"px",n.style.height=b+"px"),this.setViewport(0,0,c,b)},this.getDrawingBufferSize=function(c){return c.set(X*G,ne*G).floor()},this.setDrawingBufferSize=function(c,b,I){X=c,ne=b,G=I,n.width=Math.floor(c*I),n.height=Math.floor(b*I),this.setViewport(0,0,c,b)},this.getCurrentViewport=function(c){return c.copy(T)},this.getViewport=function(c){return c.copy(we)},this.setViewport=function(c,b,I,N){c.isVector4?we.set(c.x,c.y,c.z,c.w):we.set(c,b,I,N),Me.viewport(T.copy(we).multiplyScalar(G).round())},this.getScissor=function(c){return c.copy(Ie)},this.setScissor=function(c,b,I,N){c.isVector4?Ie.set(c.x,c.y,c.z,c.w):Ie.set(c,b,I,N),Me.scissor(V.copy(Ie).multiplyScalar(G).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(c){Me.setScissorTest(et=c)},this.setOpaqueSort=function(c){se=c},this.setTransparentSort=function(c){ge=c},this.getClearColor=function(c){return c.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(c=!0,b=!0,I=!0){let N=0;if(c){let C=!1;if(B!==null){const J=B.texture.format;C=J===lr||J===sr||J===or}if(C){const J=B.texture.type,le=J===Vt||J===gn||J===Hn||J===ln||J===nr||J===ir,he=_e.getClearColor(),fe=_e.getClearAlpha(),Pe=he.r,ye=he.g,xe=he.b;le?(U[0]=Pe,U[1]=ye,U[2]=xe,U[3]=fe,E.clearBufferuiv(E.COLOR,0,U)):(P[0]=Pe,P[1]=ye,P[2]=xe,P[3]=fe,E.clearBufferiv(E.COLOR,0,P))}else N|=E.COLOR_BUFFER_BIT}b&&(N|=E.DEPTH_BUFFER_BIT),I&&(N|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",te,!1),n.removeEventListener("webglcontextrestored",ue,!1),n.removeEventListener("webglcontextcreationerror",j,!1),_e.dispose(),F.dispose(),pe.dispose(),ce.dispose(),at.dispose(),Qe.dispose(),D.dispose(),ie.dispose(),De.dispose(),H.dispose(),q.dispose(),q.removeEventListener("sessionstart",bt),q.removeEventListener("sessionend",Li),zt.stop()};function te(c){c.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const c=We.autoReset,b=de.enabled,I=de.autoUpdate,N=de.needsUpdate,C=de.type;A(),We.autoReset=c,de.enabled=b,de.autoUpdate=I,de.needsUpdate=N,de.type=C}function j(c){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function Y(c){const b=c.target;b.removeEventListener("dispose",Y),me(b)}function me(c){Le(c),ce.remove(c)}function Le(c){const b=ce.get(c).programs;b!==void 0&&(b.forEach(function(I){H.releaseProgram(I)}),c.isShaderMaterial&&H.releaseShaderCache(c))}this.renderBufferDirect=function(c,b,I,N,C,J){b===null&&(b=Ae);const le=C.isMesh&&C.matrixWorld.determinant()<0,he=Fr(c,b,I,N,C);Me.setMaterial(N,le);let fe=I.index,Pe=1;if(N.wireframe===!0){if(fe=s.getWireframeAttribute(I),fe===void 0)return;Pe=2}const ye=I.drawRange,xe=I.attributes.position;let Fe=ye.start*Pe,Xe=(ye.start+ye.count)*Pe;J!==null&&(Fe=Math.max(Fe,J.start*Pe),Xe=Math.min(Xe,(J.start+J.count)*Pe)),fe!==null?(Fe=Math.max(Fe,0),Xe=Math.min(Xe,fe.count)):xe!=null&&(Fe=Math.max(Fe,0),Xe=Math.min(Xe,xe.count));const rt=Xe-Fe;if(rt<0||rt===1/0)return;ie.setup(C,N,he,I,fe);let Je,qe=oe;if(fe!==null&&(Je=h.get(fe),qe=be,qe.setIndex(Je)),C.isMesh)N.wireframe===!0?(Me.setLineWidth(N.wireframeLinewidth*Oe()),qe.setMode(E.LINES)):qe.setMode(E.TRIANGLES);else if(C.isLine){let Re=N.linewidth;Re===void 0&&(Re=1),Me.setLineWidth(Re*Oe()),C.isLineSegments?qe.setMode(E.LINES):C.isLineLoop?qe.setMode(E.LINE_LOOP):qe.setMode(E.LINE_STRIP)}else C.isPoints?qe.setMode(E.POINTS):C.isSprite&&qe.setMode(E.TRIANGLES);if(C.isBatchedMesh)if(C._multiDrawInstances!==null)Nn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),qe.renderMultiDrawInstances(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount,C._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))qe.renderMultiDraw(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount);else{const Re=C._multiDrawStarts,nt=C._multiDrawCounts,Ge=C._multiDrawCount,Mt=fe?h.get(fe).bytesPerElement:1,Qt=ce.get(N).currentProgram.getUniforms();for(let Tt=0;Tt<Ge;Tt++)Qt.setValue(E,"_gl_DrawID",Tt),qe.render(Re[Tt]/Mt,nt[Tt])}else if(C.isInstancedMesh)qe.renderInstances(Fe,rt,C.count);else if(I.isInstancedBufferGeometry){const Re=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,nt=Math.min(I.instanceCount,Re);qe.renderInstances(Fe,rt,nt)}else qe.render(Fe,rt)};function je(c,b,I){c.transparent===!0&&c.side===Ft&&c.forceSinglePass===!1?(c.side=Rt,c.needsUpdate=!0,Tn(c,b,I),c.side=_n,c.needsUpdate=!0,Tn(c,b,I),c.side=Ft):Tn(c,b,I)}this.compile=function(c,b,I=null){I===null&&(I=c),o=pe.get(I),o.init(b),R.push(o),I.traverseVisible(function(C){C.isLight&&C.layers.test(b.layers)&&(o.pushLight(C),C.castShadow&&o.pushShadow(C))}),c!==I&&c.traverseVisible(function(C){C.isLight&&C.layers.test(b.layers)&&(o.pushLight(C),C.castShadow&&o.pushShadow(C))}),o.setupLights();const N=new Set;return c.traverse(function(C){if(!(C.isMesh||C.isPoints||C.isLine||C.isSprite))return;const J=C.material;if(J)if(Array.isArray(J))for(let le=0;le<J.length;le++){const he=J[le];je(he,I,C),N.add(he)}else je(J,I,C),N.add(J)}),o=R.pop(),N},this.compileAsync=function(c,b,I=null){const N=this.compile(c,b,I);return new Promise(C=>{function J(){if(N.forEach(function(le){ce.get(le).currentProgram.isReady()&&N.delete(le)}),N.size===0){C(c);return}setTimeout(J,10)}Te.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let ke=null;function Nt(c){ke&&ke(c)}function bt(){zt.stop()}function Li(){zt.start()}const zt=new Cr;zt.setAnimationLoop(Nt),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(c){ke=c,q.setAnimationLoop(c),c===null?zt.stop():zt.start()},q.addEventListener("sessionstart",bt),q.addEventListener("sessionend",Li),this.render=function(c,b){if(b!==void 0&&b.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),b.parent===null&&b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(b),b=q.getCamera()),c.isScene===!0&&c.onBeforeRender(v,c,b,B),o=pe.get(c,R.length),o.init(b),R.push(o),$.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),Ve.setFromProjectionMatrix($,Gi,b.reversedDepth),re=this.localClippingEnabled,z=ee.init(this.clippingPlanes,re),d=F.get(c,y.length),d.init(),y.push(d),q.enabled===!0&&q.isPresenting===!0){const J=v.xr.getDepthSensingMesh();J!==null&&Yn(J,b,-1/0,v.sortObjects)}Yn(c,b,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(se,ge),tt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,tt&&_e.addToRenderList(d,c),this.info.render.frame++,z===!0&&ee.beginShadows();const I=o.state.shadowsArray;de.render(I,c,b),z===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const N=d.opaque,C=d.transmissive;if(o.setupLights(),b.isArrayCamera){const J=b.cameras;if(C.length>0)for(let le=0,he=J.length;le<he;le++){const fe=J[le];Ni(N,C,c,fe)}tt&&_e.render(c);for(let le=0,he=J.length;le<he;le++){const fe=J[le];Ii(d,c,fe,fe.viewport)}}else C.length>0&&Ni(N,C,c,b),tt&&_e.render(c),Ii(d,c,b);B!==null&&L===0&&(Ue.updateMultisampleRenderTarget(B),Ue.updateRenderTargetMipmap(B)),c.isScene===!0&&c.onAfterRender(v,c,b),ie.resetDefaultState(),p=-1,u=null,R.pop(),R.length>0?(o=R[R.length-1],z===!0&&ee.setGlobalState(v.clippingPlanes,o.state.camera)):o=null,y.pop(),y.length>0?d=y[y.length-1]:d=null};function Yn(c,b,I,N){if(c.visible===!1)return;if(c.layers.test(b.layers)){if(c.isGroup)I=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(b);else if(c.isLight)o.pushLight(c),c.castShadow&&o.pushShadow(c);else if(c.isSprite){if(!c.frustumCulled||Ve.intersectsSprite(c)){N&&Ee.setFromMatrixPosition(c.matrixWorld).applyMatrix4($);const le=D.update(c),he=c.material;he.visible&&d.push(c,le,he,I,Ee.z,null)}}else if((c.isMesh||c.isLine||c.isPoints)&&(!c.frustumCulled||Ve.intersectsObject(c))){const le=D.update(c),he=c.material;if(N&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),Ee.copy(c.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Ee.copy(le.boundingSphere.center)),Ee.applyMatrix4(c.matrixWorld).applyMatrix4($)),Array.isArray(he)){const fe=le.groups;for(let Pe=0,ye=fe.length;Pe<ye;Pe++){const xe=fe[Pe],Fe=he[xe.materialIndex];Fe&&Fe.visible&&d.push(c,le,Fe,I,Ee.z,xe)}}else he.visible&&d.push(c,le,he,I,Ee.z,null)}}const J=c.children;for(let le=0,he=J.length;le<he;le++)Yn(J[le],b,I,N)}function Ii(c,b,I,N){const C=c.opaque,J=c.transmissive,le=c.transparent;o.setupLightsView(I),z===!0&&ee.setGlobalState(v.clippingPlanes,I),N&&Me.viewport(T.copy(N)),C.length>0&&Mn(C,b,I),J.length>0&&Mn(J,b,I),le.length>0&&Mn(le,b,I),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Ni(c,b,I,N){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;o.state.transmissionRenderTarget[N.id]===void 0&&(o.state.transmissionRenderTarget[N.id]=new Gt(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?$t:Vt,minFilter:un,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const J=o.state.transmissionRenderTarget[N.id],le=N.viewport||T;J.setSize(le.z*v.transmissionResolutionScale,le.w*v.transmissionResolutionScale);const he=v.getRenderTarget(),fe=v.getActiveCubeFace(),Pe=v.getActiveMipmapLevel();v.setRenderTarget(J),v.getClearColor(k),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),tt&&_e.render(I);const ye=v.toneMapping;v.toneMapping=Ht;const xe=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),o.setupLightsView(N),z===!0&&ee.setGlobalState(v.clippingPlanes,N),Mn(c,I,N),Ue.updateMultisampleRenderTarget(J),Ue.updateRenderTargetMipmap(J),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Xe=0,rt=b.length;Xe<rt;Xe++){const Je=b[Xe],qe=Je.object,Re=Je.geometry,nt=Je.material,Ge=Je.group;if(nt.side===Ft&&qe.layers.test(N.layers)){const Mt=nt.side;nt.side=Rt,nt.needsUpdate=!0,Oi(qe,I,N,Re,nt,Ge),nt.side=Mt,nt.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ue.updateMultisampleRenderTarget(J),Ue.updateRenderTargetMipmap(J))}v.setRenderTarget(he,fe,Pe),v.setClearColor(k,Z),xe!==void 0&&(N.viewport=xe),v.toneMapping=ye}function Mn(c,b,I){const N=b.isScene===!0?b.overrideMaterial:null;for(let C=0,J=c.length;C<J;C++){const le=c[C],he=le.object,fe=le.geometry,Pe=le.group;let ye=le.material;ye.allowOverride===!0&&N!==null&&(ye=N),he.layers.test(I.layers)&&Oi(he,b,I,fe,ye,Pe)}}function Oi(c,b,I,N,C,J){c.onBeforeRender(v,b,I,N,C,J),c.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),C.onBeforeRender(v,b,I,N,c,J),C.transparent===!0&&C.side===Ft&&C.forceSinglePass===!1?(C.side=Rt,C.needsUpdate=!0,v.renderBufferDirect(I,b,N,C,c,J),C.side=_n,C.needsUpdate=!0,v.renderBufferDirect(I,b,N,C,c,J),C.side=Ft):v.renderBufferDirect(I,b,N,C,c,J),c.onAfterRender(v,b,I,N,C,J)}function Tn(c,b,I){b.isScene!==!0&&(b=Ae);const N=ce.get(c),C=o.state.lights,J=o.state.shadowsArray,le=C.state.version,he=H.getParameters(c,C.state,J,b,I),fe=H.getProgramCacheKey(he);let Pe=N.programs;N.environment=c.isMeshStandardMaterial?b.environment:null,N.fog=b.fog,N.envMap=(c.isMeshStandardMaterial?Qe:at).get(c.envMap||N.environment),N.envMapRotation=N.environment!==null&&c.envMap===null?b.environmentRotation:c.envMapRotation,Pe===void 0&&(c.addEventListener("dispose",Y),Pe=new Map,N.programs=Pe);let ye=Pe.get(fe);if(ye!==void 0){if(N.currentProgram===ye&&N.lightsStateVersion===le)return Bi(c,he),ye}else he.uniforms=H.getUniforms(c),c.onBeforeCompile(he,v),ye=H.acquireProgram(he,fe),Pe.set(fe,ye),N.uniforms=he.uniforms;const xe=N.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(xe.clippingPlanes=ee.uniform),Bi(c,he),N.needsLights=Gr(c),N.lightsStateVersion=le,N.needsLights&&(xe.ambientLightColor.value=C.state.ambient,xe.lightProbe.value=C.state.probe,xe.directionalLights.value=C.state.directional,xe.directionalLightShadows.value=C.state.directionalShadow,xe.spotLights.value=C.state.spot,xe.spotLightShadows.value=C.state.spotShadow,xe.rectAreaLights.value=C.state.rectArea,xe.ltc_1.value=C.state.rectAreaLTC1,xe.ltc_2.value=C.state.rectAreaLTC2,xe.pointLights.value=C.state.point,xe.pointLightShadows.value=C.state.pointShadow,xe.hemisphereLights.value=C.state.hemi,xe.directionalShadowMap.value=C.state.directionalShadowMap,xe.directionalShadowMatrix.value=C.state.directionalShadowMatrix,xe.spotShadowMap.value=C.state.spotShadowMap,xe.spotLightMatrix.value=C.state.spotLightMatrix,xe.spotLightMap.value=C.state.spotLightMap,xe.pointShadowMap.value=C.state.pointShadowMap,xe.pointShadowMatrix.value=C.state.pointShadowMatrix),N.currentProgram=ye,N.uniformsList=null,ye}function Fi(c){if(c.uniformsList===null){const b=c.currentProgram.getUniforms();c.uniformsList=Bn.seqWithValue(b.seq,c.uniforms)}return c.uniformsList}function Bi(c,b){const I=ce.get(c);I.outputColorSpace=b.outputColorSpace,I.batching=b.batching,I.batchingColor=b.batchingColor,I.instancing=b.instancing,I.instancingColor=b.instancingColor,I.instancingMorph=b.instancingMorph,I.skinning=b.skinning,I.morphTargets=b.morphTargets,I.morphNormals=b.morphNormals,I.morphColors=b.morphColors,I.morphTargetsCount=b.morphTargetsCount,I.numClippingPlanes=b.numClippingPlanes,I.numIntersection=b.numClipIntersection,I.vertexAlphas=b.vertexAlphas,I.vertexTangents=b.vertexTangents,I.toneMapping=b.toneMapping}function Fr(c,b,I,N,C){b.isScene!==!0&&(b=Ae),Ue.resetTextureUnits();const J=b.fog,le=N.isMeshStandardMaterial?b.environment:null,he=B===null?v.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:zn,fe=(N.isMeshStandardMaterial?Qe:at).get(N.envMap||le),Pe=N.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,ye=!!I.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),xe=!!I.morphAttributes.position,Fe=!!I.morphAttributes.normal,Xe=!!I.morphAttributes.color;let rt=Ht;N.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(rt=v.toneMapping);const Je=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,qe=Je!==void 0?Je.length:0,Re=ce.get(N),nt=o.state.lights;if(z===!0&&(re===!0||c!==u)){const ht=c===u&&N.id===p;ee.setState(N,c,ht)}let Ge=!1;N.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==nt.state.version||Re.outputColorSpace!==he||C.isBatchedMesh&&Re.batching===!1||!C.isBatchedMesh&&Re.batching===!0||C.isBatchedMesh&&Re.batchingColor===!0&&C.colorTexture===null||C.isBatchedMesh&&Re.batchingColor===!1&&C.colorTexture!==null||C.isInstancedMesh&&Re.instancing===!1||!C.isInstancedMesh&&Re.instancing===!0||C.isSkinnedMesh&&Re.skinning===!1||!C.isSkinnedMesh&&Re.skinning===!0||C.isInstancedMesh&&Re.instancingColor===!0&&C.instanceColor===null||C.isInstancedMesh&&Re.instancingColor===!1&&C.instanceColor!==null||C.isInstancedMesh&&Re.instancingMorph===!0&&C.morphTexture===null||C.isInstancedMesh&&Re.instancingMorph===!1&&C.morphTexture!==null||Re.envMap!==fe||N.fog===!0&&Re.fog!==J||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ee.numPlanes||Re.numIntersection!==ee.numIntersection)||Re.vertexAlphas!==Pe||Re.vertexTangents!==ye||Re.morphTargets!==xe||Re.morphNormals!==Fe||Re.morphColors!==Xe||Re.toneMapping!==rt||Re.morphTargetsCount!==qe)&&(Ge=!0):(Ge=!0,Re.__version=N.version);let Mt=Re.currentProgram;Ge===!0&&(Mt=Tn(N,b,C));let Qt=!1,Tt=!1,dn=!1;const it=Mt.getUniforms(),xt=Re.uniforms;if(Me.useProgram(Mt.program)&&(Qt=!0,Tt=!0,dn=!0),N.id!==p&&(p=N.id,Tt=!0),Qt||u!==c){Me.buffers.depth.getReversed()&&c.reversedDepth!==!0&&(c._reversedDepth=!0,c.updateProjectionMatrix()),it.setValue(E,"projectionMatrix",c.projectionMatrix),it.setValue(E,"viewMatrix",c.matrixWorldInverse);const _t=it.map.cameraPosition;_t!==void 0&&_t.setValue(E,Se.setFromMatrixPosition(c.matrixWorld)),Be.logarithmicDepthBuffer&&it.setValue(E,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&it.setValue(E,"isOrthographic",c.isOrthographicCamera===!0),u!==c&&(u=c,Tt=!0,dn=!0)}if(C.isSkinnedMesh){it.setOptional(E,C,"bindMatrix"),it.setOptional(E,C,"bindMatrixInverse");const ht=C.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),it.setValue(E,"boneTexture",ht.boneTexture,Ue))}C.isBatchedMesh&&(it.setOptional(E,C,"batchingTexture"),it.setValue(E,"batchingTexture",C._matricesTexture,Ue),it.setOptional(E,C,"batchingIdTexture"),it.setValue(E,"batchingIdTexture",C._indirectTexture,Ue),it.setOptional(E,C,"batchingColorTexture"),C._colorsTexture!==null&&it.setValue(E,"batchingColorTexture",C._colorsTexture,Ue));const At=I.morphAttributes;if((At.position!==void 0||At.normal!==void 0||At.color!==void 0)&&Q.update(C,I,Mt),(Tt||Re.receiveShadow!==C.receiveShadow)&&(Re.receiveShadow=C.receiveShadow,it.setValue(E,"receiveShadow",C.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(xt.envMap.value=fe,xt.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),N.isMeshStandardMaterial&&N.envMap===null&&b.environment!==null&&(xt.envMapIntensity.value=b.environmentIntensity),Tt&&(it.setValue(E,"toneMappingExposure",v.toneMappingExposure),Re.needsLights&&Br(xt,dn),J&&N.fog===!0&&K.refreshFogUniforms(xt,J),K.refreshMaterialUniforms(xt,N,G,ne,o.state.transmissionRenderTarget[c.id]),Bn.upload(E,Fi(Re),xt,Ue)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(Bn.upload(E,Fi(Re),xt,Ue),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&it.setValue(E,"center",C.center),it.setValue(E,"modelViewMatrix",C.modelViewMatrix),it.setValue(E,"normalMatrix",C.normalMatrix),it.setValue(E,"modelMatrix",C.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){const ht=N.uniformsGroups;for(let _t=0,Kn=ht.length;_t<Kn;_t++){const kt=ht[_t];De.update(kt,Mt),De.bind(kt,Mt)}}return Mt}function Br(c,b){c.ambientLightColor.needsUpdate=b,c.lightProbe.needsUpdate=b,c.directionalLights.needsUpdate=b,c.directionalLightShadows.needsUpdate=b,c.pointLights.needsUpdate=b,c.pointLightShadows.needsUpdate=b,c.spotLights.needsUpdate=b,c.spotLightShadows.needsUpdate=b,c.rectAreaLights.needsUpdate=b,c.hemisphereLights.needsUpdate=b}function Gr(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(c,b,I){const N=ce.get(c);N.__autoAllocateDepthBuffer=c.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),ce.get(c.texture).__webglTexture=b,ce.get(c.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:I,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(c,b){const I=ce.get(c);I.__webglFramebuffer=b,I.__useDefaultFramebuffer=b===void 0};const Hr=E.createFramebuffer();this.setRenderTarget=function(c,b=0,I=0){B=c,w=b,L=I;let N=!0,C=null,J=!1,le=!1;if(c){const fe=ce.get(c);if(fe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(E.FRAMEBUFFER,null),N=!1;else if(fe.__webglFramebuffer===void 0)Ue.setupRenderTarget(c);else if(fe.__hasExternalTextures)Ue.rebindTextures(c,ce.get(c.texture).__webglTexture,ce.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){const xe=c.depthTexture;if(fe.__boundDepthTexture!==xe){if(xe!==null&&ce.has(xe)&&(c.width!==xe.image.width||c.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(c)}}const Pe=c.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(le=!0);const ye=ce.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(ye[b])?C=ye[b][I]:C=ye[b],J=!0):c.samples>0&&Ue.useMultisampledRTT(c)===!1?C=ce.get(c).__webglMultisampledFramebuffer:Array.isArray(ye)?C=ye[I]:C=ye,T.copy(c.viewport),V.copy(c.scissor),W=c.scissorTest}else T.copy(we).multiplyScalar(G).floor(),V.copy(Ie).multiplyScalar(G).floor(),W=et;if(I!==0&&(C=Hr),Me.bindFramebuffer(E.FRAMEBUFFER,C)&&N&&Me.drawBuffers(c,C),Me.viewport(T),Me.scissor(V),Me.setScissorTest(W),J){const fe=ce.get(c.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+b,fe.__webglTexture,I)}else if(le){const fe=b;for(let Pe=0;Pe<c.textures.length;Pe++){const ye=ce.get(c.textures[Pe]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Pe,ye.__webglTexture,I,fe)}}else if(c!==null&&I!==0){const fe=ce.get(c.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,fe.__webglTexture,I)}p=-1},this.readRenderTargetPixels=function(c,b,I,N,C,J,le,he=0){if(!(c&&c.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=ce.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&le!==void 0&&(fe=fe[le]),fe){Me.bindFramebuffer(E.FRAMEBUFFER,fe);try{const Pe=c.textures[he],ye=Pe.format,xe=Pe.type;if(!Be.textureFormatReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}b>=0&&b<=c.width-N&&I>=0&&I<=c.height-C&&(c.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+he),E.readPixels(b,I,N,C,ve.convert(ye),ve.convert(xe),J))}finally{const Pe=B!==null?ce.get(B).__webglFramebuffer:null;Me.bindFramebuffer(E.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(c,b,I,N,C,J,le,he=0){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=ce.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&le!==void 0&&(fe=fe[le]),fe)if(b>=0&&b<=c.width-N&&I>=0&&I<=c.height-C){Me.bindFramebuffer(E.FRAMEBUFFER,fe);const Pe=c.textures[he],ye=Pe.format,xe=Pe.type;if(!Be.textureFormatReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Fe=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Fe),E.bufferData(E.PIXEL_PACK_BUFFER,J.byteLength,E.STREAM_READ),c.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+he),E.readPixels(b,I,N,C,ve.convert(ye),ve.convert(xe),0);const Xe=B!==null?ce.get(B).__webglFramebuffer:null;Me.bindFramebuffer(E.FRAMEBUFFER,Xe);const rt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Yr(E,rt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Fe),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,J),E.deleteBuffer(Fe),E.deleteSync(rt),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(c,b=null,I=0){const N=Math.pow(2,-I),C=Math.floor(c.image.width*N),J=Math.floor(c.image.height*N),le=b!==null?b.x:0,he=b!==null?b.y:0;Ue.setTexture2D(c,0),E.copyTexSubImage2D(E.TEXTURE_2D,I,0,0,le,he,C,J),Me.unbindTexture()};const Vr=E.createFramebuffer(),zr=E.createFramebuffer();this.copyTextureToTexture=function(c,b,I=null,N=null,C=0,J=null){J===null&&(C!==0?(Nn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=C,C=0):J=0);let le,he,fe,Pe,ye,xe,Fe,Xe,rt;const Je=c.isCompressedTexture?c.mipmaps[J]:c.image;if(I!==null)le=I.max.x-I.min.x,he=I.max.y-I.min.y,fe=I.isBox3?I.max.z-I.min.z:1,Pe=I.min.x,ye=I.min.y,xe=I.isBox3?I.min.z:0;else{const At=Math.pow(2,-C);le=Math.floor(Je.width*At),he=Math.floor(Je.height*At),c.isDataArrayTexture?fe=Je.depth:c.isData3DTexture?fe=Math.floor(Je.depth*At):fe=1,Pe=0,ye=0,xe=0}N!==null?(Fe=N.x,Xe=N.y,rt=N.z):(Fe=0,Xe=0,rt=0);const qe=ve.convert(b.format),Re=ve.convert(b.type);let nt;b.isData3DTexture?(Ue.setTexture3D(b,0),nt=E.TEXTURE_3D):b.isDataArrayTexture||b.isCompressedArrayTexture?(Ue.setTexture2DArray(b,0),nt=E.TEXTURE_2D_ARRAY):(Ue.setTexture2D(b,0),nt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,b.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,b.unpackAlignment);const Ge=E.getParameter(E.UNPACK_ROW_LENGTH),Mt=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Qt=E.getParameter(E.UNPACK_SKIP_PIXELS),Tt=E.getParameter(E.UNPACK_SKIP_ROWS),dn=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Je.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Je.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Pe),E.pixelStorei(E.UNPACK_SKIP_ROWS,ye),E.pixelStorei(E.UNPACK_SKIP_IMAGES,xe);const it=c.isDataArrayTexture||c.isData3DTexture,xt=b.isDataArrayTexture||b.isData3DTexture;if(c.isDepthTexture){const At=ce.get(c),ht=ce.get(b),_t=ce.get(At.__renderTarget),Kn=ce.get(ht.__renderTarget);Me.bindFramebuffer(E.READ_FRAMEBUFFER,_t.__webglFramebuffer),Me.bindFramebuffer(E.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let kt=0;kt<fe;kt++)it&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ce.get(c).__webglTexture,C,xe+kt),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ce.get(b).__webglTexture,J,rt+kt)),E.blitFramebuffer(Pe,ye,le,he,Fe,Xe,le,he,E.DEPTH_BUFFER_BIT,E.NEAREST);Me.bindFramebuffer(E.READ_FRAMEBUFFER,null),Me.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(C!==0||c.isRenderTargetTexture||ce.has(c)){const At=ce.get(c),ht=ce.get(b);Me.bindFramebuffer(E.READ_FRAMEBUFFER,Vr),Me.bindFramebuffer(E.DRAW_FRAMEBUFFER,zr);for(let _t=0;_t<fe;_t++)it?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,At.__webglTexture,C,xe+_t):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,At.__webglTexture,C),xt?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ht.__webglTexture,J,rt+_t):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ht.__webglTexture,J),C!==0?E.blitFramebuffer(Pe,ye,le,he,Fe,Xe,le,he,E.COLOR_BUFFER_BIT,E.NEAREST):xt?E.copyTexSubImage3D(nt,J,Fe,Xe,rt+_t,Pe,ye,le,he):E.copyTexSubImage2D(nt,J,Fe,Xe,Pe,ye,le,he);Me.bindFramebuffer(E.READ_FRAMEBUFFER,null),Me.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else xt?c.isDataTexture||c.isData3DTexture?E.texSubImage3D(nt,J,Fe,Xe,rt,le,he,fe,qe,Re,Je.data):b.isCompressedArrayTexture?E.compressedTexSubImage3D(nt,J,Fe,Xe,rt,le,he,fe,qe,Je.data):E.texSubImage3D(nt,J,Fe,Xe,rt,le,he,fe,qe,Re,Je):c.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,J,Fe,Xe,le,he,qe,Re,Je.data):c.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,J,Fe,Xe,Je.width,Je.height,qe,Je.data):E.texSubImage2D(E.TEXTURE_2D,J,Fe,Xe,le,he,qe,Re,Je);E.pixelStorei(E.UNPACK_ROW_LENGTH,Ge),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Mt),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Qt),E.pixelStorei(E.UNPACK_SKIP_ROWS,Tt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,dn),J===0&&b.generateMipmaps&&E.generateMipmap(nt),Me.unbindTexture()},this.copyTextureToTexture3D=function(c,b,I=null,N=null,C=0){return Nn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(c,b,I,N,C)},this.initRenderTarget=function(c){ce.get(c).__webglFramebuffer===void 0&&Ue.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?Ue.setTextureCube(c,0):c.isData3DTexture?Ue.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?Ue.setTexture2DArray(c,0):Ue.setTexture2D(c,0),Me.unbindTexture()},this.resetState=function(){w=0,L=0,B=null,Me.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(t),n.unpackColorSpace=ot._getUnpackColorSpace()}}const Wa={type:"change"},Di={type:"start"},Lr={type:"end"},Cn=new Qo,Xa=new er,Hd=Math.cos(70*Ar.DEG2RAD),st=new Ce,vt=2*Math.PI,Ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},si=1e-6;class hu extends $o{constructor(t,n=null){super(t,n),this.state=Ke.NONE,this.target=new Ce,this.cursor=new Ce,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:on.ROTATE,MIDDLE:on.DOLLY,RIGHT:on.PAN},this.touches={ONE:nn.ROTATE,TWO:nn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Ce,this._lastQuaternion=new ga,this._lastTargetPosition=new Ce,this._quat=new ga().setFromUnitVectors(t.up,new Ce(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Sa,this._sphericalDelta=new Sa,this._scale=1,this._panOffset=new Ce,this._rotateStart=new Ye,this._rotateEnd=new Ye,this._rotateDelta=new Ye,this._panStart=new Ye,this._panEnd=new Ye,this._panDelta=new Ye,this._dollyStart=new Ye,this._dollyEnd=new Ye,this._dollyDelta=new Ye,this._dollyDirection=new Ce,this._mouse=new Ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zd.bind(this),this._onPointerDown=Vd.bind(this),this._onPointerUp=kd.bind(this),this._onContextMenu=Zd.bind(this),this._onMouseWheel=Yd.bind(this),this._onKeyDown=Kd.bind(this),this._onTouchStart=qd.bind(this),this._onTouchMove=jd.bind(this),this._onMouseDown=Wd.bind(this),this._onMouseMove=Xd.bind(this),this._interceptControlDown=$d.bind(this),this._interceptControlUp=Qd.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wa),this.update(),this.state=Ke.NONE}update(t=null){const n=this.object.position;st.copy(n).sub(this.target),st.applyQuaternion(this._quat),this._spherical.setFromVector3(st),this.autoRotate&&this.state===Ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=vt:i>Math.PI&&(i-=vt),r<-Math.PI?r+=vt:r>Math.PI&&(r-=vt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const f=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=f!=this._spherical.radius}if(st.setFromSpherical(this._spherical),st.applyQuaternion(this._quatInverse),n.copy(this.target).add(st),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let f=null;if(this.object.isPerspectiveCamera){const l=st.length();f=this._clampDistance(l*this._scale);const x=l-f;this.object.position.addScaledVector(this._dollyDirection,x),this.object.updateMatrixWorld(),a=!!x}else if(this.object.isOrthographicCamera){const l=new Ce(this._mouse.x,this._mouse.y,0);l.unproject(this.object);const x=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=x!==this.object.zoom;const m=new Ce(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(l),this.object.updateMatrixWorld(),f=st.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;f!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position):(Cn.origin.copy(this.object.position),Cn.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cn.direction))<Hd?this.object.lookAt(this.target):(Xa.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cn.intersectPlane(Xa,this.target))))}else if(this.object.isOrthographicCamera){const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),f!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>si||8*(1-this._lastQuaternion.dot(this.object.quaternion))>si||this._lastTargetPosition.distanceToSquared(this.target)>si?(this.dispatchEvent(Wa),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?vt/60*this.autoRotateSpeed*t:vt/60/60*this.autoRotateSpeed}_getZoomScale(t){const n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){st.setFromMatrixColumn(n,0),st.multiplyScalar(-t),this._panOffset.add(st)}_panUp(t,n){this.screenSpacePanning===!0?st.setFromMatrixColumn(n,1):(st.setFromMatrixColumn(n,0),st.crossVectors(this.object.up,st)),st.multiplyScalar(t),this._panOffset.add(st)}_pan(t,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;st.copy(r).sub(this.target);let a=st.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*n*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=t-i.left,a=n-i.top,f=i.width,l=i.height;this._mouse.x=r/f*2-1,this._mouse.y=-(a/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(vt*this._rotateDelta.x/n.clientHeight),this._rotateUp(vt*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(vt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-vt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(vt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-vt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(t){const n=this._getSecondPointerPosition(t),i=t.pageX-n.x,r=t.pageY-n.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(vt*this._rotateDelta.x/n.clientHeight),this._rotateUp(vt*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const n=this._getSecondPointerPosition(t),i=t.pageX-n.x,r=t.pageY-n.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const f=(t.pageX+n.x)*.5,l=(t.pageY+n.y)*.5;this._updateZoomParameters(f,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new Ye,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){const n=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Vd(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function zd(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function kd(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Lr),this.state=Ke.NONE;break;case 1:const t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function Wd(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case on.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Ke.DOLLY;break;case on.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ke.ROTATE}break;case on.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ke.PAN}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(Di)}function Xd(e){switch(this.state){case Ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Yd(e){this.enabled===!1||this.enableZoom===!1||this.state!==Ke.NONE||(e.preventDefault(),this.dispatchEvent(Di),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Lr))}function Kd(e){this.enabled!==!1&&this._handleKeyDown(e)}function qd(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case nn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=Ke.TOUCH_ROTATE;break;case nn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=Ke.TOUCH_PAN;break;default:this.state=Ke.NONE}break;case 2:switch(this.touches.TWO){case nn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Ke.TOUCH_DOLLY_PAN;break;case nn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Ke.TOUCH_DOLLY_ROTATE;break;default:this.state=Ke.NONE}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(Di)}function jd(e){switch(this._trackPointer(e),this.state){case Ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Ke.NONE}}function Zd(e){this.enabled!==!1&&e.preventDefault()}function $d(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qd(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mu(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),a={},f={},l=e[0].morphTargetsRelative,x=new kn;let m=0;for(let g=0;g<e.length;++g){const _=e[g];let M=0;if(n!==(_.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const S in _.attributes){if(!i.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;a[S]===void 0&&(a[S]=[]),a[S].push(_.attributes[S]),M++}if(M!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of attributes."),null;if(l!==_.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const S in _.morphAttributes){if(!r.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+".  .morphAttributes must be consistent throughout all geometries."),null;f[S]===void 0&&(f[S]=[]),f[S].push(_.morphAttributes[S])}if(t){let S;if(n)S=_.index.count;else if(_.attributes.position!==void 0)S=_.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". The geometry must have either an index or a position attribute"),null;x.addGroup(m,S,g),m+=S}}if(n){let g=0;const _=[];for(let M=0;M<e.length;++M){const S=e[M].index;for(let U=0;U<S.count;++U)_.push(S.getX(U)+g);g+=e[M].attributes.position.count}x.setIndex(_)}for(const g in a){const _=Ya(a[g]);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" attribute."),null;x.setAttribute(g,_)}for(const g in f){const _=f[g][0].length;if(_===0)break;x.morphAttributes=x.morphAttributes||{},x.morphAttributes[g]=[];for(let M=0;M<_;++M){const S=[];for(let P=0;P<f[g].length;++P)S.push(f[g][P][M]);const U=Ya(S);if(!U)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" morphAttribute."),null;x.morphAttributes[g].push(U)}}return x}function Ya(e){let t,n,i,r=-1,a=0;for(let m=0;m<e.length;++m){const g=e[m];if(t===void 0&&(t=g.array.constructor),t!==g.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=g.itemSize),n!==g.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=g.normalized),i!==g.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=g.gpuType),r!==g.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=g.count*n}const f=new t(a),l=new mn(f,n,i);let x=0;for(let m=0;m<e.length;++m){const g=e[m];if(g.isInterleavedBufferAttribute){const _=x/n;for(let M=0,S=g.count;M<S;M++)for(let U=0;U<n;U++){const P=g.getComponent(M,U);l.setComponent(M+_,U,P)}}else f.set(g.array,x);x+=g.count*n}return r!==void 0&&(l.gpuType=r),l}class yi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Jd=new _r(-1,1,1,-1,0,1);class eu extends kn{constructor(){super(),this.setAttribute("position",new Vn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vn([0,2,0,0,2,0],2))}}const tu=new eu;class Ui{constructor(t){this._mesh=new Lt(tu,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Jd)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const Pn={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ye},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new It},cameraProjectionMatrixInverse:{value:new It},cameraWorldMatrix:{value:new It},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new Ce(-1,-1,-1)},sceneBoxMax:{value:new Ce(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},wn={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},li={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function nu(e=5){const t=Math.floor(e)%2===0?Math.floor(e)+1:Math.floor(e),n=iu(t),i=n.length,r=new Uint8Array(i*4);for(let f=0;f<i;++f){const l=n[f],x=2*Math.PI*l/i,m=new Ce(Math.cos(x),Math.sin(x),0).normalize();r[f*4]=(m.x*.5+.5)*255,r[f*4+1]=(m.y*.5+.5)*255,r[f*4+2]=127,r[f*4+3]=255}const a=new Rr(r,t,t);return a.wrapS=Sn,a.wrapT=Sn,a.needsUpdate=!0,a}function iu(e){const t=Math.floor(e)%2===0?Math.floor(e)+1:Math.floor(e),n=t*t,i=Array(n).fill(0);let r=Math.floor(t/2),a=t-1;for(let f=1;f<=n;){if(r===-1&&a===t?(a=t-2,r=0):(a===t&&(a=0),r<0&&(r=t-1)),i[r*t+a]!==0){a-=2,r++;continue}else i[r*t+a]=f++;a++,r--}return i}const Dn={defines:{SAMPLES:16,SAMPLE_VECTORS:Ir(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ye},cameraProjectionMatrixInverse:{value:new It},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Ir(e,t,n){const i=au(e,t,n);let r="vec3[SAMPLES](";for(let a=0;a<e;a++){const f=i[a];r+=`vec3(${f.x}, ${f.y}, ${f.z})${a<e-1?",":")"}`}return r}function au(e,t,n){const i=[];for(let r=0;r<e;r++){const a=2*Math.PI*t*r/e,f=Math.pow(r/(e-1),n);i.push(new Ce(Math.cos(a),Math.sin(a),f))}return i}const sn={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ru{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let n=0;n<256;n++)this.p[n]=Math.floor(t.random()*256);this.perm=[];for(let n=0;n<512;n++)this.perm[n]=this.p[n&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,n){let i,r,a;const f=.5*(Math.sqrt(3)-1),l=(t+n)*f,x=Math.floor(t+l),m=Math.floor(n+l),g=(3-Math.sqrt(3))/6,_=(x+m)*g,M=x-_,S=m-_,U=t-M,P=n-S;let d,o;U>P?(d=1,o=0):(d=0,o=1);const y=U-d+g,R=P-o+g,v=U-1+2*g,O=P-1+2*g,w=x&255,L=m&255,B=this.perm[w+this.perm[L]]%12,p=this.perm[w+d+this.perm[L+o]]%12,u=this.perm[w+1+this.perm[L+1]]%12;let T=.5-U*U-P*P;T<0?i=0:(T*=T,i=T*T*this._dot(this.grad3[B],U,P));let V=.5-y*y-R*R;V<0?r=0:(V*=V,r=V*V*this._dot(this.grad3[p],y,R));let W=.5-v*v-O*O;return W<0?a=0:(W*=W,a=W*W*this._dot(this.grad3[u],v,O)),70*(i+r+a)}noise3d(t,n,i){let r,a,f,l;const m=(t+n+i)*.3333333333333333,g=Math.floor(t+m),_=Math.floor(n+m),M=Math.floor(i+m),S=1/6,U=(g+_+M)*S,P=g-U,d=_-U,o=M-U,y=t-P,R=n-d,v=i-o;let O,w,L,B,p,u;y>=R?R>=v?(O=1,w=0,L=0,B=1,p=1,u=0):y>=v?(O=1,w=0,L=0,B=1,p=0,u=1):(O=0,w=0,L=1,B=1,p=0,u=1):R<v?(O=0,w=0,L=1,B=0,p=1,u=1):y<v?(O=0,w=1,L=0,B=0,p=1,u=1):(O=0,w=1,L=0,B=1,p=1,u=0);const T=y-O+S,V=R-w+S,W=v-L+S,k=y-B+2*S,Z=R-p+2*S,X=v-u+2*S,ne=y-1+3*S,G=R-1+3*S,se=v-1+3*S,ge=g&255,we=_&255,Ie=M&255,et=this.perm[ge+this.perm[we+this.perm[Ie]]]%12,Ve=this.perm[ge+O+this.perm[we+w+this.perm[Ie+L]]]%12,z=this.perm[ge+B+this.perm[we+p+this.perm[Ie+u]]]%12,re=this.perm[ge+1+this.perm[we+1+this.perm[Ie+1]]]%12;let $=.6-y*y-R*R-v*v;$<0?r=0:($*=$,r=$*$*this._dot3(this.grad3[et],y,R,v));let Se=.6-T*T-V*V-W*W;Se<0?a=0:(Se*=Se,a=Se*Se*this._dot3(this.grad3[Ve],T,V,W));let Ee=.6-k*k-Z*Z-X*X;Ee<0?f=0:(Ee*=Ee,f=Ee*Ee*this._dot3(this.grad3[z],k,Z,X));let Ae=.6-ne*ne-G*G-se*se;return Ae<0?l=0:(Ae*=Ae,l=Ae*Ae*this._dot3(this.grad3[re],ne,G,se)),32*(r+a+f+l)}noise4d(t,n,i,r){const a=this.grad4,f=this.simplex,l=this.perm,x=(Math.sqrt(5)-1)/4,m=(5-Math.sqrt(5))/20;let g,_,M,S,U;const P=(t+n+i+r)*x,d=Math.floor(t+P),o=Math.floor(n+P),y=Math.floor(i+P),R=Math.floor(r+P),v=(d+o+y+R)*m,O=d-v,w=o-v,L=y-v,B=R-v,p=t-O,u=n-w,T=i-L,V=r-B,W=p>u?32:0,k=p>T?16:0,Z=u>T?8:0,X=p>V?4:0,ne=u>V?2:0,G=T>V?1:0,se=W+k+Z+X+ne+G,ge=f[se][0]>=3?1:0,we=f[se][1]>=3?1:0,Ie=f[se][2]>=3?1:0,et=f[se][3]>=3?1:0,Ve=f[se][0]>=2?1:0,z=f[se][1]>=2?1:0,re=f[se][2]>=2?1:0,$=f[se][3]>=2?1:0,Se=f[se][0]>=1?1:0,Ee=f[se][1]>=1?1:0,Ae=f[se][2]>=1?1:0,tt=f[se][3]>=1?1:0,Oe=p-ge+m,E=u-we+m,ze=T-Ie+m,Te=V-et+m,Be=p-Ve+2*m,Me=u-z+2*m,We=T-re+2*m,ce=V-$+2*m,Ue=p-Se+3*m,at=u-Ee+3*m,Qe=T-Ae+3*m,h=V-tt+3*m,s=p-1+4*m,D=u-1+4*m,H=T-1+4*m,K=V-1+4*m,F=d&255,pe=o&255,ee=y&255,de=R&255,_e=l[F+l[pe+l[ee+l[de]]]]%32,Q=l[F+ge+l[pe+we+l[ee+Ie+l[de+et]]]]%32,oe=l[F+Ve+l[pe+z+l[ee+re+l[de+$]]]]%32,be=l[F+Se+l[pe+Ee+l[ee+Ae+l[de+tt]]]]%32,ve=l[F+1+l[pe+1+l[ee+1+l[de+1]]]]%32;let ie=.6-p*p-u*u-T*T-V*V;ie<0?g=0:(ie*=ie,g=ie*ie*this._dot4(a[_e],p,u,T,V));let De=.6-Oe*Oe-E*E-ze*ze-Te*Te;De<0?_=0:(De*=De,_=De*De*this._dot4(a[Q],Oe,E,ze,Te));let A=.6-Be*Be-Me*Me-We*We-ce*ce;A<0?M=0:(A*=A,M=A*A*this._dot4(a[oe],Be,Me,We,ce));let q=.6-Ue*Ue-at*at-Qe*Qe-h*h;q<0?S=0:(q*=q,S=q*q*this._dot4(a[be],Ue,at,Qe,h));let te=.6-s*s-D*D-H*H-K*K;return te<0?U=0:(te*=te,U=te*te*this._dot4(a[ve],s,D,H,K)),27*(g+_+M+S+U)}_dot(t,n,i){return t[0]*n+t[1]*i}_dot3(t,n,i,r){return t[0]*n+t[1]*i+t[2]*r}_dot4(t,n,i,r,a){return t[0]*n+t[1]*i+t[2]*r+t[3]*a}}class wt extends yi{constructor(t,n,i=512,r=512,a,f,l){super(),this.width=i,this.height=r,this.clear=!0,this.camera=n,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=nu(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Gt(this.width,this.height,{type:$t}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Et({defines:Object.assign({},Pn.defines),uniforms:Dt.clone(Pn.uniforms),vertexShader:Pn.vertexShader,fragmentShader:Pn.fragmentShader,blending:mt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Jo,this.normalMaterial.blending=mt,this.pdMaterial=new Et({defines:Object.assign({},Dn.defines),uniforms:Dt.clone(Dn.uniforms),vertexShader:Dn.vertexShader,fragmentShader:Dn.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Et({defines:Object.assign({},wn.defines),uniforms:Dt.clone(wn.uniforms),vertexShader:wn.vertexShader,fragmentShader:wn.fragmentShader,blending:mt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Et({uniforms:Dt.clone(sn.uniforms),vertexShader:sn.vertexShader,fragmentShader:sn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:pi,blendDst:pn,blendEquation:Bt,blendSrcAlpha:ui,blendDstAlpha:pn,blendEquationAlpha:Bt}),this.blendMaterial=new Et({uniforms:Dt.clone(li.uniforms),vertexShader:li.vertexShader,fragmentShader:li.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:cr,blendSrc:pi,blendDst:pn,blendEquation:Bt,blendSrcAlpha:ui,blendDstAlpha:pn,blendEquationAlpha:Bt}),this._fsQuad=new Ui(null),this._originalClearColor=new $e,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),f!==void 0&&this.updateGtaoMaterial(f),l!==void 0&&this.updatePdMaterial(l)}setSize(t,n){this.width=t,this.height=n,this.gtaoRenderTarget.setSize(t,n),this.normalRenderTarget.setSize(t,n),this.pdRenderTarget.setSize(t,n),this.gtaoMaterial.uniforms.resolution.value.set(t,n),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,n),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,n){t!==void 0?(this.depthTexture=t,this.normalTexture=n,this._renderGBuffer=!1):(this.depthTexture=new Ci,this.depthTexture.format=vn,this.depthTexture.type=ln,this.normalRenderTarget=new Gt(this.width,this.height,{minFilter:jt,magFilter:jt,type:$t,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,r=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let n=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,n=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,n=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,n=!0),n&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Ir(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case wt.OUTPUT.Off:break;case wt.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=mt,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case wt.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=mt,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case wt.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=mt,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case wt.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case wt.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=mt,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case wt.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=mt,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,n,i,r,a){t.getClearColor(this._originalClearColor);const f=t.getClearAlpha(),l=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,r!=null&&(t.setClearColor(r),t.setClearAlpha(a||0),t.clear()),this._fsQuad.material=n,this._fsQuad.render(t),t.autoClear=l,t.setClearColor(this._originalClearColor),t.setClearAlpha(f)}_renderOverride(t,n,i,r,a){t.getClearColor(this._originalClearColor);const f=t.getClearAlpha(),l=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,r=n.clearColor||r,a=n.clearAlpha||a,r!=null&&(t.setClearColor(r),t.setClearAlpha(a||0),t.clear()),this.scene.overrideMaterial=n,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=l,t.setClearColor(this._originalClearColor),t.setClearAlpha(f)}_overrideVisibility(){const t=this.scene,n=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,n.push(i))})}_restoreVisibility(){const t=this._visibilityCache;for(let n=0;n<t.length;n++)t[n].visible=!0;t.length=0}_generateNoise(t=64){const n=new ru,i=t*t*4,r=new Uint8Array(i);for(let f=0;f<t;f++)for(let l=0;l<t;l++){const x=f,m=l;r[(f*t+l)*4]=(n.noise(x,m)*.5+.5)*255,r[(f*t+l)*4+1]=(n.noise(x+t,m)*.5+.5)*255,r[(f*t+l)*4+2]=(n.noise(x,m+t)*.5+.5)*255,r[(f*t+l)*4+3]=(n.noise(x+t,m+t)*.5+.5)*255}const a=new Rr(r,t,t,Ut,Vt);return a.wrapS=Sn,a.wrapT=Sn,a.needsUpdate=!0,a}}wt.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const _u=Object.freeze(Object.defineProperty({__proto__:null,GTAOPass:wt},Symbol.toStringTag,{value:"Module"})),yn={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ou extends yi{constructor(){super(),this.uniforms=Dt.clone(yn.uniforms),this.material=new es({name:yn.name,uniforms:this.uniforms,vertexShader:yn.vertexShader,fragmentShader:yn.fragmentShader}),this._fsQuad=new Ui(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ot.getTransfer(this._outputColorSpace)===Ze&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Tr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Er?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===vr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const vu=Object.freeze(Object.defineProperty({__proto__:null,OutputPass:ou},Symbol.toStringTag,{value:"Module"}));class su extends yi{constructor(t,n,i=0,r=0){super(),this.scene=t,this.camera=n,this.sampleLevel=4,this.unbiased=!0,this.stencilBuffer=!1,this.clearColor=i,this.clearAlpha=r,this._sampleRenderTarget=null,this._oldClearColor=new $e,this._copyUniforms=Dt.clone(sn.uniforms),this._copyMaterial=new Et({uniforms:this._copyUniforms,vertexShader:sn.vertexShader,fragmentShader:sn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0,blending:Mi}),this._fsQuad=new Ui(this._copyMaterial)}dispose(){this._sampleRenderTarget&&(this._sampleRenderTarget.dispose(),this._sampleRenderTarget=null),this._copyMaterial.dispose(),this._fsQuad.dispose()}setSize(t,n){this._sampleRenderTarget&&this._sampleRenderTarget.setSize(t,n)}render(t,n,i){this._sampleRenderTarget||(this._sampleRenderTarget=new Gt(i.width,i.height,{type:$t,stencilBuffer:this.stencilBuffer}),this._sampleRenderTarget.texture.name="SSAARenderPass.sample");const r=lu[Math.max(0,Math.min(this.sampleLevel,5))],a=t.autoClear;t.autoClear=!1,t.getClearColor(this._oldClearColor);const f=t.getClearAlpha(),l=1/r.length,x=1/32;this._copyUniforms.tDiffuse.value=this._sampleRenderTarget.texture;const m={fullWidth:i.width,fullHeight:i.height,offsetX:0,offsetY:0,width:i.width,height:i.height},g=Object.assign({},this.camera.view);g.enabled&&Object.assign(m,g);for(let _=0;_<r.length;_++){const M=r[_];this.camera.setViewOffset&&this.camera.setViewOffset(m.fullWidth,m.fullHeight,m.offsetX+M[0]*.0625,m.offsetY+M[1]*.0625,m.width,m.height);let S=l;if(this.unbiased){const U=-.5+(_+.5)/r.length;S+=x*U}this._copyUniforms.opacity.value=S,t.setClearColor(this.clearColor,this.clearAlpha),t.setRenderTarget(this._sampleRenderTarget),t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(this.renderToScreen?null:n),_===0&&(t.setClearColor(0,0),t.clear()),this._fsQuad.render(t)}this.camera.setViewOffset&&g.enabled?this.camera.setViewOffset(g.fullWidth,g.fullHeight,g.offsetX,g.offsetY,g.width,g.height):this.camera.clearViewOffset&&this.camera.clearViewOffset(),t.autoClear=a,t.setClearColor(this._oldClearColor,f)}}const lu=[[[0,0]],[[4,4],[-4,-4]],[[-2,-6],[6,-2],[-6,2],[2,6]],[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]],[[1,1],[-1,-3],[-3,2],[4,-1],[-5,-2],[2,5],[5,3],[3,-5],[-2,6],[0,-7],[-4,-6],[-6,4],[-8,0],[7,-4],[6,7],[-7,-8]],[[-4,-7],[-7,-5],[-3,-5],[-5,-4],[-1,-4],[-2,-2],[-6,-1],[-4,0],[-7,1],[-1,2],[-6,3],[-3,3],[-7,6],[-3,6],[-5,7],[-1,7],[5,-7],[1,-6],[6,-5],[4,-4],[2,-3],[7,-2],[1,-1],[4,-1],[2,1],[6,2],[0,4],[4,4],[2,5],[7,5],[5,6],[3,7]]],gu=Object.freeze(Object.defineProperty({__proto__:null,SSAARenderPass:su},Symbol.toStringTag,{value:"Module"}));ae.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ye(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};St.line={uniforms:Dt.merge([ae.common,ae.fog,ae.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class Nr extends Et{constructor(t){super({type:"LineMaterial",uniforms:Dt.clone(St.line.uniforms),vertexShader:St.line.vertexShader,fragmentShader:St.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Su=Object.freeze(Object.defineProperty({__proto__:null,LineMaterial:Nr},Symbol.toStringTag,{value:"Module"})),Ka=new Pi,Un=new Ce;class Or extends ts{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Vn(t,3)),this.setAttribute("uv",new Vn(n,2))}applyMatrix4(t){const n=this.attributes.instanceStart,i=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(t),i.applyMatrix4(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let n;t instanceof Float32Array?n=t:Array.isArray(t)&&(n=new Float32Array(t));const i=new Ai(n,6,1);return this.setAttribute("instanceStart",new an(i,3,0)),this.setAttribute("instanceEnd",new an(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let n;t instanceof Float32Array?n=t:Array.isArray(t)&&(n=new Float32Array(t));const i=new Ai(n,6,1);return this.setAttribute("instanceColorStart",new an(i,3,0)),this.setAttribute("instanceColorEnd",new an(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new ns(t.geometry)),this}fromLineSegments(t){const n=t.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;t!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Ka.setFromBufferAttribute(n),this.boundingBox.union(Ka))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(t!==void 0&&n!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let r=0;for(let a=0,f=t.count;a<f;a++)Un.fromBufferAttribute(t,a),r=Math.max(r,i.distanceToSquared(Un)),Un.fromBufferAttribute(n,a),r=Math.max(r,i.distanceToSquared(Un));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}const Eu=Object.freeze(Object.defineProperty({__proto__:null,LineSegmentsGeometry:Or},Symbol.toStringTag,{value:"Module"})),ci=new lt,qa=new Ce,ja=new Ce,dt=new lt,ut=new lt,Ct=new lt,fi=new Ce,di=new It,pt=new is,Za=new Ce,Ln=new Pi,In=new br,Pt=new lt;let yt,Zt;function $a(e,t,n){return Pt.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Pt.multiplyScalar(1/Pt.w),Pt.x=Zt/n.width,Pt.y=Zt/n.height,Pt.applyMatrix4(e.projectionMatrixInverse),Pt.multiplyScalar(1/Pt.w),Math.abs(Math.max(Pt.x,Pt.y))}function cu(e,t){const n=e.matrixWorld,i=e.geometry,r=i.attributes.instanceStart,a=i.attributes.instanceEnd,f=Math.min(i.instanceCount,r.count);for(let l=0,x=f;l<x;l++){pt.start.fromBufferAttribute(r,l),pt.end.fromBufferAttribute(a,l),pt.applyMatrix4(n);const m=new Ce,g=new Ce;yt.distanceSqToSegment(pt.start,pt.end,g,m),g.distanceTo(m)<Zt*.5&&t.push({point:g,pointOnLine:m,distance:yt.origin.distanceTo(g),object:e,face:null,faceIndex:l,uv:null,uv1:null})}}function fu(e,t,n){const i=t.projectionMatrix,a=e.material.resolution,f=e.matrixWorld,l=e.geometry,x=l.attributes.instanceStart,m=l.attributes.instanceEnd,g=Math.min(l.instanceCount,x.count),_=-t.near;yt.at(1,Ct),Ct.w=1,Ct.applyMatrix4(t.matrixWorldInverse),Ct.applyMatrix4(i),Ct.multiplyScalar(1/Ct.w),Ct.x*=a.x/2,Ct.y*=a.y/2,Ct.z=0,fi.copy(Ct),di.multiplyMatrices(t.matrixWorldInverse,f);for(let M=0,S=g;M<S;M++){if(dt.fromBufferAttribute(x,M),ut.fromBufferAttribute(m,M),dt.w=1,ut.w=1,dt.applyMatrix4(di),ut.applyMatrix4(di),dt.z>_&&ut.z>_)continue;if(dt.z>_){const R=dt.z-ut.z,v=(dt.z-_)/R;dt.lerp(ut,v)}else if(ut.z>_){const R=ut.z-dt.z,v=(ut.z-_)/R;ut.lerp(dt,v)}dt.applyMatrix4(i),ut.applyMatrix4(i),dt.multiplyScalar(1/dt.w),ut.multiplyScalar(1/ut.w),dt.x*=a.x/2,dt.y*=a.y/2,ut.x*=a.x/2,ut.y*=a.y/2,pt.start.copy(dt),pt.start.z=0,pt.end.copy(ut),pt.end.z=0;const P=pt.closestPointToPointParameter(fi,!0);pt.at(P,Za);const d=Ar.lerp(dt.z,ut.z,P),o=d>=-1&&d<=1,y=fi.distanceTo(Za)<Zt*.5;if(o&&y){pt.start.fromBufferAttribute(x,M),pt.end.fromBufferAttribute(m,M),pt.start.applyMatrix4(f),pt.end.applyMatrix4(f);const R=new Ce,v=new Ce;yt.distanceSqToSegment(pt.start,pt.end,v,R),n.push({point:v,pointOnLine:R,distance:yt.origin.distanceTo(v),object:e,face:null,faceIndex:M,uv:null,uv1:null})}}}class du extends Lt{constructor(t=new Or,n=new Nr({color:Math.random()*16777215})){super(t,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,n=t.attributes.instanceStart,i=t.attributes.instanceEnd,r=new Float32Array(2*n.count);for(let f=0,l=0,x=n.count;f<x;f++,l+=2)qa.fromBufferAttribute(n,f),ja.fromBufferAttribute(i,f),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+qa.distanceTo(ja);const a=new Ai(r,2,1);return t.setAttribute("instanceDistanceStart",new an(a,1,0)),t.setAttribute("instanceDistanceEnd",new an(a,1,1)),this}raycast(t,n){const i=this.material.worldUnits,r=t.camera;r===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const a=t.params.Line2!==void 0&&t.params.Line2.threshold||0;yt=t.ray;const f=this.matrixWorld,l=this.geometry,x=this.material;Zt=x.linewidth+a,l.boundingSphere===null&&l.computeBoundingSphere(),In.copy(l.boundingSphere).applyMatrix4(f);let m;if(i)m=Zt*.5;else{const _=Math.max(r.near,In.distanceToPoint(yt.origin));m=$a(r,_,x.resolution)}if(In.radius+=m,yt.intersectsSphere(In)===!1)return;l.boundingBox===null&&l.computeBoundingBox(),Ln.copy(l.boundingBox).applyMatrix4(f);let g;if(i)g=Zt*.5;else{const _=Math.max(r.near,Ln.distanceToPoint(yt.origin));g=$a(r,_,x.resolution)}Ln.expandByScalar(g),yt.intersectsBox(Ln)!==!1&&(i?cu(this,n):fu(this,r,n))}onBeforeRender(t){const n=this.material.uniforms;n&&n.resolution&&(t.getViewport(ci),this.material.uniforms.resolution.value.set(ci.z,ci.w))}}const Mu=Object.freeze(Object.defineProperty({__proto__:null,LineSegments2:du},Symbol.toStringTag,{value:"Module"}));export{_u as G,Su as L,hu as O,gu as S,pu as W,vu as a,Eu as b,Mu as c,mu as m};
