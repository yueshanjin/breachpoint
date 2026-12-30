import{A as e,C as t,D as n,E as r,M as i,O as a,S as o,T as s,_ as c,c as l,f as u,g as d,h as f,i as p,j as m,k as h,l as g,n as _,p as v,w as y,x as b,y as x}from"./index-DjGzkGQV.js";import{$ as S,$n as C,A as w,An as T,B as E,Bn as D,C as O,Cn as k,D as A,Dn as j,Dt as ee,E as te,En as M,Et as ne,F as N,Fn as re,G as ie,Gn as ae,H as P,Hn as F,I as oe,In as se,J as ce,Jn as le,K as ue,Kn as de,L as fe,Ln as pe,M as me,Mn as he,N as ge,O as _e,On as ve,P as ye,Pn as be,Q as xe,Qn as Se,Rn as Ce,S as we,Sn as Te,St as Ee,T as De,Tn as Oe,Un as ke,V as Ae,Vn as je,W as Me,Wn as Ne,X as Pe,Xn as Fe,Y as Ie,Yn as Le,Z as Re,Zn as ze,_ as Be,_n as I,_t as Ve,a as L,an as He,at as R,b as Ue,bn as z,bt as B,cn as We,ct as Ge,d as Ke,dt as qe,er as Je,et as V,f as Ye,ft as Xe,g as Ze,gn as Qe,gt as $e,h as et,hn as tt,ht as nt,i as rt,in as it,it as at,j as ot,k as st,kn as ct,l as lt,ln as ut,lt as dt,mt as ft,n as pt,nt as mt,o as H,ot as ht,p as gt,pt as _t,q as vt,qn as yt,r as U,rn as bt,rt as xt,s as St,sn as Ct,st as wt,t as W,tr as Tt,tt as Et,u as Dt,un as Ot,ut as kt,v as At,vn as jt,vt as Mt,w as Nt,wn as Pt,x as Ft,y as It,yn as Lt,yt as Rt,z as zt,zn as G}from"./geometry-CO6GJNkr.js";function Bt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Vt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},q={common:{diffuse:{value:new Be(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new Be(0xffffff)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},Ht={basic:{uniforms:Se([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:Se([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:Se([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:Se([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:Se([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new Be(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:Se([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:Se([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:Se([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:Se([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:Se([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:Se([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:Se([q.common,q.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:Se([q.lights,q.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};Ht.physical={uniforms:Se([Ht.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var Ut={r:0,b:0,g:0},Wt=new Et,Gt=new V;Gt.set(-1,0,0,0,1,0,0,0,1);function Kt(e,t,n,r,i,a){let o=new Be(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new mt(new Ke(1,1,1),new jt({name:`BackgroundCubeMaterial`,uniforms:Ne(Ht.backgroundCube.uniforms),vertexShader:Ht.backgroundCube.vertexShader,fragmentShader:Ht.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Wt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Gt),l.material.toneMapped=At.getTransfer(i.colorSpace)!==Qe,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new mt(new Ve(2,2),new jt({name:`BackgroundMaterial`,uniforms:Ne(Ht.background.uniforms),vertexShader:Ht.background.vertexShader,fragmentShader:Ht.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=At.getTransfer(i.colorSpace)!==Qe,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ut,Fe(e)),n.buffers.color.setClear(Ut.r,Ut.g,Ut.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function qt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Jt(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Yt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Je(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Je(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Je(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Xt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new $e,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Zt=class extends F{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ft(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ke(5,5,5),i=new jt({name:`CubemapFromEquirect`,uniforms:Ne(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new mt(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ce),new It(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Qt=256,$t=3,en=20,tn=256,nn=16,rn=3,an=new G,on=new Be,sn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new It(1,10,null),this._boxMesh=new mt(new Ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=an}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(on));let h=new It(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qt,le(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Qt:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cn(e,!1,!1),n=Math.log2(e)-$t;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=un(),this._integrationMaterial=dn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/nn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-rn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(tn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function cn(e,t,n){return new Zt(e,{minFilter:Ie,generateMipmaps:t,type:E,colorSpace:Re,depthBuffer:n})}function ln(e,t,n){return new jt({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function un(){return ln(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tn}u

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
	`)}function dn(){return ln(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nn}},`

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
	`)}function fn(){return ln(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${en}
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
	`)}function pn(){return ln(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function mn(){return ln(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Zt(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new sn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new sn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function gn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _n(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ve:j)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function vn(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function yn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:yt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function bn(e,t,n){let r=new WeakMap,i=new D;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Nt(h,p,m,u);g.type=ye,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Ce(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function xn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Sn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Cn(e,t,n,r,i,a){let o=new F(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new gt;u.setAttribute(`position`,new ge([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ge([0,2,0,0,2,0],2));let d=new He({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new mt(u,d),p=new _t(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new F(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}),c=new F(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _e(t,n),a===!0&&(l.format=A,l.type=he)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},At.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Sn[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var wn=new Oe,Tn=new _e(1,1),En=new Ue(1),Dn=new Nt,On=new O,kn=new Ft,An=[],jn=[],Mn=new Float32Array(16),Nn=new Float32Array(9),Pn=new Float32Array(4);function Fn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=An[i];if(a===void 0&&(a=new Float32Array(i),An[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function In(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ln(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Rn(e,t){let n=jn[t];n===void 0&&(n=new Int32Array(t),jn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function zn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(In(n,t))return;e.uniform2fv(this.addr,t),Ln(n,t)}}function Vn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(In(n,t))return;e.uniform3fv(this.addr,t),Ln(n,t)}}function Hn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(In(n,t))return;e.uniform4fv(this.addr,t),Ln(n,t)}}function Un(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(In(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ln(n,t)}else{if(In(n,r))return;Pn.set(r),e.uniformMatrix2fv(this.addr,!1,Pn),Ln(n,r)}}function Wn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(In(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ln(n,t)}else{if(In(n,r))return;Nn.set(r),e.uniformMatrix3fv(this.addr,!1,Nn),Ln(n,r)}}function Gn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(In(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ln(n,t)}else{if(In(n,r))return;Mn.set(r),e.uniformMatrix4fv(this.addr,!1,Mn),Ln(n,r)}}function Kn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(In(n,t))return;e.uniform2iv(this.addr,t),Ln(n,t)}}function Jn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(In(n,t))return;e.uniform3iv(this.addr,t),Ln(n,t)}}function Yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(In(n,t))return;e.uniform4iv(this.addr,t),Ln(n,t)}}function Xn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Zn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(In(n,t))return;e.uniform2uiv(this.addr,t),Ln(n,t)}}function Qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(In(n,t))return;e.uniform3uiv(this.addr,t),Ln(n,t)}}function $n(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(In(n,t))return;e.uniform4uiv(this.addr,t),Ln(n,t)}}function er(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function tr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?er(Tn):wn,n.setTexture2D(t||a,i)}function nr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||On,i)}function rr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?er(En):kn,n.setTextureCube(t||a,i)}function ir(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Dn,i)}function ar(e){switch(e){case 5126:return zn;case 35664:return Bn;case 35665:return Vn;case 35666:return Hn;case 35674:return Un;case 35675:return Wn;case 35676:return Gn;case 5124:case 35670:return Kn;case 35667:case 35671:return qn;case 35668:case 35672:return Jn;case 35669:case 35673:return Yn;case 5125:return Xn;case 36294:return Zn;case 36295:return Qn;case 36296:return $n;case 35678:case 36198:case 36298:case 36306:case 35682:return tr;case 35679:case 36299:case 36307:return nr;case 35680:case 36300:case 36308:case 36293:return rr;case 36289:case 36303:case 36311:case 36292:return ir}}function or(e,t){e.uniform1fv(this.addr,t)}function sr(e,t){let n=Fn(t,this.size,2);e.uniform2fv(this.addr,n)}function cr(e,t){let n=Fn(t,this.size,3);e.uniform3fv(this.addr,n)}function lr(e,t){let n=Fn(t,this.size,4);e.uniform4fv(this.addr,n)}function ur(e,t){let n=Fn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dr(e,t){let n=Fn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fr(e,t){let n=Fn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pr(e,t){e.uniform1iv(this.addr,t)}function mr(e,t){e.uniform2iv(this.addr,t)}function hr(e,t){e.uniform3iv(this.addr,t)}function gr(e,t){e.uniform4iv(this.addr,t)}function _r(e,t){e.uniform1uiv(this.addr,t)}function vr(e,t){e.uniform2uiv(this.addr,t)}function yr(e,t){e.uniform3uiv(this.addr,t)}function br(e,t){e.uniform4uiv(this.addr,t)}function xr(e,t,n){let r=this.cache,i=t.length,a=Rn(n,i);In(r,a)||(e.uniform1iv(this.addr,a),Ln(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?er(Tn):wn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Sr(e,t,n){let r=this.cache,i=t.length,a=Rn(n,i);In(r,a)||(e.uniform1iv(this.addr,a),Ln(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||On,a[e])}function Cr(e,t,n){let r=this.cache,i=t.length,a=Rn(n,i);In(r,a)||(e.uniform1iv(this.addr,a),Ln(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?er(En):kn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function wr(e,t,n){let r=this.cache,i=t.length,a=Rn(n,i);In(r,a)||(e.uniform1iv(this.addr,a),Ln(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Dn,a[e])}function Tr(e){switch(e){case 5126:return or;case 35664:return sr;case 35665:return cr;case 35666:return lr;case 35674:return ur;case 35675:return dr;case 35676:return fr;case 5124:case 35670:return pr;case 35667:case 35671:return mr;case 35668:case 35672:return hr;case 35669:case 35673:return gr;case 5125:return _r;case 36294:return vr;case 36295:return yr;case 36296:return br;case 35678:case 36198:case 36298:case 36306:case 35682:return xr;case 35679:case 36299:case 36307:return Sr;case 35680:case 36300:case 36308:case 36293:return Cr;case 36289:case 36303:case 36311:case 36292:return wr}}var Er=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ar(t.type)}},Dr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tr(t.type)}},Or=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},kr=/(\w+)(\])?(\[|\.)?/g;function Ar(e,t){e.seq.push(t),e.map[t.id]=t}function jr(e,t,n){let r=e.name,i=r.length;for(kr.lastIndex=0;;){let a=kr.exec(r),o=kr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ar(n,l===void 0?new Er(s,e,t):new Dr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Or(s),Ar(n,e)),n=e}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);jr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Nr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Pr=37297,Fr=0;function Ir(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Lr=new V;function Rr(e){At._getMatrix(Lr,At.workingColorSpace,e);let t=`mat3( ${Lr.elements.map(e=>e.toFixed(4))} )`;switch(At.getTransfer(e)){case xe:return[t,`LinearTransferOETF`];case Qe:return[t,`sRGBTransferOETF`];default:return Je(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function zr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ir(e.getShaderSource(t),r)}return i}function Br(e,t){let n=Rr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Vr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Hr(e,t){let n=Vr[t];return n===void 0?(Je(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ur=new G;function Wr(){return At.getLuminanceCoefficients(Ur),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ur.x.toFixed(4)}, ${Ur.y.toFixed(4)}, ${Ur.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Gr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Jr).join(`
`)}function Kr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function qr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Jr(e){return e!==``}function Yr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zr=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qr(e){return e.replace(Zr,$r)}function $r(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Qr(n)}var ei=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ti(e){return e.replace(ei,ni)}function ni(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ri(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ii={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ai(e){return ii[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var oi={302:`ENVMAP_MODE_REFRACTION`};function si(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:oi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ci={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function li(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ci[e.combine]||`ENVMAP_BLENDING_NONE`}function ui(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ai(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=si(n),d=li(n),f=Gr(n),p=Kr(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Jr).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Jr).join(`
`),g.length>0&&(g+=`
`)):(h=[ri(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Jr).join(`
`),g=[ri(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:Hr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,Br(`linearToOutputTexel`,n.outputColorSpace),Wr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Jr).join(`
`)),o=Qr(o),o=Yr(o,n),o=Xr(o,n),s=Qr(s),s=Yr(s,n),s=Xr(s,n),o=ti(o),s=ti(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Nr(i,i.VERTEX_SHADER,v),x=Nr(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=zr(i,b,`vertex`),n=zr(i,x,`fragment`);yt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Je(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Mr(i,m),w=qr(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Pr)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Fr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var di=0,fi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pi(e),t.set(e,n)),n}},pi=class{constructor(e){this.id=di++,this.code=e,this.usedTimes=0}};function mi(e){return e===1030||e===37490||e===36285}function hi(e,t,n,r,i,a){let o=new ie,s=new fi,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&Je(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ht[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,P=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,Pe=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let Re=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Re.length-1:null,envMapSize:re?Re[0].width:null,aoMap:ie,lightMap:ae,bumpMap:P,normalMap:F,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&mi(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Pe,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:P&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(F||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&At.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&At.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ht[t];n=ct.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new ui(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function gi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function _i(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||_i),r.length>1&&r.sort(t||vi),i.length>1&&i.sort(t||vi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function bi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new yi,e.set(t,[i])):n>=r.length?(i=new yi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function xi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new Be};break;case`SpotLight`:n={position:new G,direction:new G,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new Be,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new Be,groundColor:new Be};break;case`RectAreaLight`:n={color:new Be,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function Si(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ci=0;function wi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ti(e){let t=new xi,n=Si(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new Et,o=new Et;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(wi);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ci++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ei(e){let t=new Ti(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Di(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ei(e),t.set(n,[a])):r>=i.length?(a=new Ei(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Oi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ki=`uniform sampler2D shadow_pass;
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
}`,Ai=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],ji=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Mi=new Et,Ni=new G,Pi=new G;function Fi(e,t,n){let r=new oe,i=new Ce,a=new Ce,o=new D,s=new at,c=new R,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Oi,fragmentShader:ki}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new gt;m.setAttribute(`position`,new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new mt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(Je(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){Je(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){Je(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new F(i.x,i.y,{format:bt,type:E,minFilter:ce,magFilter:ce,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new _e(i.x,i.y,ye),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=te,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=dt,d.map.depthTexture.magFilter=dt}else l.isPointLight?(d.map=new Zt(i.x),d.map.depthTexture=new Ue(i.x,be)):(d.map=new F(i.x,i.y),d.map.depthTexture=new _e(i.x,i.y,be)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=te,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ce,d.map.depthTexture.magFilter=ce):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=dt,d.map.depthTexture.magFilter=dt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ni.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ni),Pi.copy(e.position),Pi.add(Ai[t]),e.up.copy(ji[t]),e.lookAt(Pi),e.updateMatrixWorld(),n.makeTranslation(-Ni.x,-Ni.y,-Ni.z),Mi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Mi,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new F(i.x,i.y,{format:bt,type:E}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ii(e,t){function n(){let t=!1,n=new D,r=null,i=new D(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ut[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Be(0,0,0),T=0,E=!1,O=null,k=null,A=null,j=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,ne=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),M=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(N)[1]),M=ne>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),F=new D().fromArray(ae),oe=new D().fromArray(P);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),le(e.CULL_FACE),ge(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:yt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:yt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:yt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:yt(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function ye(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function be(t){t!==A&&(M&&e.lineWidth(t),A=t)}function xe(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(j!==n||ee!==r)&&(j=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+te-1),re!==t&&(e.activeTexture(t),re=t)}function we(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+te-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Te(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){yt(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){yt(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){yt(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){yt(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){yt(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){yt(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){yt(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){yt(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){yt(`WebGLState:`,e)}}function Fe(){try{e.texImage3D(...arguments)}catch(e){yt(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))}function ze(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ve(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function L(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Be(0,0,0),T=0,E=!1,O=null,k=null,A=null,j=null,ee=null,F.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:Fe,pixelStorei:Le,getParameter:Ie,updateUBOMapping:I,uniformBlockBinding:Ve,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Re,viewport:ze,reset:L}}function Li(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):de(`canvas`)}function v(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Je(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Je(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Je(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||Je(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xe:At.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Je(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){j(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),ee(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function j(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function ee(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ne=0;function N(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&Se(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Je(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Je(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[We]:e.REPEAT,[Ze]:e.CLAMP_TO_EDGE,[Ge]:e.MIRRORED_REPEAT},P={[dt]:e.NEAREST,[qe]:e.NEAREST_MIPMAP_NEAREST,[kt]:e.NEAREST_MIPMAP_LINEAR,[ce]:e.LINEAR,[Pe]:e.LINEAR_MIPMAP_NEAREST,[Ie]:e.LINEAR_MIPMAP_LINEAR},F={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Je(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,P[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,P[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,F[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=N(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=At.getPrimaries(At.workingColorSpace),r=o.colorSpace===``?null:At.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=we(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);oe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===A,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Le(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else Je(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?Je(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Le(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Te(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Te(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=At.getPrimaries(At.workingColorSpace),r=o.colorSpace===``?null:At.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);oe(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===A,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?Je(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(At.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Je(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):yt(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ne;return e>=i.maxTextures&&Je(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),oe(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?j(t):k(t))}m.clear(),d.clear()}}function Ri(e,t){function n(n,r=``){let i,a=At.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var zi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bi=`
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

}`,Vi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ot(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:zi,fragmentShader:Bi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hi=class extends w{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Vi,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Ce,C=null,w=null,E=new nt;E.viewport=new D;let O=new nt;O.viewport=new D;let k=[E,O],j=new lt,ee=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ke,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ke,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ke,b[e]=t),t.getHandSpace()};function N(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}ee=null,M=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Je(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Je(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?A:te,a=_.stencil?he:be);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new F(d.textureWidth,d.textureHeight,{format:ne,type:T,depthTexture:new _e(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new F(f.framebufferWidth,f.framebufferHeight,{format:ne,type:T,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=E.near=t,j.far=O.far=E.far=n,(ee!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,M=j.far),j.layers.mask=e.layers.mask|6,E.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ae(j,i);for(let e=0;e<a.length;e++)ae(a[e],i);j.projectionMatrix.copy(E.projectionMatrix),j.projectionMatrixInverse.copy(E.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),P(e,j,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ee*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let oe=null;function se(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new nt,o.layers.enable(n),o.viewport=new D,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ot,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ce=new Bt;ce.setAnimationLoop(se),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},Ui=new Et,Wi=new V;Wi.set(-1,0,0,0,1,0,0,0,1);function Gi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Fe(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ui.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Wi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ki(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Je(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Je(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var qi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function Yi(){return Ji===null&&(Ji=new De(qi,16,16,bt,E),Ji.name=`DFG_LUT`,Ji.minFilter=ce,Ji.magFilter=ce,Ji.wrapS=Ze,Ji.wrapT=Ze,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Xi=class{constructor(e={}){let{canvas:t=ae(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=T}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ee,it,Ct]),g=new Set([T,be,pe,he,re,se]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],w=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,A=!1,j=null,te=null,M=null,ne=null;this._outputColorSpace=tt;let N=0,ie=0,P=null,ce=-1,le=null,ue=new D,de=new D,me=null,ge=new Be(0),_e=0,ve=t.width,ye=t.height,xe=1,Se=null,Ce=null,we=new D(0,0,ve,ye),Te=new D(0,0,ve,ye),Ee=!1,De=new oe,Oe=new fe,ke=!1,Ae=!1,Me=new Et,Ne=new G,Pe=new D,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Re(){return P===null?xe:1}let I=n;function Ve(e,n){return t.getContext(e,n)}let L,He,R,Ue,z,B,We,Ge,Ke,qe,V,Ye,Xe,Ze,Qe,$e,et,nt,rt,at,ot,st,ct;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,dt,!1),t.addEventListener(`webglcontextrestored`,ft,!1),t.addEventListener(`webglcontextcreationerror`,pt,!1),I===null){let t=`webgl2`;if(I=Ve(t,e),I===null)throw Ve(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}lt()}catch(e){throw t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),yt(`WebGLRenderer: `+e.message),e}function lt(){L=new gn(I),L.init(),ot=new Ri(I,L),He=new Yt(I,L,e,ot),R=new Ii(I,L),He.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),te=I.createFramebuffer(),M=I.createFramebuffer(),ne=I.createFramebuffer(),Ue=new yn(I),z=new gi,B=new Li(I,L,R,z,He,ot,Ue),We=new hn(k),Ge=new Vt(I),st=new qt(I,Ge),Ke=new _n(I,Ge,Ue,st),qe=new xn(I,Ke,Ge,st,Ue),nt=new bn(I,He,B),Qe=new Xt(z),V=new hi(k,We,L,He,st,Qe),Ye=new Gi(k,z),Xe=new bi,Ze=new Di(L),et=new Kt(k,We,R,qe,p,s),$e=new Fi(k,qe,He),ct=new Ki(I,Ue,He,R),rt=new Jt(I,L,Ue),at=new vn(I,L,Ue),Ue.programs=V.programs,k.capabilities=He,k.extensions=L,k.properties=z,k.renderLists=Xe,k.shadowMap=$e,k.state=R,k.info=Ue}m!==1009&&(O=new Cn(m,t.width,t.height,o,r,i));let ut=new Hi(k,I);this.xr=ut,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=L.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=L.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&(xe=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){ut.isPresenting?Je(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*xe,ye*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)yt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Je(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}O.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),R.viewport(ue.copy(we).multiplyScalar(Re()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),R.scissor(de.copy(Te).multiplyScalar(Re()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){R.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=et.getClearColor(),r=et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),et.dispose(),Xe.dispose(),Ze.dispose(),B.dispose(),z.dispose(),We.dispose(),qe.dispose(),Ke.dispose(),st.dispose(),ct.dispose(),V.dispose(),ut.dispose(),ut.removeEventListener(`sessionstart`,U),ut.removeEventListener(`sessionend`,bt),xt.stop()};function dt(e){e.preventDefault(),ze(`WebGLRenderer: Context Lost.`),A=!0}function ft(){ze(`WebGLRenderer: Context Restored.`),A=!1;let e=Ue.autoReset,t=$e.enabled,n=$e.autoUpdate,r=$e.needsUpdate,i=$e.type;lt(),Ue.autoReset=e,$e.enabled=t,$e.autoUpdate=n,$e.needsUpdate=r,$e.type=i}function pt(e){yt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mt(e){let t=e.target;t.removeEventListener(`dispose`,mt),H(t)}function H(e){ht(e),z.remove(e)}function ht(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){V.releaseProgram(e)}),e.isShaderMaterial&&V.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Fe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Pt(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ke.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;st.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=Ge.get(c),g=at,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Re()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Re()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(L.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ge.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),ke===!0&&Qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,kt(e,t,r),e.side=0,e.needsUpdate=!0,kt(e,t,r),e.side=2):kt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),x=Ze.get(n),x.init(t),w.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),j!==null&&j.updateLights(x.state.lightsArray),Ae=this.localClippingEnabled,ke=Qe.init(this.clippingPlanes,Ae),ke===!0&&Qe.setGlobalState(this.clippingPlanes,t),j!==null&&$e.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),x=w.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}L.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function U(){xt.stop()}function bt(){xt.start()}let xt=new Bt;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,ut.setAnimationLoop(e),e===null?xt.stop():xt.start()},ut.addEventListener(`sessionstart`,U),ut.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){yt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(A===!0)return;j!==null&&j.renderStart(e,t);let n=ut.enabled===!0&&ut.isPresenting===!0,r=O!==null&&(P===null||n)&&O.begin(k,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(t),t=ut.getCamera()),e.isScene===!0&&e.onBeforeRender(k,e,t,P),x=Ze.get(e,w.length),x.init(t),x.state.textureUnits=B.getTextureUnits(),w.push(x),Me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Oe.setFromArrayCamera(t):De.setFromProjectionMatrix(Me,je,t.reversedDepth),Ae=this.localClippingEnabled,ke=Qe.init(this.clippingPlanes,Ae),b=Xe.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let e=k.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,k.sortObjects)}St(e,t,0,k.sortObjects),b.finish(),j!==null&&j.updateLights(x.state.lightsArray),k.sortObjects===!0&&b.sort(Se,Ce),Le=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Le&&et.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ke===!0&&Qe.beginShadows();let i=x.state.shadowsArray;if($e.render(i,e,t),ke===!0&&Qe.endShadows(),(r&&O.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)W(n,r,e,i[t]);Le&&et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wt(b,e,n,n.viewport)}}else r.length>0&&W(n,r,e,t),Le&&et.render(e),wt(b,e,t)}P!==null&&ie===0&&(B.updateMultisampleRenderTarget(P),B.updateRenderTargetMipmap(P)),r&&O.end(k),e.isScene===!0&&e.onAfterRender(k,e,t),st.resetDefaultState(),ce=-1,le=null,w.pop(),w.length>0?(x=w[w.length-1],B.setTextureUnits(x.state.textureUnits),ke===!0&&Qe.setGlobalState(k.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,j!==null&&j.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Oe:De;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Pe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Me);let i=qe.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Pe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Oe:De;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=qe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Pe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Pe.copy(e.boundingSphere.center)),Pe.applyMatrix4(e.matrixWorld).applyMatrix4(Me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Pe.z,s,t)}}else a.visible&&b.push(e,i,a,n,Pe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function wt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ke===!0&&Qe.setGlobalState(k.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function W(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=L.has(`EXT_color_buffer_half_float`)||L.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new F(1,1,{generateMipmaps:!0,type:e?E:T,minFilter:Ie,samples:Math.max(4,He.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*k.transmissionResolutionScale,o.w*k.transmissionResolutionScale);let s=k.getRenderTarget(),c=k.getActiveCubeFace(),l=k.getActiveMipmapLevel();k.setRenderTarget(a),k.getClearColor(ge),_e=k.getClearAlpha(),_e<1&&k.setClearColor(0xffffff,.5),k.clear(),Le&&et.render(n);let u=k.toneMapping;k.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ke===!0&&Qe.setGlobalState(k.clippingPlanes,r),Tt(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),L.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Dt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}k.setRenderTarget(s,c,l),k.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),k.toneMapping=u}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Dt(o,t,n,s,l,c)}}function Dt(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(k,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(k,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=2):k.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(k,t,n,r,i,a)}function Ot(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function kt(e,t,n){t.isScene!==!0&&(t=Fe);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=V.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=V.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=We.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=V.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,k),d=V.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Qe.uniform),Nt(e,s),r.needsLights=It(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ot(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function jt(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=kt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Mr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t,n,r,i){t.isScene!==!0&&(t=Fe),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?k.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:At.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=We.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=k.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(ke===!0&&(Ae===!0||e!==le)){let t=e===le&&r.id===ce;Qe.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Qe.numPlanes||v.numIntersection!==Qe.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ot(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?jt(r,t,i,s,h):kt(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,w,v));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=v.uniforms;if(R.useProgram(w.program)&&(T=!0,E=!0,D=!0),r.id!==ce&&(ce=r.id,E=!0),T||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(I,`projectionMatrix`,e.projectionMatrix),O.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(I,Ne.setFromMatrixPosition(e.matrixWorld)),He.logarithmicDepthBuffer&&O.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,E=!0,D=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&O.setValue(I,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&O.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&O.setValue(I,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&O.setValue(I,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){O.setOptional(I,i,`bindMatrix`),O.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(I,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(O.setOptional(I,i,`batchingTexture`),O.setValue(I,`batchingTexture`,i._matricesTexture,B),O.setOptional(I,i,`batchingIdTexture`),O.setValue(I,`batchingIdTexture`,i._indirectTexture,B),O.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(I,`batchingColorTexture`,i._colorsTexture,B));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&nt.update(i,n,w),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=Yi()),E){if(O.setValue(I,`toneMappingExposure`,k.toneMappingExposure),v.needsLights&&Ft(A,D),a&&r.fog===!0&&Ye.refreshFogUniforms(A,a),Ye.refreshMaterialUniforms(A,r,xe,ye,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}Mr.upload(I,Mt(v),A,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Mr.upload(I,Mt(v),A,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(I,`center`,i.center),O.setValue(I,`modelViewMatrix`,i.modelViewMatrix),O.setValue(I,`normalMatrix`,i.normalMatrix),O.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ct.update(n,w),ct.bind(n,w)}}return w}function Ft(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function It(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,N=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),me=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(me),ce=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),me=e.scissorTest}else ue.copy(we).multiplyScalar(xe).floor(),de.copy(Te).multiplyScalar(xe).floor(),me=Ee;if(n!==0&&(r=te),R.bindFramebuffer(I.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(me),i){let r=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function Lt(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=He.textureFormatReadable(e.format),t.__typeReadable=He.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){yt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Lt(o);if(u.__formatReadable===!1){yt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){yt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,ot.convert(c),ot.convert(l),a)}finally{let e=P===null?null:z.get(P).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=Lt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,ot.convert(l),ot.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=P===null?null:z.get(P).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await C(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ot.convert(t.format),_=ot.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=I.TEXTURE_2D),R.activeTexture(I.TEXTURE0),R.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(I.UNPACK_ROW_LENGTH),b=R.getParameter(I.UNPACK_IMAGE_HEIGHT),x=R.getParameter(I.UNPACK_SKIP_PIXELS),S=R.getParameter(I.UNPACK_SKIP_ROWS),C=R.getParameter(I.UNPACK_SKIP_IMAGES);R.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(I.UNPACK_SKIP_PIXELS,l),R.pixelStorei(I.UNPACK_SKIP_ROWS,u),R.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(I.READ_FRAMEBUFFER,M),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(I.UNPACK_ROW_LENGTH,y),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(I.UNPACK_SKIP_PIXELS,x),R.pixelStorei(I.UNPACK_SKIP_ROWS,S),R.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){N=0,ie=0,P=null,R.reset(),st.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}},J=1582384,Zi=1532024,Y=594714,Qi=0xddd2ac,$i=0xf2a241,ea=8249845,ta=8228249,na=[-1,1];function ra(e,t){let n=t*15.8;for(let r=0;r<4;r++){let i=-24+r*16;e.box(n,1.92,i,3.6,3.88,15.88,t>0?2642275:9650475,`steel`,.34),e.box(n,3.84,i,3.34,.47,15.77,ta,`iron`,.21),e.box(n-t*1.8,2.11,i,.055,1.76,15.36,Y,`glass`);for(let r of[.35,.51,1.04,3.18])e.box(n-t*1.805,r,i,.028,.069,15.64,r>1?$i:Qi,`steel`);for(let t of[-1,1]){e.box(n,4.12,i+t*3.86,2.48,.34,4.76,J,`steel`,.12);for(let r=-6;r<=6;r++)e.box(n,4.3,i+t*3.86+r*.28,2.17,.04,.13,ta)}for(let n=-3;n<=3;n++){let a=i+n*2.12;if(n===2||n===-2){e.box(t*13.94,1.63,a,.11,3.15,1.88,7504009,`iron`,.045),e.box(t*13.87,1.48,a,.04,2.96,.048,J);for(let n of[-1,1])e.box(t*13.873,2.08,a+.47*n,.05,1.32,.62,J,`plain`,.024),e.box(t*13.84,2.08,a+.47*n,.035,1.23,.55,2705743,`glass`),e.cyl(t*13.82,1.16,a+.36*n,.055,.086,0xfc9944,`light`,`x`),e.box(t*13.839,.25,a+.47*n,.05,.14,.73,0xcca753);e.box(t*13.87,3.39,a,.056,.19,1.6,Y),e.label(`NOT IN SERVICE`,t*13.837,3.39,a,1.37,.118,$i,-t*H)}else{e.box(t*13.945,2.09,a,.09,1.36,1.92,ta,`iron`,.042),e.box(t*13.886,2.09,a,.05,1.275,1.82,(r*5+n+3)%3?2570562:9334866,`glass`),e.box(t*13.85,2.62,a,.03,.048,1.62,(r+n)%3?4092027:0xc58450,`light`),e.box(t*13.84,2.08,a,.04,1.26,.044,Y);for(let n of[-1,1])e.box(t*13.85,1.73,a+.48*n,.04,.51,.51,J,`plain`,.017)}}e.label(`LIN 04`,t*13.96,.776,i,2.61,.36,Qi,-t*H)}}function ia(e,t,n,r,i,a,o,s=Qi,c=0){let l=c?-1:1;e.box(t,n,r,i,a,.12,J,`iron`,.035),e.box(t,n+a*.415,r+.067*l,i*.96,.038,.015,s,`light`),e.label(o,t,n-.027,r+.072*l,i*.83,a*.58,s,c)}function aa(e,t){let{x:n,w:r,h:i,d:a,z:o,kind:s}=t,c=i/2;if(e.plane(n,.018,o,r*2.35,a*2.84,Y,`shade`,0,!0),s===`bench`){for(let t=0;t<4;t++){let r=n-1.41+t*.94;e.box(r,.49,o,.87,.12,.73,8998969,`steel`,.055),e.box(r,.79,o-.36,.85,.45,.091,7488304,`steel`,.042,[-.12,0,0]),e.box(r,.775,o-.35,.775,.027,.15,J),e.box(r+.423,.623,o,.039,.25,.59,ta,`iron`,.018)}e.box(n,.382,o,r,.13,.14,J,`iron`);for(let t of na)e.box(n+t*1.22,.19,o,.086,.38,.68,J,`iron`)}else if(s===`clock`){e.box(n,1.51,o,.49,3.02,.49,J,`iron`,.056),e.box(n,.31,o,.72,.62,.72,ta,`iron`,.04),e.cyl(n,3.68,o,.88,.44,Y,`iron`,`z`,56);for(let t of na){e.cyl(n,3.68,o+t*.226,.782,.027,0xf7d7a1,`light`,`z`,60);for(let n=0;n<60;n++){let r=n*Math.PI/30;e.box(.7*Math.sin(r),3.68+.7*Math.cos(r),o+t*.251,n%5?.012:.045,n%5?.047:.111,.015,Y,`plain`,0,[0,0,-r])}for(let[n,r]of[[17/60,.65],[17/720,.42]]){let i=n*2*Math.PI*t;e.rod([0,3.68,o+t*.28],[Math.sin(i)*r,3.68+Math.cos(i)*r,o+t*.28],.031,Y)}e.cyl(n,3.68,o+t*.3,.06,.025,0xb94c22,`plain`,`z`),ia(e,n,2.48,o+t*.28,1.62,.48,`00:17`,$i,t===1?0:Math.PI)}ia(e,0,1.48,o+.253,.68,.83,`04`,ea)}else if(s===`advert`||s===`info`){e.box(n,c,o,r,i,a,J,`iron`,.078);for(let t of na){let l=o+t*(a*.5+.018),u=t>0?0:Math.PI;e.box(n,c,l,r-.18,i-.35,.034,1127239),e.label(s===`advert`?`PLATFORM`:`ARRIVALS`,n,2.16,l+.023*t,r*.75,.214,Qi,u),e.label(s===`advert`?`04`:`00:17`,n,1.49,l+.023*t,r*.66,.81,ea,u),e.label(s===`advert`?`MONT VALE`:`LAST TRAIN`,n,.79,l+.023*t,r*.73,.22,Qi,u);for(let i of[.48,1.96,2.36])e.box(n,i,l+.021*t,r-.28,.019,.022,ea,`light`);e.plane(n,1.76,l+.05*t,3.9,3.8,1661817,`aura`,u)}}else if(s===`gate`)e.box(n,c,o,r,i,a,7767433,`steel`,.09),e.box(n,1,o,r+.012,.18,a+.03,J,`glass`,.055),e.box(n,1.09,o+.43,.24,.058,.35,Y,`glass`,.022),e.box(n,1.122,o+.43,.164,.012,.18,ea,`light`),e.box(n,.9,o+.839,.15,.056,.015,6356932,`light`);else if(s===`lockers`){let t=n>0?8:6;e.box(n,c,o,r,i,a,J,`steel`,.056);for(let i=0;i<t;i++)for(let a=0;a<3;a++){let s=n-r/2+(i+.5)*r/t,c=.455+.73*a;if(!(n>0&&i===4&&a===1)){e.box(s,c,o+.676,r/t-.035,.699,.052,6518145,`steel`,.015),e.box(s+.235,c,o+.721,.123,.213,.046,Y),e.cyl(s+.235,c,o+.758,.036,.042,ta,`light`,`z`,12);for(let t=0;t<3;t++)e.box(s,c+.196+.036*t,o+.709,.322,.012,.018,Y)}}ia(e,n,2.692,o+.32,3.16,.606,`LOCKERS`,$i);for(let t of na)e.box(n+t,2.48,o+.264,.044,.29,.04,J)}else if(s===`punch`){e.box(n,.401,o,1.02,.802,.754,J,`steel`,.05),e.box(n,1.067,o,r,.62,a,0xa45724,`steel`,.072),e.box(n,1.095,o+.446,1.018,.373,.039,J,`iron`,.019),e.box(n,1.104,o+.473,.783,.139,.03,Y),e.box(n,1.058,o+.478,.55,.022,.049,J),e.box(n,1.224,o+.48,.66,.018,.019,$i,`light`),ia(e,n,.536,o+.39,.86,.31,`TICKETS`,$i);for(let t of na)e.cyl(t*.543,.882,o+.451,.041,.044,ta,`iron`,`z`,8)}else if(s===`column`){e.box(n,c,o,r,i,a,4340791,`steel`),e.box(n,.507,o,.68,1.014,.68,ta,`iron`,.05);for(let t of[1.1,1.29,3.11,4.66])e.box(n,t,o,.592,.123,.592,$i,`steel`);for(let t of na)e.box(n+.25*t,c,o,.073,i,.74,J,`iron`),e.rod([n,3.71,o],[n+t*2.02,5.39,o],.098,J,`iron`),e.box(n,4.27,o+.392*t,.313,.47,.09,0xffc574,`light`),e.plane(n,4.27,o+.49*t,4.64,4.64,0xa64a10,`aura`,t>0?0:Math.PI),e.label(`04`,n,2.54,o+t*.281,.344,.463,Qi,t>0?0:Math.PI)}else if(s===`door`){e.box(n,c,o,r,i,a,J,`iron`);for(let t of na)e.box(n+.736*t,1.44,o+.21,1.437,2.88,.09,Zi,`steel`),e.box(n+.736*t,1.92,o+.28,1.12,1.044,.091,1259331,`glass`),e.box(n+.736*t,1.1,o+.32,1.15,.11,.12,ta,`iron`);ia(e,n,3.35,o+.28,2.23,.631,`EXIT`,8387523),e.box(n,2.982,o+.33,2.96,.084,.15,4784058,`light`),e.plane(n,3,o+.46,6,3,955480,`aura`)}else if(s===`bin`)e.cyl(n,c,o,.363,i,3625828,`steel`,`y`,20),e.cyl(n,i,o,.365,.103,Y,`iron`,`y`,20),e.cyl(n,i-.16,o,.366,.075,$i,`steel`,`y`,20);else if(s===`kiosk`){e.box(n,c,o,r,i,a,J,`steel`,.114),e.box(n,1.788,o,r+.066,1.468,a+.068,3162956,`glass`,.03);for(let t of na)for(let r=-2;r<3;r++)e.box(n+1.976*t,1.8,o+1.47*r,.12,1.554,.071,ta);e.box(n,2.814,o,r+.133,.047,a+.11,$i,`light`),ia(e,n,2.736,o+a/2+.087,3.47,.7,`TICKETS`,Qi),ia(e,n,2.736,o-a/2-.087,3.47,.7,`TICKETS`,Qi,Math.PI)}else if(s===`facade`){let t=Math.sign(o);e.box(0,c,o,r,i,a,4543587,`wall`);for(let n=-5;n<6;n++){e.box(n*2.47,3.6,o-t*1.12,2.324,6.84,.16,1516337,`glass`);for(let r=0;r<8;r++)e.box(n*2.47,.654+r*.816,o-t*1.224,2.37,.073,.066,ta);e.box(n*2.47,6.6,o-t*1.32,1.745,.146,.154,(n+t)%3?0xa18153:4351618,`light`)}ia(e,0,5.01,o-t*1.45,11.758,1.39,`NORTH STATION`,Qi,t>0?Math.PI:0)}}function oa(e,t,n){e.environment=t.sky,e.fog=new N(3691888,.021);let r=new Ae(9682403,7824470,1.39),i=new st(8957662,1.62);i.position.set(-25,43,-4),i.castShadow=!0,Object.assign(i.shadow.camera,{left:-40,right:40,bottom:-40,top:40,near:.1,far:120}),i.shadow.mapSize.set(2048,2048),i.shadow.bias=-3e-4,i.shadow.normalBias=.025,i.shadow.autoUpdate=!1,i.shadow.needsUpdate=!0,e.add(r,i);let a=new W(t);a.box(0,-.19,0,42,.38,69,8491419,`road`);for(let e=-7;e<=7;e++)a.box(e*2,.003,0,.019,.005,64,J,`steel`);for(let e=-16;e<=16;e++)a.box(0,.003,e*2,28,.006,.018,J,`steel`);for(let e of na){ra(a,e);for(let t=-15;t<=15;t++){a.box(e*12.55,.011,t*2,.257,.012,1.99,0xd8aa51,`stripe`);for(let n=-4;n<=4;n++)a.box(e*12.55,.023,t*2+n*.211,.211,.015,.047,9594147,`steel`);a.box(e*12.98,.01,t*2,.097,.015,1.24,Qi,`stripe`),a.box(e*6.35,.009,t*2,.16,.014,1.965,J,`iron`);for(let n=-5;n<=5;n++)a.box(e*6.35,.018,t*2+n*.172,.144,.01,.033,ta);t%3==0&&a.plane(e*2,.012,t*2,.407,.235,0xb8ad8a,`plain`,.874*t,!0)}a.box(e*8.45,5.73,0,10.1,.176,64,4477008,`steel`);for(let t of[3.46,6.65,10.88,13.44])a.box(e*t,5.48,0,.138,.417,64,J,`iron`);for(let t=-5;t<=5;t++){a.box(e*8.45,5.441,t*6,10.1,.32,.211,J,`steel`),a.box(e*8.84,5.16,t*6,5.6,.162,.544,Y,`iron`),a.box(e*8.84,5.047,t*6,5.38,.083,.44,t%3?0xb9e5ee:0xffca77,`light`);for(let n of na)a.rod([e*8.4,5.23,t*6],[e*(8.4+n*4.7),5.69,t*6],.041,ta),a.box(e*3.44,5.24,t*6,.14,.061,5.8,0xffb661,`light`)}for(let t of[-18,15.8]){for(let n of[-1,1])a.rod([e*5.7+n,3.72,t],[e*5.7+n,5.74,t],.037,ta);ia(a,e*5.7,3.87,t,3.526,.875,`PLATFORM`,Qi),ia(a,e*5.7,3.87,t-.16,3.526,.875,`04`,ea,Math.PI)}for(let t=-5;t<6;t++){let n=12+5*Math.sin(t*4.91+e)+.6*Math.abs(t);a.box(e*28,n/2,t*9,12,n,8.89,2701379,`wall`);for(let r=0;r<4;r++)for(let i=1;i<4;i++)a.box(e*21.814,n-i*2.5,t*9+r*2.018-3.028,.31,1.29,1.44,(t+2*r+i)%4?2701377:0xd79867,`light`)}}for(let e of n.blocks)e.kind!==`train`&&aa(a,e);a.build(e);for(let[t,n,r,i,a]of[[-.4,3.2,18.9,0xffa049,16],[0,3.53,10.5,0xffdeb6,43],[2,4.1,-.6,0xffa148,21],[-5.2,4,-14,6345471,17],[4.6,3.8,-21.74,0xff9937,20],[-8.2,3.8,-27.8,5240017,12]]){let o=new Mt(i,a,9,1.87);o.position.set(t,n,r),e.add(o)}a.box(0,0,0,.48,.009,.204,Qi),a.box(0,.006,.04,.48,.006,.026,0xb45125),a.label(`17 / 04`,0,.007,-.017,.31,.047,J,0,!0);let o=a.build(e,!1);a.box(4.975,1.185,-23.31,.731,.708,.05,Y,`rubber`),a.box(4.975,1.04,-23.25,.624,.031,.147,ta,`iron`),a.build(e,!1),a.box(.35,0,0,.717,.697,.05,0xc9602e,`steel`,.012),a.label(`17`,.299,0,.029,.352,.277,0xf4deb2),a.box(.61,0,.029,.102,.213,.041,Y),a.cyl(.61,0,.064,.036,.042,$i,`light`,`z`,12);for(let e=0;e<3;e++)a.box(.35,.195+e*.039,.026,.313,.013,.008,Y);let s=a.build(e,!1);s.position.set(4.621,1.185,-23.181),a.box(0,0,0,.256,.172,.037,2566433,`iron`,.009),a.box(0,.008,.02,.231,.119,.013,Qi,`plain`,.005),a.box(0,.042,.028,.226,.039,.004,0xb64827),a.label(`04`,-.084,.044,.033,.037,.033,Qi);for(let e of na)a.cyl(.055*e,-.013,.032,.031,.014,Y,`plain`,`z`,22),a.cyl(.055*e,-.013,.043,.016,.012,ta,`iron`,`z`,10),a.cyl(.055*e,-.013,.051,.009,.006,Y,`plain`,`z`,7);let c=a.build(e,!1),l=U(e,new Ve(2,1),new xt({transparent:!0,map:t.glow,depthWrite:!1,blending:2,color:0xfd8534}),0,1.27,18.622);return{sky:r,sun:i,update(e,t){let n=e.reducedMotion?e.stage===3&&e.story.hold>.13?.63:0:e.story.hold;o.visible=e.stage===0,o.position.set(0,1.085,18.566+.22*n);let r=e.stage>=4?1:e.stage===3?Math.min(1,n*2):0;s.rotation.y=-r*1.74,c.visible=e.stage===3&&r>.21,c.position.set(4.975,1.15,-23.244+Math.max(0,n-.5)*.52),l.visible=e.stage===0||e.stage>=3,e.stage===3?l.position.set(4.98,1.2,-23.18):e.stage===4?l.position.set(-8.2,2.98,-29.45):l.position.set(0,1.22,18.63),l.material.opacity=e.reducedMotion?.6:.52+.23*Math.sin(t*2.4)}}}function sa(e,t){let n=0xc28764,r=3678491,i=L(t,0,.133,0);e.put(new Te(1,28,24).scale(.115,.153,.133),0,.128,-.028,n,`rubber`),e.ball(0,.119,-.149,.014,.046,.02,n,`rubber`);for(let t of na)e.ball(t*.059,.113,-.122,.042,.048,.027,n,`rubber`),e.ball(t*.112,.132,-.02,.021,.038,.024,0xb47d5d),e.ball(t*.097,.134,-.078,.017,.064,.031,2628380,`fabric`),e.ball(t*.048,.159,-.15,.035,.006,.006,r,`plain`,[0,-t*.24,t*.059]),e.ball(t*.078,.158,-.135,.014,.004,.005,r,`plain`,[0,-t*.5,-t*.29]),e.ball(t*.044,.137,-.15,.032,.017,.006,0xab6a50,`plain`,[0,-t*.23,t*.06]),e.ball(t*.044,.12,-.151,.029,.005,.004,n,`plain`,[0,-t*.23,t*.15]);let a=new Te(1,36,24),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getY(e),r=o.getZ(e),i=Math.max(0,-r)**3*Math.exp(-22*t*t);o.setXYZ(e,t*.131,.047+n*.073+i*.055,-.041+r*.155-.014*i)}a.computeVertexNormals(),e.put(a,0,0,0,2307136,`fabric`);for(let t of na){let n=[[0,.115,-.179],[.045*t,.103,-.154],[.086*t,.109,-.115],[.119*t,.134,-.048]];for(let t=1;t<n.length;t++)e.rod(n[t-1],n[t],.0034,3491411,`fabric`);for(let n=0;n<3;n++)e.rod([t*.031,.013+n*.017,-.196],[t*.09,.023+n*.015,-.155],.003,4280666,`fabric`);e.rod([.12*t,.026,-.073],[.116*t,.103,-.024],.0045,J,`fabric`)}e.cyl(0,.001,-.018,.157,.099,8862753,`fabric`,`y`,24,.168),e.build(t,!1);for(let t of na){let n=t*.043,i=n+t*.003;e.ball(n,0,-.154,.025,.009,.006,0xe7d6c7,`plain`,[0,-t*.26,t*.069]),e.ball(i,.001,-.159,.0094,.0095,.0032,5781290,`rubber`),e.ball(i,.002,-.162,.0058,.0064,.0021,1183503,`rubber`),e.ball(i-.003,.005,-.164,.0019,.0017,.001,Qi,`light`),e.ball(n,.008,-.157,.025,.0027,.0035,r,`plain`,[0,-t*.245,t*.051]),e.rod([n+t*.013,.007,-.156],[n+t*.031,.01,-.145],.0023,r)}return e.build(i,!1),i}function ca(e,n,r,i=null){let a=new zt,o=L(a),c=L(o,0,1.49,-.018),l=new W(e),u=i?3764329:n===1?4544359:6510407,d=n===1?5649956:2367518;l.cyl(0,.882,0,.196,.462,u,`fabric`,`y`,16,.236),l.box(0,1.21,0,.452,.596,.324,u,`fabric`,.111),l.box(0,1.236,-.164,.055,.587,.035,J,`fabric`,.012);for(let e=0;e<5;e++)l.cyl(0,.85+.115*e,-.19,.014,.021,ta,`plain`,`z`,9);for(let e of na)l.rod([e*.171,1.469,-.102],[e*.044,1.217,-.171],.043,J,`fabric`),l.box(e*.146,.97,-.155,.114,.032,.037,Y,`plain`,.008,[0,0,.43*e]),l.ball(e*.22,1.381,0,.1,.118,.121,u,`fabric`),l.rod([e*.213,1.399,0],[e*.285,1.1,-.064],.082,u,`fabric`,13,.095);let f=i?L(o,.284,1.1,-.064):null;if(i){l.rod([-.281,1.1,-.064],[-.158,1.314,-.232],.068,u,`fabric`,16,.081),l.box(-.164,1.333,-.233,.084,.162,.063,J,`rubber`,.016,[0,0,.17]),l.rod([-.192,1.394,-.217],[-.216,1.552,-.209],.006,Y),l.ball(-.145,1.302,-.265,.063,.072,.038,J,`fabric`);for(let e=0;e<4;e++)l.box(-.14,1.264+.024*e,-.29,.101,.023,.03,1648174,`rubber`,.01,[0,0,-.05]);l.box(-.154,1.386,-.268,.042,.009,.006,ea,`light`),l.build(o,!1),l.rod([0,0,0],[-.026,-.296,-.061],.068,u,`fabric`,16,.079),l.ball(0,.006,.001,.082,.083,.087,u,`fabric`),l.rod([-.022,-.253,-.053],[-.026,-.293,-.061],.068,J,`fabric`,16),l.ball(-.029,-.336,-.068,.052,.086,.059,J,`fabric`);for(let e=0;e<4;e++)l.rod([-.03,-.354,-.101+e*.022],[-.04,-.428,-.103+e*.023],.014,Y);l.build(f,!1)}else{l.rod([-.282,1.1,-.064],[.043,1.223,-.293],.067,u,`fabric`,14,.08),l.ball(.077,1.239,-.305,.078,.058,.051,Y),l.rod([.286,1.1,-.064],[.246,.813,-.145],.066,u,`fabric`,12,.084),l.ball(.24,.796,-.146,.066,.077,.068,Y),l.rod([-.057,1.188,-.225],[-.012,1.201,-.262],.074,d),l.cyl(-.03,1.22,-.308,.045,.029,0xc39c63,`iron`,`z`,22),l.cyl(-.03,1.22,-.324,.036,.008,0xefe1c2,`light`,`z`,24);for(let e=0;e<12;e++){let t=e*Math.PI/6;l.cyl(-.03-.031*Math.sin(t),1.22+.031*Math.cos(t),-.329,.0018,.003,Y,`plain`,`z`,6)}for(let e of[60,720]){let t=(r?8:17)*2*Math.PI/e,n=e===60?.029:.02;l.rod([-.03,1.22,-.332],[-.03-n*Math.sin(t),1.22+n*Math.cos(t),-.332],.0023,Y)}}for(let e of na){l.rod([e*.113,1.369,-.164],[e*.035,1.248,-.179],.007,ta);for(let t=0;t<4;t++)l.box(e*(.11+.016*t),.996-.007*t,-.173,.011,.005,.005,ta);l.cyl(.14*e,1.376,-.166,.009,.014,0xb6996a,`iron`,`z`,10)}if(!i){l.box(.266,.509,-.086,.144,.373,.52,d,`fabric`,.032);for(let e of na)l.box(.266,.687,-.085+.111*e,.053,.164,.031,Y),l.box(.266,.514,-.085+.157*e,.153,.384,.031,J);l.box(.266,.76,-.086,.045,.03,.239,Y)}if(i){l.ball(0,1.442,.062,.247,.132,.19,1849409,`fabric`);for(let e of na){l.rod([e*.194,1.44,-.12],[e*.135,1.358,-.207],.018,Qi,`fabric`),l.rod([e*.2,1.4,-.099],[e*.102,1.293,-.186],.008,$i);for(let t=0;t<4;t++)l.box(e*.111,.964+t*.067,-.156,.182,.058,.048,3234132,`fabric`,.021);let t=t=>[e*(.213+.072*t),1.399-.299*t,-.064*t];for(let[e,n,r,i]of[[.27,.097,.014,J],[.38,.094,.15,$i],[.48,.093,.018,Qi],[.67,.09,.023,2967881]])l.rod(t(e),t(e+r),n,i,`fabric`,24,n+.001)}l.box(.041,1.366,-.188,.149,.118,.039,Qi,`plain`,.006),l.label(i,.041,1.362,-.209,.095,.068,Y,Math.PI),l.box(.041,1.406,-.211,.131,.013,.006,0xc64528),l.box(0,1.216,.153,.366,.437,.221,2505797,`fabric`,.038),l.box(0,1.21,.255,.299,.304,.076,1978426,`fabric`,.03),l.label(`NING`,0,1.299,.298,.204,.06,Qi),l.box(0,1.17,.301,.32,.064,.043,$i,`fabric`,.01);for(let e of na)l.box(.104*e,1.12,.333,.036,.135,.028,J)}l.build(o,!1);let p=i?sa(l,c):null;if(!i){l.ball(0,.127,-.028,.128,.17,.137,9525305),l.ball(0,.042,-.054,.137,.099,.157,J,`fabric`),l.cyl(0,.007,-.016,.165,.124,n===1?7877928:2505545,`fabric`,`y`,20),l.ball(0,.117,-.161,.022,.034,.025,9854022);for(let e=0;e<4;e++)l.rod([-.103,.062+e*.011,-.161],[.096,.066+e*.011,-.174],.012,2503748,`fabric`,12);for(let e of na)l.ball(.056*e,.149,-.152,.062,.042,.02,Y),l.ball(.056*e,.151,-.162,.052,.031,.023,3558232,`glass`),l.rod([e*.122,.153,-.132],[e*.128,.144,-.004],.009,Y),l.ball(.124*e,.129,-.01,.019,.037,.029,8606525);l.box(0,.16,-.184,.029,.008,.009,Y)}if(i){c.scale.set(.82,.873,.87);let e=0xab5426;for(let e of na)l.ball(.115*e,.102,.032,.045,.131,.083,2233878,`fabric`),l.box(.142*e,.101,-.017,.021,.096,.034,J,`plain`,.008);l.ball(0,.237,-.021,.154,.142,.164,e,`fabric`),l.cyl(0,.219,-.021,.16,.077,e,`fabric`,`y`,36);for(let e=0;e<54;e++){let t=2*Math.PI*e/54;l.cyl(.159*Math.sin(t),.217,-.021+.159*Math.cos(t),.006,.076,8929053,`plain`,`y`,6)}l.box(.025,.221,-.18,.055,.048,.015,2502444,`plain`,.003),l.label(`03`,.025,.221,-.19,.042,.03,Qi,Math.PI),l.ball(0,.124,.101,.119,.149,.088,2693401,`fabric`),l.ball(0,.119,.165,.065,.074,.065,2430999,`fabric`)}else l.ball(0,.239,-.009,.146,.116,.164,u,`fabric`),l.cyl(0,.236,-.018,.153,.078,J,`fabric`,`y`,24,.147),l.ball(0,.203,-.127,.152,.018,.134,u,`fabric`,[-.139,0,0]);l.build(c,!1);let m=pt(0,-1,0),h=pt(),g=[];for(let e of na){let n=L(a),r=L(a),i=L(a);l.rod([0,0,0],[0,-s,0],.084,J,`fabric`,14,.094),l.build(n,!1),l.rod([0,.047,0],[0,-t,0],.07,J,`fabric`,14,.088),l.ball(0,0,0,.084,.093,.086,J),l.build(r,!1),l.box(0,-.014,-.044,.146,.157,.287,Y,`plain`,.051),l.box(0,-.077,-.044,.15,.031,.292,725014,`plain`,.012),l.build(i,!1),g.push({hip:n,knee:r,foot:i,s:e})}let _=U(a,new Ve(1.64,1.32),e.shade,0,.033,0);return _.rotation.x=-H,{root:a,dispose(){a.traverse(e=>e.geometry?.dispose())},update(e,r){a.position.set(e.x,e.y,e.z),a.rotation.y=e.yaw;let i=e.walking,s=Math.sin(e.stride)*i,l=.004*Math.sin(r*2+n)-.046*i-.029*i*Math.cos(e.stride*2);if(o.position.set(s*.039,l,0),o.rotation.y=-e.twist*.41-s*.16,o.rotation.z=s*.027,c.rotation.y=-.09+.19*Math.sin(r*1.21+n)+e.twist*.86,c.rotation.x=-.21+.06*Math.sin(r*.73+n)+.14*i,p){let e=(r+.21)%3.87;p.scale.y=Math.min(1,.065+Math.abs(e-.077)*13.55),c.rotation.x*=.32,c.rotation.y*=.74,f.rotation.x=.11-s*.42+.029*Math.sin(r*1.73)}let u=Math.cos(e.yaw),d=Math.sin(e.yaw);for(let[n,{hip:r,knee:i,foot:a,s:o}]of g.entries()){let c=e.feet[n],f=c.x-e.x,p=c.z-e.z;a.position.set(u*f-d*p,c.y,d*f+u*p),a.rotation.set(c.roll,c.yaw-e.yaw,0,`YXZ`),r.position.set(o*.108+s*.039,.952+l,0),h.subVectors(a.position,r.position);let g=y(h.x,h.y,h.z,o);i.position.copy(r.position).add(h.set(g.x,g.y,g.z)),r.quaternion.setFromUnitVectors(m,h.normalize()),h.subVectors(a.position,i.position),i.scale.y=h.length()/t,i.quaternion.setFromUnitVectors(m,h.normalize())}}}}function la(e,t,n,r){let i=e.trace(t,n+.003,r,0,-Math.max(32,n+24),0);return i?.ny===1?i.y:null}function ua(e=36){let t=Array.from({length:e},()=>({life:0})),n=0,r=0;function i(){for(let e of t)e.life=0;n=r=0}function o(r,i,a,o){if(a===12||a===13)return;let s=[1,3,6,7].includes(a),c=a===4,l=a===10||a===11,u=t[n++%e];return Object.assign(u,{x:r.x,y:r.y,z:r.z,vx:i.x,vy:i.y,vz:i.z,radius:c?.0105:l?.0066:s?.0052:.0058,length:c?.059:l?.052:s?.021:.038,turn:o*6.283185307,tilt:o*1.87,omega:24+13*o,hull:c,life:11+o*3,asleep:!1,impacts:0,floor:null}),u}function s(e,n,i=!1){for(r+=Math.min(.25,e);r>=a-1e-9;){r-=a;for(let e of t){if(e.life<=0||(e.life-=a,e.asleep))continue;let t=e.vx*a,r=e.vz*a,o=e.vy*a-4.905*a*a,s=n.trace(e.x,e.y,e.z,t,o,r,e.radius);if(e.vy-=9.81*a,e.tilt+=e.omega*a,e.turn+=e.omega*a*.37,!s){e.x+=t,e.y+=o,e.z+=r,e.y<-1&&(e.life=0);continue}if(s.y<-1){e.life=0;continue}let c=e.vx*s.nx+e.vy*s.ny+e.vz*s.nz,l=i&&s.ny===1,u=l?.41:.74,d=l?.11:e.hull?.27:.36;e.x=s.x+s.nx*3e-4,e.y=s.y+s.ny*3e-4,e.z=s.z+s.nz*3e-4;let f=c*(u+d);e.vx=u*e.vx-f*s.nx,e.vy=u*e.vy-f*s.ny,e.vz=u*e.vz-f*s.nz,e.omega*=l?.21:.56,c<-.5&&e.impacts++,s.ny===1&&e.vy<.22&&Math.hypot(e.vx,e.vz)<.41&&(e.asleep=!0,e.floor=s.y-e.radius,e.vx=e.vy=e.vz=e.omega=0,e.tilt=Math.PI/2)}}}return{tick:s,eject:o,reset:i,slots:t}}function da(e,t){let n=L(e),r=L(n),i=1845294,a=8885915,o=0xffad36,s=923417,l=new W(t),u=3754322;l.box(0,0,0,.48,.21,.68,i,`gun`,.055),l.box(0,.093,0,.45,.088,.64,a,`gun`,.031),l.box(0,.144,0,.27,.045,.45,s,`rubber`,.016);for(let e=-3;e<=3;e++)l.box(0,.167,e*.053,.22,.007,.026,u,`iron`);l.box(0,-.126,0,.393,.094,.54,s,`rubber`,.022),l.box(0,-.196,0,.36,.107,.474,o,`gun`,.019),l.box(0,-.254,0,.37,.022,.47,i,`iron`,.006);let p=[];for(let e of[-1,1]){l.box(.232*e,.011,0,.04,.14,.42,o,`gun`,.014),l.box(.139*e,-.198,0,.039,.129,.497,s,`rubber`,.009),l.cyl(0,-.013,.345*e,.091,.059,s,`iron`,`z`,18),l.cyl(0,-.013,.379*e,.064,.018,2440785,`glass`,`z`,18),l.cyl(.019,-.002,.39*e,.018,.008,7795199,`light`,`z`,10),l.box(0,.084,.318*e,.25,.021,.039,0xffe5ac,`light`),l.cyl(.258*e,-.309,0,.017,.59,s,`rubber`,`z`);for(let n of[-1,1]){let c=.483*e,d=.384*n;l.rod([e*.18,0,n*.129],[c,.07,d],.043,u,`iron`,10),l.rod([e*.2,-.041,n*.271],[c,.072,d],.022,s,`iron`,8),l.rod([e*.175,-.052,n*.16],[.258*e,-.308,n*.184],.016,a,`iron`),l.box(.26*e,-.301,.184*n,.048,.039,.056,i,`rubber`,.006),l.cyl(c,.081,d,.083,.13,s,`rubber`),l.cyl(c,.12,d,.085,.027,o,`iron`),l.cyl(c,.173,d,.035,.069,a,`iron`),l.cyl(c,.202,d,.028,.028,s,`iron`);for(let e=0;e<24;e++){let t=e*Math.PI/12;l.box(c+.274*Math.sin(t),.127,d+.274*Math.cos(t),.075,.049,.017,e%12<2?o:u,`iron`,0,[0,t,0]),e%6==0&&l.rod([c,.054,d],[c+.27*Math.sin(t),.114,d+.27*Math.cos(t)],.009,i,`iron`,6)}let f=n<0?8972031:0xff593b;l.cyl(c+e*.274,.123,d,.023,.027,f,`light`,`x`,8);let m=L(r,c,.165,d),h=new W(t);for(let e=0;e<3;e++){let t=e*Math.PI*2/3;h.box(.143*Math.sin(t),0,.143*Math.cos(t),.04,.009,.208,1778471,`iron`,0,[0,t,0])}h.build(m,!1),p.push({spin:m,sign:e*n})}}l.build(r,!1);let m=[6417916,0xff7d42,0xffc357],h=m.map(e=>{for(let t of[-1,1])l.box(0,-.192,.247*t,.192,.038,.012,e,`light`),l.plane(0,-.18,.265*t,.45,.225,e,`aura`,t===1?0:Math.PI);return l.box(0,-.27,0,.203,.009,.136,e,`light`),l.build(r,!1)});for(let e=0;e<56;e++){let t=e*Math.PI/28;l.box(Math.sin(t)*d,.047,Math.cos(t)*d,e%7?.276:.41,.007,e%7?.043:.11,0xffffff,`light`,0,[0,t,0])}let g=l.build(n,!1),_=g.children[0];_.material=t.light.clone();let v=[0,1].map(e=>{for(let t=-5;t<=5;t++)l.box(t*.58,.052,0,.394,.012,.102,m[e],`light`),l.box(t*.58,.031,0,.56,.021,.235,i,`rubber`);for(let t of[-1,1])l.box(t*3.21,.45,0,.139,.9,.14,s,`iron`),l.box(t*3.21,.71,0,.146,.26,.15,m[e],`light`);return l.build(n,!1)});l.plane(0,0,0,1.91,1.81,0xffffff,`shade`,0,!0);let y=l.build(n,!1),b;return{reset(){n.visible=!1,b=void 0},update(e){n.visible=!0;let t=e.escort,i=e.elapsed,a=c(t),o=a<0?2:a;b===void 0&&v.forEach((t,n)=>t.position.z=x(e,n)),_.material.color.setHex(m[o]),h.forEach((e,t)=>e.visible=t===o),r.position.set(0,f(i),t.z),r.rotation.set(-.045*t.v,.035*Math.sin(i*.66),.023*Math.sin(1.6*i),`YXZ`);for(let{spin:e,sign:t}of p)e.rotation.y=t*i*(106+t*2);if(g.position.z=t.z,t.z!==b){let n=la(e.yard,0,r.position.y,t.z);y.visible=n!=null,n!=null&&y.position.set(0,n+.029,t.z),b=t.z}}}}function fa(e,t){let n=new W({plain:t}),r=0xffb445,i=0xffd985;return n.cyl(0,-.45,0,1,.09,r,`plain`,`y`,12),n.cyl(0,-.385,0,.79,.045,5649954,`plain`,`y`,12),n.cyl(0,-.29,0,.965,.16,i,`plain`,`y`,12),n.cyl(0,.088,0,.94,.603,e?0x9a2322:0xda9336,`plain`,`y`,12),n.cyl(0,.434,0,e?.89:.68,.096,e?0xc3352a:r,`plain`,`y`,12,.94),n.cyl(0,.486,0,e?.896:.69,.024,i,`plain`,`y`,12),n.cyl(0,.5,0,e?.81:.58,.004,2626825,`plain`,`y`,12),n.cyl(0,-.496,0,.33,.014,0xaf9a73,`plain`,`y`,8),n.build(new zt,!1).children[0].geometry}function pa(e,t,n){let r=ua(36),i=new Xe,a=new wt({vertexColors:!0,metalness:.61,roughness:.31,envMapIntensity:1.6});function o(t,n){let r=new P(t,n,36);return r.count=0,r.frustumCulled=!1,r.visible=!1,e.add(r),r}let s=o(fa(!1,a),a),c=o(fa(!0,a),a),l=o(new Ve(1,1),t.shade),u=[s,c,l],d=!0,f=0,p,m=pt(),h=pt();function g(e,t,n){let i=Math.random();m.set(.159,-.131,-.34).applyQuaternion(n.quaternion).add(n.position),h.set(1.72+i*.97,1.21+Math.random()*.7,.12+Math.random()*1.17).applyQuaternion(n.quaternion),h.x+=e.vx*.81,h.z+=e.vz*.81,h.y+=e.vy*.74,r.eject(m,h,t,i)}function _(e,t,n){t===10?f=.34:t<12&&g(e,t,n)}function v(){f=0,p=void 0,d=!0,r.reset();for(let e of u)e.visible=!1,e.count=0}function y(e,t,a){p&&p!==e.recovery?.leg&&v(),p=e.recovery?.leg,f>0&&(e.current.id!==10||e.player.hp<=0||e.recovery?.pause?f=0:(f-=a)<=0&&g(e.player,10,t)),r.tick(a,e.yard,e.weather.id===`snow`);for(let e of u)e.count=0;for(let t of r.slots){if(t.life<=0)continue;let r=t.hull?c:s,a=Math.min(1,t.life*3),o=!e.contract&&t.floor===0?.021:0;i.position.set(t.x,t.y+o,t.z),i.rotation.set(t.tilt,t.turn,0,`YXZ`),i.scale.set(t.radius*a,t.length*a,t.radius*a),i.updateMatrix(),r.setMatrixAt(r.count++,i.matrix),t.asleep&&n.detail&&(i.position.y=t.floor+o+.001,i.rotation.set(-H,t.turn,0,`YXZ`),i.scale.set(t.radius*6*a,t.length*1.94*a,1),i.updateMatrix(),l.setMatrixAt(l.count++,i.matrix))}if(d){i.position.set(0,-500,0),i.updateMatrix();for(let e of u)e.count||=(e.setMatrixAt(0,i.matrix),1);d=!1}for(let e of u)e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0)}return{shot:_,render:y,reset:v,slots:r.slots}}var ma=1382941,ha=3094589,ga=9872555,_a=0xefa446;function va(e,t,n,r){let i=t===10?5002838:7435618;for(let[t,r,a,o,s]of[[-.044,.33,.027,.027,ha],[-.202,.084,.027,.05,i],[-.274,.067,.05,.05,ma],[.108,.079,.04,.04,i],[.143,.019,.044,.044,ma],[.154,.005,.035,.035,3233923],[-.309,.005,.044,.044,4797994]])e.cyl(0,n,t,a,r,s,s===3233923||s===4797994?`glass`:`gun`,`z`,40,o);for(let t of[-.293,-.231,.093,.124,.141])for(let r=0;r<4;r++)e.cyl(0,n,t+r*.0034,t<0?.0506:.044,.0014,r===0&&t===.093?_a:ha,`iron`,`z`,40);for(let t of[-.13,.033]){e.box(0,.071,t,.053,.045,.037,ma,`gun`,.004),e.cyl(0,n,t,.034,.025,ma,`gun`,`z`,32);for(let r of[-1,1])e.box(r*.031,n,t,.014,.015,.033,ha,`gun`,.004),e.cyl(r*.03,n+.008,t,.004,.003,ga,`iron`,`y`,8)}for(let t=0;t<3;t++){let r=[0,-1,1][t],i=+!r;for(let[t,a,o,s]of[[.036,.023,.035,ha],[.049,.025,.013,ma],[.058,.023,.002,ga]])e.cyl(t*r,n+t*i,-.047,a,o,s,`gun`,r?`x`:`y`,26);for(let t=0;t<24;t++){let a=t*Math.PI/12,o=.025*Math.sin(a);e.box(r*.048+o*i,n+.048*i+o*Math.abs(r),-.047+.025*Math.cos(a),r?.014:.002,r?.002:.014,.002,t%6?5988962:_a,`iron`)}}for(let t of[-1,1])e.cyl(t*.048,-.036,r+.16,.019,.026,ga,`iron`,`x`),e.rod([t*.049,-.036,r+.16],[t*.062,-.064,r-.028],.013,ma,`gun`),e.cyl(t*.062,-.064,r-.028,.019,.035,ha,`rubber`,`z`),e.box(t*.039,.036,.24,.009,.049,.112,ha,`gun`,.003);e.box(0,.059,.24,.083,.016,.115,ma,`rubber`,.008)}function ya(e){for(let[t,n,r,i,a]of[[.246,.102,.082,.053,ma],[.073,.28,.057,.057,7693644],[-.245,.45,.051,.051,5331265],[-.455,.086,.057,.057,ha]])e.cyl(0,0,t,r,n,a,`gun`,`z`,32,i);for(let t=0;t<18;t++)e.cyl(0,0,.19-t*.013,.058,.004,5326128,`rubber`,`z`,28);for(let t of[-.457,-.407,-.235,-.089,.202,.286])e.cyl(0,0,t,t>.26?.085:.061,.016,ma,`gun`,`z`,32);for(let t of[-1,1])e.box(t*.05,0,-.163,.005,.044,.109,ha,`iron`,.004),e.label(`RPG-6`,t*.053,0,-.163,.077,.018,0xe3d6bb,t*H);for(let t of[-.281,.061]){e.box(0,-.086,t,.047,.127,.046,ma,`rubber`,.011);for(let n=0;n<6;n++)e.box(0,-.059-n*.014,t,.048,.006,.048,ha,`gun`,.002)}e.box(0,.067,-.121,.052,.05,.166,ha,`gun`,.004)}function ba(e){for(let[t,n,r,i,a]of[[-.469,.129,.04,.04,4542266],[-.584,.126,.036,.074,5329718],[-.682,.07,.074,.074,6712134],[-.78,.14,.074,.018,7566158],[-.849,.029,.018,.013,ga],[-.69,.019,.075,.075,_a],[-.646,.012,.075,.075,ma]])e.cyl(0,0,t,r,n,a,`gun`,`z`,32,i)}function xa(e){let t=new Lt;t.moveTo(.004,.018);for(let[e,n]of[[.144,.018],[.218,.004],[.178,-.014],[.13,-.022],[.004,-.022]])t.lineTo(e,n);t.closePath(),e.put(new me(t,{depth:.004,bevelSegments:2,bevelSize:.0014,bevelThickness:.001}),-.002,-.096,.015,8621969,`gun`,[0,H,0]);for(let t of[-1,1]){e.box(t*.003,-.094,-.066,.001,.008,.104,ha,`iron`,.001),e.label(`EDGE`,t*.0038,-.106,-.039,.043,.008,0xf7f7ec,t*H);for(let n=0;n<8;n++)e.box(.004*t,-.078,-.026-n*.006,.002,.004,.002,ma,`gun`)}e.box(0,-.096,.014,.032,.087,.011,ha,`gun`,.005),e.box(0,-.096,.082,.035,.046,.136,ma,`rubber`,.012);for(let t=0;t<10;t++)e.box(0,-.096,.03+t*.012,.036,.047,.006,t===0?_a:3554879,`rubber`,.002);e.box(0,-.096,.151,.036,.048,.016,ga,`gun`,.004)}function Sa(e,t){let n=[5857345,7768717,4346717,6836023][t],r=[0xf0b334,0xe8ecde,7790574,0xf47e37][t],i=t===0?.049:.041;e.cyl(0,0,0,i,.127,n,`gun`,`y`,26);for(let n of[-1,1])e.cyl(0,n*.059,0,i+.003,.011,ma,`gun`,`y`,26),e.cyl(0,n*.044,0,i+.001,.007,r,`iron`,`y`,26),e.box(0,.004,n*i,.059,.032,.006,ma,`gun`,.002),e.label([`FRAG`,`STUN`,`SMOKE`,`DECOY`][t],0,.004,n*(i+.0034),.052,.014,0xdadacc,n<0?Math.PI:0);for(let n=0;n<14;n++){let r=n*Math.PI/7;for(let n of[-.027,.028])e.box(i*Math.sin(r),n,i*Math.cos(r),.012,.017,.004,t===1?ma:ha,`gun`,.001,[0,r,0])}e.cyl(0,.075,0,.022,.024,ha,`gun`),e.box(0,.093,0,.083,.011,.02,ga,`iron`,.002),e.box(.046,.054,0,.009,.082,.019,ga,`iron`,.003,[0,0,.21]),e.put(new M(.019,.002,7,24),-.043,.077,0,ga,`iron`)}var Ca=(e,t=1)=>new xt({color:e,transparent:t<1,opacity:t,depthWrite:!1,toneMapped:!1});function wa(e,t){let n=new W(t),r=1317404,i=7304554;n.rod([.24,-.27,.24],[.091,-.077,.046],.059,3621698,`fabric`,16,.105);for(let e=0;e<5;e++){let t=.021*e;n.rod([.104+t,-.096-t,.065+t],[.095+t,-.086-t,.055+t],.065+.005*e,e===1?i:r,`fabric`,15,.066+.005*e)}n.ball(.065,-.029,.021,.045,.067,.057,r,`fabric`,[.22,-.21,.3]);for(let e=0;e<3;e++){let t=.012*e;n.rod([.052+t,.006-t*.65,.066],[.064+t,-.009-t*.65,.07],.004,3752776,`rubber`,9)}n.box(.096,-.03,.01,.026,.072,.081,2699311,`rubber`,.011,[.2,-.11,.37]);for(let e=0;e<4;e++){let t=.024-.022*e,i=.011+e*.003;n.rod([.073,t,-.009],[i,t+.002,-.051],.014,r,`fabric`,11,.017),n.ball(.061,t,-.026,.022,.014,.021,4278860,`rubber`),n.rod([i,t+.002,-.051],[-.039+e*.004,t,-.038],.013,1975847,`fabric`,12,.014),n.ball(-.039+e*.004,t,-.038,.014,.013,.012,r,`rubber`),n.rod([-.04+e*.004,t,-.037],[-.049+e*.003,t-.002,-.013],.011,r,`fabric`,10,.012)}n.rod([.072,-.031,.051],[.026,-.03,.061],.02,2633520,`fabric`,12,.026),n.ball(.024,-.029,.062,.022,.022,.018,2435886,`rubber`),n.rod([.027,-.029,.06],[-.014,-.025,.056],.016,r,`fabric`,12,.019),n.ball(-.014,-.025,.056,.015,.016,.015,r,`fabric`),n.box(.019,-.029,.078,.029,.014,.004,1514268,`rubber`,.002,[0,.04,-.14]);for(let e=0;e<4;e++)n.box(.01+.006*e,-.029,.081,.0016,.011,.001,i,`fabric`,0,[0,.04,-.14]);n.build(e,!1)}function Ta(e){let t=L(e),n=L(t),r=Ca(5893614),i=Ca(0xffaf46),a=Ca(0xfff6e6);for(let e of[h,.29]){let t=U(n,new Ot(e-.045,e,64),r);t.rotation.x=-H}U(n,new Ot(.02,h,48),Ca(52976,.13)).rotation.x=-H;for(let e=0;e<4;e++){let t=e*H,r=U(n,new Ke(.065,.008,.31),a,Math.cos(t)*.93,.007,Math.sin(t)*.93);r.rotation.y=H-t}let o=L(t),s=new gt,c=new Ye(new Float32Array(1536),3);s.setAttribute(`position`,c);let l=new vt(s,new ue({color:0xffd489,toneMapped:!1}));l.frustumCulled=!1,o.add(l);let u=L(o);U(u,new Te(.095,14,9),i);let d=U(u,new Ot(.174,.221,40),i),f=Array.from({length:8},()=>U(o,new Te(.087,10,8),a)),p;return(e,t,r)=>{if(n.visible=!!e?.pin,n.visible&&n.position.set(e.pin.x,e.pin.y-.017,e.pin.z),o.visible=!!r,!r){p=null;return}if(d.quaternion.copy(t.quaternion),p===r)return;p=r;let{points:i,contacts:a,end:l}=r;u.position.set(l.x,l.y,l.z);let m=0;for(let e=1;e<i.length;e++){let t=i[e-1],n=i[e];c.setXYZ(m++,t.x,t.y,t.z),c.setXYZ(m++,t.x+(n.x-t.x)*.74,t.y+(n.y-t.y)*.74,t.z+(n.z-t.z)*.74)}s.setDrawRange(0,m),c.needsUpdate=!0,f.forEach((e,t)=>{let n=a[t];e.visible=!!n,n&&e.position.set(n.x,n.y,n.z)})}}function Ea(t,i,a){let o=L(i),s=L(t);o.visible=s.visible=!1;let c=[],l=[];function u(e){if(!c[e]){let t=new W(a);Sa(t,e);let n=t.build(s,!1),r=n.clone();o.add(r),r.visible=!1,c[e]={root:n,held:r}}return c[e]}let d=0,f,p=!1,m,h;function g(e){if(!(e.contract||e.mode===8)){for(let e=0;e<r.length;e++)u(e);e.practice&&!p&&(wa(o,a),p=!0)}}let _=new Ke(.026,.014,.026),v=Ca(5893614),y=[],b=(e,t)=>{e.position.set(t.x,t.y,t.z);let n=t.spin||0;e.rotation.set(n,n*.37,.38+Math.sin(n*.44)*.51),t.y<.12&&(e.position.y=Math.max(t.y,.055+Math.abs(Math.cos(n))*.051))},x=()=>{o.visible=!1,m&&(m.visible=!1),m=null,h=null,f?.(null,null,null)};function S(i,s){let c=i.player,p=i.elapsed;i.practice&&!f&&(f=Ta(t)),f&&f(i,s,n(i));let g=r.indexOf(i.throwing);if(g>=0){let e=u(g).held;m&&m!==e&&(m.visible=!1),e.visible=!0,m=e,h=i.throwing}let x=h&&!i.throwing&&m&&c.swapping>.32&&i.grenades.some(e=>e.owner===c&&e.kind===h),S=g>=0?e((p-i.raisedAt)*6,0,1):0,C=x?e((c.swapping-.32)/.18,0,1):S*(2-S);if(d=0,o.visible=!!(C>0&&c.hp>0&&!i.drill&&i.practice),o.visible){x&&(m.visible=!1);let e=.003*Math.sin(c.stride*2)*c.walking;o.position.set(.176+.023*(1-C),-.101-.32*(1-C)+e,-.482-(x?.16*(1-C):0)),o.rotation.set(-.09+(x?1-C:0),-.27,.21+.018*Math.cos(p*2)),d=.51*C}else g<0&&(h=null);for(let e=0;e<Math.max(l.length,i.grenades.length);e++){let n=i.grenades[e],a=l[e];if(!n){a.root.visible=!1;continue}let o=Math.max(0,r.indexOf(n.kind));a||=l[e]={root:L(t),models:[]},a.index!==o&&(a.active&&(a.active.visible=!1),a.active=a.models[o]||=u(o).root.clone(),a.active.visible=!0,a.root.add(a.active),a.index=o),a.root.visible=!0,b(a.root,n)}for(let e=0;e<Math.max(y.length,i.decoys.length);e++){let n=i.decoys[e];if(!y[e]){let e=L(t);e.add(u(3).root.clone());let n=U(e,_,v,0,.025,.047),r=new W(a);r.plane(0,-.051,0,.39,.36,0xffffff,`shade`,0,!0),r.build(e,!1),y.push({root:e,light:n})}let{root:r,light:o}=y[e];r.visible=!!n,n&&(r.position.set(n.x,n.y-.024,n.z),o.visible=p%.54<.25)}}return{frame:S,reset:x,prepare:g,lower:()=>d}}function Da(e,t,n){let r=new W(t);for(let e=0;e<48;e++){let t=e*Math.PI/24,i=Math.sin(t),a=Math.cos(t),o=e%12==0;r.box(i*v,.037,a*v,.292,.012,o?.18:.07,2503738,`iron`,0,[0,t,0]),r.box(i*v,.046,a*v,e%3?.18:.28,.004,o?.115:.026,n,`light`,0,[0,t,0]),e%6==0&&(r.plane(i*v,.053,a*v,1.14,.65,n,`aura`,-t,!0),r.plane(i*2.08,.039,a*2.08,.16,.061,0xe3d9be,`plain`,-t,!0))}for(let e of[-1,1])r.label(`DATA`,0,.041,e*1.43,.85,.25,0xc6cac2,e===1?0:Math.PI,!0),r.label(`▸▸▸`,0,.041,e*1.06,.52,.2,n,e*Math.PI/2,!0);return r.build(e,!1)}function Oa(e,t){let n=L(e),r=[Da(n,t,4644325),Da(n,t,0xff7031)],i=new W(t),a=1317404,o=3818052;i.box(0,.092,0,.53,.174,.346,2568241,`gun`,.032),i.box(0,.143,0,.538,.046,.351,a,`rubber`,.012),i.box(0,.178,0,.53,.05,.34,0xf29724,`gun`,.018),i.box(0,.206,0,.272,.012,.206,o,`gun`,.007),i.label(`DATA`,0,.213,-.025,.178,.06,0xe9ece1,0,!0),i.label(`BPX · 210824`,0,.213,.045,.176,.033,0xe9ece1,0,!0);for(let e of[-1,1]){i.box(e*.206,.109,0,.035,.206,.356,o,`rubber`,.008),i.box(e*.16,.209,0,.017,.013,.25,0xfcd68a,`iron`);for(let t of[-1,1])i.box(e*.239,.109,t*.15,.065,.218,.067,a,`rubber`,.009),i.box(e*.235,-.009,t*.147,.064,.032,.067,1119257,`rubber`,.005),i.box(e*.235,.006,t*.15,.068,.006,.069,5330515,`iron`,.001),i.cyl(e*.238,.217,t*.15,.008,.004,0x9e9ea0,`iron`,`y`,8),i.box(e*.175,.12,t*.18,.05,.075,.015,9868686,`iron`,.004),i.box(e*.175,.119,t*.192,.027,.034,.008,a,`rubber`),i.cyl(e*.163,.078,t*.174,.015,.013,0xffbd58,`light`,`z`);i.box(e*.084,.089,.201,.024,.034,.067,a,`rubber`,.008)}i.box(0,.089,.234,.184,.029,.024,o,`rubber`,.009),i.box(0,.201,-.128,.151,.019,.019,0xffdf88,`light`,.003);for(let e=0;e<41;e++){let t=Math.sin(e*45.31),n=e%2?1:-1,r=Math.sin(e*9.7)*.221;i.box(r,.2033,n*(.14+.014*t),.003+.011*Math.abs(t),5e-4,.0019,e%3?7821624:0xc0b8a4,`iron`,0,[0,.53*t,0]),e%3==0&&i.box(r,.174+.009*t,n*.1702,.0029,.006+.007*Math.abs(t),7e-4,6905160,`iron`,0,[0,0,-.78*t])}let s=i.build(n,!1);i.plane(0,0,0,1.17,.8,0xffffff,`shade`,0,!0);for(let e of[-1,1])i.plane(.188*e,0,0,.49,.68,0xffffff,`shade`,0,!0);let c=i.build(n,!1),l=c.children[0];l.material=t.shade.clone(),l.renderOrder=2;let d=0,f,p,m;function h(){p=void 0,n.add(s),n.visible=s.visible=!1}function _(e,t){let i=e.recovery,a=g(e);n.visible=!0,r.forEach((t,n)=>{let r=u(e,n);t.position.set(r.x,0,r.z)});let o=a&&a!==e.player?t[a.id-1].top:null,h=o||n;if(s.parent!==h&&h.add(s),s.visible=a!==e.player,c.visible=!a,o)s.position.set(0,.182,.217),s.rotation.set(Math.PI/2,0,0),s.scale.setScalar(.79);else if(!a){s.scale.setScalar(1),s.position.set(i.x,i.y+.025,i.z),s.rotation.set(0,-.27,0),(f!==i.x||p!==i.y||m!==i.z)&&(f=i.x,p=i.y,m=i.z,d=la(e.yard,i.x,i.y,i.z)??0);let t=Math.max(0,i.y-d);c.position.set(i.x,d+(d<.001?.036:.003),i.z),c.rotation.y=s.rotation.y,l.material.opacity=.76/(1+t*3),c.scale.setScalar(1+Math.min(.36,t*.45))}}return{reset:h,update:_}}function ka(e){let t={value:0},n={value:0};function r(r){let i=r?6950:3450,a=new gt,o=[],s=[],c=1389564,l=()=>(c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<i;e++){let e=[l()*44,l()*18,l()*44];o.push(...e),s.push(0),r||(o.push(...e),s.push(1))}a.setAttribute(`position`,new ge(o,3)),a.setAttribute(`tip`,new ge(s,1));let u=new jt({transparent:!0,depthWrite:!1,uniforms:{time:t,platform:n},defines:r?{FLAKE:1}:{},vertexShader:`
      uniform float time, platform;
      varying float fade;
      attribute float tip;
      void main(){
        vec3 p=position;
        float seed=fract(p.x*.56+p.y*.274+p.z*.63);
        #ifdef FLAKE
          p.x+=time*.82+sin(time*1.47+p.z)*.51;
          p.z+=cos(time*.8+p.y)*.52;
          p.y-=time*(1.15+seed*.85);
        #else
          p.x+=time*2.35;
          p.y-=time*(12.+seed*4.);
        #endif
        p.xz=cameraPosition.xz+mod(p.xz-cameraPosition.xz+22.,44.)-22.;
        p.y=mod(p.y,18.);
        p.y+=tip*.34;
        p.x-=tip*.057;
        float d=length(p-cameraPosition);
        fade=(1.-smoothstep(12.,22.,d))*smoothstep(.4,2.,d);
        if(platform>1.5){
          if(p.y<5.94 && max(abs(p.x),abs(p.z))<14.3)fade=0.;
        } else if(platform>.5 && p.y < 5.7 && abs(p.x) > 3.4 && abs(p.x)<13.5) fade=0.;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        gl_PointSize=clamp((20.+seed*14.)/max(d,.5),1.2,6.);
        #ifdef FLAKE
          fade*=.48+.48*seed;
        #else
          fade*=(.12+seed*.18)*(1.-.87*tip);
        #endif
      }`,fragmentShader:`
        varying float fade;
        void main(){
          float a=fade;
          #ifdef FLAKE
          a*=1.-smoothstep(.09,.49,length(gl_PointCoord-.5));
          #endif
          gl_FragColor=vec4(.88,.945,1.,a);
        }`}),d=r?new Rt(a,u):new vt(a,u);return d.frustumCulled=!1,d.renderOrder=5,e.add(d),d}let i=r(!1),a=r(!0);return(e,r,o)=>{t.value=e,n.value=r.archive?2:+!!r.platform,i.visible=r.id===`rain`,a.visible=r.id===`snow`;let s=o===0?.47:1;for(let e of[i,a])e.geometry.setDrawRange(0,Math.floor(e.geometry.attributes.position.count*s*.5)*2)}}function Aa(e,t,n,r){let{sun:i,sky:a}=t;i.color.setHex(r.sun),a.color.setHex(r.sky),a.intensity=r.fill,i.intensity=r.key,i.position.set(24,r.id===`sun`?13:r.id===`snow`?30:18,-37),i.shadow.needsUpdate=!0,e.environmentIntensity=r.env,e.backgroundIntensity=r.exposure,e.background=r.id===`haze`?new Be(r.fog):n.storm,e.backgroundRotation.y=r.id===`snow`?3.01:1.49,e.backgroundRotation.x=r.id===`snow`?.27:.315,e.fog.color.setHex(r.fog),e.fog.density=r.density,n.water.value=+!!r.wet,n.rainfall&&(n.rainfall.value=+(r.id===`rain`)),n.snow.value=+(r.id===`snow`),n.tread&&(n.tread.opacity=r.id===`snow`?.58:.79),n.road.roughness=r.wet?.76:1,n.road.normalScale.setScalar(r.id===`snow`?.42:.84)}var ja=class e extends mt{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new Be(8355711):new Be(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new $e,d=new G,f=new G,p=new G,m=new Et,h=new G(0,0,-1),g=new D,_=new G,v=new G,y=new D,b=new Et,x=new F(a,o,{samples:l,type:E}),S=new jt({name:c.name===void 0?`unspecified`:c.name,uniforms:ct.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=x.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=b,this.material=S,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),_.subVectors(f,p),_.dot(d)>0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),v.subVectors(f,h),v.reflect(d).negate(),v.add(f),i.position.copy(_),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(v),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(i.projectionMatrix),b.multiply(i.matrixWorldInverse),b.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-1,y.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(y)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(x),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let S=n.viewport;S!==void 0&&e.state.viewport(S),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};ja.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Ma(){let e=rt(512,512,(e,t,n)=>{let r=e.createImageData(t,n),i=2037,a=()=>(i=Math.imul(1664525,i)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<r.data.length;e+=4){let t=165+a()*89;r.data.set([t,t,t,255],e)}e.putImageData(r,0,0);for(let r=0;r<3400;r++){let r=a()*t,i=a()*n;e.strokeStyle=a()<.5?`#fff9`:`#0305064b`,e.lineWidth=a()*1.16,e.beginPath(),e.moveTo(r,i),e.lineTo(r+a()*10,i-a()*3),e.stroke()}});return e.wrapS=e.wrapT=We,e.repeat.set(1.4,1.6),e}function Na(e){let t=Ma();e.lens=new ht({vertexColors:!0,metalness:.2,roughness:.17,opacity:.18,transparent:!0,depthWrite:!1,side:2,envMapIntensity:.82}),e.gun.onBeforeCompile=t=>{t.vertexShader=`varying vec3 pointOnGun;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
pointOnGun=position;`),t.fragmentShader=`varying vec3 pointOnGun; uniform sampler2D grit;
`+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
    vec2 st = vec2(pointOnGun.x+pointOnGun.z*.69,pointOnGun.y+pointOnGun.z*.56);
    float grain=texture2D(grit,st*3.17).r;
    float worn=smoothstep(.152,.21,grain);
    diffuseColor.rgb *= .72+grain*2.23;
    diffuseColor.rgb+=vec3(.049,.044,.041)*worn;
    `),t.uniforms.grit={value:e.road.map}},e.gun.map=t,e.gun.bumpMap=t,e.gun.bumpScale=13e-5,e.gun.normalScale.set(.42,.42),e.gun.roughness=.83;let n=rt(512,512,e=>{e.fillStyle=`#b3b6bb`,e.fillRect(0,0,512,512);for(let t=0;t<512;t+=4)for(let n=0;n<512;n+=4)e.fillStyle=(n+t)%8?`#d5d8db`:`#8a8d8e`,e.fillRect(n,t,3,3)});n.wrapS=n.wrapT=We;for(let r of[`rubber`,`iron`,`fabric`]){let i=e[r];i.map=r===`fabric`?n:t,i.bumpMap=i.map,i.bumpScale=23e-5}e.road.roughness=.76,e.location={value:0},e.skyTime={value:0};let r=`
  uniform float solarTime;
  float cloudAt(vec3 P){
    vec2 high=P.xz+P.y*vec2(-1.07,1.44);
    float layer=sin(dot(high,vec2(.151,.097))+solarTime*.17)
           +.56*sin(dot(high,vec2(.112,-.249))+solarTime*.065)
           +.27*sin(high.x*.48+solarTime*.23);
    return .68+.36*smoothstep(-.84,.79,layer);
  }`;e.water={value:1},e.snow={value:0},e.road.onBeforeCompile=t=>{t.uniforms.solarTime=e.skyTime,t.uniforms.siteId=e.location,t.uniforms.wetness=e.water,t.uniforms.snowpack=e.snow,t.vertexShader=`varying vec3 street;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
street=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=r+`
varying vec3 street;
    uniform float siteId;
    uniform float wetness;
    uniform float snowpack;
    float glint(vec3 lamp,vec3 reflection){
      vec3 d=lamp-street;
      float fade=1.-smoothstep(13.,27.,length(d));
      float angle=max(0.,dot(normalize(d),reflection));
      return fade*(.127*pow(angle,34.)+1.72*pow(angle,242.));
    }
    `+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        if(snowpack>.5){
          vec2 pos=street.xz;
          float churn=texture2D(roughnessMap,pos*.13).g;
          float drift=texture2D(roughnessMap,pos*.058).g;
          float grain=texture2D(normalMap,pos*.17).r;
          float lane=abs(pos.x+.22*sin(pos.y*.42));
          float tracks=smoothstep(.08,.28,abs(lane-.91));
          float path=smoothstep(2.52,3.77,lane+.6*churn);
          float wear=smoothstep(.29,.7,drift*.48+churn*.47+grain*.24);
          float snow=clamp(.19+.48*wear+.26*path,.16,.93)*(.21+.79*tracks);
          if(siteId>5.5){
            float imprint=texture2D(normalMap,pos*.72).g;
            float driftLane=smoothstep(.06,.49,abs(abs(pos.x-8.)-1.855));
            snow*=mix(.68+.32*driftLane,1.,smoothstep(-16.,-14.,pos.y));
            snow*=clamp(.84+.56*(imprint-.49)+.46*(churn-.52),.36,1.);
          }
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.75,.84)*(.71+grain*.29),snow);
        }
      `).replace(`#include <opaque_fragment>`,`
       vec3 eyeRay=normalize(street-cameraPosition);
       vec2 n=texture2D(normalMap,vNormalMapUv).xy-.5;
       vec3 reflection=reflect(eyeRay,normalize(vec3(n.x*.69,1.,n.y*.69)));
       float rough=texture2D(roughnessMap,vRoughnessMapUv).g;
       float scatter=.044+.82*smoothstep(.23,.64,rough)*smoothstep(.003,.17,abs(n.x)+abs(n.y));
       vec3 spec=vec3(0.);
       for(int i=0;i<2;i++){
         float s=i==0?1.:-1.;
         if(siteId<.5){
           float amber=glint(vec3(s*6.94,6.4,s*13.1),reflection)+glint(vec3(-s*6.94,6.4,s*13.1),reflection);
           float flood=glint(vec3(-s*8.14,5.04,22.37*s),reflection);
           spec+=vec3(1.85,.86,.25)*(amber+.73*flood);
         }else if(siteId>4.5){
           spec+=vec3(.28,1.1,1.45)*(glint(vec3(s*5.7,2.14,10.55),reflection)+glint(vec3(s*5.7,2.14,-15.5),reflection));
           spec+=vec3(2.26,.83,.22)*(glint(vec3(s*6.65,4.3,0.),reflection)+glint(vec3(s*6.65,4.3,24.),reflection)+glint(vec3(s*6.65,4.3,-24.),reflection));
         }else if(siteId>2.5){
           spec+=vec3(1.7,.86,.27)*glint(vec3(s*13.,5.69,-45.48),reflection);
         }else if(siteId>1.5){
           spec+=vec3(1.68,.73,.21)*(glint(vec3(s*9.9,2.58,s*10.),reflection)+glint(vec3(-s*7.13,2.55,s*20.),reflection));
         }else{
           spec+=vec3(.35,.83,1.04)*glint(vec3(0.,4.9,s*16.3),reflection);
           spec+=vec3(1.18,.42,.11)*glint(vec3(s*8.8,4.9,s*5.),reflection);
         }
       }
       outgoingLight*=cloudAt(street);
       outgoingLight+=spec*scatter*wetness;
       #include <opaque_fragment>`)};for(let t of[e.steel,e.wall,e.plain])t.onBeforeCompile=t=>{t.uniforms.solarTime=e.skyTime,t.uniforms.snowpack=e.snow,t.uniforms.siteId=e.location,t.uniforms.rainSurface=e.water,t.vertexShader=`varying vec3 location; varying float faceUp;
`+t.vertexShader.replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
faceUp = (mat3(modelMatrix)*normal).y;location=(modelMatrix * vec4(transformed,1.)).xyz;`),t.fragmentShader=r+`
varying vec3 location; varying float faceUp; uniform float snowpack; uniform float rainSurface; uniform float siteId; uniform sampler2D grit;
`+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
    vec2 plane = vec2(location.x+location.z,location.y+.17*location.z);
    vec3 age=texture2D(grit,plane*vec2(.23,.071)).rgb;
    float gritFactor=.71+.76*age.r;
    float ao=smoothstep(0.,1.+age.r*.65,location.y);
    diffuseColor.rgb *= mix(.58,1.,ao)*gritFactor*cloudAt(location);
    float streak = texture2D(grit,vec2(plane.x*.71,location.y*.027)).r;
    float oxide=(1.-smoothstep(.056,.121,streak))*smoothstep(.02,.18,age.r)*(.15+.35*(1.-ao));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.131,.048,.016),oxide);
    // Vertical wash lines end in a broken splash band at the base of each wall.
    float wall=1.-smoothstep(.08,.72,abs(faceUp));
    float seam=1.-smoothstep(.12,.27,location.y-.46*age.r);
    float wash=(1.-smoothstep(.02,.102,streak))*wall;
    diffuseColor.rgb*=1.-rainSurface*(.14*wash+.12*seam*wall);
    diffuseColor.rgb+=vec3(.052,.038,.021)*smoothstep(.145,.203,age.r)*wall*seam;
    if(snowpack>.5 && location.y>.2 && !(siteId>5.5 && location.y<5.68 && max(abs(location.x),abs(location.z))<14.1)){
      float settle=smoothstep(.59,.95,faceUp);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.79,.87),settle*(.53+min(.39,age.r)));
    }
    `),t.uniforms.grit={value:e.road.map}}}function Pa(e,t){let n={...ja.ReflectorShader,vertexShader:`varying vec2 surface;
`+ja.ReflectorShader.vertexShader.replace(`void main() {`,`void main() {surface = position.xy;`),fragmentShader:`
   uniform sampler2D tDiffuse;
   uniform sampler2D stone;
   uniform sampler2D norms;
   uniform float dropTime;
   uniform float rainfall;
   varying vec2 surface;
   varying vec4 vUv;
   // Random phases and centres are anchored to the pavement, independent of camera movement.
   vec3 rainRing(vec2 p){
     vec2 tile=floor(p);
     vec3 h=fract(vec3(tile.xyx)*vec3(.1031,.103,.0973));
     h+=dot(h,h.yzx+33.33);
     vec3 rnd=fract((h.xxy+h.yzz)*h.zyx);
     float t=fract(dropTime*(.76+.55*rnd.y)+rnd.z);
     vec2 delta=fract(p)-(.34+.32*rnd.xy);
     float r=length(delta);
     float band=r-.30*sqrt(t);
     float width=.013+min(.04,.48*fwidth(r));
     float crest=exp(-abs(band)/width);
     float trough=exp(-abs(band+.041)/width);
     float strength=(crest-.62*trough)*smoothstep(0.,.035,t)*(1.-smoothstep(.12,.86,t));
     return vec3(strength*delta/max(r,.018),max(0.,strength));
   }
   void main(){
    vec2 uv=vUv.xy/vUv.w;
    vec2 walk=surface*vec2(.046,.096);
    vec2 grit=texture2D(norms,surface/6.).rg-.5;
    float w=texture2D(stone,walk).g*.7+texture2D(stone,walk*2.3).g*.3;
    float volume=smoothstep(.397,.481,w+grit.x*.075);
    vec2 d=grit*(.018+.139*(1.-volume));
    d.y+=sin(surface.x*57.+surface.y*181.)*.0018;
    float nearRoad=1.-smoothstep(4.,14.,distance(vec2(surface.x,-surface.y),cameraPosition.xz));
    vec3 ripple=vec3(0.);
    if(rainfall>.0){
      ripple=(rainRing(surface*1.57)+rainRing(surface.yx*2.19+86.35).yxz*.62)*nearRoad*volume;
      d+=ripple.xy*.024;
    }
    vec3 reflection=texture2D(tDiffuse,uv+d).rgb;
    vec3 soft=texture2D(tDiffuse,uv+d*.34).rgb;
    float alpha=.061+.47*volume;
    vec3 lamp=max(reflection,soft);
    float spec=pow(max(0.,lamp.r-.24),1.34);
    reflection+=vec3(1.0,.73,.41)*min(1.1,spec)*(.48+volume*.8);
    reflection+=vec3(.42,.53,.59)*ripple.z*(.48+min(1.2,spec));
    gl_FragColor=vec4(mix(soft,reflection,.68)*vec3(1.01,.99,1.04),alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`},r=new ja(new Ve(48,64),{textureWidth:640,textureHeight:384,clipBias:.002,multisample:0,shader:n});return r.material.uniforms.stone={value:t.steel.roughnessMap},r.material.uniforms.norms={value:t.road.normalMap},r.material.uniforms.dropTime=t.skyTime,r.material.uniforms.rainfall=t.rainfall={value:0},r.material.transparent=!0,r.material.depthWrite=!1,r.renderOrder=1,r.rotation.x=-H,r.position.y=.034,e.add(r),r}function Fa(e,t,n){let r=new W(t);function i(n,r,i,a,o){let s=new k(new Pt({map:t.glow,transparent:!0,blending:2,depthWrite:!1,color:a,opacity:.47,fog:!1}));s.position.set(n,r,i),s.scale.set(o,o,1),e.add(s)}if(n===2){for(let t of[-1,1]){for(let[n,r,a]of[[-7.21,2.59,20],[9.9,2.59,10]]){i(t*n,r,t*a,0xff9f41,4);let o=new Mt(0xffa247,53,12,2);o.position.set(t*(n-Math.sign(n)*.42),r,t*a),e.add(o)}i(-13.9*t,13.01,20*t,0xff2511,1.35)}return}if(n){for(let t of[-1,1]){let n=new Mt(8967423,112,15,2);n.position.set(0,4.54,t*16.2),e.add(n),i(0,4.91,t*16.3,8645119,5);let a=new Mt(0xff7233,91,14,2);a.position.set(t*8.8,4.9,t*5),e.add(a);for(let e of[-1,1]){let n=t===1?e<0?-13.2:15.6:e<0?-15.6:13.2;for(let e of[-1,1])i(n,3.92,(Math.abs(n)===13.2?19.1:10.4)*t+e*(Math.abs(n)===13.2?5.42:4.71),0xeb9b52,5.36);for(let n=0;n<4;n++){let a=22*t,o=e*(6+n*7);r.cyl(a,6.3,o,.089,5.4,3623251,`iron`),r.box(a,8.8,o,.266,.447,1.27,2238765),r.box(a-t*.13,8.81,o,.094,.31,1.09,0xe2faff,`light`),i(a-t*.21,8.83,o,9624831,4.5)}i(e*9,16.44,t*32.2,0xff5124,3)}i(3,9.1,t*30,7976657,21)}r.build(e,!1);return}for(let t of[-1,1]){for(let e of[-1,1]){let n=e*6.94,a=13.1*t;r.cyl(n,6.11,a,.16,.44,2765882),r.cyl(n,6.47,a,.119,.271,0xffeb9b,`light`),i(n,6.46,a+.16*t,0xff7717,2.9),i(n,6.46,a-.16*t,0xff7b24,1.3);for(let e=0;e<5;e++)r.box(n,4.7+e*.33,a,.37,.051,.38,5591889,`steel`);for(let i=0;i<4;i++)r.box(n+e*.21,4.7+i*.34,a+.255*t,.046,.046,.044,0x9d9b85);for(let t=0;t<2;t++)r.box(e*5.18,5.04+t*.305,a,4.4,.075,.42,4735547,`steel`),r.box(e*5.18,5.67+t*.195,a,4.4,.037,.057,7628371);for(let t=0;t<6;t++)r.box(e*(t+2),5.51,a,.054,.73,.044,6445391)}for(let e=0;e<3;e++){let n=-9.57*t,a=t*(14.7+3.25*e);r.box(n,5.45,a,.3,.17,1.34,4146503),r.box(n+.161*t,5.392,a,.038,.084,1.15,0xffe1b0,`light`),i(n+t*.22,5.38,a,0xff943e,2.4)}let n=new Mt(0xffa957,43,13,2);n.position.set(-8.55*t,5.2,t*17.6),e.add(n);let a=new Mt(0xff9c43,81,16,2);a.position.set(t*6.8,6.85,t*13.92),e.add(a);for(let e of[-1,1])r.box(-8.87*t,5.28,18*t+e*4.37,1.44,.115,.094,2304041),r.box(-8.22*t,5.17,18*t+e*4.37,.51,.195,.86,2368804,`plain`,0,[0,0,.29*t]),r.box(-8.22*t,5.05,18*t+e*4.37,.48,.077,.73,0xffebb3,`light`,0,[0,0,.29*t]),i(-8.14*t,5.04,18*t+e*4.37,0xff9d4a,2.3),i(-8*t,4.64,18*t+e*4.37,0xff9a3c,4.2);for(let e=0;e<5;e++){let n=e*9-18,a=-t*31.87;r.box(n,3.41,a,.47,.38,.25,2567473),r.box(n,3.41,a+t*.16,.29,.16,.088,0xffddad,`light`),i(n,3.41,a+t*.27,0xff7930,3.8)}}r.build(e,!1),i(18,10,-26,0xff8d32,20),i(19,11,-26,0xffc483,5.5),i(32,23,-46,0xff971d,29),i(-21,28.8,-44,0xff3411,3.1),i(9,7,-48,0xff8033,19),i(6,6,-19,0xff7630,14),i(-3,8,-30,0xff9c4d,13);let a=new Pt({map:t.glow,color:7372946,opacity:.088,transparent:!0,depthWrite:!1});for(let t of[-1,1])for(let n=0;n<6;n++){let r=new k(a);r.position.set((n-3)*8,3+n*.52,t*(30+n*3)),r.scale.set(43,10,1),e.add(r)}}function Ia(e,t,n){let r=2752,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;function a(t,n,r,i,a,o){e.lineWidth=a,e.strokeStyle=o,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()}e.lineCap=`round`;for(let e=0;e<4;e++){let r=(e+.5)*t/4,o=n-14,s=t=>r+7*Math.sin(t*3+e*4)+t*4;for(let e=0;e<90;e++)a(s(e/90),8+e*o/90,s((e+1)/90),8+(e+1)*o/90,2+e*.126,`#40332a`);for(let e=80;e>=0;e--){let t=e/91,n=12+t*o;for(let e of[-1,1]){let r=(10+t**.83*218)*(.35+.67*i()),o=.11+.36*i(),c=i(),l=c<.34?`#142829`:c<.58?`#273f3e`:`#365353`,u=c<.34?`#435f69`:c<.58?`#748f9b`:`#a1bbc6`,d=s(t);a(d,n,d+r*e,n+r*o,1+2*t,l);for(let s=0;s<32;s++){let c=s/32,f=d+r*c*e,p=n+o*r*(c+.22*Math.sin(c*3)),m=(5+28*t)*(.3+i())*(1-.61*c);a(f,p,f+m*.93*e,p+m*(.48+i()),1.7+3*i(),l),a(f,p,f+m*e,p-m*i(),1.4+2.8*i(),l),i()<.58&&a(f,p-1,f+m*e,p-m*(.08+i()*.52),.7+1.6*i(),u)}}}}}function La(e,t){t.spruce=new xt({map:rt(2048,1024,Ia),vertexColors:!0,side:2,alphaTest:.36});let n=191,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;for(let t=0;t<314;t++){let n=t%2?-1:1,i=t%4<2,a=i?(26+r()*22)*n:r()*87-43.5,o=i?r()*74-37:(34+r()*21)*n;if(o>5&&o<17&&Math.abs(a)<36)continue;let s=5.3+r()*12.7,c=s*(.37+.19*r()),l=r()*Math.PI;for(let n=0;n<2;n++){let r=new Ve(c,s),i=r.attributes.uv;for(let e=0;e<4;e++)i.setX(e,((t+n)%4+i.getX(e))/4);e.put(r,a,s/2-.38,o,t%2?0xe4ebf3:0xf8f7de,`spruce`,[0,l+n*Math.PI*.5,0])}}}function Ra(e){let t=new xt({vertexColors:!0,side:2});return t.onBeforeCompile=t=>{t.uniforms.rockMap={value:e.wall.map},t.uniforms.rockRelief={value:e.steel.roughnessMap},t.vertexShader=`varying vec3 terrain;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 terrain=position;`),t.fragmentShader=`varying vec3 terrain; uniform sampler2D rockMap; uniform sampler2D rockRelief;
`+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        vec2 uv=vec2(atan(terrain.x,terrain.z)*11.+terrain.y*.15,terrain.y*.091);
        float seam=texture2D(rockRelief,uv*.36).g-.5;
        uv+=seam*vec2(.04,.12);
        float relief=texture2D(rockRelief,uv*1.18).g;
        vec3 base=texture2D(rockMap,uv*.7).rgb;
        float broken=texture2D(rockMap,uv*2.5).r;
        float deposit=smoothstep(.34,.67,diffuseColor.b+.38*seam+.21*(relief-.5)+broken*.19);
        vec3 face=base*(.18+.4*relief)*vec3(.77,.82,.87);
        vec3 frost=diffuseColor.rgb*(.71+.43*relief)+broken*.11;
        diffuseColor.rgb=mix(face,frost,.11+.89*deposit);
      `).replace(`#include <fog_fragment>`,`
        float mist=1.-exp(-.27*fogDensity*fogDensity*vFogDepth*vFogDepth);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,min(.93,mist+.08));
      `)},t}var X=2306106,za=6910841,Ba=0xe3dbc7,Va=0xffb65f,Ha=0xe34223,Ua=1252902,Wa=[-1,1];function Ga(e,t,n,r,i,a){for(let o of[!0,!1])e.box(t,n,r+i*.012,a*(o?.31:1),a*(o?1:.31),.018,0xffffff)}function Ka(e,t){let{x:n,z:r,w:i,h:a,d:o,paint:s}=t,c=s<2;e.box(n,a/2,r,i,a,o,0xc2beb4,`wall`),e.box(n,a*.67,r,i+.06,a*.62,o+.06,7753785,`steel`);for(let t of[.27,2.78,a-.19])e.box(n,t,r,i+.19,.17,o+.17,X);for(let t of Wa){let l=n+t*i/2,u=r+t*o/2,d=t<0?Math.PI:0;e.box(n-.8,.14+1.18,u+.055*t,4.55,2.6,.11,X),e.box(n-.8,1.23,u+.126*t,4.16,2.46,.06,8817033,`steel`);for(let r=1;r<=13;r++)e.box(n-.8,r*.18,u+.162*t,4.18,.021,.021,3818054);for(let r=0;r<4;r++)e.box(n-2.27+r*.98,1.66,u+.18*t,.8,.3,.035,Ua,`glass`);e.box(n+2.44,1.24,u+.052*t,1.45,2.48,.15,Ha,`steel`),e.box(n+2.44,1.74,u+.132*t,.87,.57,.028,Ua,`glass`),e.box(n+2.1,.93,u+.178*t,.26,.036,.036,Ba);for(let r of Wa){e.box(n+r*(i*.5-.2),a*.5,u+.06*t,.22,a,.19,X),e.cyl(n-.8+r*2.36,.55,u+.24*t,.068,1.09,0xffb228);for(let i=0;i<2;i++)e.cyl(n-.8+r*2.36,.72+i*.18,u+.24*t,.069,.09,X)}for(let[d,f,p]of[[!0,l,o],[!1,u,i]]){let i=(i,a,o,s,c,l,u=`plain`,p=.08)=>e.box(d?f+t*p:n+i,a,d?r+i:f+t*p,d?c:s,o,d?s:c,l,u),o=Math.ceil(p/.225);for(let e=0;e<o;e++)i((e+.5-o*.5)*p/o,(a+2.8)/2,a-2.84,p/o-.023,.083,[9462592,0xa07a56,0x9f7250,8409908,0xb8865c][(e*7+s)%5]);i(0,3.8,1.36,p-.82,.11,X,`plain`,.15);for(let e=0;e<8;e++){let t=p/8-.12,n=(e-3.5)*t,r=(e*7+s)%5<2;i(n,3.82,1.08,t-.09,.042,r?0xc9874c:3033430,r?`light`:`glass`,.23),i(n,4.07,.048,t,.046,X,`plain`,.262),r&&i(n,4.27,.08,t-.17,.05,0xffddad,`light`,.256)}i(0,3.06,.09,p,.36,za,`steel`,.21),d&&(i(0,1.6,1.25,p*.84,.12,1978943,`plain`,.075),e.label(c?`CABLE STATION`:`RIDGE 09`,l+t*.16,1.64,r,p*.61,.61,Ba,t*H),i(0,2.66,.16,2.5,.34,X,`plain`,.25),i(0,2.59,.065,2.26,.14,0xffcc73,`light`,.43))}c&&(e.box(n,5.42,u+t*.25,i*.81,1.41,.21,X),e.label(`S U M M I T`,n,5.43,u+t*.375,i*.63,.81,Ba,d));let f=.24,p=(i/2+.77)/Math.cos(f),m=a+.09+Math.sin(f)*p/2,h=[0,0,-t*f];e.box(n+t*(i/4+.385),m,r,p,.31,o+1.34,X,`steel`,0,h);for(let a=-5;a<=5;a++)e.box(n+t*(i/4+.385),m+.17,r+a*(o+1)/10,p,.083,.065,za,`steel`,0,h);e.box(l+t*.69,a+.08,r,.14,.27,o+1.49,X);for(let n=0;n<4;n++){let i=r+(n-1.5)*o*.29;e.rod([l,a-.8,i],[l+.68*t,a,i],.07,X)}e.box(l,a+.021,r,.155,.22,o+.08,6112815,`steel`);for(let t=0;t<5;t++)e.box(n,a+.16+t*.26,u,i*(1-t*.2),.28,.16,7819832,`steel`);e.cyl(l+.34*t,a/2,r-o*.43,.076,a,za,`iron`)}if(e.cyl(n+2.4,a+1.08,r-1.5,.24,2.46,X,`iron`),e.cyl(n+2.4,a+2.39,r-1.5,.355,.09,X),c){e.cyl(n-1,a+3.5,r,.085,5.26,za);for(let t=0;t<5;t++)e.cyl(n-1,a+4.25+t*.22,r,.033,1.94-t*.25,X,`plain`,`x`);e.cyl(n-1,a+6.21,r,.076,.14,0xff3b20,`light`)}}function qa(e,t){let{x:n,z:r,w:i,d:a,h:o,paint:s}=t,c=s?5794149:0xdbc4a2;e.box(n,o*.5,r,i,o,a,c,`steel`);for(let t of[.17,o-.13])e.box(n,t,r,i+.08,.22,a+.08,X);for(let t of Wa){let l=r+t*a/2,u=n+t*i/2,d=t<0?Math.PI:0;e.box(n-i*.19,1.3,l+.04*t,i*.5,1.78,.075,Ua);for(let r=0;r<12;r++)e.box(n-i*.19,.5+r*.14,l+.096*t,i*.47,.06,.13,za,`steel`,0,[t*.35,0,0]);e.box(n+i*.26,1.37,l+.039*t,i*.27,1.45,.095,X),e.box(n+i*.26,1.54,l+.104*t,i*.21,.32,.037,Ha),e.label(`HIGH VOLTAGE`,n+i*.26,1.55,l+.129*t,i*.19,.16,Ba,d);for(let r=0;r<3;r++)e.cyl(n+i*.26+(r-1)*.145,1.17,l+.139*t,.041,.065,r?Va:4846288,`light`,`z`,8);for(let n of Wa)e.box(u,1.32,r+n*(a/2-.09),.13,2.61,.15,X),e.box(u+t*.064,1.36,r+n*a*.37,.09,2.12,.088,za,`iron`);e.box(u+.04*t,1.46,r,.08,1.84,a*.64,c,`steel`),e.label(`09`,u+.094*t,1.45,r,1.01,1.09,s?Ba:X,t*H),e.cyl(n+t*i*.21,o+.073,r,.475,.17,X),e.cyl(n+t*i*.21,o+.16,r,.34,.04,za,`iron`);for(let a=0;a<7;a++)e.box(n+t*i*.21,o+.19,r+(a-3)*.096,.73,.033,.033,Ua)}}function Ja(e,t){let n=[],r=[],i=e=>Math.sin(e*5+.6)*6+Math.sin(e*13)*5+Math.sin(e*35+1.7)*3+Math.sin(e*73);function a(e,t){let n=e/612*Math.PI*2,r=t/34,a=n+.027*Math.sin(6*r+13*n)*Math.sin(r*Math.PI),o=43+r*37+3*Math.sin(55*n+4*r)+2*Math.cos(21*n-5*r)+.47*Math.cos(e*3+t*5)+.28*Math.sin(176*n+7*r),s=-3+(30+i(a)+2*Math.sin(39*r+17*n)+4*Math.sin(9*n-2*r))*r+.37*Math.cos(51*n+120*r)+.66*Math.sin(166*n+40*r)+.53*Math.cos(99*n-24*r);return new G(o*Math.sin(n),s,o*Math.cos(n))}function o(e,t,i){let a=t.clone().sub(e).cross(i.clone().sub(e)).normalize(),o=.55+.35*a.x-.27*a.z+.23*Math.abs(a.y);for(let s of[e,t,i]){n.push(s.x,s.y,s.z);let e=(.136+S.clamp((s.y-14)*.058+(Math.abs(a.y)-.51)*1.46,0,1)*.74)*Math.max(.24,o);r.push(.81*e,.92*e,e)}}for(let e=0;e<612;e++)for(let t=0;t<34;t++){let n=a(e,t),r=a(e+1,t),i=a(e+1,t+1),s=a(e,t+1);o(n,r,i),o(i,s,n)}let s=new gt;s.setAttribute(`position`,new ge(n,3)),s.setAttribute(`color`,new ge(r,3)),U(e,s,Ra(t))}function Ya(e,t,n){e.box(0,-2.66,0,2.37,.97,1.97,Ha,`plain`,.15),e.box(0,-3.11,0,2.21,.21,1.79,X,`plain`,.08),e.box(0,-1.64,0,2.34,1.39,1.91,2374472,`glass`,.16),e.box(0,-.98,0,2.45,.2,2.02,X,`plain`,.077);for(let t of Wa){e.box(0,-2.62,.997*t,.032,.82,.019,X),e.box(1.181*t,-2.61,0,.029,.89,.038,X),e.box(1.192*t,-2.35,0,.019,.077,1.79,Ba),e.box(.143*t,-2.69,t*1.029,.05,.253,.056,za,`iron`),e.cyl(.143*t,-2.791,t*1.038,.034,.045,X,`iron`,`z`,8),e.box(0,-3.211,.62*t,1.81,.054,.165,za,`steel`);for(let n=0;n<7;n++)e.box((n-3)*.17,-3.23,t*.43,.087,.052,.41,X);e.label(`RIDGE 09`,1.214*t,-2.75,.42,.57,.146,Ba,t*H),e.box(0,-2.34,t*.99,2.26,.078,.026,Ba),e.label(n,t*.71,-2.68,t*1.001,.46,.29,Ba,t>0?0:Math.PI),Ga(e,-t*.76,-2.68,t*.997,t,.426);for(let n of[-1,0,1])e.box(n*1.02,-1.63,t*.95,.058,1.28,.049,X),e.box(t*1.17,-1.63,n*.76,.046,1.28,.054,X);for(let n of Wa)e.box(.54*n,-1.96,t*.971,.91,.046,.042,za,`iron`),e.box(.45*n,-2.926,t*.985,.439,.047,.036,Ba),e.box(t*1.168,-1.96,.428*n,.042,.042,.716,za,`iron`);e.rod([t*.68,-.93,0],[.04,-.18,0],.063,za,`steel`),e.cyl(t*.23,0,0,.107,.144,X,`iron`,`z`),e.box(0,-.99,t*.99,.28,.072,.064,0xffca86,`light`)}return e.box(0,-.096,0,.79,.21,.21,X),e.build(t,!1)}function Xa(e,t,n){Ja(t,n),La(e,n);let r=e=>10.8+.0032*e*e;for(let t of Wa){let n=26*t;e.cyl(n,6.39,11,.57,12.78,5464688,`steel`,`y`,10,1),e.box(n,12.35,11,1.2,.55,8,X);for(let t of[8,14]){e.rod([n,9.36,11],[n,12.33,t],.14,za),e.box(n,12.55,t,4.6,.39,.35,za);for(let r=-3;r<=3;r++)e.cyl(n+r*.61,12.77,t,.245,.42,X,`iron`,`z`,9)}}for(let t of[8,14])for(let n=-36;n<36;n+=2)for(let i of[0,.42])e.rod([n,r(n)+i,t],[n+2,r(n+2)+i,t],i?.026:.039,X,`iron`,6);for(let t of Wa){let n=t*19,r=-35*t;e.cyl(n,5,r,.93,10,za,`steel`,`y`,10,1.6),e.cyl(n,9,r,3,.45,X),e.ball(n,11,r,2.77,2.77,2.77,0xe5e6e1,`wall`),e.cyl(n-5,10,r,.106,20,X);for(let t=0;t<8;t++)e.cyl(n-5,6.63+t*1.63,r,.119,.83,Ha);e.cyl(n-5,20.2,r,.12,.21,0xff351a,`light`)}e.build(t,!1);let i=[`09`,`04`,`02`,`07`].map(e=>Ya(new W(n),t,e));return e=>i.forEach((t,n)=>{let i=(n%2?-1:1)*((e*2.68+(n%2?35:28)+Math.floor(n/2)*33)%66-33);t.position.set(i,r(i),n%2?8:14),t.rotation.x=Math.sin(e*.97+n*2)*.017})}var Za=2635328,Qa=0xe09d31,$a=0xbabdb6,eo=3694698,to=1055008,no=0xc75329,ro=0xffbd63,io=4587441,ao=8488840,oo=[-1,1];function so(e,t){let n=new jt({uniforms:{clockTime:t.skyTime,storm:t.water},vertexShader:`
      varying vec3 p;
      uniform float clockTime;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;
        p.y+=.042*sin(.85*p.z+clockTime*1.26)+.03*sin(.64*p.x-.65*p.z+clockTime);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 p;
      uniform float clockTime,storm;
      float hash(vec2 q){
        vec3 p3=fract(q.xyx*vec3(.1031,.1030,.0973));
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      float noise2(vec2 q){
        vec2 i=floor(q),f=fract(q);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
          mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      void main(){
        float t=clockTime;
        vec3 v=normalize(cameraPosition-p);
        vec2 q=p.xz;
        float swell=noise2(q*vec2(.23,.86)+vec2(-.29,.32)*t);
        float chop=noise2(q*vec2(1.61,6.3)+vec2(.48,.67)*t+swell*2.);
        float detail=noise2(q*vec2(5.,18.)-vec2(.55,1.01)*t+chop);
        float n=chop*.58+swell*.22+detail*.20;
        float fresnel=pow(clamp(1.-v.y,0.,1.),3.);
        vec3 c=mix(vec3(.008,.022,.044),vec3(.085,.167,.242),clamp(fresnel+n-.56,0.,1.));
        c*=.59+.83*n-.14*storm;
        float beam=(q.x+(v.x/min(-.05,-v.z))*(q.y+43.))*.097;
        float dx=abs(fract(beam+.5+(n-.5)*.63)-.5);
        float spark=smoothstep(.4,.79,detail*.37+chop*.63);
        float row=exp(-23.*dx)*spark*(.15+fresnel)*(1.-smoothstep(-34.,-5.,q.y));
        c+=vec3(3.3,1.34,.39)*row*(1.-smoothstep(2.8,5.4,abs(beam)));
        c+=vec3(.10,.14,.15)*smoothstep(.68,.94,n);
        c=mix(c,vec3(.17,.245,.32),smoothstep(58.,160.,length(q-cameraPosition.xz)));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),r=U(e,new Ve(280,214,86,88),n,0,-3.1,-45);r.rotation.x=-H}function co(e,t,n){e.environment=t.sky,e.fog=new N(7837103,.006);let r=new Ae($a,7432024,1.65),i=new st(ro,2);i.target.position.set(0,0,-20),i.castShadow=!0,Object.assign(i.shadow.camera,{left:-58,right:58,bottom:-60,top:60,near:.2,far:195}),i.shadow.mapSize.set(2048,2048),i.shadow.normalBias=.024,i.shadow.bias=-18e-5,i.shadow.autoUpdate=!1,e.add(i,i.target,r);let a=L(e,0,-5,-55);Ja(a,t),a.scale.set(3.24,.78,2.76),so(e,t);let o=new W(t),s=(e,t,n,r,i,a,s=Za)=>o.box(e,t,n,r,i,a,s,`iron`),c=(e,t,n,r=ro,i=1.95)=>{o.ball(e,t,n,.125,.114,.125,r,`light`),o.plane(e,t,n+.16,i,i,r,`aura`)},l=(t,n,r,i,a,o)=>{let s=new Mt(i,a,o);return s.position.set(t,n,r),e.add(s),s};o.box(0,-2.5,-68,226,5,8,4541267,`wall`),o.box(0,-2.5,-56,116,5,32,7503749,`wall`),o.box(0,-.055,-56,116,.11,32,0x9b9f9c,`road`),s(0,-.13,-39.98,116,.22,.18,ao);for(let e=-17;e<=17;e++){let t=e*3.11;o.box(t,-1.64,-39.91,2.95,2.9,.14,e%3?8025968:9275265,`wall`),s(t,-1.76,-39.7,1.06,2.56,.37,to);for(let e of oo){s(t+.32*e,-1.76,-39.47,.061,2.56,.105,Za);for(let n=0;n<3;n++)o.cyl(t+e*.396,-.74-.86*n,-39.386,.047,.07,ao,`iron`,`z`,8)}e%2==0&&(o.cyl(t,.224,-40.6,.22,.48,Qa,`iron`),o.cyl(t,.47,-40.6,.28,.095,Qa),s(t,.065,-40.6,.86,.122,.67)),s(t,.57,-40.4,.047,1.18,.047,ao),e%3==0&&(s(t,.178,-39.85,.29,.55,.34,Za),c(t,.28,-39.65,ro,1.02))}for(let e of[.53,1.1])s(0,e,-40.4,106,.044,.044,0xa7a999);for(let e of[-20.32,-7.86,7.86,20.32]){for(let t of oo)s(e+t*.39,-1,-39.02,.066,4.1,.066,Qa);for(let t=0;t<11;t++)s(e,.31-t*.32,-39,.84,.052,.065,Qa);o.put(new M(.36,.079,8,30),e+1.4,1.08,-40.23,no);for(let t of oo)s(e+1.4+t*.35,1.08,-40.14,.151,.12,.024,$a)}for(let e of n.blocks){let{x:t,z:n,w:r,h:i,d:a,top:l,kind:u}=e,d=n+a*.5;if(u!==`receiver`&&u!==`reel`){if(o.box(t,l-i*.5,n,r,i,a,u===`gallery`?7504010:u===`radio`||u===`switch`?4805721:0xb1ada0,u===`deck`?`road`:[`switch`,`radio`,`pier`].includes(u)?`steel`:`wall`),u===`pier`){for(let e of oo)s(t+e*.69,.93,d,.098,i,.12);for(let e=0;e<4;e++)s(t,.39+e*.3,d+.028,1.28,.061,.04);s(t,i+.012,n,r+.045,.11,a+.045,Za),o.plane(t,.019,n,3.4,2.6,0,`shade`,0,!0)}if(u===`tower`){o.label(`05`,t,7.1,d+.036,3.55,4.35,no),s(t,l,n,r+.21,.25,a+.16);for(let e of oo)s(t+e*2.76,5.92,d+.12,.16,12.16,.16,ao);for(let e of oo)s(t+e*.74,13.5,d-1,.13,3.2,.13);for(let e=0;e<9;e++)s(t,12.42+e*.275,d-1,1.58,.05,.06);s(t,15,d-1,2.23,.19,2.3),c(t,15.47,d-1,io,3.8);for(let e=0;e<13;e++)s(t-2.04+Math.sin(e*8)*.13,11-e*.46,d+.028,.085,.97,.045,8480859);c(t,3.8,d+.26)}}}for(let e=-2;e<=2;e++){let t=e*8.48;s(t,3.11,-51.38,7.88,6.21,.41),o.box(t,2.87,-51.15,7.42,5.45,.18,8554891,`steel`);for(let e=0;e<28;e++)s(t,.24+e*.195,-51.032,7.45,.044,.048,4605768);for(let e of oo)s(t+e*3.93,3.71,-50.91,.23,7.46,.56),s(t+e*3.93,.51,-50.61,.26,.94,.077,Qa);s(t,5.96,-50.86,2.35,.13,.84),o.box(t,5.87,-50.48,1.94,.11,.085,ro,`light`),o.plane(t,5.85,-50.23,5.9,3.45,ro,`aura`),e%2==0&&l(t,5.62,-49.91,ro,62,13)}s(0,6.48,-50.94,45,.24,1.52);for(let e=-14;e<=14;e++)s(e*1.56,7.11,-50.25,.052,1.25,.063,ao);for(let e of[6.97,7.68])s(0,e,-50.25,44,.063,.063,ao);s(0,8.93,-55,46,.49,11,eo);for(let e=0;e<65;e++)s(e*.701-22.48,9.22,-55,.088,.21,11,3163210);o.box(12.91,9.96,-52,17.6,4.8,6.55,$a,`wall`),o.box(12.91,10.59,-48.62,17.46,2.66,.23,2503223,`glass`);for(let e=0;e<16;e++){let t=4.94+1.05*e;o.box(t,10.63,-48.43,.98,2.44,.072,e%4?0xf5c780:9729888,e%4?`light`:`glass`),s(t,9.65+e%3*.22,-48.32,.99,.75,.18,e%2?4606534:Za),s(t+.5,10.56,-48.29,.074,2.9,.125)}s(12.9,12.39,-52,18.51,.34,7.99,eo);for(let e=0;e<4;e++){let t=6.82+e*3.91;s(t,14.04,-51,.088,4.6-e*.42,.08),s(t,14.65,-51,1.34,.055,.08)}for(let e of oo){let t=34*e;for(let e of oo)s(t+4.35*e,3.85,-46,.51,7.69,.89,Qa),s(t+4.35*e,.58,-46,.73,1.16,1.34);s(t,7.73,-46,10.11,.9,1.29,Qa),s(t,7.21,-46,1.56,.7,1.24);for(let e of oo)s(t+e*.25,5.93,-46,.039,2.55,.065);s(t,4.59,-46,.62,.7,.61,Qa);for(let t=0;t<9;t++)o.rod([e*(30+t*.39),.71+t*.96,-42],[e*(30+(t+1)*.39),.71+(t+1)*.96,-42],.12,t%2?no:$a);for(let t=0;t<13;t++){let n=e*(32+5.41*t),r=2.4+t*13%7;o.box(n,r*.5,-68,5.36,r,8,6647929,`wall`);for(let e=0;e<4;e++)o.box(n+e-1.4,r-1.2,-63.93,.66,.56,.1,(t+e)%3?6644833:ro,(t+e)%3?`glass`:`light`)}}o.cyl(-61,7,-61,3.31,19,$a,`wall`,`y`,14,2.03),o.cyl(-61,13.2,-61,2.55,2.62,no),o.cyl(-61,16.73,-61,3.6,.47,Za),o.cyl(-61,18,-61,2.1,2.37,0xfabb6c,`light`),o.cyl(-61,19.32,-61,2.6,1.3,Za,`iron`,`y`,16,.2),c(-61,18,-58.8,ro,7),o.box(0,-2.2,27,14,4.5,10,6911349,`wall`);for(let e=-4;e<=4;e++)s(e*1.68,3.853,22.14,.042,.68,.043,ao);s(0,4.183,22.14,13.62,.046,.053,ao);for(let e of oo)s(e*6.55,4.94,23,.25,4.1,.24),s(e*6.55,5.8,23.26,.095,.27,.62),c(e*6.55,5.57,23.46,ro,1.42);let u=-1.35,d=22.83;o.box(u,4.044,d,1.07,.62,.64,to,`iron`,.038),o.box(u,4.06,23.162999999999997,.684,.314,.064,1060153,`glass`);for(let e=0;e<36;e++)o.box(-1.6400000000000001+e*.0166,4.044,23.200999999999997,.008,.043+.165*Math.sin(e*2.61)**6,.014,5627900,`light`);for(let e of oo){o.cyl(u+e*.43,4.08,23.189999999999998,.066,.085,8622746,`iron`,`z`);for(let t=0;t<6;t++)s(u+e*.39,3.19+t*.058,23.319999999999997,.29,.026,.019)}o.plane(-1.76,3.012,23,3.8,1.94,0,`shade`,0,!0),o.label(`RELAY`,-1.2530000000000001,4.27,23.159999999999997,.315,.048,$a),o.label(`BP-01`,-1.3,4.363,22.781,.31,.118,9678004,0,!0);for(let e of oo){o.box(u+.47*e,4.344,d,.091,.05,.613,Za,`gun`,.012),s(u+.351*e,4.06,23.191999999999997,.016,.346,.03,ao),s(u,4.06+e*.169,23.191999999999997,.71,.018,.03,ao),o.cyl(u+.431*e,4.08,23.244,.051,.031,Za,`gun`,`z`,24),o.cyl(u+.431*e,4.08,23.262999999999998,.038,.008,to,`rubber`,`z`,24);for(let t=0;t<15;t++){let n=t*.34-.81;o.box(u+.431*e+Math.cos(n)*.083,4.08+Math.sin(n)*.083,23.162999999999997,.004,t%5?.009:.016,.014,$a,`plain`,0,[0,0,n-H])}o.box(u+.432*e,4.106,23.269,.005,.024,.007,Qa,`light`);for(let t=0;t<7;t++)s(u+.534*e,3.919+.047*t,d,.036,.014,.433,5400181);for(let t of oo)o.box(u+.468*e,4.046+.252*t,23.147,.093,.074,.031,Za,`gun`,.007),o.cyl(u+.468*e,4.046+.252*t,23.165999999999997,.017,.016,ao,`iron`,`z`,6),o.cyl(u+.47*e,4.367,d+.224*t,.02,.019,ao,`iron`,`y`,6);s(u+.443*e,3.902,23.198999999999998,.027,.179,.06,ao),o.rod([u+.443*e,3.974,23.217],[u+.443*e,3.949,23.273999999999997],.014,ao)}for(let e=0;e<11;e++)o.box(-1.639+.058*e,3.807,23.177999999999997,.042,.042,.052,[4,8].includes(e)?no:5664889,`gun`,.01);for(let e=0;e<7;e++)o.box(-1.6420000000000001+e*.027,4.271,23.163999999999998,.014,.019,.022,e<4?io:Za,e<4?`light`:`iron`);for(let e=0;e<9;e++)o.cyl(-1.7400000000000002,4.365+e*.013,d,.031,.011,ao,`gun`);let f=L(e,u,4.061,23.22),p=new W(t);p.box(0,0,0,.003,.281,.007,0xc4f8ff,`light`),p.build(f,!1),o.cyl(-1.7400000000000002,4.65,d,.014,1.11,Za),o.label(`05`,u,3.34,23.319999999999997,.32,.25,$a);for(let e=0;e<8;e++)o.put(new M(.438,.051,6,32),-2.51,3.076+e*.1,22.88,to,`iron`,[H,.014*e,.02]);for(let e of oo){let t=e*5.57;o.box(t,3.008,26.99,.442,.012,8.864,to,`iron`);for(let e=0;e<78;e++)s(t,3.023,22.652+e*.113,.401,.023,.053,ao);for(let t=0;t<17;t++)o.box(e*5.932,3.011,23.05+t*.47,.115,.024,.316,Qa,`plain`,0,[0,.43*e,0]);if(e===1)for(let e=0;e<4;e++){let t=3.43+e*.26;o.cyl(0,t,31.284,.091,13.67,e%2?ao:eo,`gun`,`x`);for(let e of[-6,-4,-2,0,2,4,6])o.cyl(e,t,31.284,.115,.126,Za,`iron`,`x`)}s(e*4.85,4.6,31.338,.141,3.03,.22,Za),s(e*4.85,5.93,31.055,1.82,.151,.511,ao),o.box(e*4.85,5.84,31.019,1.67,.079,.16,ro,`light`),o.plane(e*4.85,5.785,30.854,2.07,.67,ro,`aura`,Math.PI)}o.label(`PORT AUTHORITY`,0,5.262,31.38,4.57,.559,$a,Math.PI),o.label(`KEEP CLEAR`,4.564,3.027,26.254,1.635,.249,Qa,Math.PI,!0);let m=4.5,h=27.45;o.plane(m,3.015,h,3.9,2.69,0,`shade`,0,!0),o.box(m,3.048,h,1.57,.085,1.147,Za,`iron`,.02),o.box(m,4.051,h,1.43,.081,1.057,eo,`iron`,.022),o.box(m,3.91,26.944,1.219,.284,.052,Za,`iron`,.011),o.label(`GATE`,4.719,3.918,26.909,.47,.141,$a,Math.PI),o.label(`05`,4.25,3.913,26.909,.252,.203,Qa,Math.PI),o.label(`CONTROL`,4.69,3.51,26.949,.46,.073,$a,Math.PI);for(let e of oo){for(let t of oo)o.cyl(m+e*.714,3.098,h+t*.477,.033,.032,ao,`iron`,`y`,6),o.cyl(m+e*.54,3.91+.099*t,26.904,.015,.03,ao,`iron`,`z`,6);o.box(m+.647*e,3.577,26.942,.057,.9,.056,ao,`iron`,.011),o.box(3.795,3.58,h+.456*e,.054,.885,.069,ao,`iron`,.009)}for(let e=0;e<6;e++)s(4.279,3.249+e*.071,26.94,.414,.026,.07,Za);o.box(3.8,3.573,h,.088,.779,.79,Za,`iron`,.016),o.cyl(3.735,3.688,h,.193,.047,to,`iron`,`x`,32),o.cyl(3.698,3.688,h,.175,.042,0xaeafa2,`plain`,`x`,32);for(let e=-7;e<=7;e++){let t=e*.305;o.rod([3.674,3.688+.13*Math.cos(t),h+.13*Math.sin(t)],[3.674,3.688+.159*Math.cos(t),h+.159*Math.sin(t)],.005,e<5?Za:no)}o.cyl(3.654,3.688,h,.028,.049,ao,`iron`,`x`,9);let g=L(e,3.662,3.688,h),_=new W(t);_.box(0,.066,0,.009,.131,.013,no),_.build(g,!1),s(3.742,3.322,h,.048,.126,.648,to);for(let e=0;e<11;e++)o.box(3.708,3.323,27.195999999999998+e*.051,.019,.057,.032,e<7?9822658:3490886,e<7?`light`:`plain`);for(let e=0;e<3;e++)o.cyl(4.544+e*.145,3.326,26.924,.053,.064,to,`iron`,`z`),o.cyl(4.544+e*.145,3.326,26.882,.042,.041,[no,ro,io][e],e===1?`light`:`iron`,`z`);let v=L(e,m,4.16,h);v.rotation.set(-.46,-2.16,0,`YXZ`),o.cyl(m,4.129,h,.236,.18,Za,`gun`,`y`,24),_.cyl(0,0,.088,.19,.339,eo,`gun`,`z`,18),_.cyl(0,0,.273,.205,.065,ao,`iron`,`z`,24),_.cyl(0,0,.357,.109,.113,to,`gun`,`z`,18);for(let e=0;e<8;e++){let t=e*Math.PI/4;_.cyl(.162*Math.cos(t),.162*Math.sin(t),.318,.02,.041,Za,`iron`,`z`,6)}_.build(v,!1);let y=L(v,0,0,.506);_.put(new M(.338,.032,12,48),0,0,0,no,`gun`);for(let e=0;e<6;e++){let t=e*Math.PI/3;_.rod([0,0,-.043],[.338*Math.cos(t),.338*Math.sin(t),0],.017,no,`gun`,8,.027),_.ball(.315*Math.cos(t),.315*Math.sin(t),.001,.041,.041,.033,no,`gun`)}_.cyl(0,0,-.083,.053,.208,ao,`iron`,`z`),_.cyl(0,0,-.012,.088,.105,no,`gun`,`z`,24),_.cyl(0,0,.05,.056,.039,Za,`iron`,`z`,6),_.cyl(0,0,.077,.031,.019,ao,`iron`,`z`,12),_.cyl(.336,0,.064,.018,.141,ao,`iron`,`z`),_.cyl(.336,0,.151,.031,.104,to,`rubber`,`z`),_.cyl(.336,0,.211,.027,.02,Qa,`iron`,`z`),_.build(y,!1),l(-2.55,5.12,23.4,ro,4.6,5.5);let b=l(3.27,4.55,26.428,0xffab60,0,3.44),x=l(u,4.34,23.319999999999997,4774655,3,2.2);o.build(e);let S=L(e,0,0,-50.55),C=new W(t);for(let e=0;e<19;e++)C.box((e-9)*.4,3.34,0,.4,.35,.26,e%2?Qa:to);return C.build(S,!1),{sky:r,sun:i,update(e,t){let n=e.stage===2?e.disarm/e.duration:0;y.rotation.z=-n*Math.PI*2,g.rotation.x=-1.71+n*3.021,S.position.y=-2.92*n,f.position.x=u+.314*(e.tuned?1:e.disarm?2*e.disarm/e.duration-1:Math.sin(t*2.8)),x.intensity=e.tuned?.35:2.66+1.41*Math.sin(t*4),b.intensity=e.stage===2?3.67+.67*Math.sin(t*5.1):1.74}}}var lo=2635067,uo=0xa1b1ae,fo=0xffab48,po=1120543,mo=0xcc5324,ho=0xe2e3dd;function go(e,t,n,r,i,a){let o=L(e,n,r,i),s=L(o),c=new W(t);s.scale.setScalar(a);let l=new Me(Array.from({length:11},(e,t)=>new Ce(t*.5,t*t*.016)),32),u=U(s,l,new wt({color:0xedebe1,metalness:.19,roughness:.63,side:2}));u.receiveShadow=!0;for(let e=0;e<32;e++){let t=e*Math.PI*2/32,n=Math.cos(t),r=Math.sin(t);c.rod([n*.53,-.33,r*.53],[5*n,1.62,5*r],.048,uo,`iron`),e%8==0&&c.rod([5*n,1.61,5*r],[0,4.7,0],.051,lo)}for(let[e,t,n]of[[5,1.62,ho],[4.94,1.49,mo],[3.02,.38,uo]])c.put(new M(e,.074,7,32),0,t,0,n,`gun`,[H,0,0]);return c.cyl(0,4.7,0,.36,.67,lo,`gun`),c.cyl(0,5.1,0,.34,.18,mo),c.cyl(0,-.35,0,.86,.69,lo),c.build(s,!1),s.rotation.x=1.1,o}function _o(e,t,n){e.environment=t.sky,e.fog=new N(0x9aafb3,.006);let r=new Ae(ho,9404021,1.55),i=new st(fo,3);i.target.position.set(0,0,-21),i.castShadow=!0,Object.assign(i.shadow.camera,{left:-65,right:65,bottom:-58,top:58,near:.1,far:200}),i.shadow.mapSize.set(2048,2048),i.shadow.normalBias=.029,i.shadow.bias=-18e-5,i.shadow.autoUpdate=!1,e.add(r,i,i.target);let a=L(e,0,-1,-22);Ja(a,t),a.scale.set(2.3,1.39,2.5);let o=new W(t);La(o,t);let s=o.build(e,!1);s.position.set(0,-4,-17),s.scale.set(1.4,1.3,1.75);let c=new W(t);c.box(0,-13,-53,67,26,30,7895664,`wall`),c.box(0,-.081,-53,68,.16,30,0xc4c9c4,`road`),c.box(0,-12,31,36,24,24,9608856,`wall`),c.box(0,-21,0,185,1,146,3755094,`glass`);let l=[];function u(t,n,r,i,a=49){let o=new Mt(i,a,13);o.position.set(t,n,r),e.add(o),c.plane(t,n,r,4,3,i,`aura`)}for(let r of n.blocks){let{x:n,z:i,w:a,d:o,h:s,top:d,bottom:f,kind:p}=r,m=p===`deck`,h=[`wing`,`hut`].includes(p);if(c.box(n,d-s/2,i,a,s,o,m?0x9a9d9b:p===`crate`?8483676:0xa5b1b4,m?`road`:p===`crate`?`steel`:`wall`),h){let r=i+o*.5;c.box(n,d+.05,i,a+.39,.27,o+.54,lo,`steel`),c.box(n,d-1.7,r+.036,a,2.09,.11,lo);for(let e=-a/2+1;e<a/2;e+=2){c.box(n+e,d-1.67,r+.13,1.86,1.77,.09,3426640,`glass`),c.box(n+e,d-1,r+.185,1.41,.036,.02,(e+1)%3?7572104:0xffc27b,`light`),c.box(n+e,d-1.58,r+.19,.033,1.91,.02,lo),c.box(n+e,1.39,r+.077,1.97,2.69,.16,e%5?5661808:9005642,`steel`),c.box(n+e,.36,r+.17,1.97,.19,.02,0xf49137);for(let t=0;t<5;t++)c.box(n+e,1.24+t*.131,r+.169,1.03,.053,.035,po)}c.box(n,d-.42,r+.092,a,.36,.18,mo,`steel`);for(let e of[-1,1]){let t=n+e*(a/2-.55);c.cyl(t,d*.5,r+.31,.154,d,lo,`iron`),c.box(t,d-.56,r+.47,1.17,.15,.23,0xffdb99,`light`),c.plane(t,d-.56,r+.62,3.5,2.9,fo,`aura`)}if(p===`wing`)c.cyl(n,10,i,2.63,3,lo,`steel`),c.cyl(n,12,i,1.13,2.2,uo,`iron`),l.push(go(e,t,n,14.04,i,1.35)),c.label(`16`,n,3.54,r+.26,3.4,2.2,ho);else{c.box(0,3.56,r+.24,10.7,1.8,.22,lo),c.label(`ARRAY 16`,0,3.55,r+.37,8.9,1.49,ho);for(let e=-3;e<=3;e++)c.box(e*4.7,6.23,i,2.46,1.19,1.74,7504003,`steel`),c.cyl(e*4.7,6.86,i,.77,.14,lo)}}if(p===`crate`){for(let e of[-1,1]){c.box(n+e*a*.38,s*.5,i,.136,s+.033,o+.092,lo,`steel`);for(let t=0;t<4;t++)c.box(n+e*a*.38,.26+t*.24,i+o/2+.056,.06,.11,.026,fo)}c.label(`SECTOR 03`,n,s*.74,i+o/2+.014,a*.54,.23,ho),c.plane(n,.035,i,a*2.1,o*2.3,0,`shade`,0,!0)}if(p===`lip`){c.box(n,d+.019,i,a+.02,.063,o+.04,lo,`steel`);for(let e=-a/2+.16;e<a/2;e+=.4)c.box(n+e,d-.082,i+o/2+.016,.21,.092,.015,mo,`iron`,0,[0,0,.15]),c.cyl(n+e,d-.27,i+o/2+.017,.029,.041,lo,`iron`,`z`,6)}if(p===`post`&&(c.box(n,d,i,1.45,.44,.68,lo,`steel`),c.box(n,d,i+.36,1.28,.32,.07,0xffdf99,`light`),u(n,d-.31,i+.52,fo,96)),p===`console`){c.box(n,d+.11,i,1.23,.218,.54,po,`gun`,.05),c.box(n,d+.38,i+.12,1.06,.52,.09,lo,`iron`,.024),c.box(n,d+.38,i+.066,.91,.397,.04,535865,`glass`),c.label(`UPLINK`,n,d+.39,i+.032,.74,.164,7796731,Math.PI),c.box(n,d-.57,i-.421,1.34,.89,.053,5135452,`steel`);for(let e of[-1,1]){c.box(n+e*.72,d-.55,i,.084,1.07,.87,lo,`steel`),c.box(n+e*.72,d-.21,i-.45,.084,.156,.055,mo),c.cyl(n+e*.59,d+.39,i+.203,.013,.65,lo,`iron`),c.cyl(n+e*.59,d+.79,i+.203,.007,.24,po,`iron`);for(let t=0;t<3;t++)c.cyl(n+e*.59,d+.12+t*.056,i+.203,.021,.033,uo,`iron`);for(let t=0;t<5;t++)c.box(n+e*.34,d-.35-t*.094,i-.456,.43,.048,.051,po,`iron`);for(let t of[-1,1])for(let r of[-1,1])c.cyl(n+e*.338+t*.249,d-.56+.356*r,i-.455,.021,.023,uo,`iron`,`z`,6)}for(let e=0;e<6;e++)c.box(n-.225+e*.09,d+.235,i-.069,.064,.022,.044,uo,`gun`,.004),c.box(n-.225+e*.09,d+.249,i-.063,.029,.002,.008,po);for(let e=0;e<2;e++){let t=t=>[n-.59-.42*(1-Math.cos(Math.PI*t/24)),d+.12-1.17*t/24,i+.018+e*.14-.28*Math.sin(t*Math.PI/24)];for(let n=0;n<24;n++)c.rod(t(n),t(n+1),.021,e?mo:po,`rubber`,8)}c.label(`BP-01`,n,d-.184,i-.458,.31,.071,0xe4dcc1,Math.PI),u(n,d+.63,i-.2,3131361,5);for(let e=0;e<10;e++)c.box(n-.54+e*.117,d+.224,i-.15,.083,.016,.085,e%4?uo:fo)}}for(let e of[-1,1]){let t=30*e;for(let e=0;e<3;e++){let n=2*Math.PI*e/3,r=n+2*Math.PI/3;for(let e=0;e<11;e++){let i=(e,n)=>[t+Math.cos(e)*(1.25-n*.029),n,-43+Math.sin(e)*(1.25-n*.029)],a=e*2.3,o=e%2?ho:mo;c.rod(i(n,a),i(n,a+2.3),.112,o),c.rod(i(n,a),i(r,a+2.3),.054,o),c.rod(i(n,a),i(r,a),.071,o)}}c.cyl(t,25.51,-43,.184,.66,0xff4121,`light`),c.plane(t,25.51,-43,5,5,0xff3110,`aura`);let n=e*9.93;c.box(n,4.95,32.6,.28,9.91,.28,lo,`steel`),c.box(n,9.71,32.6,3.09,.19,.24,lo,`steel`),c.box(e*30.93,17.72,-43,3.13,.18,.25,lo,`steel`);for(let e of[-1,1])c.rod([n,8.31,32.6],[n+e*1.24,9.64,32.6],.055,lo,`iron`),c.rod([n,7.43,32.6],[n+e*2.9,0,33.5],.034,uo,`iron`);for(let t=0;t<4;t++)for(let[n,r,i]of[[e*(9+t*.62),10.02,32.6],[e*(30+t*.62),18,-43]]){c.cyl(n,r-.136,i,.046,.317,uo,`iron`);for(let e=1;e<4;e++)c.cyl(n,r-.061*e,i,.084,.032,4744293,`glass`)}for(let t=0;t<4;t++){let n=n=>[e*(30-n*.5+t*.62),18-12*Math.sin(Math.PI*n/42)-n*.19,-43+n*1.8];for(let e=0;e<42;e++)c.rod(n(e),n(e+1),.025,po,`iron`,5)}for(let t=-18;t<=18;t++)c.box(t*1.35,.016,-49+e*7.4,1,.022,.081,0xf5dbac);for(let t=0;t<4;t++){let n=e*(6.19-t*.139);c.cyl(n,6.092,26.58,.049,7.66,lo,`iron`,`z`);for(let e=0;e<6;e++)c.cyl(n,6.092,23+e*1.32,.057,.091,uo,`iron`,`z`)}c.box(0,6.007,26+e*2.66,12.68,.012,.057,0xd7b57e),c.box(e*4.5,6.006,26,.046,.01,6.99,0xdaab60),c.box(e*5,8.63,31.32,1.57,.12,.15,0xffb94e,`light`)}for(let e=-16;e<=16;e++){let t=e*2;if(c.cyl(t,.51,-38.49,.037,1.01,uo),e<16)for(let e of[.54,1.02])c.cyl(t+1,e,-38.49,.031,2,lo,`iron`,`x`);c.box(t,.042,-38.24,.98,.073,.21,e%2?po:0xdfac45)}for(let e=0;e<27;e++)c.box(-6.52+e*.5,6.009,22.72,.22,.018,.31,0xc89f5e,`plain`,0,[0,-.58,0]),c.box(-6.52+e*.5,6.012,30.54,.39,.018,.29,lo,`steel`);for(let e=0;e<9;e++)c.box(0,6.004,23.24+e*.89,12.98,.008,.012,lo);c.build(e);let d=new Mt(0xff3917,0,16,2);d.position.set(0,3.8,-55),e.add(d);let f=U(e,new Ke(5.2,.12,.08),new xt({color:0xff4014}),0,2.55,-58.49),p=[];for(let n=0;n<14;n++){let r=new k(new Pt({map:t.glow,color:0xa3b5c4,transparent:!0,depthWrite:!1,opacity:.16}));r.position.set((n-7)*10,-8-n%4*1.86,-10+Math.sin(n)*13),r.scale.set(59,16,1),e.add(r),p.push(r)}return{sun:i,sky:r,update(e,t){f.visible=!!(e.alertTime||e.stage===2),d.intensity=f.visible?119+65*Math.sin(t*4.5):0,l.forEach((e,n)=>e.rotation.y=(n?-.59:.61)+.32*Math.sin(t*.11+n*1.25)),p.forEach((e,n)=>e.position.x=(n-7)*10+Math.sin(.08*t+n)*9)}}}var vo=3623251,yo=0xd35e31,bo=0xeaeadd,xo=0xffb83e,So=924449,Co=0x9eb6bc;function wo(e,t,n,r,i){e.cyl(t,n,r,.081,.34,vo,`iron`,`z`),e.put(new M(i,.021,6,20),t,n,r+.148,yo,`plain`);for(let a=0;a<3;a++)e.box(t,n,r+.148,.03,i*2,.023,yo,`plain`,0,[0,0,a*1.047]);e.cyl(t,n,r+.174,.056,.044,Co,`iron`,`z`,6)}function To(e,t){let{x:n,z:r,w:i,h:a,d:o,paint:s}=t,c=Math.max(i,o),l=i<o;e.box(n,.23,r,i,.46,o,9608609,`wall`),e.box(n,a*.56,r,i-.21,a-.55,o-.21,5466481,`steel`),e.box(n,a-.1,r,i,.19,o,vo);for(let t of[-1,1]){let c=r+t*(o/2-.12);e.box(n,a*.56,c,i-.37,a-.91,.18,2306619,`steel`);for(let r=0;r<12;r++)e.box(n,.64+r*(a-.97)/12,c+t*.075,i-.47,.068,.097,Co,`iron`);e.box(n,a*.7,c+t*.114,i*.74,.53,.12,vo),e.label(String(1+Math.round(Math.abs(n+r))%9).padStart(2,`0`),n+i*.17,a*.7,c+t*.184,.39,.26,bo,t===1?0:Math.PI),e.label(`▲`,n-i*.15,a*.7,c+t*.184,.26,.21,xo,t===1?0:Math.PI);for(let t of[-1,1]){let r=n+t*(i/2-.095);e.box(r,a*.5,c,.186,a,.25,s%2?0xe1e0cf:yo);for(let t=0;t<3;t++)e.box(r,.51+t*.287,c,.194,.12,.26,So)}let l=n+t*(i/2-.12);e.box(l,a*.54,r,.187,a-.52,o-.48,8494498,`steel`),e.label(`12`,l+t*.12,a*.6,r,.92,.78,bo,t*H);for(let n=0;n<4;n++)e.box(l+t*.082,.7+n*.109,r,.062,.062,o-.62,vo);e.box(n,a-.21,c+t*.145,.92,.071,.07,0xffc075,`light`)}wo(e,n-.24,1.07,r+o/2-.015,.22);for(let t of[-1,1]){let i=n+(l?0:t*c*.23),o=r+(l?t*c*.23:0);e.cyl(i,a+.06,o,.74,.165,So,`plain`,`y`,32);for(let t=0;t<6;t++)e.box(i,a+.161,o,.044,.061,1.45,vo,`plain`,0,[0,t*Math.PI/6,0])}}function Eo(e,t){let{x:n,z:r,w:i,h:a,d:o}=t;e.box(n,a/2,r,i,a,o,0x9caca9,`wall`),e.box(n,1.01,r,i+.06,2,o+.06,4226432,`steel`),e.box(n,2.2,r,i+.09,.29,o+.09,yo),e.box(n,a-.76,r,i+.12,1.58,o+.12,vo,`steel`);for(let t of[-1,1]){let s=t>0?0:Math.PI,c=r+t*o/2,l=n+t*i/2;e.box(n,.17,c,4,.34,.25,vo),e.box(n,1.98,c,3.86,3.96,.11,So);for(let r=0;r<22;r++)e.box(n,.12+r*.173,c+t*.061,3.67,.153,.089,8491418,`steel`);e.box(n,4.1,c+t*.46,4.86,.151,1.44,vo),e.box(n,4,c+t*.987,3.62,.082,.174,0xffe0bf,`light`),e.label(`RESTRICTED`,n,2.25,c+t*.124,2.75,.373,bo,s),e.label(`12`,n+t*2.69,3.23,c+t*.126,1.33,1.5,2635324,s),e.label(`LOCK  12`,l+t*.08,3.62,r,5.41,1.14,So,t*H),e.label(`CONTROL`,l+t*.075,1.4,r,2.24,.37,bo,t*H);for(let i=-3;i<=3;i++){e.box(n+i*.98,a-.79,c+t*.067,.88,1.23,.103,i%3?3626593:0xaf8251,`glass`),e.box(l+t*.092,a-.79,r+i*.94,.083,1.21,.84,i%3?4217189:9537392,`glass`);for(let o=0;o<2;o++)e.box(n+i*.98,a-.52-o*.47,c+t*.12,.93,.053,.075,vo),e.box(l+t*.151,a-.52-o*.47,r+i*.94,.06,.044,.92,vo)}for(let s of[-1,1]){let u=n+s*(i/2-.112);e.box(u,a/2,c,.245,a,.32,vo),e.cyl(u-s*.213,a*.5,c+t*.104,.098,a+.3,yo),e.cyl(l+t*.117,a*.5,r+s*(o/2-.51),.11,a+.61,Co,`iron`),e.box(l,a+.68,r+s*(o/2-.09),.064,1.19,.064,xo)}for(let t of[a+.11,a+.66,a+1.21])e.box(n,t,c,i,.068,.068,t===a+.11?vo:xo),e.box(l,t,r,.068,.068,o,t===a+.11?vo:xo);for(let t=-2;t<=2;t++)e.box(n+t*1.36,a+.66,c,.044,1.18,.044,xo),e.box(l,a+.66,r+t*1.34,.044,1.18,.044,xo)}for(let t=0;t<3;t++)e.cyl(n-1.65+t*1.62,a+1.12,r,.61,2.36,0xa0b6b6,`steel`,`y`,24),e.cyl(n-1.65+t*1.62,a+2.23,r,.74,.17,yo),e.cyl(n-1.65+t*1.62,a+2.34,r,.63,.087,So)}function Do(e){for(let t of[-1,1]){let n=t*16.3;for(let r of[-1,1]){for(let t=0;t<2;t++){let i=5.41+t*.63;e.cyl(0,i,n+r*.31,.275,36.8,t?yo:9874088,`steel`,`x`,18);for(let t=-8;t<=8;t++)e.cyl(t*2.15,i,n+r*.31,.315,.094,vo,`iron`,`x`)}for(let t of[5,6.44,7.41])e.box(0,t,n+r*.69,37,.086,.091,t===7.41?xo:vo);for(let t=-9;t<=9;t++)e.box(t*2,5.72,n+r*.7,.127,1.64,.127,vo),e.box(t*2,6.91,n+r*.69,.063,1,.061,xo),e.rod([t*2,5.03,n+r*.7],[t*2+r,6.39,n+r*.7],.058,vo,`plain`,6);for(let i of[-5.04,6.9])e.box(t*i,4.08,n+r*.55,.219,2.25,.218,vo),e.rod([t*i,3.74,n+r*.55],[t*i+1.63,4.99,n+r*.55],.1,vo),e.rod([t*i,3.74,n+r*.55],[t*i-1.63,4.99,n+r*.55],.1,vo);e.box(0,5.72,n+r*.827,5.72,1.72,.184,So),e.box(-2*r,5.72,n+r*.925,1.56,1.61,.044,yo),e.label(`12`,-2*r,5.72,n+r*.96,1.26,1.06,bo,r>0?0:Math.PI),e.label(`PUMP`,.72*r,5.93,n+r*.96,2.98,.67,bo,r>0?0:Math.PI),e.label(`▸▸▸`,.72*r,5.24,n+r*.96,1.78,.31,xo,r>0?0:Math.PI)}e.box(0,6.41,n,37,.088,1.44,vo);for(let r of[-1,1]){e.box(0,4.93,n+r*.51,2.45,.095,.17,0xd8f9fa,`light`);let i=r*27.1;e.box(i,5,n,4.7,10,46,7898500,`wall`),e.box(i,10.43,n,5.2,1.09,46,vo);for(let t=-4;t<5;t++){let a=n+t*5;e.box(i-r*2.34,5.5,a,.76,11,.87,9476242,`wall`),e.box(i-r*2.64,8.34,a,.21,.32,.76,0xffc78e,`light`)}for(let n=0;n<4;n++){let i=r*(7.8+4*n),a=13+n*3;e.cyl(i,a*.5,41*t,1.44,a,9343371,`wall`,`y`,24);for(let n=0;n<3;n++)e.cyl(i,a-1.3-n*2,41*t,1.48,.87,yo,`plain`,`y`,24);e.cyl(i,a+.11,41*t,.19,.24,0xff431b,`light`)}e.box(r*9,8,t*36,4.77,16,6,0xadb2a6,`wall`),e.box(r*9,15,t*36,5.92,2.5,6.6,vo,`steel`);for(let n=-2;n<=2;n++)e.box(r*9+n,15,t*32.66,.89,1.39,.11,8675653,`glass`);e.box(r*9,12.45,t*32.97,4.4,2.4,.13,yo),e.label(`12`,r*9,12.43,t*32.87,2.71,1.89,bo,t>0?Math.PI:0)}e.box(0,6,t*35,14.4,12,3,3761001,`steel`);for(let n=0;n<14;n++)e.box(0,n*.775+1,t*33.41,14.4,.28,.35,vo);e.box(0,12.72,t*35,15.8,1.66,4,vo),e.label(`LOCK  12`,0,12.69,t*32.97,6,1,bo,t>0?Math.PI:0);for(let n=0;n<3;n++)e.cyl(-23.51*t,2.55+n*.32,0,.132,63,n===1?yo:Co,`steel`,`z`)}}var Oo=1516072,ko=1316890,Ao=0xdedccf,jo=9081999,Mo=0xd54920,No=0xffad32,Po=4871771,Fo=[-1,1];function Io(e,{x:t,z:n,w:r,h:i,d:a}){let o=n+a*.5,s=n-a*.5;e.box(t,.42,n,r-.3,.37,a-.26,Oo,`steel`,.06),e.box(t,.93,n,r-.05,.85,a-.17,Mo,`plain`,.1),e.box(t,1.79,n+.69,r-.09,1.35,a-1.6,Ao,`plain`,.082),e.box(t,1.55,n+.69,r-.062,.45,a-1.58,Mo),e.box(t,2.47,n+.69,r-.06,.11,a-1.58,Ao,`plain`,.043),e.box(t,1.72,n-1.36,r-.18,.93,1.38,Oo,`glass`,.099),e.box(t,2.17,n-1.26,r-.14,.19,1.39,Ao,`plain`,.078),e.box(t,1.81,n-2.04,r-.17,.93,.08,2766916,`glass`,0,[-.26,0,0]),e.box(t,1.37,n-2.05,r-.13,.134,.61,Mo,`plain`,.048),e.box(t,.59,s+.09,r,.27,.17,Po,`steel`,.041),e.box(t,.48,o-.08,r,.23,.16,Oo,`steel`,.03),e.box(t,1.06,s+.075,r*.5,.42,.094,ko);for(let n=0;n<5;n++)e.box(t,.896+n*.075,s+.019,r*.48,.024,.025,jo,`iron`);e.cyl(t,1.052,s,.104,.044,jo,`iron`,`z`),e.box(t,2.31,n-1.25,1.74,.088,.31,Oo),e.box(t,2.393,n-1.25,.63,.105,.27,Ao),e.box(t,.74,o-.024,.52,.122,.045,No),e.label(`H · 09`,t,.74,o+.002,.42,.094,Oo);for(let i of Fo){let a=t+i*(r/2-.045);e.box(t+i*.589,2.405,n-1.25,.543,.128,.26,0xff7830,`light`,.046),e.box(t+i*.845,1.12,s+.098,.397,.248,.054,0xe9dbb0,`light`,.042),e.box(t+i*.577,1.526,o-.1,1.088,1.77,.066,4739160,`steel`,.026),e.box(t+i*.577,1.526,o-.055,1.03,1.701,.042,Ao),e.box(t+i*.577,1.45,o-.026,1.033,.326,.021,Mo),e.box(t+i*.577,1.976,o-.024,.81,.56,.031,2439236,`glass`,.067),e.box(t+i*.189,1.19,o-.025,.251,.044,.06,Oo),e.box(t+i*1.125,1,o-.042,.116,.53,.089,5312009,`glass`);for(let n=0;n<3;n++)e.box(t+i*1.125,.841+n*.153,o+.005,.094,.082,.023,n===2?No:0xe24531,`light`);e.box(a,1.604,n+.72,.028,1.2,2.93,Ao),e.box(a+i*.021,1.45,n+.72,.029,.33,2.97,Mo),e.box(a+i*.02,1.91,n+.72,.03,.613,2.95,Ao),e.label(`RESCUE`,a+i*.04,1.92,n+.78,1.76,.33,Mo,i*H),e.box(a,1.41,n-1.23,.067,1.381,.96,Mo),e.box(a+i*.041,1.735,n-1.23,.022,.734,.836,2438983,`glass`),e.box(a+i*.046,1.212,n-.89,.026,.047,.235,Oo),e.box(a+i*.07,.457,n-.06,.115,.063,1.83,Po,`steel`),e.rod([a,1.38,n-1.71],[a+i*.131,1.62,n-1.78],.022,Oo),e.box(a+i*.145,1.68,n-1.78,.137,.253,.158,Po,`plain`,.035),e.box(a,1.788,n-2.02,.076,.951,.08,Ao,`plain`,0,[-.26,0,0]);for(let r of Fo){e.box(a+i*.051,1.91,n+.73+r*1.17,.022,.39,.097,Mo,`plain`,0,[i*.42,0,0]),e.box(a+i*.052,1.91,n+.73+r*1.17+i*.158,.024,.39,.097,Mo,`plain`,0,[i*.42,0,0]),e.box(t+i*.59+r*.084,1.467,o-.007,.087,.26,.014,Ao,`plain`,0,[0,0,-.38]);let s=n+r*1.446;e.cyl(a-i*.075,.461,s,.445,.278,ko,`rubber`,`x`,28),e.cyl(a+i*.074,.461,s,.255,.044,Po,`steel`,`x`,20),e.cyl(a+i*.102,.461,s,.165,.056,jo,`iron`,`x`,18),e.cyl(a+i*.137,.461,s,.077,.033,Oo,`iron`,`x`,8);for(let t=0;t<8;t++){let n=t*Math.PI/4;e.cyl(a+i*.134,.461+.117*Math.sin(n),s+.117*Math.cos(n),.021,.021,Oo,`iron`,`x`,6)}for(let t=0;t<=10;t++){let n=t*Math.PI/10;e.box(a+i*.044,.471+.475*Math.sin(n),s+.475*Math.cos(n),.116,.081,.152,ko,`plain`,0,[H-n,0,0])}e.plane(a,.041,s,.84,1.28,Oo,`shade`,0,!0)}for(let r=0;r<3;r++)e.box(t+i*.876,2.551,n+.13+r*.79,.056,.135,.087,Oo);e.box(t+i*.876,2.633,n+.92,.059,.052,2.36,jo,`iron`)}e.label(`RESCUE`,t,1.456,n-2.116,1.18,.242,Ao,0,!0)}function Lo(e,{x:t,z:n,w:r,d:i,h:a}){let o=t*n>0?0xa1ada7:0xadb5af;e.box(t,.122,n,r,.238,i,Oo,`steel`),e.box(t,a*.5+.084,n,r-.128,a-.28,i-.128,o,`plain`,.105),e.cyl(t,a-.035,n,.193,.086,Mo,`rubber`,`y`,20);for(let o of Fo){let s=t+o*(r/2-.027),c=n+o*(i/2-.027);for(let o=0;o<6;o++)e.box(s,.26+o*(a-.3)/5,n,.042,.033,i,jo,`iron`),e.box(t,.26+o*(a-.3)/5,c,r,.033,.042,jo,`iron`);for(let o=0;o<8;o++)e.box(s,a*.5+.1,n+(o/7-.5)*(i-.106),.026,a-.21,.032,Po,`iron`),e.box(t+(o/7-.5)*(r-.106),a*.5+.1,c,.032,a-.21,.026,Po,`iron`);e.box(t,a*.673,c+o*.03,r*.38,.36,.037,Ao),e.box(t,a*.785,c+o*.053,r*.36,.061,.02,1337736),e.label(`SERVICE`,t,a*.68,c+o*.058,r*.32,.096,Oo,o<0?Math.PI:0),e.box(t,.364,c,.4,.258,.094,Oo),e.cyl(t,.37,c+o*.071,.088,.156,Mo,`plain`,`z`,12),e.cyl(t,.37,c+o*.161,.061,.032,Po,`steel`,`z`,12);for(let n of Fo)e.box(t+n*r*.251,.131,c,.232,.093,.071,ko)}}function Ro(e,{x:t,z:n,w:r,d:i,h:a}){let o=Math.min(r*.488,(a-.16)*.5);e.box(t,.098,n,r,.185,i,Po,`steel`),e.cyl(t,a-o,n,o*.82,i-.12,ko,`rubber`,`z`,32);for(let r=0;r<17;r++)e.put(new M(o*.81,.041,5,24),t,a-o,n+(r/16-.5)*(i-.266),Po,`rubber`);for(let s of Fo){let c=n+s*(i*.5-.071);e.cyl(t,a-o,c,o,.116,0xb58353,`steel`,`z`,32),e.cyl(t,a-o,c+s*.061,o*.344,.038,Po,`iron`,`z`,16),e.cyl(t,a-o,c+s*.083,o*.175,.011,Oo,`plain`,`z`,16);for(let n=0;n<6;n++){let r=n*Math.PI/3;e.cyl(t+Math.sin(r)*o*.625,a-o+Math.cos(r)*o*.625,c+s*.072,.039,.025,3355443,`iron`,`z`,6)}e.label(`FREIGHT`,t,a-o*.224,c+s*.064,.532,.11,Oo,s<0?Math.PI:0),e.box(t+s*r*.34,.245,n,.185,.254,i-.14,9661002,`steel`)}}var zo=6580592,Bo=9672847,Vo=1448735,Ho=()=>{let e=18743;return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296};function Uo(){let e=Ho();return rt(2048,2730,(t,n,r)=>{t.translate(n/2,r/2),t.scale(n/48,r/64);function i(e,n,r){t.strokeStyle=n,t.lineWidth=r,t.beginPath();for(let[n,r]of e)t.lineTo(n,r);t.stroke()}for(let[e,n,r]of[[-2.2,25,.75],[.53,22,.28],[3.14,19,.45],[-2.4,-9,1.2],[9,10,1.15],[-15,5,.51],[1,1,.73]]){let i=t.createRadialGradient(e,n,0,e,n,r);i.addColorStop(0,`#12141189`),i.addColorStop(.66,`#1315154a`),i.addColorStop(1,`#26221a00`),t.fillStyle=i,t.fillRect(e-r,n-r,2*r,2*r)}for(let t=0;t<68;t++){let t=e()*47-23.5,n=e()*64-32,r=e()*6.28,a=[[t,n]];for(let o=0;o<26;o++)t+=Math.sin(r)*.144+e()*.25-.125,n+=Math.cos(r)*.144+e()*.25-.125,a.push([t,n]),e()<.32&&i([[t,n],[t+.12,n-.05],[t+e()*.45,n+.19],[t+.38,n+.23]],`#0a111cb0`,.017);i(a,`#9a8e782f`,.069),i(a,`#080e14cb`,.028)}for(let[n,r,i,a]of[[0,18,.019,30],[.3,24,-.16,13],[.12,-18,-.05,28],[-16,1,1.45,13],[16,-2,1.36,15],[10,17,.14,24],[-16,-15,.02,22],[16,19,-.03,22],[0,26,1.54,46],[-9,-8,-.16,34]]){t.save(),t.translate(n,r),t.rotate(i);for(let n of[-1,1])for(let r=-a/2;r<a/2;r+=.118){let i=n*1.02+.53*Math.sin(r*.27);t.fillStyle=e()<.29?`#10121c37`:`#090c114a`,t.fillRect(i-.154,r,.308,.107),t.fillStyle=`#1110165b`;for(let e=0;e<4;e++)t.fillRect(i+e*.087-.15,r,.042,.127)}t.restore()}for(let n=0;n<18e3;n++)t.fillStyle=e()<.55?`#c5ba9179`:`#0911149a`,t.fillRect(e()*48-24,e()*64-32,.012+e()*.076,e()*.035+.011);for(let[n,r,i]of[[-2.1,26,.228],[2.4,-27,.04],[-18,13,.35],[12,-6,.71],[5.2,13,.44]]){t.save(),t.translate(n,r),t.rotate(i);for(let n=0;n<14;n++){t.save(),t.translate(.133*(-1)**n+e()*.06,-n*.635),t.rotate(e()*.26-.13),t.fillStyle=`rgba(17,15,12,`+(.17+e()*.36)+`)`;for(let e=0;e<5;e++)t.fillRect(-.061,e*.039,.122,.029);t.fillRect(-.045,.214,.09,.067),t.restore()}t.restore()}})}function Wo(e,t,n,r){if(!t.tread){t.tread=new xt({map:Uo(),transparent:!0,depthWrite:!1,opacity:.83}),t.stripe=new wt({vertexColors:!0,metalness:.05,roughness:.65});for(let e of[t.stripe,t.ink])e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 painted;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
painted=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 painted; uniform float snowpack; uniform sampler2D asphalt; uniform sampler2D wear;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
          if(painted.y>.05){
            vec2 local=vec2(painted.x+painted.z,painted.y);
            float fleck=texture2D(asphalt,local*.54).r;
            float fade=texture2D(wear,local*vec2(.82,.22)).r;
            if(fleck+.26*fade<.112)discard;
            diffuseColor.rgb*=.58+min(.42,fleck*1.85+.18*fade);
          }
          if(painted.y>.0&&painted.y<.034){
            vec2 q=painted.xz;
            float rough=texture2D(asphalt,q*.41).r;
            float chips=texture2D(wear,q*.2).r;
            float intact=smoothstep(.42,.66,chips+rough);
            diffuseColor.rgb*=.27+.88*intact;
            if(chips+rough<.398+.083*snowpack) discard;
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.38,.45,.5),.38*snowpack);
          }`),e.uniforms.snowpack=t.snow,e.uniforms.asphalt={value:t.road.map},e.uniforms.wear={value:t.iron.map}}}e.plane(0,.021,0,48,64,0xffffff,`tread`,0,!0);function i(t,n,r){e.box(t,.016,n,.386,.022,r+.12,zo,`iron`),e.box(t,.029,n,.32,.007,r,Vo);for(let i=0;i<r;i+=.075)e.box(t,.035,n-r/2+i+.023,.32,.012,.029,Bo,`iron`);for(let i of[-1,1]){e.box(t+i*.124,.041,n,.013,.01,r,zo,`iron`);for(let a of[-1,1])e.cyl(t+i*.163,.037,n+a*r*.46,.015,.02,Vo,`plain`,`y`,6)}}function a(t,n){e.cyl(t,.012,n,.487,.03,Vo,`plain`,`y`,40),e.cyl(t,.029,n,.462,.016,zo,`iron`,`y`,40),e.cyl(t,.038,n,.4,.011,Vo,`plain`,`y`,40),e.cyl(t,.043,n,.38,.009,6317931,`steel`,`y`,40);for(let r=0;r<12;r++){let i=r*Math.PI/6;e.cyl(t+.431*Math.sin(i),.051,n+.431*Math.cos(i),.016,.011,Vo,`plain`,`y`,6)}for(let r=-6;r<=6;r++)e.box(t,.048,n+r*.05,.69*Math.sqrt(1-r*r/50),.007,.017,zo,`iron`);e.box(t,.055,n,.365,.015,.108,Vo),e.label(r?`RIDGE 09`:`PORT AUTHORITY`,t,.064,n,.334,.059,Bo,0,!0)}for(let t of[-1,1]){for(let[e,n,r]of[[-3.23,23.52,2.1],[3.27,15.84,2.8],[9.28,7.8,3.6],[-20.85,18,4.62],[-14.72,2,2.8],[-9,26,1.8],[18,17,2.8],[-4,2.1,1.62]])i(e*t,n*t,r);for(let[e,n]of[[-1.86,22.47],[2.24,11.57],[-7.5,23.65],[19.3,26],[-17,4.5],[1.54,3.2],[11.23,3.25]])a(e*t,n*t);for(let n=-10;n<=10;n++)e.box(n*2,.019,t*28.4,1.9,.009,.018,Vo),e.box(n*2,.019,t*28.34,1.9,.009,.019,zo,`iron`);for(let r=0;r<8;r++){let i=(6.7+3.06*r)*t;for(let t of[-1,1]){let r=t*(n?4.52:3.93);e.box(r,.022,i,.12,.022,.21,Vo),e.box(r,.034,i,.09,.02,.164,zo,`iron`),e.box(r,.045,i,.076,.009,.079,0xe8b873,`light`)}}for(let i of[-1,1])e.label(`LANE`,i*5.46,.022,t*24.51,1.05,.31,0xc0bdad,t<0?Math.PI:0,!0),e.label(r?`09`:n?`12`:`07`,i*5.46,.022,t*25.08,.79,.6,0xebc976,t<0?Math.PI:0,!0)}let o=Ho();for(let t=0;t<480;t++){let n=(o()<.5?-1:1)*(2.55+o()*19),r=o()*62-31;e.box(n,.019,r,.016+o()*.083,.02+o()*.04,.045,t%3?4869189:0x998c71,`plain`,0,[.32,o()*6,.1])}}var Go=3357762,Ko=7436673,qo=0xdde3de,Jo=0xff5724,Yo=0xffbb38,Xo=1581610,Zo=[0xb34127,3562866,4620408,0xc4974d,5398901];function Qo(e,t,n){let{x:r,z:i,w:a,h:o,d:s,bottom:c}=t,l=c+o/2,u=a<s,d=Math.max(a,s),f=Math.min(a,s),p=Zo[t.paint%Zo.length],m=new Be(p).multiplyScalar(.62);function h(t,n,a,o,s,l,d,f=`plain`){e.box(r+(u?a:t),c+n,i+(u?-t:a),u?l:o,s,u?o:l,d,f)}function g(t,n,a,o,s,l,d,f=0){e.label(t,r+(u?o:n),c+a,i+(u?-n:o),s,l,d,f+(u?H:0))}e.box(r,l,i,a-.13,o-.11,s-.13,p,`steel`);for(let e of[-1,1]){let t=f/2*e,r=d/2*e,i=Math.round(d/.29);for(let n=0;n<i;n++)h(-d/2+(n+.5)*d/i,o/2,t-e*.058,.125,o-.18,.095,m,`steel`);for(let n of[.065,o-.065])h(0,n,t-e*.06,d,.13,.12,p),h(r-e*.06,n,0,.12,.13,f,p);for(let t of[-1,1]){h(r-e*.071,o/2,(f/2-.069)*t,.143,o,.14,p),h(r-e*.058,o/2,t*.56,.06,o-.29,1.08,m,`steel`);for(let n of[.25,.86]){h(r+e*.015,o/2,n*t,.053,o-.2,.045,Ko,`iron`);for(let i of[.32,1.04,2.23])h(r+e*.025,i,n*t,.065,.058,.105,qo,`iron`)}h(r+e*.024,1.1,t*.53,.047,.069,.7,Xo),h(r+e*.061,1.096,t*.554,.034,.04,.427,0xa5a39a,`iron`);for(let n of[.18,.91,1.54,2.41])h(r+e*.013,n,t*1.095,.064,.08,.222,Ko,`iron`),h(r+e*.026,n,t*1.119,.063,.152,.056,4736836);h(r+e*.093,1.08,t*.443,.056,.142,.075,Ko,`iron`),h(r+e*.132,1.075,t*.443,.033,.062,.031,Xo);for(let n of[.139,2.475])h(r+e*.041,n,t*.855,.08,.15,.081,Ko,`iron`),h(r+e*.045,n,t*.25,.073,.157,.08,Ko,`iron`);for(let n of[.12,o-.12])h(r-e*.085,n,(f/2-.06)*t,.2,.17,.17,Go)}g(`NORTHLINE`,0,1.52,t+.015*e,Math.min(4.4,d-.72),.72,0xe4e4d7,e===1?0:Math.PI),g(`BPX · 210824`,0,.88,t+.018*e,1.71,.19,qo,e===1?0:Math.PI),g(String(n%9+1).padStart(2,`0`),r+e*.077,1.87,-e*.56,.5,.37,qo,e*H);for(let n of[-1,1]){h(n*(d*.5-.45),.191,t+.002*e,.54,.063,.024,0xf2db89),h(n*(d*.5-.44),o-.27,t+.002*e,.413,.183,.025,Xo);for(let r=0;r<3;r++)h(n*(d*.5-.44),o-.322+r*.053,t+.019*e,.354,.02,.01,Ko,`iron`)}g(`CAUTION`,r+e*.078,.47,e*.54,.53,.109,Yo,e*H),g(`BPX · 210824`,r+e*.08,1.98,e*.54,.54,.125,qo,e*H),g(`9  6  0  4`,r+e*.08,1.805,e*.54,.52,.126,qo,e*H),g(`▲`,r+e*.08,1.365,e*.54,.236,.207,Yo,e*H),g(`FREIGHT`,r+e*.08,.765,-e*.54,.44,.125,qo,e*H),g(`0 2 1`,r+e*.08,.61,-e*.54,.38,.122,qo,e*H)}for(let e=-1;e<=1;e++)h(0,o-.026,e*.74,d,.04,.08,m)}function $o(e,{x:t,z:n,w:r,h:i,d:a,paint:o}){let s=o?9867125:9270867;e.box(t,i/2,n,r-.06,i-.05,a-.06,s,`steel`);for(let o of[.09,i-.09,i*.47])e.box(t,o,n,r,.105,a,Go);for(let o of[-1,1]){for(let s of[-1,1]){e.box(t+o*(r/2-.08),i/2,n+s*(a/2-.08),.155,i,.16,Go),e.box(t+o*r*.31,i/2,n+s*a*.487,.05,i,.055,2371375);for(let c of[.09,i-.09])e.box(t+o*(r/2-.08),c,n+s*(a/2-.08),.19,.14,.19,Ko)}let s=n+o*(a/2+.014);e.box(t,i*.731,s,r*.54,.2,.026,2239026);for(let c of[-1,1]){let l=t+c*r*.31;e.box(l,i*.5,s,.05,i-.05,.017,5003086),e.box(l,i+.013,n,.052,.025,a,5660755),e.box(l,i*.5,s+o*.025,.089,.157,.053,9145467,`iron`),e.box(l,i*.5,s+o*.054,.053,.087,.01,Xo),e.box(l,i*.88,s,.094,.052,.057,0xeac769);for(let n of[.098,i-.098])e.cyl(t+c*(r/2-.08),n,s,.028,.04,qo,`iron`,`z`,6),e.box(t+c*r*.2,n,s,.125,.075,.036,Ko,`iron`);e.box(t+o*(r/2+.007),i/2,n+c*a*.303,.036,i,.06,4608327)}e.label(`LIFT`,t,i*.27,s+o*.012,.33,.099,0xcfb475,o>0?0:Math.PI),e.label(`BPX · 210824`,t,i*.73,n+o*(a/2+.033),r*.46,.12,qo,o===1?0:Math.PI),e.label(`▲`,t+o*(r/2+.005),i*.69,n,.27,.27,Yo,o*H),e.box(t+o*r*.395,i/2,n,.06,i,a,Go)}}function es(e,t){let{x:n,z:r,w:i,h:a,d:o}=t;e.box(n,a/2,r,i,a,o,0xb0bac5,`wall`),e.box(n,a*.738,r,i+.09,a*.48,o+.09,7308685,`steel`);for(let t=0;t<3;t++)e.box(n,a+t*.12,r,i+.48-t*.1,.12,o+.48-t*.1,t===1?Ko:Go);for(let t of[-1,1]){let s=r+o*.5*t,c=t===1?0:Math.PI;e.box(n,1.92,s,5.5,3.84,.14,Go);for(let t=0;t<25;t++)e.box(n,.1+t*.15,s,5.3,.119,.19,6844793,`steel`);e.box(n,4,s+t*.48,6,.16,1.2,Go),e.box(n,3.905,s+t*.92,2.8,.055,.07,0xfff6d0,`light`),e.label(`DOCK  07`,n,6.11,s+t*.08,5.4,1.35,qo,c),e.label(`RESTRICTED`,n,2.2,s+t*.107,2.65,.34,Yo,c);let l=n+i/2*t;e.box(l,a*.69,r,.22,1.8,o-.35,Xo);for(let n=0;n<4;n++)e.box(l+t*.15,a*.55+.62*n,r,.044,.05,o,Go);for(let t=-5;t<=5;t++)e.box(l,5.23,r+t*.75,.26,1.5,.68,t%5==0?0x997d5e:2439241,`glass`),e.box(l,5.4,r+t*.75,.27,.05,.7,Go);for(let n of[-1,1]){let i=r+n*(o/2-1.13);e.box(l+t*.086,1.53,i,.18,1.17,.781,4610400,`steel`),e.box(l+t*.181,1.53,i,.033,1.02,.72,8753298,`steel`),e.box(l+t*.219,1.61,i,.044,.09,.117,Xo),e.label(`CAUTION`,l+t*.205,1.84,i,.455,.113,Yo,t*H);for(let n of[-1,1])e.cyl(l+t*.099,3.07,i+n*.22,.036,2.03,Ko,`iron`);for(let n=0;n<5;n++)e.box(l+t*.21,1.21+n*.043,i,.024,.022,.52,Xo)}e.label(`17`,l+t*.085,2.6,r,2.4,1.95,3554109,t*H);for(let i of[-1,1]){e.box(l,3.9,r+i*(o/2-.1),.25,7.9,.3,Go),e.cyl(l+t*.18,3.94,r+i*(o/2-.44),.085,7.9,Ko,`iron`),e.cyl(n+i*2.95,1,s+t*.32,.095,2,Yo);for(let r=0;r<3;r++)e.cyl(n+i*2.95,1.85-r*.36,s+t*.32,.1,.17,Xo)}}e.box(n-2,8.7,r,3.4,1.35,3.4,0x9d9b8f,`steel`);for(let t=0;t<7;t++)e.box(n-2,8.23+t*.15,r,3.54,.06,3.54,Go);e.cyl(n+3,10.3,r,.066,5,Go);for(let t=0;t<5;t++)e.cyl(n+3,11.6+t*.28,r,.027,1.3-t*.14,Go,`plain`,`z`)}function ts(e,t){let{x:n,z:r,w:i,h:a,d:o}=t;e.box(n,.14,r,i,.28,o,0xcfcbbb,`wall`),e.box(n,a/2+.086,r,i>o?i:.43,a-.17,i>o?.43:o,0xd8d8d8,`wall`);let s=i>o,c=Math.max(i,o);for(let t of[-1,1]){e.box(n+(s?0:t*.217),a-.244,r+(s?t*.217:0),s?c:.022,.451,s?.022:c,Xo);let l=Math.floor(c/.63);for(let i=0;i<l;i++){let o=(i+.5)*c/l-c*.5,u=new Ve(.31,.43),d=u.attributes.position;for(let e=0;e<4;e++)d.setX(e,d.getX(e)+d.getY(e)*.63);e.put(u,n+(s?o:t*.231),a-.245,r+(s?t*.231:o),Yo,`stripe`,[0,(s?0:H)+(t===1?0:Math.PI),0])}for(let l of[-1,1]){let u=l*(c/2-.23);e.box(n+(s?u:t*.237),a-.1,r+(s?t*.237:u),s?.138:.019,.057,s?.019:.138,0xffd9ae,`light`),e.box(n+(s?u:t*i*.492),.109,r+(s?t*o*.492:u),s?.287:.021,.136,s?.021:.287,Xo)}}}function ns(e,t,n){let{x:r,z:i,w:a,h:o,d:s}=t,c=a<s,l=Math.max(a,s);e.box(r,o/2,i,a,o,s,0xcacaca,`wall`),e.box(r,o,i,a+.12,.16,s+.12,Go),e.box(r,.6,i,a+.06,1.2,s+.06,6386041,`wall`);for(let t=-l/2+1;t<l/2;t+=4){let n=r+(c?0:t),a=i+(c?t:0);e.box(n,o/2,a,c?1.23:.19,o+.4,c?.19:1.23,0xb9b4ac,`wall`),e.cyl(n,o+.52,a,.035,1.18,Go)}for(let t=0;t<4;t++)e.box(r,o+.36+t*.22,i,c?.019:l,.019,c?l:.019,Go);if(c)for(let t of[-1,1])e.label(n===2?`ALPINE`:`PORT AUTHORITY`,r-Math.sign(r)*.68,2.25,t*9,5.6,.69,2503483,-Math.sign(r)*H);else{e.label(n===2?`FROST LINE`:n===1?`LOCK  12`:`B R E A K W A T E R`,0,2.42,i-Math.sign(i)*.68,8.75,.8,qo,i<0?0:Math.PI);for(let t of[-1,1])e.label([`07`,`12`,`09`][n],t*11,2.31,i-Math.sign(i)*.68,1.9,1.7,Jo,i<0?0:Math.PI)}}function rs(e,t,n,r){let i=0xb6502c;for(let a of[-1,1]){for(let r of[-1,1])e.rod([t+6*r,0,n+4*a],[t+r*2,19,n+a*1.35],.58,i,`plain`,4),e.rod([t+4*r,6,n+3*a],[t-2*r,18,n+a*1.4],.15,7944231);e.box(t+r*7,20.45,n+a*1.86,44,1.05,.74,i),e.box(t+r*7,18.5,n+a*1.86,44,.65,.66,i);for(let o=-14;o<29;o+=2)e.rod([t+r*o,18.6,n+a*1.86],[t+r*(o+1),20.4,n+a*1.86],.11,i);e.rod([t,20,n+a*1.86],[t,28,n+a*1.86],.34,i);for(let i of[-12,14,27])e.rod([t,28,n+a*1.86],[t+r*i,20.7,n+a*1.86],.06,Go);for(let i=0;i<2;i++)e.rod([t+r*(16+i*2),18.9,n+a],[t+r*(16+i*2),11.7,n+a],.042,Xo)}e.box(t+17*r,11.55,n,3.9,.57,3.3,Yo),e.box(t,28,n,.86,.9,4.3,i),e.cyl(t,28.68,n,.17,.44,Jo,`light`),e.box(t+7*r,17.05,n,3,2.5,3.4,0xd8c5a4),e.box(t+7*r,17.45,n,3.1,1.18,3.57,Xo,`glass`),e.box(t-8*r,22.03,n,7,2.7,4.1,9210492,`steel`);for(let i of[-1,1])e.label(`NORTHLINE`,t-8*r,22,n+2.1*i,5.3,1,qo,i===1?0:Math.PI)}function is(e){rs(e,-21,-44,1),rs(e,31,41,-1),rs(e,56,-24,-1);for(let t of[-1,1]){for(let n=0;n<6;n++){let r=t*(31+n%2*9),i=t*(4-n*8),a=9+n%3*2;e.cyl(r,a/2,i,4,a,0xe7e5d2,`wall`,`y`,32),e.cyl(r,a,i,4.18,.24,Go,`plain`,`y`,32),e.cyl(r,a+.6,i,2.45,1.13,0xb9bab1,`plain`,`y`,32,4.1),e.cyl(r,a*.74,i,4.03,.87,0xc45d35,`plain`,`y`,32);for(let t=0;t<3;t++)e.cyl(r,t*2.4+1,i,4.02,.09,Ko,`plain`,`y`,32);e.cyl(r-t*4,a/2,i,.14,a+1,Go),e.label(`FUEL`,r-t*4.07,a*.55,i,2.4,1,Go,-t*H)}for(let n=0;n<4;n++){let r=13+n*4.3,i=t*(8+n*5),a=t*58;e.cyl(i,r/2,a,1.28,r,0xe7d6be,`wall`,`y`,16,1.78);for(let t=0;t<3;t++)e.cyl(i,r-1.47-t*3,a,1.33+t*.07,1.5,0xa94c39);e.cyl(i,r+.22,a,.16,.32,Jo,`light`)}for(let n=0;n<16;n++){let r=n*7-54,i=5+n*13%9;e.box(r,i/2,t*(46+n%4*2),6.8,i,10,Zo[n%5],`steel`),e.box(r,i,t*(46+n%4*2),7.2,.36,10.3,Go)}for(let n of[-29,-9,14,31]){let r=25.4*t;e.cyl(r,6,n,.114,12,Go),e.box(r,12,n,.3,1.45,3.1,Go);for(let i=0;i<4;i++)for(let a of[11.7,12.32]){let o=n-1.11+i*.74;e.box(r-t*.16,a,o,.12,.44,.57,0xfaffff,`light`),e.plane(r-t*.25,a,o,3,2,9674144,`aura`,-t*H)}}for(let n=0;n<3;n++){let r;for(let i=0;i<=24;i++){let a=[-25+i*50/24,10.5-Math.sin(Math.PI*i/24)*(2.1+n*.7),t*(22-i*.47+n*.31)];r&&e.rod(r,a,.023,1647140,`plain`,5),r=a}let i=t*25;e.cyl(i,5.35,t*(22-(t===1?11.28:0)+n*.31),.096,10.7,Go)}}}function as(e,t,n){let{points:r,blocks:i,id:a}=n,o=a===1,s=a===2;e.background=t.storm,e.backgroundRotation.y=o?3.09:1.49,e.backgroundRotation.x=.315,e.backgroundIntensity=o?1.17:1.45,e.environment=t.sky,e.environmentIntensity=o?.54:.57,e.fog=new N(o?6324105:6650254,o?.023:.0178);let c=new Ae(0xadc9e2,9536642,o?1.69:1.58),l=new st(o?0xcceded:0xffbc78,o?1.48:2.52);l.position.set(24,18,-37),l.castShadow=!0,Object.assign(l.shadow.camera,{left:-44,right:44,bottom:-41,top:41,near:.1,far:125}),l.shadow.mapSize.set(2048,2048),l.shadow.bias=-3e-4,l.shadow.normalBias=.024,l.shadow.autoUpdate=!1,l.shadow.needsUpdate=!0,e.add(l,c);let u=new W(t);Wo(u,t,o,s),u.box(0,-.16,0,98,.32,110,0xa3aebd,`road`);for(let e=-22;e<23;e+=4)for(let t=-30;t<32;t+=4)(t+30)%12==0&&u.box(e,.008,t,3.87,.008,.045,3160892,`steel`);for(let e of[-1,1]){for(let t of[-1,1]){for(let n of[3.6,9.5,21.76])u.box(t*n,.005,e*18.6,.106,.008,25.5,n===3.6?0xe6b34a:0xb9bbb0,`stripe`);for(let n=0;n<9;n++)u.box(15*t,.007,e*(27.5-n*.36),3.1,.01,.15,0xd9b243,`stripe`);for(let n=0;n<12;n++)u.box(2.88*t,.006,e*(9.9+n*2),.15,.007,.79,0xdee1d8,`stripe`);for(let n=0;n<5;n++)u.box(9*t,.009,e*(7+4*n),5.3,.012,.112,0xe0c263,`stripe`)}u.label(s?`SLOW`:o?`RESTRICTED`:`KEEP CLEAR`,0,.018,23.82*e,4.28,.87,0xe3c480,e<0?Math.PI:0,!0);for(let t=0;t<6;t++)u.box(0,.008,e*(22.4-t*.43),2.4+t*.49,.01,.16,0xe8cb82,`stripe`);for(let t=0;t<2;t++)u.box(0,.012,e*(29+t*.28),47.5,.007,.11,0xead79b,`stripe`),u.box(e*(22.15+t*.24),.019,0,.07,.009,64,2435114);u.box(0,.006,17*e,46,.006,.12,0xdbd8be,`stripe`)}i.forEach((e,t)=>{if(e.bottom===0){if(u.plane(e.x,.024,e.z,e.w*1.65+2,e.d*1.65+2,1118481,`shade`,0,!0),e.kind!==`wall`)for(let t of[-1,1])u.plane(e.x+t*e.w*.49,.042,e.z,.79,e.d*1.36,1118481,`shade`,0,!0),u.plane(e.x,.042,e.z+t*e.d*.49,e.w*1.36,.79,1118481,`shade`,0,!0);[`wall`,`van`].includes(e.kind)||u.box(e.x,.028,e.z,e.w+.24,.014,e.d+.24,4475210,`steel`)}if(e.kind===`lodge`&&Ka(u,e),e.kind===`plant`&&qa(u,e),e.kind===`hall`&&Eo(u,e),e.kind===`filter`&&To(u,e),e.kind===`warehouse`&&es(u,e),e.kind===`container`&&Qo(u,e,t),e.kind===`van`&&Io(u,e),e.kind===`cargo`&&(s&&Math.abs(e.x)===4.5||o&&Math.abs(e.x)===6.22||!o&&!s&&[4.5,12].includes(Math.abs(e.x))&&e.h>=1.6?Lo(u,e):e.h<1.72&&e.w>e.h&&(e.d<2.5||o)?Ro(u,e):$o(u,e)),e.kind===`cover`&&ts(u,e),e.kind===`wall`&&ns(u,e,a),e.kind===`drums`)for(let t of[-.34,.34])for(let n of[-.34,.34]){let{x:r,z:i}=e;u.cyl(r+t,.52,i+n,.324,1.04,n>0?0xbc462f:4155502,`steel`);for(let e of[.05,.31,.72,1.03])u.cyl(r+t,e,i+n,.34,.039,Go);u.cyl(r+t,1.045,i+n,.31,.034,Ko,`iron`),u.cyl(r+t+.14,1.067,i+n,.045,.029,Xo,`iron`),u.cyl(r+t,.52,i+n,.327,.18,0xcec9af),u.cyl(r+t,1.065,i+n,.27,.006,n>0?9516573:3426636,`steel`),u.cyl(r+t-.15,1.073,i+n,.039,.024,Ko,`iron`,`y`,6),u.cyl(r+t+.14,1.079,i+n,.029,.011,9016211,`iron`,`y`,6),u.box(r+t,.827,i+n+Math.sign(n)*.323,.15,.142,.016,0xa46929),u.label(`▲`,r+t,.827,i+n+Math.sign(n)*.335,.1,.089,0xeac470,n>0?0:Math.PI);for(let e of[.404,.629])u.cyl(r+t,e,i+n,.329,.013,4535854)}});for(let{x:e,z:t,label:n}of r){u.label(n,e,.026,t,2.6,3.1,0xe8bf6c,0,!0);for(let n=0;n<36;n++){let r=n*Math.PI/18;u.box(e+Math.sin(r)*m,.022,t+Math.cos(r)*m,.57,.01,.13,0xdfd1ab,`steel`,0,[0,r,0])}}for(let e of[-1,1])if(s)u.label(e>0?`C`:`B`,e*18.348,1.52,1.9*e,1.23,1.35,qo,-e*H);else if(u.label(e===1?`C`:`B`,e*19.71,1.65,2.62*e,1.39,1.58,Yo,-e*H),u.label(e===1?`EAST`:`WEST`,e*19.71,.61,2.62*e,1.48,.35,qo,-e*H),!o){u.box(0,5.2,e*13.1,14.9,.42,.45,Go);for(let t of[-1,1])u.box(t*6.94,3.8,e*13.1,.32,2.82,.31,Go),u.box(t*6.94,5.84,e*13.1,.15,1.13,.15,Yo),u.cyl(t*6.94,6.46,e*13.1,.095,.18,Jo,`light`);u.box(0,5.4,e*13.1,5.96,1.61,.23,1388089);for(let t of[-1,1])u.box(-2.17*t,5.4,e*13.1+t*.24,1.42,1.6,.057,0xe45322),u.label(`A`,-2.17*t,5.4,e*13.1+t*.281,.87,1.23,qo,t<0?Math.PI:0),u.label(`TRANSIT`,.74*t,5.76,e*13.1+t*.248,3.17,.54,qo,t<0?Math.PI:0),u.label(`▸▸▸`,.64*t,4.92,e*13.1+t*.248,2.2,.33,Yo,t<0?Math.PI:0)}u.build(e);let d=s?Xa(u,e,t):null;o?Do(u):s||is(u),u.build(e,!1);let f=U(e,new we(m,m,.53,72,1,!0),new xt({transparent:!0,opacity:.105,side:2,depthWrite:!1}),0,.28,0),p=U(e,new Ot(m-.085,m+.03,96),new xt({side:2}),0,.052,0);return p.rotation.x=-H,{sun:l,sky:c,update(e,t){if(d?.(t),p.visible=f.visible=!e.mode||e.defense,f.visible){let t=[6092287,0xff5639,0xffb638][e.owner]||0xfdf1d8;f.material.color.setHex(t),p.material.color.setHex(t),p.position.set(e.point.x,.052,e.point.z),f.position.set(e.point.x,.28,e.point.z),f.material.opacity=.12+.055*Math.sin(e.elapsed*5)}}}}var Z=2107436,os=4279120,Q=1053718,ss=6646891,cs=0xaa9775,ls=0xcbd1c3,us=0xf45422,ds=2369833,fs=3752002,ps=1515297,ms=[{end:-.485,body:4673104,guard:3357504,stock:.295,scope:.112,mark:`5.56   ×   45`},{end:-.344,body:5399132,guard:4411723,stock:.235,scope:.105,mark:`VOLT  /  9`},{end:-.631,body:9996912,guard:9536105,stock:.312,scope:.121,mark:`7.62   ×   51`},{end:-.163,body:4805206,guard:Z,scope:.052,mark:`K-17`},{end:-.53,body:5528665,guard:2700088,stock:.29,scope:.109,mark:`12 GA`},{end:-.407,body:8227190,guard:5661261,stock:.249,scope:.117,mark:`BR-3`},{end:-.19,body:0xaf9b7c,guard:Z,scope:.052,mark:`KITE 45`},{end:-.308,body:3489609,guard:7694422,stock:.219,scope:.105,mark:`WISP PDW`},{end:-.523,body:7173230,guard:5654588,stock:.31,scope:.112,mark:`FALCON 6`},{end:-.372,body:8753559,guard:3489348,stock:.24,scope:.112,mark:`LYNX C`},{end:-.708,body:4477781,guard:6317657,stock:.323,scope:.134,mark:`SABLE 98`},{end:-.591,body:9800309,guard:3357244,stock:.3,scope:.128,mark:`VIGIL 20`},{end:-.46,scope:.132},{end:-.2,scope:0}];function hs(e,t,n){let r=new Lt,i=new ft;function a(e,t,n,r){e.moveTo(-t+r,-n),e.lineTo(t-r,-n),e.quadraticCurveTo(t,-n,t,-n+r),e.lineTo(t,n-r),e.quadraticCurveTo(t,n,t-r,n),e.lineTo(-t+r,n),e.quadraticCurveTo(-t,n,-t,n-r),e.lineTo(-t,-n+r),e.quadraticCurveTo(-t,-n,-t+r,-n)}a(r,.045,.037,.016),a(i,.039,.0315,.014),r.holes.push(i);let o=e=>new me(r,{depth:e,bevelSegments:2,curveSegments:6,bevelThickness:6e-4,bevelSize:45e-5});e.put(o(.019),0,n,t-.021,Z,`gun`),e.put(o(.002),0,n,t-.022,ss,`iron`),e.put(o(.003),0,n,t-.002,Q,`gun`);let s=new Lt;a(s,.039,.0315,.014),e.put(new z(s,8),0,n,t-.013,8495037,`lens`),e.box(0,n-.036,t+.016,.091,.014,.067,Q,`gun`,.004),e.box(0,n-.052,t+.004,.079,.017,.085,Z,`gun`,.003),e.box(0,n-.036,t+.047,.036,.01,.011,os,`gun`,.003),e.box(0,n-.035,t+.053,.019,.004,.002,Q,`rubber`);for(let r of[-1,1]){e.cyl(r*.045,n-.041,t+.02,.008,.008,os,`gun`,`x`,18),e.cyl(r*.049,n-.041,t+.02,.004,.002,Q,`iron`,`x`,6),e.box(r*.036,n-.034,t+.029,.009,.008,.037,os,`gun`,.002);for(let i of[n+.023,n-.021])e.cyl(r*.041,i,t+.001,.0026,.001,ss,`iron`,`z`,10),e.cyl(r*.041,i,t+.002,.0016,.001,Q,`rubber`,`z`,6)}}function gs(e,t,n){let r=t===2||t===5,i=r?.042:t===1?.032:.038,a=r?-.018:-.053,o=t===5?.144:r?.214:.081;e.box(0,.058,a,.067,.021,.124,Q,`gun`,.004),e.box(0,.073,a,.054,.019,.089,os,`gun`,.003);for(let t of[-1,1])e.cyl(t*.035,.063,a+.025,.009,.007,ss,`iron`,`x`,8),e.cyl(t*.035,.063,a-.024,.009,.007,ss,`iron`,`x`,8);if(t===0||t===4)return hs(e,a,n);for(let[t,r,s,c]of[[0,o,i+.011,Z],[o/2,.013,i+.015,os],[-o/2,.015,i+.014,Q],[o/2+.008,.005,i+.008,Q]]){let o=new Lt;o.absarc(0,0,s,0,Math.PI*2,!1);let l=new ft;l.absarc(0,0,i,0,Math.PI*2,!0),o.holes.push(l);let u=new me(o,{steps:1,depth:r,bevelEnabled:!0,bevelThickness:9e-4,bevelSize:.001,bevelSegments:1,curveSegments:18});e.put(u,0,n,a+t-r/2,c,`gun`)}if(r){for(let t of[-1,1])for(let r=0;r<13;r++)e.put(new M(i+.012,.0017,5,32),0,n,a+t*(o/2-r*.004),r===11?us:os,`gun`);e.cyl(0,n+.06,a,.018,.033,Q,`gun`),e.cyl(0,n+.078,a,.018,.008,os,`gun`,`y`,24);for(let t=0;t<8;t++)e.box(.017*Math.sin(t*.785),n+.069,a+.017*Math.cos(t*.785),.002,.014,.002,ss,`iron`)}else{for(let t=0;t<12;t++){let r=(t-5.5)*.265;e.box(Math.sin(r)*(i+.011),n+Math.cos(r)*(i+.011),a,.003,.002,.058,os,`gun`,0,[0,0,-r])}e.box(0,n+i+.011,a,.039,.009,.053,Z,`gun`,.003)}e.cyl(-i-.013,n,a,.018,.029,Q,`gun`,`x`,24),e.cyl(-i-.03,n,a,.015,.007,ss,`iron`,`x`,18),e.box(-i-.034,n,a,.003,.003,.017,Q),e.cyl(i+.012,n,a,.011,.015,os,`gun`,`x`,12),e.cyl(0,n-i-.009,a+o/2+.009,.0034,.002,us,`light`,`z`)}function _s(e,t,n,r){let i=[-.27,0,0];e.box(0,-n/2-.034,t,r,n,.056,Q,`rubber`,.011,i),e.box(0,-n/2-.04,t,r+.002,n*.77,.048,Z,`rubber`,.007,i);for(let n=0;n<8;n++)e.box(0,-.063-n*.01,t+(n-4)*.0027,r+.003,.004,.051,Q,`rubber`,.001,i)}function vs(e,t){e.box(0,-.021,-.04,.041,.04,.19,Q,`rubber`,.006),e.box(0,.012,-.052,.043,.041,.221,t?0x998365:os,`gun`,.006),e.box(0,.031,-.052,.031,.006,.209,Z,`iron`);for(let n of[-1,1]){for(let t=0;t<7;t++)e.box(n*.0215,.012,.043-t*.006,.003,.032,.003,Q,`iron`,0,[-.22,0,0]);e.box(n*.015,.042,.032,.008,.018,.018,Q,`gun`),e.cyl(n*.014,.048,.041,.0025,.002,ls,`light`,`z`),e.box(n*.022,-.012,-.013,.008,.008,.027,ss,`gun`,.003),e.label(t?`KITE 45`:`K-17`,n*.0218,.014,-.112,.04,.009,ls,n*H)}if(e.box(0,.04,-.145,.006,.015,.012,Q),e.cyl(0,.046,-.138,.002,.003,us,`light`,`z`),e.cyl(0,.011,-.159,.012,.019,Q,`iron`,`z`),e.cyl(0,.011,-.168,.008,.002,0,`rubber`,`z`),e.box(0,-.073,-.035,.014,.009,.067,Z,`gun`,.002),e.box(0,-.053,-.066,.014,.043,.011,Z,`gun`,.003),e.box(0,-.055,-.024,.011,.028,.009,ss,`gun`,.003,[-.28,0,0]),t){e.box(0,.01,-.182,.049,.043,.041,Z,`gun`,.004);for(let t=0;t<3;t++)e.box(0,.029,-.169-t*.012,.051,.006,.006,ss,`iron`);e.cyl(0,.011,-.204,.012,.008,Q,`iron`,`z`),e.box(0,-.04,-.123,.039,.034,.071,ss,`gun`,.004),e.cyl(0,-.041,-.16,.012,.011,Q,`glass`,`z`)}_s(e,.023,.125,.043)}function ys(e,t,n,r){e.box(0,0,-.088,.095,.096,.214,4542799,`gun`,.014),e.cyl(0,.011,(t-.089)/2,.025,-t-.079,os,`gun`,`z`,20),e.cyl(0,-.038,(t-.064)/2,.018,-t-.12,Z,`iron`,`z`,16),e.cyl(0,-.038,t+.022,.022,.046,Q,`gun`,`z`),e.box(0,-.022,-.269,.088,.071,.209,r,`rubber`,.021);for(let t=0;t<13;t++)e.box(0,-.022,-.366+t*.015,.092,.079,.008,t%4==0?os:Z,`gun`,.003),e.box(0,.05,.067-t*.014,.044,.012,.009,Q,`gun`);for(let t of[-.384,-.462,-.505])e.box(0,-.017,t,.047,.062,.019,Q,`iron`,.005),e.cyl(0,.011,t,.028,.018,Q,`iron`,`z`);e.box(0,.05,t+.024,.009,.04,.027,Z,`gun`),e.cyl(0,.074,t+.024,.003,.028,us,`light`,`z`),e.cyl(0,.011,n+.025,.029,.099,Q,`gun`,`z`,24),e.cyl(0,.011,n-.025,.02,.001,395272,`rubber`,`z`);for(let t=0;t<5;t++)e.cyl(0,.011,n+t*.012,.03,.003,os,`iron`,`z`);e.box(-.05,.002,-.084,.011,.08,.172,Q,`rubber`,.004);for(let t=0;t<5;t++){let n=-.023-t*.032;e.cyl(-.058,.002,n,.012,.093,0xab361f,`gun`,`y`,12),e.cyl(-.058,.044,n,.013,.019,0xc4994b,`iron`),e.cyl(-.058,.055,n,.006,.004,cs),e.cyl(-.058,-.016,n,.015,.018,Q,`rubber`)}e.box(0,-.076,-.097,.084,.05,.129,r,`gun`,.008),e.label(`SG-8`,.048,.002,-.101,.081,.023,ls,H),e.box(0,-.007,.204,.078,.102,.201,r,`rubber`,.027),e.box(0,.034,.211,.081,.045,.143,os,`gun`,.017);for(let t=0;t<5;t++)e.box(0,-.016,.201+t*.016,.08,.075,.006,Z,`rubber`)}function bs(e,t){e.cyl(0,.001,t-.018,.035,.145,3489852,`gun`,`z`,24);for(let n=0;n<9;n++)e.cyl(0,.001,t+.038-n*.011,.036,.004,n===2?us:Z,`rubber`,`z`);e.cyl(0,.001,t-.092,.016,.012,Q,`gun`,`z`),e.cyl(0,.001,t-.099,.009,.002,329480,`rubber`,`z`),e.box(0,-.076,-.262,.058,.082,.089,4278594,`rubber`,.016,[-.31,0,0]),e.box(0,-.096,-.228,.052,.031,.071,os,`gun`,.006,[-.55,0,0]);for(let t of[-1,1]){e.box(t*.037,.008,-.259,.012,.076,.205,6977112,`gun`,.006),e.box(t*.044,.009,-.256,.004,.022,.183,Q,`rubber`),e.rod([t*.022,-.009,.091],[t*.022,-.079,.231],.011,8029286,`gun`,12);for(let n=0;n<9;n++)e.box(t*.044,.001,-.174-n*.021,.012,.078,.011,3488306,`gun`,.003,[-.38,0,0]);e.box(t*.038,.007,.254,.011,.034,.087,5134404,`gun`,.005)}}function xs(e,t,n,r=!1){if(n>=14){let r=L(e),i=new W(t);return Sa(i,n-14),i.build(r,!1),{root:r,id:n}}let i=L(e),a=new W(t),o=ms[n],{body:s,guard:c,mark:l,stock:u,end:d}=o,f=n===1||n===7,p=n===2||!!_[n].high,m=n===3||n===6,h=n===4,g=n===5,v=d-(p?.106:f?.069:.064);if(n===13)xa(a);else if(n===12)ya(a),gs(a,0,o.scope);else if(m)vs(a,n===6);else{let e=(d-.143)/2,t=-d-.146;a.box(0,0,-.022,.071,.084,.242,s,`gun`,.009),a.box(0,-.037,-.024,.062,.052,.235,c,`gun`,.005),a.box(0,-.066,-.092,.063,.052,.1,s,`gun`,.006,[-.08,0,0]),a.cyl(0,.018,-.046,.033,.26,Z,`gun`,`z`,10),a.box(0,.024,-.03,.069,.034,.231,s,`gun`,.006),a.box(0,-.091,-.016,.017,.009,.073,Q,`gun`,.005),a.box(0,-.075,-.008,.012,.025,.01,Q,`gun`,.002,[-.33,0,0]),_s(a,.065,.136,.043);for(let e of[-1,1]){a.box(e*.035,.014,-.056,.006,.025,.103,Q,`gun`,.003),a.box(e*.038,.013,-.037,.004,.02,.059,ss,`iron`,.002),a.box(e*.038,-.003,-.059,.008,.005,.112,Z,`iron`,.002),a.cyl(e*.0345,-.027,.03,.01,.008,Q,`gun`,`x`),a.box(e*.04,-.025,.042,.009,.011,.033,os,`gun`,.003,[.28,0,0]),a.label(l,e*.0361,-.019,-.093,.079,.012,ls,e*H),a.label(g?`SAFE   •   BURST`:h||p?`SAFE   •   SEMI`:`SAFE   •   AUTO`,e*.0362,-.013,.037,.051,.008,ls,e*H);for(let t of[.074,-.024,-.131])for(let n of[-.028,.025])a.cyl(e*.036,n,t,.0047,.005,Q,`iron`,`x`,12),a.cyl(e*.039,n,t,.0029,.002,ss,`iron`,`x`,6)}a.box(0,.035,.097,.11,.015,.028,Z,`gun`,.004),a.box(0,.035,.112,.087,.012,.006,ss,`iron`,.002);for(let e of[-1,1]){a.box(e*.036,.026,.055,.008,.016,.054,Z,`gun`,.002);for(let t=0;t<7;t++)a.box(e*.041,.026,.077-t*.006,.003,.013,.002,os,`iron`);a.cyl(e*.036,.038,.099,.005,.003,Q,`iron`,`z`,10),a.cyl(e*.036,.038,.101,.003,.001,8488321,`iron`,`z`,6)}a.cyl(0,.003,(u+.076)/2,.026,u-.065,Q,`iron`,`z`),a.cyl(0,.002,.12,.032,.023,os,`gun`,`z`,16),a.box(0,0,u-.055,.064,.064,.13,s,`gun`,.013),a.box(0,.026,u-.041,.069,.035,.137,Z,`rubber`,.012),a.box(0,-.037,u,.06,.142,.046,c,`gun`,.01,[-.08,0,0]),a.box(0,-.038,u+.024,.067,.148,.02,Q,`rubber`,.007,[-.08,0,0]),a.box(0,-.058,u-.058,.046,.026,.122,s,`gun`,.006,[.61,0,0]);for(let e=0;e<6;e++)a.box(0,-.092+e*.02,u+.035,.055,.006,.006,Z);if(h)ys(a,d,v,c);else{a.cyl(0,0,e,.021,t+.08,Q,`iron`,`z`),a.box(0,0,e,.067,.071,t,c,`gun`,.011),a.box(0,.037,e,.039,.016,t,os,`gun`,.002),a.box(0,-.039,e,.038,.014,t,Q,`gun`,.002);for(let e=0;e<Math.floor(t/.05);e++)for(let t of[-1,1]){let n=-.178-e*.05;a.box(.033*t,0,n,.005,.013,.038,Q,`rubber`,.002),a.box(.032*t,.023,n,.005,.009,.027,Q,`iron`,.002),a.box(.032*t,-.023,n,.005,.009,.027,Q,`iron`,.002),a.cyl(.035*t,0,n+.024,.0028,.002,ss,`iron`,`x`,6)}for(let e=.079;e>d+.008;e-=.0125)a.box(0,.046,e,.04,.008,.008,Z,`gun`,.001);a.box(0,.053,d+.047,.029,.018,.043,Q,`iron`,.003),a.box(0,.071,d+.047,.008,.027,.009,os),a.cyl(0,.08,d+.053,.0026,.005,6844016,`iron`,`z`),a.cyl(0,0,d,.029,.023,Z,`gun`,`z`,12),a.cyl(0,0,(v+d)/2,.017,d-v,Q,`iron`,`z`);let n=p?.123:.046;a.cyl(0,0,v,.024,n,Z,`gun`,`z`,16);for(let e=-2;e<=2;e++)a.cyl(0,0,v+e*n*.16,.025,.003,Q,`rubber`,`z`);a.cyl(0,0,v-n*.5,.011,.002,460552,`rubber`,`z`),!f&&!g&&(a.cyl(-.05,-.005,d+.077,.021,.14,Z,`gun`,`z`),a.cyl(-.05,-.005,d+.146,.024,.018,os,`iron`,`z`),a.cyl(-.05,-.005,d+.158,.014,.011,Q,`rubber`,`z`),a.box(-.05,-.005,d+.164,.013,.008,.002,us,`gun`),a.box(-.043,.003,d+.096,.04,.044,.036,Q,`gun`,.003)),g&&bs(a,v)}if(n===7||n===9){for(let e of[-1,1]){a.box(.035*e,0,-.218,.012,.087,.129,c,`gun`,.009);for(let t=0;t<6;t++)a.box(.042*e,0,-.177-t*.016,.004,.052,.008,Q,`rubber`,.002,[.32,0,0])}n===7&&a.box(0,-.072,-.245,.039,.095,.051,Z,`gun`,.01)}if(n===8)for(let e of[-1,1])a.box(e*.039,-.012,-.276,.009,.06,.209,c,`gun`,.004);_[n].high?va(a,n,o.scope,d):gs(a,n===7?1:n===9?0:n===8?5:n,o.scope)}a.build(i,!1);let y=L(i,0,m?-.16:-.08,m?.038:-.094);if(n===12)y.position.set(0,0,0),ba(a);else if(n===13)y.position.set(0,0,0);else if(m)a.box(0,0,0,.048,.016,.057,Z,`gun`,.004),a.box(0,.052,-.015,.034,.103,.038,ss,`iron`,.004,[-.26,0,0]);else if(h){a.box(0,-.082,0,.067,.187,.102,Z,`gun`,.012,[.09,0,0]);for(let e=0;e<6;e++)a.box(0,-.041-e*.021,-e*.0019,.07,.006,.107,os,`gun`,.002);a.box(0,-.172,-.015,.072,.019,.109,Q,`rubber`,.005)}else{let e=p?.089:f?.183:.144,t=f?.052:.079;a.box(0,-e*.5,0,.048,e,t,f?Q:Z,`gun`,.006),a.box(0,-e,0,.053,.018,t+.006,Q,`rubber`,.004);for(let n of[-1,1])for(let r=-1;r<=1;r++)a.box(n*.024,-e*.53,t*.251*r,.003,e*.67,.006,Q,`rubber`,.001);for(let n=0;n<3;n++)a.box(0,-e*(.4+n*.17),0,.049,.005,t+.001,os,`gun`);p||a.box(0,-e*.84,0,.05,.016,t+.002,us,`rubber`),y.rotation.x=f?-.09:.135}a.build(y,!1);let b=L(i,0,m||h?.011:0,m?-.173:v-(g?.102:p?.065:.026)),x=L(i);if(n===0||h){let e=U(i,new et(.0013,16),new xt({color:0xff3921,toneMapped:!1}),0,o.scope,-.057),n=U(i,new Ve(.012,.012),new xt({color:0xff3110,map:t.glow,blending:2,transparent:!0,depthWrite:!1}),0,o.scope,-.056);i.userData.reticle=[e,n]}if(n===10){let e=L(i,0,.016,.037);a.rod([.03,0,0],[.085,-.018,.036],.007,ss,`iron`),a.ball(.085,-.018,.036,.014,.014,.018,Q,`rubber`),a.build(e,!1),i.userData.handle=e}return r&&Ss(t,x,i,n),{root:i,mag:y,magY:y.position.y,muzzle:b,support:x,scope:o.scope,id:n}}function Ss(e,t,n,r){let i=new W(e),a=r===3||r===6,o=a?-.011:r===1||r===7?-.22:-.294;function s(e,t,n){let r=pt(...t).sub(pt(...e)),a=t=>pt(...e).addScaledVector(r,t).toArray();i.rod(e,t,.059,fs,`fabric`,13,n);for(let e=0;e<7;e++){let t=.22+e*.095;i.rod(a(t),a(t+.063),n*(1-t)+.061*t,e%2?4279114:3160121,`fabric`,13,n*(1-t)+.065*t)}i.rod(a(.82),a(1.02),.061,ps,`rubber`,14,.068),i.rod(a(.86),a(.89),.07,6645853,`fabric`,16)}s([-.265,-.295,.093],[-.093,-.096,o+.066],.091),i.ball(-.067,-.072,o+.032,.059,.056,.082,ds,`fabric`,[-.52,-.38,.17]),i.rod([-.12,-.105,o+.046],[-.072,-.057,o+.019],.032,2369834,`fabric`,13,.054);for(let e=0;e<3;e++){let t=e*.013;i.box(-.132+t,-.075-t*.23,o+.063+t*.29,.012,.017,.057,1119769,`rubber`,.003,[.37,-.3,.19])}i.box(-.112,-.083,o+.084,.074,.039,.081,ps,`rubber`,.012,[.62,-.44,.33]),i.box(-.112,-.067,o+.086,.055,.025,.058,5661274,`gun`,.008,[.62,-.44,.33]),i.box(-.11,-.059,o+.084,.041,.018,.042,1256756,`glass`,.005,[.62,-.44,.33]),i.ball(-.048,-.023,o+.022,.022,.028,.069,fs,`fabric`,[-.44,0,.15]),i.rod([-.09,-.102,o+.059],[-.044,-.018,o+.006],.026,ps,`fabric`,14,.036),i.rod([-.111,-.079,o+.064],[-.069,-.015,o+.013],.014,fs,`fabric`,14,.025);for(let e=0;e<9;e++){let t=e*.006;i.rod([-.072-t*.81,-.016-t,o+.025+t*.93],[-.075-t*.81,-.019-t,o+.028+t*.93],76e-5,0x9a9891,`plain`,5)}for(let e=0;e<3;e++)i.box(-.078-e*.009,-.022-e*.012,o+.042+e*.013,.028,.007,.013,ps,`rubber`,.003,[.72,-.56,.29]);for(let e=0;e<4;e++){let t=o-.038+e*.022;i.rod([-.07,-.047,t],[.024,-.052,t],.013,ds,`rubber`,10,.016),i.rod([.029,-.054,t],[.042,-.01,t],.011,fs,`fabric`,10,.014),i.ball(-.063,-.05,t,.024,.018,.016,ps,`rubber`)}i.build(t,!1),s([.179,-.31,.34],[.058,-.137,.093],.089),i.ball(.047,-.096,.067,.053,.064,.057,ps,`rubber`);for(let e=0;e<3;e++)i.ball(.004,-.094-e*.02,a?-.009:.036,.043,.014,.019,fs,`fabric`),i.ball(-.024,-.09-e*.02,a?.006:.049,.013,.015,.031,ds,`rubber`);i.rod([.039,-.075,.051],[.01,-.067,-.019],.011,fs,`fabric`,10,.015),i.build(n,!1)}function Cs(e,t,n){let r=e.id,i=t.ads,a=1-i,o=r===3||r===6,s=t.rush*a,c=Math.sin(t.stride),l=t.walking*a,u=t.reloading?1-t.reloading/_[r].reload:0,d=(e,t)=>b((u-e)/(t-e)),f=d(0,.24)-d(.73,1),p=d(.205,.444)-d(.53,.745),m=d(.035,.217)-d(.75,.94),h=d(.7,.747)-d(.75,.872),g=t.healing?Math.sin(Math.PI*t.healing/1.6):0,v=t.swapFrom===t.kit[t.slot].id?t.swapping?Math.sin(Math.PI*t.swapping/.5):0:b(1-Math.abs(t.swapping-.16)/.16),y=t.kick,x=Math.sin(t.landing*Math.PI)*t.landing;for(let t of e.root.userData.reticle||[])t.visible=i<.5;let S=(o?.134:.164)*a+c*.011*l+.047*f+.021*p+.029*s-.074*t.twist*a,C=-e.scope*i+(-.18-.04*s-.024*x+.014*t.skid)*a-.008*Math.cos(t.stride*2)*l+.022*f-.045*p+.015*h-.39*v-.36*g+Math.sin(n*2.5)*.0017*a-.083*t.tilt*a,w=(o?-.392:-.334)+(o?.03:.008)*i+y*.96+.023*f+.025*s;e.root.position.set(S,C-.104*t.lowReady,w+.095*t.lowReady),e.root.rotation.set(.02*a+y*1.77+.216*f-.13*s-.69*t.lowReady-.038*x*a-.48*t.tilt*a-.31*v,.137*a+.535*s+.027*c*l+.22*f-t.twist*.39*a,-.07*a-.47*s-.76*f-.27*g-.124*t.lateral*a+.046*c*l+.082*t.skid-.26*v+.25*Math.sin(Math.PI*i)*.15,`YXZ`),e.mag.position.y=e.magY-p*(o?.184:.232),e.mag.position.z=(o?.038:-.094)+p*(o?.051:-.018),e.mag.position.x=-.026*p;let T=o?-.011:r===1||r===7?-.22:-.294;if(e.support.position.set(.013*m-.026*p,-(o?.079:.103)*m+e.mag.position.y-e.magY,(o?.045:-.092-T)*m+p*(o?.051:-.018)),e.support.rotation.z=-.143*m,r===13){let n=Math.sin(t.slash/.46*Math.PI);e.support.visible=!1,e.root.rotation.x+=.55-.32*n,e.root.rotation.y+=.76+.87*n,e.root.rotation.z+=-.52+.86*n,e.root.position.x-=.27*n,e.root.position.y+=.103+.083*n,e.root.position.z-=.135*n}if(r===12&&(e.mag.visible=!!t.kit[t.slot].count||u>.43,e.mag.position.set(-p*.13,.16*p,-.46*p),e.support.position.z=-.163*p,e.root.position.z-=.038),r===10){let n=e.root.userData.handle,r=Math.sin(Math.PI*b((1.2-t.bolt)/.9));n.rotation.z=r*1.15,n.position.z=.037+r*.098,e.root.rotation.z+=r*.112}}var ws=1120025,Ts=0xa08352,Es=5857896,Ds=[{cloth:3361107,shell:2636097,vest:2371377,lens:0xbc743a},{cloth:4085610,shell:2900301,vest:1781047,lens:0xe79132},{cloth:5724493,shell:4936265,vest:3291441,lens:9291462},{cloth:5592929,shell:5068384,vest:2436405,lens:0xd9b269}],Os=e=>Ds[e]||Ds[0];function ks(e,t,n,r,i){for(let t of[-1,1]){e.box(t*.106,.788,-.168,.055,.024,.029,Es,`plain`,.005,[.21,-t*.5,0]),e.rod([t*.078,.844,-.07],[t*.099,.806,-.142],.008,r,`plain`),e.box(t*.036,.56,-.216,.009,.074,.022,ws,`plain`,.003,[0,0,t*.38]),e.cyl(t*.18,.655,-.03,.041,.022,ws,`plain`,`x`,14),e.cyl(t*.192,.655,-.03,.028,.009,Es,`plain`,`x`,14),e.box(t*.196,.657,-.03,.003,.014,.033,r,`plain`),e.cyl(t*.148,.659,-.125,.021,.024,Es,`plain`,`x`,10),e.rod([t*.16,.615,-.078],[t*.079,.54,-.175],.008,4739158);for(let n=0;n<3;n++)e.cyl(t*.171,.745,-.082+n*.066,.006,.012,8358275,`plain`,`x`,7)}if(t===1||t===3){for(let n of[-1,1]){let r=[-.1,-n*.35,n*.1];if(e.box(.076*n,.649,-.206,.144,.079,.055,1317403,`plain`,.026,r),e.box(.076*n,.649,-.221,.127,.064,.038,6448224,`plain`,.018,r),e.box(.076*n,.649,-.225,.122,.059,.037,Os(t).lens,`glass`,.018,r),i)for(let t=0;t<5;t++)e.cyl(n*(.036+.019*t),.688+.002*t,-.23+.007*t,.0038,.006,791061,`plain`,`z`,8)}e.box(0,.65,-.239,.025,.051,.035,ws,`plain`,.009)}if(t===1||t===2){e.box(0,.802,-.225,.107,.066,.038,r,`plain`,.013),e.box(0,.806,-.247,.067,.046,.012,ws,`plain`,.005),e.cyl(0,.806,-.258,.019,.017,Es,`plain`,`z`,16),e.cyl(0,.806,-.269,.015,.01,t===1?4749447:1581087,`glass`,`z`,16);for(let t of[-1,1])e.cyl(t*.042,.803,-.245,.005,.006,Ts,`plain`,`z`,7)}if(e.box(0,.582,-.21,.058,.036,.025,2699317,`plain`,.008),e.box(0,.689,-.221,.077,.013,.032,ws,`plain`,.005),e.cyl(0,.782,-.24,.012,.015,ws,`plain`,`z`,10),e.cyl(0,.782,-.249,.006,.005,Ts,`plain`,`z`,8),t===1){e.box(.18,.71,.021,.048,.061,.091,ws,`plain`,.012),e.rod([.182,.736,.044],[.167,.913,.145],.006,ws),e.cyl(.202,.722,.002,.008,.008,0xff9931,`plain`,`x`);for(let t=0;t<3;t++)e.box(.204,.711,.009+t*.014,.004,.023,.006,Ts);e.box(.006,.84,.064,.064,.042,.12,0xc58437,`plain`,.009,[.34,0,0])}else if(t===2){for(let t of[-1,1]){let n=[-1.72,0,-.58*t];e.cyl(t*.092,.548,-.194,.051,.069,ws,`plain`,n,16),e.cyl(t*.109,.543,-.218,.052,.025,7700597,`plain`,n,16),e.cyl(t*.119,.54,-.232,.043,.014,1251609,`plain`,n,16),e.cyl(t*.125,.54,-.242,.025,.012,3620409,`plain`,n,16),e.cyl(t*.13,.54,-.247,.01,.012,Es,`plain`,n,10)}for(let t=-4;t<=4;t++){let n=.748+Math.cos(t*.23)*.124,r=-.025+Math.sin(t*.23)*.191;e.box(0,n,r,.029,.009,.047,0xcccdbf,`plain`,.003,[t*.16,0,0])}}else if(t===3){for(let t of[-1,1]){e.rod([0,.8,-.213],[t*.066,.838,-.225],.021,ws);let n=[t*.063,.793,-.179],i=[t*.063,.881,-.3];e.rod(n,i,.042,r,`plain`,20),e.rod([t*.063,.865,-.278],i,.045,ws,`plain`,20),e.rod(i,[t*.063,.885,-.306],.035,Es,`plain`,20),e.rod(i,[t*.063,.887,-.308],.03,5014414,`glass`,20),e.rod(n,[t*.063,.817,-.212],.046,ws,`plain`,20)}e.rod([-.13,.81,-.083],[.13,.81,-.083],.013,n)}if(i)for(let t=0;t<74;t++){let n=t*2.39%6.283,r=.16+t%13*.82/13,i=Math.sqrt(1-r*r);e.box(Math.sin(n)*i*.171,.748+r*.125,-.025+Math.cos(n)*i*.192,.002+t%4*.008/4,.003,.003,t%3?7569536:1317141,`plain`,0,[0,n,t*.94])}}function As(e,t,n,r,i){for(let t of[-1,1]){e.rod([t*.166,.42,-.19],[t*.182,.268,-.221],.015,ws),e.box(t*.17,.343,-.203,.06,.042,.028,Es,`plain`,.005),e.box(t*.17,.343,-.22,.037,.021,.007,ws),e.box(t*.132,.217,.316,.04,.12,.024,1515813),e.box(t*.132,.217,.332,.024,.053,.012,Es);for(let n=0;n<3;n++)e.box(t*.136,.204+.013*n,.341,.022,.006,.005,ws)}let a=t?`0`+t:`OPS`;if(e.box(0,.367,-.211,.168,.071,.019,1713708,`plain`,.007),e.label(a,0,.37,-.223,.111,.051,0xdedaca,Math.PI),t&&(e.box(0,.242,.312,.15,.066,.009,n),e.label(a,0,.241,.319,.088,.048,0xdededa)),t===1){e.box(-.159,.248,.301,.135,.21,.089,2573397,`plain`,.014),e.box(-.157,.256,.349,.117,.061,.008,859686),e.box(-.157,.25,.355,.078,.014,.006,r);for(let t=0;t<2;t++)e.cyl(-.2+.068*t,.358,.299,.013,.031,ws);e.rod([-.212,.336,.308],[-.239,.762,.315],.006,ws),e.rod([-.239,.76,.315],[-.24,.787,.314],.008,Ts)}else if(t===2){e.box(.016,.11,.334,.256,.151,.101,5855047,`plain`,.024),e.box(.016,.11,.391,.082,.088,.012,0xd2d0bb),e.label(`+`,.016,.11,.399,.078,.078,0xbd3932);for(let t of[-.075,.105])e.box(t,.11,.383,.022,.146,.01,ws)}else if(t===3){e.cyl(0,.072,.331,.081,.328,5396061,`plain`,`x`,16);for(let t of[-1,1])e.cyl(t*.089,.072,.331,.083,.028,ws,`plain`,`x`,16)}if(i){for(let t=0;t<23;t++){let n=(t-11)*.014;e.box(n,.449,-.2,.009,.0025,.003,0x9aaab0),e.box(n,.307,.303,.009,.0025,.003,8686727)}for(let t=0;t<11;t++){let n=t/10;e.rod([.152+.059*Math.sin(n*Math.PI),.301+n*.015,-.21+n*.35],[.152+.059*Math.sin((n+.1)*Math.PI),.301+(n+.1)*.015,-.21+(n+.1)*.35],.007,ws)}}}var js=2896950,$=1317148,Ms=7764081;function Ns(e,n=!1,r=!1,i=!1,a=!1,o=0,c=!1){let l=new zt,u=L(l,0,1,0),d=Os(o),f=i?2306103:n?7431251:d.cloth,p=n?4276023:d.vest,m=i?0xd7d6bd:n?6708556:d.shell,h=i?0xffc531:n?0xe34c23:2605783,g=n?5721665:d.cloth,v=new W(e),x,S,C,w,T,E=-1,D,O=[],k=L(u,0,.495,0),A=L(u,0,.392,0);if(r){v.box(0,.197,0,.49,.58,.172,6778993,`iron`,.048),v.cyl(0,.22,-.098,.192,.023,0xf6efdb,`plain`,`z`,28),v.cyl(0,.22,-.121,.116,.024,0xef4720,`plain`,`z`,28),v.cyl(0,.22,-.136,.06,.015,2368034,`plain`,`z`),v.box(0,.62,0,.274,.314,.17,0xd7542c,`iron`,.043),v.box(0,.62,-.087,.165,.063,.014,0xfdf6ce,`light`),v.box(0,-.426,0,.088,.766,.088,Ms,`iron`);for(let e of[-1,1]){v.box(.182*e,.19,.064,.034,.52,.095,4739413,`iron`);for(let t of[-.04,.43])v.cyl(.19*e,t,-.087,.017,.019,Ms,`iron`,`z`,8)}let t=new W(e);t.box(0,.063,0,.74,.125,.6,js,`iron`,.03),t.box(0,.117,0,.56,.082,.32,5792106,`iron`,.02),t.cyl(0,.208,0,.097,.38,2897207,`iron`,`x`);for(let e of[-1,1]){t.cyl(e*.195,.208,0,.074,.031,8884368,`iron`,`x`);for(let n of[-.228,.228])t.cyl(.298*e,.133,n,.026,.03,9936027,`iron`,`y`,6);t.box(.255*e,.081,-.302,.137,.035,.01,0xf2ac42,`plain`)}t.build(l,!1),x=L(l,0,.208,0),x.add(u),u.position.y=.792;let n=new W(e);n.box(0,.196,-.158,.51,.605,.038,1455171,`plain`,.018),n.box(0,.615,-.125,.28,.33,.034,1455171,`plain`);for(let e of[-1,1])n.box(0,.208,-.184,.47,.084,.013,6942463,`light`,0,[0,0,e*.7854]);n.box(0,.62,-.15,.19,.059,.022,0xa0edff,`light`),S=n.build(u,!1);for(let e of[-1,1])n.box(.229*e,.205,-.09,.034,.45,.019,0xff8e31,`light`);C=n.build(u,!1)}else{if(v.ball(0,.226,.01,.24,.34,.167,f,`fabric`),v.ball(0,-.023,.005,.212,.154,.157,g),v.box(0,.278,0,.435,.45,.335,p,`fabric`,.068),v.box(0,.271,-.161,.322,.358,.081,g,`plain`,.041),v.box(0,.235,.186,.335,.453,.148,p,`fabric`,.047),v.box(0,.253,.265,.312,.34,.056,g,`plain`,.024),v.box(0,.345,.295,.245,.086,.014,$),a){v.box(-.214,.359,.222,.134,.228,.113,2700343,`gun`,.015);for(let e of[-1,1])v.box(e*.192,.408,.19,.063,.076,.194,9410964,`fabric`,.009),v.box(e*.193,.413,.291,.034,.028,.011,6543077,`light`);v.cyl(-.203,.85,.21,.019,.039,0xf07a30,`light`)}if(i)for(let e of[-1,1]){v.box(e*.153,.384,0,.083,.186,.424,0xffbd13,`light`,.012);for(let t of[-1,1])v.box(e*.153,.38,t*.215,.084,.038,.012,2169875)}v.label(n?`D 7`:`OPS`,0,.346,.304,.154,.065,0xf7e9c8),v.box(0,.44,-.189,.219,.061,.014,h),v.box(0,-.003,0,.431,.09,.338,$,`plain`,.027),v.box(0,-.008,-.173,.082,.073,.025,Ms);for(let e=0;e<4;e++){let t=(e-1.5)*.081;v.box(t,.185,-.205,.072,.167,.095,p,`fabric`,.013),v.box(t,.24,-.251,.065,.058,.022,f),v.box(t,.201,-.254,.025,.032,.024,$),v.box(t,.15,.297,.045,.117,.014,p)}for(let e of[-1,1]){for(let t=0;t<4;t++)v.box(e*.105,.073+t*.048,.305,.09,.014,.014,$);v.box(e*.168,.262,.251,.023,.28,.032,f),v.box(e*.167,.133,.257,.033,.043,.035,Ms),v.box(e*.175,.08,.173,.071,.185,.092,p,`plain`,.015),v.box(e*.17,.12,.216,.063,.036,.015,f),v.box(e*.188,-.041,.154,.035,.048,.066,$)}for(let e of[-1,1]){v.rod([.17*e,.448,.203],[.2*e,.513,-.087],.035,g,`plain`,7),v.rod([.2*e,.513,-.087],[.125*e,.361,-.193],.033,p,`plain`,7),v.box(e*.19,.012,-.107,.11,.159,.105,g,`plain`,.021),v.box(e*.194,.022,-.155,.09,.034,.044,p),v.box(e*.194,.021,-.181,.025,.026,.012,Ms),v.box(e*.09,-.051,.168,.124,.096,.065,$,`plain`,.014);for(let t=0;t<5;t++)v.box(e*.21,.087+t*.044,0,.038,.017,.303,$),v.box(e*.177,.09+t*.051,.259,.021,.012,.062,js);v.box(e*.126,.383,.299,.021,.172,.018,js)}v.box(-.194,.256,.176,.105,.234,.093,$,`plain`,.013);for(let e=0;e<4;e++)v.box(-.247,.296-e*.021,.158,.009,.013,.041,g);v.rod([-.14,.308,.175],[-.203,.885,.21],.008,js),n||As(v,o,p,h,c),v.build(u,!1),v.cyl(0,.504,-.015,.108,.139,$),v.ball(0,.638,-.045,.139,.169,.149,$,`fabric`),v.ball(0,.571,-.127,.108,.103,.094,js),v.ball(0,.639,-.149,.157,.063,.098,1514782,`plain`),(n||o!==1&&o!==3)&&v.ball(0,.65,-.164,.145,.047,.086,n?0xbf6823:d.lens,`glass`),v.box(0,.625,-.243,.039,.022,.023,$,`plain`,.008);for(let e=0;e<4;e++)v.box(0,.535+e*.018,-.211,.089,.009,.018,$,`plain`,.004);for(let e=0;e<3;e++)v.rod([-.119,.492+e*.024,.017],[.119,.492+e*.024,.017],.041,g,`plain`,9);if(v.box(0,.735,.144,.139,.05,.045,p,`plain`,.012),v.box(0,.735,.17,.103,.022,.009,Ms),v.ball(0,.748,-.025,.17,.124,.191,m,`fabric`),v.box(0,.724,-.077,.321,.043,.307,m,`plain`,.02),v.box(0,.777,-.202,.083,.094,.042,$,`plain`,.012),v.box(0,.792,-.226,.064,.036,.023,Ms),!n&&(o===0||o===4))for(let e of[-1,1])v.cyl(e*.036,.818,-.239,.031,.094,js,`plain`,[.51,0,0],9);for(let e of[-1,1]){v.box(e*.152,.659,-.023,.058,.132,.101,p,`plain`,.021),v.box(e*.172,.667,-.023,.031,.091,.072,g,`plain`,.014),v.box(e*.148,.75,-.021,.037,.039,.189,$,`plain`,.009);for(let t=0;t<4;t++)v.box(e*.17,.75,-.088+t*.04,.013,.018,.023,Ms);v.rod([e*.163,.704,-.06],[e*.085,.843,-.014],.008,g),v.rod([e*.127,.738,.064],[e*.11,.545,-.129],.012,$),v.rod([e*.129,.734,-.195],[e*.173,.7,-.04],.021,js),n||o!==0&&o!==4||(v.rod([e*.078,.842,-.17],[e*.044,.813,-.222],.015,$),v.cyl(e*.049,.833,-.266,.028,.023,1119765,`plain`,[.51,0,0]),v.cyl(e*.049,.83,-.27,.021,.027,2569780,`glass`,[.51,0,0]))}v.rod([-.182,.632,-.046],[-.114,.551,-.244],.009,$),v.ball(-.113,.551,-.244,.024,.016,.018,$),n||ks(v,o,m,p,c),v.build(k,!1).position.y=-.495;let r=.106;for(let e of[-1,1]){let t=e>0?[.333,.176,-.034]:[-.245,.199,-.257],n=e>0?[.115,.321,-.242]:[.063,.372,-.505],r=pt(.232*e,.395,-.023),i=e=>r.clone().lerp(pt(...t),e).toArray(),a=e=>pt(...t).lerp(pt(...n),e).toArray();if(v.ball(...i(.014),.112,.109,.116,f,c?`fabric`:`plain`),v.rod(i(0),t,.088,f,c?`fabric`:`plain`,14,.106),v.rod(i(.205),i(.641),.11,p,`plain`,16,.121),v.rod(i(.312),i(.52),.116,h,`plain`,20,.122),c)for(let e of[.218,.575])v.rod(i(e),i(e+.028),e<.3?.122:.114,Ms,`plain`,20);for(let e of[.05,.66,.77,.91])v.rod(i(e),i(e+.053),.103,e>.7?f:$,`plain`,10,.111);v.ball(...t,.097,.102,.092,p),v.rod(t,n,.055,f,`plain`,12,.094);for(let e=0;e<6;e++){let t=.06+e*.122,n=.092-.032*t;v.rod(a(t),a(t+.07),n,e===1||e===5?p:g,`plain`,11,n+.009)}v.rod(a(.72),a(.85),.067,$,`plain`,12,.076),v.rod(a(.77),a(.79),.075,Ms,`plain`,12,.076),v.ball(...n,.062,.067,.077,$);for(let e=0;e<4;e++)v.box(n[0]-.027,n[1]+.013-.01*e,n[2]+.041-e*.022,.101,.046,.02,js,`plain`,.006);let o=v.build(A,!1);o.position.y=-.392,e===-1&&(D=o)}v.box(r,.411,-.308,.079,.106,.536,$,`plain`,.017),v.box(r,.483,-.304,.058,.069,.111,js,`plain`,.009),v.box(r,.298,-.319,.063,.17,.1,js,`plain`,.01,[.19,0,0]),v.cyl(r,.417,-.633,.023,.238,js,`plain`,`z`,10),v.cyl(r,.417,-.738,.035,.089,$,`plain`,`z`,10),v.box(r,.437,-.53,.074,.084,.203,js,`plain`,.009),v.box(r,.421,-.084,.077,.138,.126,p,`plain`,.015),v.box(r,.407,-.021,.086,.153,.031,$,`plain`,.008),v.cyl(r,.504,-.317,.047,.112,2501939,`plain`,`z`),v.cyl(r,.504,-.375,.031,.008,9202234,`glass`,`z`);for(let e of[-1,1]){for(let t=0;t<6;t++)v.box(r+e*.037,.41,-.442-t*.029,.011,.024,.017,g);v.box(r+e*.037,.422,-.269,.014,.034,.135,js);for(let t=0;t<3;t++)v.box(r+e*.031,.302,-.283-t*.03,.009,.128,.017,p)}v.rod([.158,.434,-.112],[.312,.225,-.011],.015,$),v.rod([.312,.225,-.011],[.162,.382,-.441],.014,$);for(let e=0;e<12;e++)v.box(r,.467,-.527+e*.022,.054,.012,.016,js);w=v.build(A,!1),w.position.y=-.392;for(let n of[-1,1]){let r=L(l,n*.116,.936,0),i=L(l),a=L(l),o=new W(e);o.rod([0,0,0],[0,-s,0],.089,f,`plain`,12,.124),o.box(n*.08,-.232,.008,.084,.178,.162,g,`plain`,.021),o.cyl(0,-.296,-.019,.114,.058,p,`plain`,`y`,12),o.box(n*.124,-.208,.008,.012,.061,.156,p),o.box(n*.13,-.236,.008,.012,.053,.031,Ms);for(let e=0;e<5;e++)o.cyl(0,-.102-.061*e,0,.118-e*.005,.019,e===2?p:g,`plain`,`y`,13,.123-e*.005);o.cyl(0,-.389,0,.107,.041,p,`plain`,`y`,12),o.build(r,!1),o.rod([0,.012,0],[0,-t,0],.073,f,`plain`,11,.097),o.ball(0,.018,0,.099,.106,.101,f),o.box(0,-.013,-.076,.156,.162,.093,p,`plain`,.036),o.cyl(0,-.295,.01,.094,.11,g),o.cyl(0,-.373,.001,.084,.082,$),o.box(0,-.016,-.119,.124,.119,.026,g,`plain`,.02),o.box(0,-.018,-.131,.091,.056,.019,js,`plain`,.009);for(let e=0;e<4;e++)o.cyl(0,-.069-e*.057,0,.107-e*.004,.023,e===1?p:g,`plain`,`y`,11,.1-e*.004),o.box(0,-.313-e*.029,-.068,.118,.016,.026,p);o.build(i,!1),o.box(0,.008,-.036,.162,.139,.28,$,`plain`,.039),o.box(0,-.073,-.036,.17,.042,.296,1119251,`plain`,.011),o.box(0,.045,-.079,.117,.05,.1,g,`plain`,.017);for(let e=0;e<4;e++)o.box(0,.063,-.117+e*.022,.124,.018,.009,js);for(let e=0;e<7;e++)o.box(0,-.072,-.153+e*.039,.179,.026,.024,js);o.box(0,-.014,-.14,.167,.074,.089,2370089,`plain`,.022),o.box(0,.034,.058,.163,.113,.078,js,`plain`,.014),o.build(a,!1),O.push({hip:r,knee:i,foot:a,s:n})}}v.build(u,!1);let j=U(l,new Ve(1.84,1.48),e.shade,0,.041,0);j.rotation.x=-H;let ee=U(A,new Ve(.48,.48),new xt({map:e.glow,color:0xffb849,blending:2,transparent:!0,depthWrite:!1,side:2}),.106,.026,-.816),te=pt(0,-1,0),M=pt();l.traverse(e=>{e.isMesh&&e.material?.isMeshStandardMaterial&&(e.receiveShadow=!0)});function ne(e){if(e===E)return;E=e,T&&=(T.removeFromParent(),T.traverse(e=>e.geometry?.dispose()),null);let t=.106,n=[1,7,9].includes(e),r=_[e].high,i=[3,6,13].includes(e);if(D.position.z=i?.22:0,D.position.x=i?-.122:0,w.visible=!i&&e!==12,w.scale.z=n?.87:1,ee.position.z=i?-.53:e===12?-1:r?-1.034:n?-.7:-.816,e===12){v.cyl(t,.038,-.348,.072,.846,7365444,`gun`,`z`),v.cyl(t,.038,-.823,.086,.169,6581833,`gun`,`z`),v.cyl(t,.038,-.97,.082,.13,6777930,`gun`,`z`,12,.014);for(let e of[-.691,-.779,-.311,.043])v.cyl(t,.038,e,.083,.03,$,`gun`,`z`);v.box(t,.118,-.413,.054,.061,.096,$)}else if(e===13)v.rod([t,-.084,-.235],[t,-.078,-.42],.016,0xc6cdcf,`iron`,5,.024),v.box(t,-.064,-.276,.024,.091,.012,js);else if(i)v.box(t,-.047,-.281,.057,.123,.068,$,`gun`,.007),v.box(t,.012,-.352,.052,.065,e===6?.261:.223,e===6?9602152:js,`gun`,.006),v.cyl(t,.012,-.472,.012,.034,$,`gun`,`z`);else if(r||e===2){v.cyl(t,.117,-.329,.046,.328,4541776,`gun`,`z`),v.cyl(t,.117,-.481,.059,.082,js,`gun`,`z`),v.cyl(t,.117,-.525,.053,.009,3296864,`glass`,`z`),v.cyl(t,.025,-.859,.025,.289,js,`gun`,`z`);for(let e of[-1,1])v.rod([t+e*.03,.011,-.52],[t+e*.05,-.061,-.735],.017,$)}else if(e===4||e===8)v.cyl(t,-.008,-.642,.029,.37,e===4?$:6509122,`gun`,`z`);else return;T=v.build(A,!1)}function N(e,n){if(l.visible=e.hp>0||e.dead>2.17,!l.visible)return;if(l.position.set(e.x,e.y,e.z),r){x.rotation.x=(1-(e.plate??1))*H,S.visible=!!e.protectedPlate,C.visible=!!e.livePlate&&!e.protectedPlate,l.rotation.y=e.yaw,ee.visible=!1;return}ne(e.kit[e.slot].id);let i=e.hp>0?0:b((3-e.dead)*1.83);l.rotation.set(-i*1.48,e.yaw+i*.36,.32*Math.sin(i*Math.PI),`YXZ`),l.position.y+=i*.173;let a=e.walking,s=Math.max(.78*Math.sin(i*Math.PI),(1.62-e.eye)/.47),c=a*Math.sin(e.stride)*.028,d=e.flash/.048,f=.005*Math.sin(n*2+e.id),p=e.reloading?Math.sin(Math.PI*e.reloading/_[E].reload):0,m=e.swapping?b(Math.min(1,e.swapping/.32)):0,h=e.blind?b(Math.min(1,e.blind*1.2)):0,g=e.relaxed?(.5+.5*Math.sin(n*1.2+o))**4:0,v=.949-.452*s-a*(.051+.021*Math.cos(e.stride*2))-.102*i;u.position.set(c,v+.072+f,0),u.rotation.set(-.119-.119*s-.11*e.forward+d*.023,-.047*a*Math.sin(e.stride)-e.twist*.23,-c*.85-.052*e.lateral),A.rotation.x=Ps(e.pitch)-u.rotation.x-.092*a*!e.focus-.51*p-.47*m+.048*d,A.rotation.z=-p*.34+m*.21,A.rotation.x+=.56*h,E===13?A.rotation.y=.87*Math.sin(e.slash/.46*Math.PI):A.rotation.y=0,A.position.y=.436+.017*s-.047*a+.024*!!e.focus,A.position.z=.028*d-.024,k.position.x=e.relaxed?.006:.048,k.position.z=-.051,k.rotation.set(e.relaxed?.082+.025*Math.sin(n*1.4)+(o===2?-.13:.046)*g:.72*Ps(e.pitch)-.51*u.rotation.x-.24*p-.25*h-.105*m,.69*e.twist+.023*Math.sin(n*1.15+e.id)+(e.relaxed?.127*Math.sin(n*.71+e.id):0),.044*e.lateral-.17*h+(o===1?.105:-.043)*g),ee.visible=!!e.flash,j.visible=!i;let w=Math.cos(e.yaw),T=Math.sin(e.yaw);for(let[n,{hip:r,knee:i,foot:a,s:o}]of O.entries()){let s=e.feet[n],l=s.x-e.x,u=s.z-e.z;a.position.set(w*l-T*u,s.y,T*l+w*u),a.rotation.set(s.roll,s.yaw-e.yaw,0,`YXZ`),r.position.set(c+o*.116,v,0),M.subVectors(a.position,r.position);let d=y(M.x,M.y,M.z,o);i.position.copy(r.position).add(M.set(d.x,d.y,d.z)),r.quaternion.setFromUnitVectors(te,M.normalize()),M.subVectors(a.position,i.position),i.scale.y=M.length()/t,i.quaternion.setFromUnitVectors(te,M.normalize())}}return{root:l,top:u,update:N,dispose(){l.traverse(e=>e.geometry?.dispose()),ee.material.dispose()}}}var Ps=e=>Math.max(-.54,Math.min(.54,e));function Fs(e){let t=new I,n=new nt(29,1,.01,10);t.environment=e.sky,t.environmentIntensity=.96;let r=new st(0xffdfc0,1.95),i=new st(0xb1e5ff,4);return r.position.set(-2,3,1),i.position.set(.2,2,-2),t.add(r,i,new Ae(0xdce7ff,0xf4d4be,.88)),{scene:t,camera:n,light:r,rim:i}}var Is=(e,t={})=>new xt({color:e,...t});function Ls(e,t){let n=new W(t);n.box(0,.147,0,.86,.285,.57,2897977,`plain`,.036),n.box(0,.27,.27,.86,.03,.02,0xbdb697);for(let e of[-1,1])n.box(e*.29,.145,0,.056,.29,.58,1317661),n.box(e*.29,.148,.287,.05,.075,.02,0xb09d76);n.box(0,.141,.293,.095,.22,.015,0xe4e3cb),n.box(0,.141,.294,.218,.096,.015,0xe4e3cb),n.box(0,.303,0,.8,.016,.45,4350042),n.label(`SUPPLY`,0,.315,0,.48,.154,0xe5e6cd,0,!0);for(let e of[-1,1]){n.box(e*.394,.145,0,.081,.284,.599,2700336,`plain`,.017),n.box(e*.389,.223,0,.071,.039,.604,7569525,`iron`),n.box(e*.227,.267,0,.043,.084,.603,1449245),n.box(e*.287,.21,.297,.069,.089,.025,9734516,`iron`),n.box(e*.287,.21,.315,.035,.055,.012,2566955);for(let t=0;t<3;t++)n.box(e*(.167+t*.031),.113,.29,.014,.179,.022,1055004);n.box(e*.439,.151,0,.036,.071,.236,2895661,`plain`,.012),n.cyl(e*.29,.212,.326,.009,.008,0xe2cca6,`iron`,`z`,6)}n.plane(0,.026,0,1.89,1.3,1118481,`shade`,0,!0);let r=n.build(e,!1);n.box(0,.14,0,.93,.28,.6,2107173,`plain`,.037),n.box(0,.53,-.282,.93,.54,.062,3488570,`plain`,.024,[-.08,0,0]),n.box(0,.538,-.246,.821,.438,.042,1581090,`glass`,.021),n.label(`DANGER`,0,.652,-.21,.58,.12,0xf35a30);for(let e=0;e<14;e++)n.box(-.335+e*.05,.458,-.203,.034,.079,.014,e<10?0xe52d15:4739152,`light`);for(let e of[-1,1])n.box(e*.31,.164,0,.073,.328,.62,4146758),n.box(e*.31,.16,.317,.066,.073,.02,8619384);n.box(0,.28,.024,.497,.045,.31,0xb4af84),n.box(0,.31,.026,.401,.023,.21,2502450),n.label(`CAUTION`,0,.324,0,.34,.118,0xffb651,0,!0);let i=n.build(e,!1),a=U(i,new Ve(1.35,.94),Is(0xff2200,{map:t.glow,blending:2,transparent:!0,depthWrite:!1,side:2}),0,.52,-.17);n.box(0,.24,0,.66,.48,.5,2239795,`plain`,.049),n.box(0,.814,-.142,.64,.674,.117,4214353,`plain`,.03),n.box(0,.834,-.074,.567,.537,.042,859942,`glass`),n.label(`DATA`,0,.938,-.039,.418,.128,0xaefff4);for(let e=0;e<3;e++)n.box(-.046*e,.703+e*.064,-.041,.402-.091*e,.021,.015,6350841,`light`);for(let e of[-1,1])n.box(e*.302,.231,0,.043,.485,.525,0xfe7028);let o=n.build(e,!1);n.box(0,.176,0,.82,.326,.692,2438201,`plain`,.053),n.box(0,.39,0,.767,.17,.63,4609115,`steel`,.021),n.box(0,.527,0,.639,.123,.551,2372408,`plain`,.023),n.cyl(0,.622,0,.208,.095,6189432,`iron`),n.cyl(0,.746,0,.126,.165,2172456,`rubber`),n.cyl(0,.951,0,.048,.3,0xc1c7b7,`steel`),n.cyl(0,1.164,0,.052,.141,1778984,`iron`);for(let e of[-1,1]){n.box(.317*e,.238,0,.052,.445,.736,1383715),n.box(.317*e,.294,0,.063,.099,.739,0xff8a3b),n.label(`RELAY`,0,.184,.353*e,.347,.099,0xe8e8dc,e>0?0:Math.PI);for(let t=0;t<7;t++)n.box(.392*e,.391,(t-3)*.065,.029,.091,.033,1251611);n.cyl(.238*e,.905,-.193,.012,.773,2306360,`iron`,`y`,8),n.cyl(.238*e,.675,-.193,.031,.245,1186079),n.cyl(.238*e,1.293,-.193,.021,.057,0xff8931,`light`)}n.plane(0,.044,0,2.08,1.76,1118481,`shade`,0,!0);let s=n.build(e,!1),c=U(s,new we(.079,.079,.116,14),Is(6087663),0,1.056,0),l=new k(new Pt({map:t.glow,transparent:!0,depthWrite:!1,blending:2}));l.position.set(0,1.054,0),s.add(l);let u=U(e,new Ot(2.09,2.2,64),Is(7792091,{side:2}));return u.rotation.x=-H,{kit:r,device:i,beacon:a,terminal:o,exit:u,radio:s,pulse:c,halo:l}}var Rs=class{constructor(e,t){this.scene=e,this.m=t,this.items=[],this.waves=Array.from({length:18},()=>{let t=U(e,new Ot(.92,1,30),Is(0xc1deef,{transparent:!0,opacity:0,depthWrite:!1}));return t.rotation.x=-H,t.visible=!1,{ring:t,age:1}}),this.waveIndex=0;let n=rt(64,128,e=>{e.fillStyle=`#fff`,e.beginPath(),e.ellipse(32,39,27,36,0,0,Math.PI*2),e.roundRect(10,79,44,41,14),e.fill(),e.globalCompositeOperation=`destination-out`,e.lineWidth=5;for(let t=0;t<9;t++)e.beginPath(),e.moveTo(0,t*14),e.lineTo(32,t*14+10),e.lineTo(64,t*14),e.stroke()}),r=new Ve(.151,.315);this.prints=Array.from({length:60},()=>{let t=U(e,r,Is(3361107,{transparent:!0,opacity:.5,map:n,depthWrite:!1}));return t.visible=!1,t.rotation.x=-H,t}),this.press=0,this.left=!1,this.pixel=new Ke(1,1,1),this.flare=new Ve(1,1),this.solid=[Is(0xff9540),Is(0xffda93),Is(0xcac2ad)],this.chips=[Is(5067089),Is(0xaaa496),Is(0xe4e7e7),Is(0xb58853)],this.flash=Is(0xff9940,{map:t.glow,transparent:!0,blending:2,depthWrite:!1});let i=new et(.036,9),a=Is(2170137,{polygonOffset:!0,polygonOffsetFactor:-2});this.holes=Array.from({length:72},()=>{let t=U(e,i,a);return t.visible=!1,t}),this.index=0,this.smoke=[],this.tags=[],this.rockets=[],this.rings=[],this.light=new Mt(0xff9a42,0,5,2),e.add(this.light)}spawn(e,t,n,r,i){if(this.items.length>140)return;let a=U(this.scene,e,t,n.x,n.y,n.z);return this.items.push({o:a,v:r,life:i}),a}event(e,t,n,r){if(this.m.water.value&&(e===`step`||e===`land`||e===`impact`||e===`bounce`)&&(t.actor||t).y<.12){let n=t.actor||t,r=this.waves[this.waveIndex++%this.waves.length];r.ring.position.set(n.x,.056,n.z),r.age=0,r.base=e===`land`?.56:e===`step`?.28:.15}if(e===`step`&&this.m.snow.value&&!(this.m.location.value===6&&i(t.foot?.x??t.actor.x,t.foot?.z??t.actor.z))){let e=t.actor,n=t.foot;n||(this.left=!this.left);let r=this.left?-.137:.137,i=this.prints[this.press++%this.prints.length];i.visible=!0,i.position.set(n?.x??e.x+Math.cos(e.yaw)*r,.039,n?.z??e.z-Math.sin(e.yaw)*r),i.rotation.z=n?.yaw??e.yaw,i.userData.age=0}if(e===`impact`){let e=this.holes[this.index++%this.holes.length];e.visible=!0,e.position.set(t.x+.012*t.nx,t.y+.012*t.ny,t.z+.012*t.nz),e.quaternion.setFromUnitVectors(pt(0,0,1),pt(t.nx,t.ny,t.nz))}if(e===`impact`||e===`blast`){let n=e===`blast`,r=n?45:6,i=t.b?.kind,a=n||[`container`,`plant`,`van`,`drums`,`filter`,`hall`].includes(i),o=i===`cargo`?3:!i&&this.m.snow.value?2:1;for(let e=0;e<r;e++){let r=pt(Math.random()-.5,Math.random()-.22,Math.random()-.5).multiplyScalar(n?11:3.6);if(!n){let e=r.x*t.nx+r.y*t.ny+r.z*t.nz;if(e<.2){let n=.2-e+.55*Math.max(0,-e);r.x+=n*t.nx,r.y+=n*t.ny,r.z+=n*t.nz}}this.spawn(this.pixel,a?this.solid[e%3]:this.chips[e%3?o:0],t,r,.1+Math.random()*(n?.62:.18))?.scale.set(.015,.015,n?.17:a?.052:.022)}n&&(this.spawn(this.flare,this.flash,t,null,.22)?.scale.setScalar(8),this.light.position.set(t.x,t.y+.3,t.z),this.light.intensity=90)}if(e===`stun`&&(this.light.position.set(t.x,t.y,t.z),this.light.intensity=64,this.spawn(this.flare,this.flash,t,null,.09)?.scale.setScalar(2.5)),e===`shot`){let e=t.actor,i=e===n;if(i){let e=pt(.204,-.145,-.31).applyQuaternion(r.quaternion).add(r.position);this.light.position.copy(e).addScaledVector(r.getWorldDirection(pt()),.47),this.light.intensity=1.7}if(!i&&e.shots%3==1){let n=pt(t.d.x,t.d.y,t.d.z),r=this.spawn(this.pixel,this.solid[1],pt(e.x,e.y+e.eye-.158,e.z).addScaledVector(n,1.61),n.clone().multiplyScalar(105),.089);r&&(r.quaternion.setFromUnitVectors(pt(0,0,1),n),r.scale.set(.016,.016,1.51))}}}update(e,t,n){for(let t of this.prints)if(t.visible){let n=t.userData.age+=e;t.material.opacity=.54*Math.max(0,1-n/15),n>15&&(t.visible=!1)}for(let t of this.waves){if(t.age>=1)continue;let n=t.age=Math.min(1,t.age+e*2.35);t.ring.visible=n<1,t.ring.scale.setScalar((.17+.88*n)*t.base),t.ring.material.opacity=.205*(1-n)*(1-n)}this.light.intensity*=Math.exp(-26*e);for(let e=0;e<Math.max(this.smoke.length,t.clouds.length);e++){if(!this.smoke[e]){let e=L(this.scene);for(let t=0;t<27;t++){let n=new k(new Pt({map:this.m.glow,color:t%3?7570059:6583422,depthWrite:!1,transparent:!0,opacity:.69})),r=2.4*t,i=.72*Math.sqrt(t/27);n.position.set(Math.sin(r)*i,.78*Math.cos(t*1.27),Math.cos(r)*i),n.scale.setScalar(1.72+.23*Math.sin(r)),e.add(n)}this.smoke.push(e)}let n=t.clouds[e],r=this.smoke[e];r.visible=!!n,n&&(r.position.set(n.x,n.y,n.z),r.rotation.y=t.elapsed*.16,r.scale.set(n.r,n.r*.79,n.r))}let r=t.bullets.filter(e=>e.g.rocket);for(let e=0;e<Math.max(this.rockets.length,r.length);e++){let t=r[e];if(!this.rockets[e]){let e=L(this.scene),t=U(e,new we(.049,.066,.41,10),Is(3486507));t.rotation.x=H;let n=U(e,new we(.005,.043,.69,10),Is(0xffbd6f),0,0,.53);n.rotation.x=H;let r=new k(new Pt({map:this.m.glow,blending:2,color:0xff8b36,depthWrite:!1}));r.position.z=.39,r.scale.setScalar(1.35),e.add(r),this.rockets.push(e)}let n=this.rockets[e];n.visible=!!t,t&&(n.position.set(t.x,t.y,t.z),n.lookAt(t.x-t.vx,t.y-t.vy,t.z-t.vz))}for(let e=0;e<Math.max(this.tags.length,t.tags.length);e++){let n=t.tags[e];if(!this.tags[e]){let e=L(this.scene);U(e,new Ke(.21,.31,.043),Is(0xffffff)),U(e,new Ke(.136,.053,.048),Is(2372409));let t=U(e,new M(.083,.013,7,18),Is(0xb7bebe),0,.167,0);t.rotation.y=1.39,this.tags.push(e)}let r=this.tags[e];r.visible=!!n,n&&(r.position.set(n.x,.54+Math.sin(n.life*3)*.061,n.z),r.rotation.y=n.life*1.55,r.children[0].material.color.setHex(n.team?0xff8021:5692649))}for(let e=0;e<Math.max(this.rings.length,t.sites.length);e++){let n=t.sites[e];if(!this.rings[e]){let e=U(this.scene,new Ot(4.26,4.36,80),Is(0xffffff));e.rotation.x=-H,this.rings.push(e)}let r=this.rings[e];r.visible=!!n,n&&(r.position.set(n.x,.06,n.z),r.material.color.setHex([5692649,0xff8021][n.owner]||0xf2f2ec))}for(let t=this.items.length-1;t>=0;t--){let{o:r,v:i}=this.items[t];(this.items[t].life-=e)<0?(r.removeFromParent(),this.items.splice(t,1)):i?(r.position.addScaledVector(i,e),i.lengthSq()<250&&(i.y-=e*9.81,r.rotation.x+=e*13,r.rotation.z+=e*20,r.position.y<.02&&(r.position.y=.02,i.y=Math.abs(i.y)*.35))):r.quaternion.copy(n.quaternion)}}clear(){for(let e of this.prints)e.visible=!1;for(let e of this.waves)e.age=1,e.ring.visible=!1;for(let e of this.holes)e.visible=!1;for(let e of this.items)e.o.removeFromParent();this.items=[],this.light.intensity=0}};async function zs(t,n){let r=new Xi({canvas:t,antialias:!0,alpha:!0,powerPreference:`high-performance`});r.setClearColor(0,0),r.autoClear=!1,r.shadowMap.enabled=!0,r.shadowMap.type=1,r.toneMapping=4,r.toneMappingExposure=1.08;let i=await St(),a=new zt,s=L(a),c=new nt(71,1,.035,290);Na(i);let u=Pa(a,i),d=ka(a),f=[],m,h,g,v=Fs(i),y=Fs(i),b=pa(s,i,n),x=Ea(s,v.scene,i),S=new Rs(s,i),{kit:C,device:w,beacon:T,terminal:E,exit:D,radio:O,pulse:k,halo:A}=Ls(s,i),j=[C],ee=[],te=[],M=[],ne=L(y.scene),N=U(v.scene,new Ve(.27,.27),Is(0xffb851,{map:i.glow,transparent:!0,depthWrite:!1,blending:2})),re=new Mt(0xffaf61,0,.92),ie=new st(0xffd9a5,0),ae=[],P=new B;v.scene.add(re,ie);let F,oe=0;function se(){let e=innerWidth,t=innerHeight,a=[.73,1,1.45][n.detail]||1,o=Math.min(devicePixelRatio,Math.sqrt(24e5/(e*t)),a);r.setSize(Math.round(e*o),Math.round(t*o),!1);for(let n of[v.camera,c,y.camera])n.aspect=e/t,n.updateProjectionMatrix();r.shadowMap.enabled=n.detail!==0,u.visible=!F?.contract&&n.detail!==0&&!!i.water.value}function ce(e,t){F=e;let r=e.yard;if(!f[r.id]){let n=new I;!e.contract&&!e.story&&Fa(n,i,r.id),f[r.id]={world:n,...(e.archive?t.valeScene:e.story?oa:e.tidal?co:e.contract?_o:as)(n,i,r)}}if(m=f[r.id],i.location.value=r.id,e.weather||=e.archive?{...l(2,3),archive:!0,sky:0xadc6df,sun:0x9fc9fb,fill:1.45,key:2.04,fog:5600915,density:.018,env:.47,exposure:.85}:e.story?{...l(0,1),platform:!0,sky:0xa6c9ec,sun:0xacc6f1,env:.43,fill:1.38,key:1.55,exposure:.47,fog:3491929,density:.021}:l(r.id,n.weather),Aa(m.world,m,i,e.weather),e.archive?m.sun.position.set(-23,29,24):e.story&&m.sun.position.set(-25,43,-4),e.contract&&(m.world.fog.density=e.weather.id===`haze`?.009:.0058,m.sun.position.set(-46,49,11),e.tidal&&(m.world.backgroundRotation.x=.115,m.sun.position.set(44,28,32),m.world.fog.color.setHex(7048609),m.world.fog.density=e.weather.id===`haze`?.011:.0066,e.weather.id===`rain`&&(m.world.backgroundIntensity=.87,m.world.environmentIntensity=.44,m.sky.intensity=1.13,m.sun.intensity=1.6)),m.world.fog.color.lerp(new Be(7837103),.39),m.sun.shadow.needsUpdate=!0),v.light.color.copy(m.sun.color),v.rim.color.copy(m.sky.color),v.scene.environmentIntensity=e.weather.env*1.58,ae=m.world.children.filter(e=>e.isPointLight),ie.intensity=0,u.visible=!e.contract&&n.detail!==0&&e.weather.wet,m.world.add(a),s.visible=!e.survey,!e.survey){S.clear(),b.reset(),x.reset(),x.prepare(e),e.recovery&&!h&&(h=Oa(s,i)),h?.reset(),e.escort&&!g&&(g=da(s,i)),g?.reset(),oe=0;for(let e of ee)e.root.removeFromParent(),e.dispose();ee.length=0;for(let t of e.actors.slice(1)){let n=t.team||t.dummy?0:(t.seat??t.id)%5,r=e.story?ca(i,t.id,e.story.contact===t.id,e.archive?e.story.code:null):Ns(i,t.team===1,t.dummy,t.courier,e.tidal,n);s.add(r.root),ee.push(r)}if(!e.story)for(let t of e.player.kit.map(e=>e.id))te[t]||(te[t]=xs(v.scene,i,t,!0));for(let t=0;t<e.supply.length;t++)j[t]||(j[t]=C.clone(),s.add(j[t])),j[t].position.set(e.supply[t].x,0,e.supply[t].z);w.visible=e.mode===1,w.position.set(e.device.x,0,e.device.z)}}function le(e,t){e===`shot`&&t.actor===F.player&&b.shot(t.actor,t.id,c),e===`hit`&&t.victim===F.player?oe=.038:S.event(e,t,F.player,c)}function ue(e,t){c.position.set(t.x,t.y,t.z),c.rotation.set(t.pitch,t.yaw,0,`YXZ`),c.fov=t.fov,c.updateProjectionMatrix(),c.updateMatrixWorld(),i.skyTime.value=e.time,m.update(e,e.time),d(e.time,e.weather,n.detail),r.clear(),r.render(m.world,c)}function de(t,a){let o=t.player,s=t.elapsed,l=o.swapping>.16?o.swapFrom:t.current.id,u=_[l],f=t.story?null:te[l]||=xs(v.scene,i,l,!0),y=o.walking*(1-o.ads),C=Math.sin(o.landing*Math.PI)*o.landing,w=o.hp<=0?e((3-o.dead)*2,0,1):0;c.position.set(o.x,o.y+o.eye+.016*Math.sin(o.stride*2)*y-.076*C-w*1.16,o.z),c.rotation.set(o.pitch+o.kick+o.swayY+oe-w*.15,o.yaw+o.swayX,.0055*Math.cos(o.stride)*y+.049*o.skid-.011*o.lateral*(1-o.ads)+w*.57,`YXZ`),oe*=Math.exp(-16*a);let M=n.fov+4*o.rush*(1-o.ads);c.fov=2*Math.atan(Math.tan(M*Math.PI/360)/(1+(t.story?1.65:p(o)-1)*o.ads))*180/Math.PI;let ne=t.entry||0;if(ne>0){let e=ne*ne*(3-2*ne);if(t.archive)c.position.x-=4.65*e,c.position.y+=3.28*e,c.position.z+=2.63*e,c.rotation.set(-.169*e,-.318*e,-.022*e,`YXZ`),c.fov-=16*e;else if(t.story)c.position.x+=2.94*e,c.position.y+=2.47*e,c.position.z+=2.4*e,c.rotation.set(-.15*e,.205*e,-.018*e,`YXZ`),c.fov-=17*e;else if(t.tidal){let t=Math.sin(ne*Math.PI);c.position.x-=10.2*e,c.position.y+=1.98*e+.77*t*t,c.position.z-=17.4*e,c.rotation.set(o.pitch*(1-e)-.09*e,-.18*e+.012*t*t,.012*t*t,`YXZ`),c.fov+=(43-c.fov)*e}else{let n=t.yard.id===1?-1:1;c.position.x+=n*(7.4*e+Math.sin(ne*Math.PI)*1.15),c.position.y+=e*(t.yard.id===2?8.1:6.9),c.position.z+=2.7*e,c.rotation.set(-.335*e+(1-e)*o.pitch,n*(.318*e+.072*Math.sin(Math.PI*ne)),-n*.026*Math.sin(ne*Math.PI),`YXZ`),c.fov+=(47-c.fov)*e}}c.updateProjectionMatrix(),c.updateMatrixWorld(),ee.forEach((e,n)=>e.update(t.actors[n+1],s)),t.recovery&&h.update(t,ee),t.escort&&g.update(t);for(let e=0;e<j.length;e++)j[e].visible=!!t.supply[e]&&!t.supply[e].cool;T.visible=s%1<.36,E.visible=t.mode===3&&t.stage<2,t.contract&&(E.visible=!1,T.visible=!1),O.visible=t.defense,t.defense&&(k.material.color.setHex(t.owner===1?0xff381a:t.owner===2?0xffa344:6087663),A.material.color.copy(k.material.color),A.scale.setScalar(1.12+.49*Math.sin(s*(t.owner===1?11:4)))),D.visible=t.mode===3&&t.stage===2,t.mode===3&&(E.position.set(t.device.x,0,t.device.z),E.rotation.y=t.stage===0?1.1:-1.1,D.position.set(t.device.x,.074,t.device.z));let F=s+(t.shotTime||0);if(i.skyTime.value=F,m.update(t,F),d(F,t.weather,n.detail),S.update(a,t,c),b.render(t,c,a),x.frame(t,c),r.clear(),r.render(m.world,c),!t.story&&o.hp>0&&ne<.23&&!(u.high&&o.ads>.84)){for(let e of te)e&&(e.root.visible=e===f);Cs(f,o,s),f.root.position.y-=x.lower(),f.root.position.y-=o.lower*.38+.46*(ne/.23)**2,f.root.updateMatrixWorld();let e=!!o.flash&&!o.swapping&&!o.reloading;N.visible=e,re.intensity=e?.15:0,e&&(f.muzzle.getWorldPosition(N.position),re.position.copy(N.position),re.position.y+=.059,N.rotation.z=Math.random()*6.28,N.scale.setScalar((.71+Math.random()*.47)*(1-.7*o.ads))),P.copy(c.quaternion).invert(),v.light.position.copy(m.sun.position).sub(m.sun.target.position).applyQuaternion(P);let n=m.sun.position,i=!!t.yard.trace(o.x,o.eye+o.y,o.z,n.x,n.y,n.z);v.light.intensity+=((i?.36:.83)*t.weather.key-v.light.intensity)*(1-Math.exp(-14*a));let l=0,u=null;for(let e of ae){let t=e.position.distanceTo(c.position),n=e.intensity/(t*t+1)*Math.max(0,1-t/e.distance);n>l&&(l=n,u=e)}u&&(ie.color.copy(u.color),ie.position.copy(u.position).sub(c.position).applyQuaternion(P)),ie.intensity+=(Math.min(2.5,l*.76)-ie.intensity)*(1-Math.exp(-10*a)),v.camera.fov=(innerWidth<innerHeight?72:54)-5*o.ads,v.camera.updateProjectionMatrix(),r.clearDepth(),r.render(v.scene,v.camera)}}function fe(e,t,n){if(!M[e]){M[e]=xs(ne,i,e);let t=M[e].root;t.position.z=-new Dt().setFromObject(t).getCenter(pt()).z}for(let t of M)t&&(t.root.visible=t.id===e);ne.rotation.set(n,(e>=14?.2:H)+t,0,`XYZ`);let a=innerWidth<760||innerHeight>innerWidth,o=([1,.77,1.16,.37,1.04,.92,.38,.68,1.05,.86,1.29,1.17,1.31,.41][e]||.36)*(a?2.48/y.camera.aspect:Math.max(1.59,3.9/y.camera.aspect));y.camera.position.z=o,ne.position.x=a?0:.065*o*y.camera.aspect,ne.position.y=a?.041*o:0,r.clear(),r.render(y.scene,y.camera)}let pe=Fs(i);pe.camera.far=20,pe.light.position.set(-2.5,2.3,2.1),pe.light.intensity=2.65,pe.rim.position.set(2.4,2,-2.3),pe.rim.intensity=5.25;let me=new st(0xff7237,3.25);me.position.set(-2,1,-1.8),pe.scene.add(me);let he=[];function ge(e,t,n,a){let s=he[e];if(!s){let t=[0,1,0,2][e],n={id:e,hp:150,slot:0,kit:[{id:t}],primary:t,x:0,y:0,z:0,eye:1.62,yaw:0,pitch:-.51,flash:0,relaxed:!0};o(n);let r=Ns(i,!1,!1,!1,!1,e,!0),a=L(pe.scene);a.add(r.root),he[e]=s={mount:a,actor:n,rig:r}}for(let e of he)e&&(e.mount.visible=e===s);let c=pe.camera,l=innerWidth/innerHeight;c.aspect=l,c.updateProjectionMatrix();let u=l<=1,d=[2.39,5.58,e===3?1.6:1.41][n]*(u?n===1?2.4:2.15:1+Math.max(0,1.6-l)*.47),f=[1.45,.83,e===3?1.69:1.655][n];s.mount.rotation.y=Math.PI+t,s.mount.position.set(u?0:d*l*(innerWidth<1001?.111:.097),u?d*(n===1?.134:.117):0,0),s.actor.pitch=-.515+.012*Math.sin(a*1.3+e),s.rig.update(s.actor,a),c.position.set(0,f,d),r.clear(),r.render(pe.scene,c)}function _e(e,t,n){let r=pt(e,t,n).project(c);return{x:(.5+r.x/2)*innerWidth,y:(.5-r.y/2)*innerHeight,ahead:r.z>0&&r.z<1,visible:r.z>0&&r.z<1&&Math.abs(r.x)<1&&Math.abs(r.y)<1}}return se(),{resize:se,match:ce,event:le,frame:de,survey:ue,portrait:ge,preview:fe,screen:_e,canvas:t,cam:c}}export{zs as makeRenderer};