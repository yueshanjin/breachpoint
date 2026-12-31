import{$ as e,$n as t,A as n,Bn as r,C as i,Cn as a,D as o,Dn as s,E as c,En as l,F as u,Gn as d,H as f,Hn as p,I as m,In as h,J as g,Jn as _,K as v,Kn as y,L as b,M as x,Mn as S,N as C,Nn as w,O as T,On as E,Ot as ee,P as D,Pn as O,Q as k,Qn as A,R as te,Rn as ne,S as re,Sn as j,St as ie,T as M,Tn as N,U as ae,Un as P,V as oe,Vn as se,W as F,Wn as ce,X as le,Xn as ue,Y as de,Yn as fe,Z as pe,Zn as me,_ as he,_t as ge,a as I,an as _e,ar as ve,at as L,b as ye,bn as be,bt as xe,cn as Se,ct as Ce,d as we,dn as Te,dt as Ee,er as De,et as Oe,f as ke,fn as Ae,ft as je,g as Me,gt as Ne,ht as Pe,i as R,ir as Fe,it as Ie,j as Le,jn as Re,k as z,kn as ze,kt as Be,l as B,lt as V,mt as Ve,n as H,nr as He,nt as U,o as W,on as Ue,ot as We,p as Ge,pn as Ke,pt as qe,q as Je,qn as Ye,r as G,rr as Xe,rt as Ze,s as Qe,sn as $e,st as et,t as K,tr as tt,tt as nt,u as rt,un as it,ut as at,v as ot,vn as st,vt as ct,w as lt,wt as ut,x as dt,xn as ft,xt as pt,y as mt,yn as ht,yt as gt,z as _t,zn as vt}from"./geometry-B8p7BG59.js";import{A as yt,C as bt,D as xt,E as St,F as Ct,N as wt,O as Tt,P as Et,S as Dt,T as Ot,_ as kt,c as At,f as jt,g as Mt,h as Nt,i as Pt,j as Ft,k as It,l as Lt,n as Rt,p as zt,w as Bt,x as Vt,y as Ht}from"./index-ScP5OH96.js";function Ut(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Wt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},J={common:{diffuse:{value:new ot(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new p(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ot(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new ot(0xffffff)},opacity:{value:1},center:{value:new p(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},Gt={basic:{uniforms:He([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:He([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:He([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:He([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:He([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new ot(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:He([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:He([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:He([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:He([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:He([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:He([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:He([J.common,J.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:He([J.lights,J.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};Gt.physical={uniforms:He([Gt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new p(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new p},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new p},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var Kt={r:0,b:0,g:0},qt=new Ze,Jt=new U;Jt.set(-1,0,0,0,1,0,0,0,1);function Yt(e,t,n,r,i,a){let o=new ot(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ie(new we(1,1,1),new ft({name:`BackgroundCubeMaterial`,uniforms:_(Gt.backgroundCube.uniforms),vertexShader:Gt.backgroundCube.vertexShader,fragmentShader:Gt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Jt),l.material.toneMapped=mt.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ie(new gt(2,2),new ft({name:`BackgroundMaterial`,uniforms:_(Gt.background.uniforms),vertexShader:Gt.background.vertexShader,fragmentShader:Gt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mt.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Kt,De(e)),n.buffers.color.setClear(Kt.r,Kt.g,Kt.b,r,a)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:v}}function Xt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Zt(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Qt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Fe(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Fe(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Fe(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function $t(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ct,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var en=class extends y{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new re(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new we(5,5,5),i=new ft({name:`CubemapFromEquirect`,uniforms:_(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ie(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=le),new ye(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tn=256,nn=3,rn=20,an=256,on=16,sn=3,cn=new P,ln=new ot,un=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ye(1,10,null),this._boxMesh=new Ie(new we(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ln));let h=new ye(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_n(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tn,A(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?tn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dn(e,!1,!1),n=Math.log2(e)-nn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_n()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pn(),this._integrationMaterial=mn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/on);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(an*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function dn(t,n,r){return new en(t,{minFilter:pe,generateMipmaps:n,type:f,colorSpace:e,depthBuffer:r})}function fn(e,t,n){return new ft({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function pn(){return fn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${an}u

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
	`)}function mn(){return fn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:on}},`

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
	`)}function hn(){return fn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rn}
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
	`)}function gn(){return fn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function _n(){return fn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new en(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new un(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new un(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function yn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ve(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?S:Re)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function xn(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Sn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:me(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Cn(e,t,n){let r=new WeakMap,i=new ce;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let h=o.attributes.position.count*f,g=1;h>t.maxTextureSize&&(g=Math.ceil(h/t.maxTextureSize),h=t.maxTextureSize);let _=new Float32Array(h*g*4*u),v=new M(_,h,g,u);v.type=m,v.needsUpdate=!0;let y=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=h*g*4*t;for(let t=0;t<r.count;t++){let s=t*y;e===!0&&(i.fromBufferAttribute(r,t),_[d+s+0]=i.x,_[d+s+1]=i.y,_[d+s+2]=i.z,_[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),_[d+s+4]=i.x,_[d+s+5]=i.y,_[d+s+6]=i.z,_[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),_[d+s+8]=i.x,_[d+s+9]=i.y,_[d+s+10]=i.z,_[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:v,size:new p(h,g)},r.set(o,d);function b(){v.dispose(),r.delete(o),o.removeEventListener(`dispose`,b)}o.addEventListener(`dispose`,b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function wn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Tn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function En(e,t,n,r,i,a){let o=new y(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,d=new Ge;d.setAttribute(`position`,new u([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new u([0,2,0,0,2,0],2));let p=new $e({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Ie(d,p),g=new Pe(-1,1,1,-1,0,1),_=null,v=null,b=!1,x,S=null,C=[],w=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let t=o.width,n=o.height;C.length>0&&s===null&&(s=new y(t,n,{type:f,depthBuffer:!1,stencilBuffer:!1}),c=new y(t,n,{type:f,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&C.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new z(t,n),a===!0&&(l.format=T,l.type=h)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<C.length;e++){let i=C[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(b||e.toneMapping===0&&C.length===0)return!1;if(S=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(o),x=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e,t){e.toneMapping=x,b=!0;let n=o,r=s;for(let i=0;i<C.length;i++){let a=C[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,p.defines={},mt.getTransfer(_)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=Tn[v];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(S),e.render(m,g),S=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),d.dispose(),p.dispose()}}var Dn=new E,On=new z(1,1),kn=new dt(1),An=new M,jn=new lt,Mn=new re,Nn=[],Pn=[],Fn=new Float32Array(16),In=new Float32Array(9),Ln=new Float32Array(4);function Rn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Nn[i];if(a===void 0&&(a=new Float32Array(i),Nn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function zn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Bn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Vn(e,t){let n=Pn[t];n===void 0&&(n=new Int32Array(t),Pn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Hn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Un(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zn(n,t))return;e.uniform2fv(this.addr,t),Bn(n,t)}}function Wn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(zn(n,t))return;e.uniform3fv(this.addr,t),Bn(n,t)}}function Gn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zn(n,t))return;e.uniform4fv(this.addr,t),Bn(n,t)}}function Kn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Bn(n,t)}else{if(zn(n,r))return;Ln.set(r),e.uniformMatrix2fv(this.addr,!1,Ln),Bn(n,r)}}function qn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Bn(n,t)}else{if(zn(n,r))return;In.set(r),e.uniformMatrix3fv(this.addr,!1,In),Bn(n,r)}}function Jn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Bn(n,t)}else{if(zn(n,r))return;Fn.set(r),e.uniformMatrix4fv(this.addr,!1,Fn),Bn(n,r)}}function Yn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Xn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zn(n,t))return;e.uniform2iv(this.addr,t),Bn(n,t)}}function Zn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zn(n,t))return;e.uniform3iv(this.addr,t),Bn(n,t)}}function Qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zn(n,t))return;e.uniform4iv(this.addr,t),Bn(n,t)}}function $n(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zn(n,t))return;e.uniform2uiv(this.addr,t),Bn(n,t)}}function tr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zn(n,t))return;e.uniform3uiv(this.addr,t),Bn(n,t)}}function nr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zn(n,t))return;e.uniform4uiv(this.addr,t),Bn(n,t)}}function rr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ir(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?rr(On):Dn,n.setTexture2D(t||a,i)}function ar(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||jn,i)}function or(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?rr(kn):Mn,n.setTextureCube(t||a,i)}function sr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||An,i)}function cr(e){switch(e){case 5126:return Hn;case 35664:return Un;case 35665:return Wn;case 35666:return Gn;case 35674:return Kn;case 35675:return qn;case 35676:return Jn;case 5124:case 35670:return Yn;case 35667:case 35671:return Xn;case 35668:case 35672:return Zn;case 35669:case 35673:return Qn;case 5125:return $n;case 36294:return er;case 36295:return tr;case 36296:return nr;case 35678:case 36198:case 36298:case 36306:case 35682:return ir;case 35679:case 36299:case 36307:return ar;case 35680:case 36300:case 36308:case 36293:return or;case 36289:case 36303:case 36311:case 36292:return sr}}function lr(e,t){e.uniform1fv(this.addr,t)}function ur(e,t){let n=Rn(t,this.size,2);e.uniform2fv(this.addr,n)}function dr(e,t){let n=Rn(t,this.size,3);e.uniform3fv(this.addr,n)}function fr(e,t){let n=Rn(t,this.size,4);e.uniform4fv(this.addr,n)}function pr(e,t){let n=Rn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function mr(e,t){let n=Rn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hr(e,t){let n=Rn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gr(e,t){e.uniform1iv(this.addr,t)}function _r(e,t){e.uniform2iv(this.addr,t)}function vr(e,t){e.uniform3iv(this.addr,t)}function yr(e,t){e.uniform4iv(this.addr,t)}function br(e,t){e.uniform1uiv(this.addr,t)}function xr(e,t){e.uniform2uiv(this.addr,t)}function Sr(e,t){e.uniform3uiv(this.addr,t)}function Cr(e,t){e.uniform4uiv(this.addr,t)}function wr(e,t,n){let r=this.cache,i=t.length,a=Vn(n,i);zn(r,a)||(e.uniform1iv(this.addr,a),Bn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?rr(On):Dn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Tr(e,t,n){let r=this.cache,i=t.length,a=Vn(n,i);zn(r,a)||(e.uniform1iv(this.addr,a),Bn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||jn,a[e])}function Er(e,t,n){let r=this.cache,i=t.length,a=Vn(n,i);zn(r,a)||(e.uniform1iv(this.addr,a),Bn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?rr(kn):Mn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Dr(e,t,n){let r=this.cache,i=t.length,a=Vn(n,i);zn(r,a)||(e.uniform1iv(this.addr,a),Bn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||An,a[e])}function Or(e){switch(e){case 5126:return lr;case 35664:return ur;case 35665:return dr;case 35666:return fr;case 35674:return pr;case 35675:return mr;case 35676:return hr;case 5124:case 35670:return gr;case 35667:case 35671:return _r;case 35668:case 35672:return vr;case 35669:case 35673:return yr;case 5125:return br;case 36294:return xr;case 36295:return Sr;case 36296:return Cr;case 35678:case 36198:case 36298:case 36306:case 35682:return wr;case 35679:case 36299:case 36307:return Tr;case 35680:case 36300:case 36308:case 36293:return Er;case 36289:case 36303:case 36311:case 36292:return Dr}}var kr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cr(t.type)}},Ar=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Or(t.type)}},jr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Mr=/(\w+)(\])?(\[|\.)?/g;function Nr(e,t){e.seq.push(t),e.map[t.id]=t}function Pr(e,t,n){let r=e.name,i=r.length;for(Mr.lastIndex=0;;){let a=Mr.exec(r),o=Mr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Nr(n,l===void 0?new kr(s,e,t):new Ar(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new jr(s),Nr(n,e)),n=e}}}var Fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Pr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ir(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Lr=37297,Rr=0;function zr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Br=new U;function Vr(e){mt._getMatrix(Br,mt.workingColorSpace,e);let t=`mat3( ${Br.elements.map(e=>e.toFixed(4))} )`;switch(mt.getTransfer(e)){case Oe:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return Fe(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Hr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+zr(e.getShaderSource(t),r)}return i}function Ur(e,t){let n=Vr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Wr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Gr(e,t){let n=Wr[t];return n===void 0?(Fe(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Kr=new P;function qr(){return mt.getLuminanceCoefficients(Kr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Kr.x.toFixed(4)}, ${Kr.y.toFixed(4)}, ${Kr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Jr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Zr).join(`
`)}function Yr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Xr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Zr(e){return e!==``}function Qr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $r(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ei=/^[ \t]*#include +<([\w\d./]+)>/gm;function ti(e){return e.replace(ei,ni)}function ni(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ti(n)}var ri=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ii(e){return e.replace(ri,ai)}function ai(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function oi(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var si={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ci(e){return si[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var li={302:`ENVMAP_MODE_REFRACTION`};function ui(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:li[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var di={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:di[e.combine]||`ENVMAP_BLENDING_NONE`}function pi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ci(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ui(n),d=fi(n),f=Jr(n),p=Yr(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Zr).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Zr).join(`
`),g.length>0&&(g+=`
`)):(h=[oi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Zr).join(`
`),g=[oi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:Gr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,Ur(`linearToOutputTexel`,n.outputColorSpace),qr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Zr).join(`
`)),o=ti(o),o=Qr(o,n),o=$r(o,n),s=ti(s),s=Qr(s,n),s=$r(s,n),o=ii(o),s=ii(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Ir(i,i.VERTEX_SHADER,v),x=Ir(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Hr(i,b,`vertex`),n=Hr(i,x,`fragment`);me(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Fe(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Fr(i,m),w=Xr(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Lr)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Rr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var mi=0,hi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gi(e),t.set(e,n)),n}},gi=class{constructor(e){this.id=mi++,this.code=e,this.usedTimes=0}};function _i(e){return e===1030||e===37490||e===36285}function vi(e,t,n,r,i,a){let o=new Je,s=new hi,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&Fe(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,ee,D,O;if(x){let e=Gt[x];E=e.vertexShader,ee=e.fragmentShader}else{E=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),D=e.id,O=t.id}let k=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,ne=m.isBatchedMesh===!0,re=!!i.map,j=!!i.matcap,ie=!!b,M=ie&&b.isPMREMTexture===!0,N=!!i.aoMap,ae=!!i.lightMap,P=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,F=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,I=i.transmission>0,_e=ue&&!!i.anisotropyMap,ve=de&&!!i.clearcoatMap,L=de&&!!i.clearcoatNormalMap,ye=de&&!!i.clearcoatRoughnessMap,be=fe&&!!i.diffuseRoughnessMap,xe=he&&!!i.iridescenceMap,Se=he&&!!i.iridescenceThicknessMap,Ce=ge&&!!i.sheenColorMap,we=ge&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,Oe=I&&!!i.transmissionMap,ke=I&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,Me=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,R=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(R=e.toneMapping);let Ie=M?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:ee,defines:i.defines,customVertexShaderID:D,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ne,batchingColor:ne&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:j,envMap:ie,envMapMode:ie&&b.mapping,envMapPMREM:M,envMapMaxLod:M?Ie.length-1:null,envMapSize:M?Ie[0].width:null,aoMap:N,lightMap:ae,bumpMap:P,normalMap:oe,displacementMap:se,emissiveMap:F,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&_i(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:_e,clearcoat:de,clearcoatMap:ve,clearcoatNormalMap:L,clearcoatRoughnessMap:ye,diffuseRoughness:fe,diffuseRoughnessMap:be,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:ge,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:I,transmissionMap:Oe,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:Me,alphaHash:Ne,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:N&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:P&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:F&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:L&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:De&&p(i.specularIntensityMap.channel),transmissionMapUv:Oe&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:je&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(re||je),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&mt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:F&&i.emissiveMap.isVideoTexture===!0&&mt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Gt[t];n=w.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new pi(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function yi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function bi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Si(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||bi),r.length>1&&r.sort(t||xi),i.length>1&&i.sort(t||xi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ci(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Si,e.set(t,[i])):n>=r.length?(i=new Si,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function wi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new P,color:new ot};break;case`SpotLight`:n={position:new P,direction:new P,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new P,color:new ot,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new P,skyColor:new ot,groundColor:new ot};break;case`RectAreaLight`:n={color:new ot,position:new P,halfWidth:new P,halfHeight:new P}}return e[t.id]=n,n}}}function Ti(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new p};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new p,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ei=0;function Di(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Oi(e){let t=new wi,n=Ti(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new P);let i=new P,a=new Ze,o=new Ze;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Di);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ei++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ki(e){let t=new Oi(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ai(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ki(e),t.set(n,[a])):r>=i.length?(a=new ki(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ji=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mi=`uniform sampler2D shadow_pass;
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
}`,Ni=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Pi=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Fi=new Ze,Ii=new P,Li=new P;function Ri(e,t,n){let r=new te,i=new p,a=new p,s=new ce,c=new We,l=new et,u={},d=n.maxTextureSize,h={0:1,1:0,2:2},g=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new p},radius:{value:4}},vertexShader:ji,fragmentShader:Mi}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let v=new Ge;v.setAttribute(`position`,new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ie(v,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(Fe(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.state;h.setBlending(0),h.buffers.depth.getReversed()===!0?h.buffers.color.setClear(0,0,0,0):h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let g=S!==this.type;g&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],p=u.shadow;if(p===void 0){Fe(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let _=p.getFrameExtents();i.multiply(_),a.copy(p.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/_.x),i.x=a.x*_.x,p.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/_.y),i.y=a.y*_.y,p.mapSize.y=a.y));let v=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=v,p.map===null||g===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(u.isPointLight){Fe(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new y(i.x,i.y,{format:_e,type:f,minFilter:le,magFilter:le,generateMipmaps:!1}),p.map.texture.name=u.name+`.shadowMap`,p.map.depthTexture=new z(i.x,i.y,m),p.map.depthTexture.name=u.name+`.shadowMapDepth`,p.map.depthTexture.format=o,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=Ee,p.map.depthTexture.magFilter=Ee}else u.isPointLight?(p.map=new en(i.x),p.map.depthTexture=new dt(i.x,ne)):(p.map=new y(i.x,i.y),p.map.depthTexture=new z(i.x,i.y,ne)),p.map.depthTexture.name=u.name+`.shadowMap`,p.map.depthTexture.format=o,this.type===1?(p.map.depthTexture.compareFunction=v?518:515,p.map.depthTexture.minFilter=le,p.map.depthTexture.magFilter=le):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=Ee,p.map.depthTexture.magFilter=Ee);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let b=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();u.isPointLight!==!0&&p.updateMatrices(u,c);let x=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<b;t++){let i=p.getCamera(t);if(u.isPointLight){let e=p.camera,n=p.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ii.setFromMatrixPosition(u.matrixWorld),e.position.copy(Ii),Li.copy(e.position),Li.add(Ni[t]),e.up.copy(Pi[t]),e.lookAt(Li),e.updateMatrixWorld(),n.makeTranslation(-Ii.x,-Ii.y,-Ii.z),Fi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Fi,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),h.viewport(s)}r=p.getFrustum(t),T(n,c,i,u,x,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(l,u,p)};function C(n,r){let a=t.update(b);g.defines.VSM_SAMPLES!==n.blurSamples&&(g.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new y(i.x,i.y,{format:_e,type:f}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),g.uniforms.shadow_pass.value=n.map.depthTexture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,g,b,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?h[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function zi(e,t){function n(){let t=!1,n=new ce,r=null,i=new ce(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ae[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new ot(0,0,0),T=0,E=!1,ee=null,D=null,O=null,k=null,A=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,re=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),ne=re>=2):(re=parseFloat(/^WebGL (\d)/.exec(j)[1]),ne=re>=1);let ie=null,M={},N=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),P=new ce().fromArray(N),oe=new ce().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let F={};F[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),F[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),F[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),ve(!1),L(1),le(e.CULL_FACE),I(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function I(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:me(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:me(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:me(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:me(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?I(0):I(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function L(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function ye(t){t!==O&&(ne&&e.lineWidth(t),O=t)}function be(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(k=n,A=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function xe(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+te-1),ie!==t&&(e.activeTexture(t),ie=t)}function Ce(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+te-1:ie);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||F[t]),i.type=t,i.texture=n)}function we(){let t=M[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function R(){try{e.texImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))}function Re(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function z(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,M={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new ot(0,0,0),T=0,E=!1,ee=null,D=null,O=null,k=null,A=null,P.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:I,setMaterial:_e,setFlipSided:ve,setCullFace:L,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Pe,texImage3D:R,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:z,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:je,scissor:Le,viewport:Re,reset:Be}}function Bi(e,n,r,i,a,o,s){let c=n.has(`WEBGL_multisampled_render_to_texture`)?n.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new p,d=new WeakMap,f=new Set,m,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):ue(`canvas`)}function b(e,t,n){let r=1,i=Ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=y(n,a));let o=t?y(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Fe(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Fe(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(t,r,i,a,o,s=!1){if(t!==null){if(e[t]!==void 0)return e[t];Fe(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let c;a&&(c=n.get(`EXT_texture_norm16`),c||Fe(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Oe:mt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&n.get(`EXT_color_buffer_float`),l}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Fe(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=new WeakRef(e);i.get(e).__ref=t,g.add(t),_.register(e,t,t)}function O(e){let t=i.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function A(e){ne(e.target)}function te(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,A),O(e),j(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function re(e){e.removeEventListener(`dispose`,te),O(e),M(e)}function j(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=h.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ie(e),Object.keys(r).length===0&&h.delete(n)}i.remove(e)}function ie(t){let n=i.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,a=h.get(r);delete a[n.__cacheKey],s.memory.textures--}function M(t){let n=i.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ne(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=i.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),i.remove(a[t])}i.remove(t)}let N=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function P(t,n){let a=i.get(t);if(t.isVideoTexture&&De(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Fe(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Fe(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,n);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+n)}function oe(t,n){let a=i.get(t);t.version>0&&a.__version!==t.version?ve(a,t,n):r.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+n)}let se={[Te]:e.REPEAT,[he]:e.CLAMP_TO_EDGE,[at]:e.MIRRORED_REPEAT},F={[Ee]:e.NEAREST,[qe]:e.NEAREST_MIPMAP_NEAREST,[je]:e.NEAREST_MIPMAP_LINEAR,[le]:e.LINEAR,[k]:e.LINEAR_MIPMAP_NEAREST,[pe]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(t,r){if(r.type===1015&&n.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&Fe(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,se[r.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,se[r.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,se[r.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,F[r.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,F[r.minFilter]),r.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ce[r.compareFunction])),n.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&n.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){let o=n.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,a.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),D(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=ae(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function I(t,n,i,a){let o=t.updateRanges;if(o.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=ge(r.start,n.width,4),c=ge(t.start,n.width,4);r.start<=i+1&&a===c&&ge(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(e.UNPACK_ROW_LENGTH),l=r.getParameter(e.UNPACK_SKIP_PIXELS),u=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(e.UNPACK_SKIP_PIXELS,u),r.pixelStorei(e.UNPACK_SKIP_ROWS,d),r.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}t.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,c),r.pixelStorei(e.UNPACK_SKIP_PIXELS,l),r.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(n,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=fe(n,s),d=s.source;r.bindTexture(l,n.__webglTexture,e.TEXTURE0+c);let p=i.get(d);if(d.version!==p.__version||u===!0){if(r.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=mt.getPrimaries(mt.workingColorSpace),n=s.colorSpace===``?null:mt.getPrimaries(s.colorSpace),i=s.colorSpace===``||t===n?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}r.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let n=b(s.image,!1,a.maxTextureSize);n=ke(s,n);let i=o.convert(s.format,s.colorSpace),m=o.convert(s.type),h=w(s.internalFormat,i,m,s.normalized,s.colorSpace,s.isVideoTexture);de(l,s);let g,_=s.mipmaps,v=s.isVideoTexture!==!0,y=p.__version===void 0||u===!0,C=d.dataReady,D=ee(s,n);if(s.isDepthTexture)h=E(s.format===T,s.type),y&&(v?r.texStorage2D(e.TEXTURE_2D,1,h,n.width,n.height):r.texImage2D(e.TEXTURE_2D,0,h,n.width,n.height,0,i,m,null));else if(s.isDataTexture){if(_.length>0){v&&y&&r.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,n=_.length;t<n;t++)g=_[t],v?C&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,m,g.data):r.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,i,m,g.data);s.generateMipmaps=!1}else v?(y&&r.texStorage2D(e.TEXTURE_2D,D,h,n.width,n.height),C&&I(s,n,i,m)):r.texImage2D(e.TEXTURE_2D,0,h,n.width,n.height,0,i,m,n.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){v&&y&&r.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,n.depth);for(let a=0,o=_.length;a<o;a++)if(g=_[a],s.format!==1023){if(i!==null){if(v){if(C){if(s.layerUpdates.size>0){let n=t(g.width,g.height,s.format,s.type);for(let t of s.layerUpdates){let o=g.data.subarray(t*n/g.data.BYTES_PER_ELEMENT,(t+1)*n/g.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,t,g.width,g.height,1,i,o)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,n.depth,i,g.data)}}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,n.depth,0,g.data,0,0)}else Fe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?C&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,n.depth,i,m,g.data):r.texImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,n.depth,0,i,m,g.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{v&&y&&r.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,n=_.length;t<n;t++)g=_[t],s.format===1023?v?C&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,m,g.data):r.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,i,m,g.data):i===null?Fe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?C&&r.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,g.data):r.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(s.isDataArrayTexture){if(v){if(y&&r.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,n.width,n.height,n.depth),C){if(s.layerUpdates.size>0){let a=t(n.width,n.height,s.format,s.type);for(let t of s.layerUpdates){let o=n.data.subarray(t*a/n.data.BYTES_PER_ELEMENT,(t+1)*a/n.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,t,n.width,n.height,1,i,m,o)}s.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,n.width,n.height,n.depth,i,m,n.data)}}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,h,n.width,n.height,n.depth,0,i,m,n.data)}else if(s.isData3DTexture)v?(y&&r.texStorage3D(e.TEXTURE_3D,D,h,n.width,n.height,n.depth),C&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,n.width,n.height,n.depth,i,m,n.data)):r.texImage3D(e.TEXTURE_3D,0,h,n.width,n.height,n.depth,0,i,m,n.data);else if(s.isFramebufferTexture){if(y){if(v)r.texStorage2D(e.TEXTURE_2D,D,h,n.width,n.height);else{let t=n.width,a=n.height;for(let n=0;n<D;n++)r.texImage2D(e.TEXTURE_2D,n,h,t,a,0,i,m,null),t>>=1,a>>=1}}}else if(s.isHTMLTexture){if(`texElementImage2D`in e){let t=e.canvas;if(t.hasAttribute(`layoutsubtree`)||t.setAttribute(`layoutsubtree`,`true`),n.parentNode!==t){t.appendChild(n),f.add(s),t.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},t.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,n);else{let t=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,t,r,i,n)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Ae(_[0]);r.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,n=_.length;t<n;t++)g=_[t],v?C&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,i,m,g):r.texImage2D(e.TEXTURE_2D,t,h,i,m,g);s.generateMipmaps=!1}else if(v){if(y){let t=Ae(n);r.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}C&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,i,m,n)}else r.texImage2D(e.TEXTURE_2D,0,h,i,m,n);x(s)&&s.mipmapsAutoUpdate===!0&&S(l),p.__version=d.version,s.onUpdate&&s.onUpdate(s)}n.__version=s.version}function ve(t,n,s){if(n.image.length!==6)return;let c=fe(t,n),l=n.source;r.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=i.get(l);if(l.version!==u.__version||c===!0){r.activeTexture(e.TEXTURE0+s);let t=mt.getPrimaries(mt.workingColorSpace),i=n.colorSpace===``?null:mt.getPrimaries(n.colorSpace),d=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(n.image[e],!0,a.maxCubemapSize):m[e]=p?n.image[e].image:n.image[e],m[e]=ke(n,m[e]);let h=m[0],g=o.convert(n.format,n.colorSpace),_=o.convert(n.type),v=w(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,C=u.__version===void 0||c===!0,D=l.dataReady,O=ee(n,h);de(e.TEXTURE_CUBE_MAP,n);let k;if(n.isDepthTexture){if(v=E(n.format===T,n.type),C){if(y)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&C&&r.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let i=0;i<k.length;i++){let a=k[i];n.format===1023?y?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?Fe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?D&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(k=n.mipmaps,y&&C){k.length>0&&O++;let t=Ae(m[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let n=0;n<k.length;n++){let i=k[n].image[t].image;y?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,i.width,i.height,g,_,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,i.width,i.height,0,g,_,i.data)}}else{y?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let n=0;n<k.length;n++){let i=k[n];y?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,i.image[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,i.image[t])}}}x(n)&&n.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),u.__version=l.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function L(t,n,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=w(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(n),h=i.get(a);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>u),i=Math.max(1,n.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?r.texImage3D(l,u,p,t,i,n.depth,0,d,f,null):r.texImage2D(l,u,p,t,i,0,d,f,null)}r.bindFramebuffer(e.FRAMEBUFFER,t),we(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,Ce(n)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),r.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=w(a.internalFormat,s,l,a.normalized,a.colorSpace);we(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,n,a){let o=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=i.get(n.depthTexture);s.__renderTarget=n;let l=o?n.depthTexture.image[0]:n.depthTexture.image;s.__webglTexture&&l.width===n.width&&l.height===n.height||(l.width=n.width,l.height=n.height,n.depthTexture.needsUpdate=!0),o?oe(n.depthTexture,0):P(n.depthTexture,0);let u=s.__webglTexture,d=Ce(n),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)we(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(n.depthTexture.format===1027)we(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let n=i.get(t),a=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(n.__webglFramebuffer[0],t,0):be(n.__webglFramebuffer,t,0)}else if(a){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=e.createRenderbuffer(),ye(n.__webglDepthbuffer[i],t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ye(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}r.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(a.maxSamples,e.samples)}function we(e){let t=i.get(e);return e.samples>0&&n.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function De(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function ke(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Fe(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):me(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=N;return e>=a.maxTextures&&Fe(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=P,this.setTexture2DArray=function(t,n){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,n):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),r.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,n):r.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=oe,this.rebindTextures=function(t,n,r){let a=i.get(t);n!==void 0&&L(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&xe(t)},this.setupRenderTarget=function(t){let n=t.texture,a=i.get(t),c=i.get(n);t.addEventListener(`dispose`,te),D(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=n.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let r=0;r<n.mipmaps.length;r++)a.__webglFramebuffer[t][r]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=i.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&we(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=w(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(a.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){r.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)L(a.__webglFramebuffer[r][i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else L(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);x(n)?S(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=i.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(c,s.__webglTexture),de(c,o),L(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,c,0),x(o)&&S(c)}r.unbindTexture()}else{let i=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(i=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(i,c.__webglTexture),de(i,n),n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)L(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,i,r);else L(a.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,i,0);x(n)?S(i):n.mipmaps.length>0&&e.texParameteri(i,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,a=t.length;n<a;n++){let a=t[n];if(x(a)&&a.mipmapsAutoUpdate===!0){let t=C(e),n=i.get(a).__webglTexture;r.bindTexture(t,n),S(t),r.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let n=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=i.get(t),d=n.length>1;if(d)for(let t=0;t<n.length;t++)r.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let r=0;r<n.length;r++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[r]);let t=i.get(n[r]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+r),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<n.length;t++){r.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=i.get(n[t]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=L,this.useMultisampledRTT=we,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}g.clear(),f.clear()}}function Vi(e,t){function n(n,r=``){let i,a=mt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Hi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ui=`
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

}`,Wi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new C(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ft({vertexShader:Hi,fragmentShader:Ui,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ie(new gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gi=class extends x{constructor(e,t){super();let n=this,r=null,i=1,a=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,m=null,g=null,_=typeof XRWebGLBinding<`u`,v=new Wi,b={},x=t.getContextAttributes(),S=null,w=null,E=[],D=[],k=new p,A=null,te=null,re=new ge;re.viewport=new ce;let j=new ge;j.viewport=new ce;let ie=[re,j],M=new B,N=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new Ye,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new Ye,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new Ye,E[e]=t),t.getHandSpace()};function P(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}N=null,ae=null,v.reset();for(let e in b)delete b[e];if(e.setRenderTarget(S),m=null,f=null,d=null,r=null,w=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(k.width,k.height,!1),te!==null){let e=te.camera;e.fov=te.fov,e.zoom=te.zoom,e.updateProjectionMatrix(),te=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Fe(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&Fe(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?m:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(S=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(k),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,s=null;x.depth&&(s=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=x.stencil?T:o,a=x.stencil?h:ne);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(c),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new y(f.textureWidth,f.textureHeight,{format:ee,type:O,depthTexture:new z(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new y(m.framebufferWidth,m.framebufferHeight,{format:ee,type:O,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(s),fe.setContext(r),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),M.near=j.near=re.near=t,M.far=j.far=re.far=n,(N!==M.near||ae!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,ae=M.far),M.layers.mask=e.layers.mask|6,re.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;F(M,i);for(let e=0;e<a.length;e++)F(a[e],i);M.projectionMatrix.copy(re.projectionMatrix),M.projectionMatrixInverse.copy(re.projectionMatrixInverse),te===null&&e.isPerspectiveCamera&&(te={camera:e,fov:e.fov,zoom:e.zoom}),le(e,M,i)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ut*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||m!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)},this.getCameraTexture=function(e){return b[e]};let ue=null;function de(t,i){if(u=i.getViewerPose(l||a),g=i,u!==null){let t=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(w,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(w))}let o=ie[n];o===void 0&&(o=new ge,o.layers.enable(n),o.viewport=new ce,ie[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&_){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&_){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=b[n];e||(e=new C,b[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),g=null}let fe=new Ut;fe.setAnimationLoop(de),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},Ki=new Ze,qi=new U;qi.set(-1,0,0,0,1,0,0,0,1);function Ji(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,De(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ki.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(qi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Yi(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Fe(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Fe(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Xi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function Qi(){return Zi===null&&(Zi=new c(Xi,16,16,_e,f),Zi.name=`DFG_LUT`,Zi.minFilter=le,Zi.magFilter=le,Zi.wrapS=he,Zi.wrapT=he,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var $i=class{constructor(e={}){let{canvas:t=fe(),context:n=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:g=O}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=o;let v=g,b=new Set([Be,Ue,it]),x=new Set([O,ne,se,h,vt,r]),S=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},T=null,E=null,ee=[],D=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,re=!1,j=null,ie=null,M=null,N=null;this._outputColorSpace=st;let ae=0,oe=0,F=null,le=-1,ue=null,de=new ce,he=new ce,ge=null,I=new ot(0),_e=0,ve=t.width,L=t.height,ye=1,be=null,xe=null,Se=new ce(0,0,ve,L),Ce=new ce(0,0,ve,L),we=!1,Te=new te,Ee=new _t,De=!1,Oe=!1,ke=new Ze,Ae=new P,je=new ce,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return F===null?ye:1}let R=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,z,ze,B,V,Ve,H,He,U,W,We,Ge,Ke,qe,Je,Ye,G,Qe,$e,et,K,nt;try{let e={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),R===null){let t=`webgl2`;if(R=Ie(t,e),R===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),me(`WebGLRenderer: `+e.message),e}function rt(){Le=new yn(R),Le.init(),et=new Vi(R,Le),Re=new Qt(R,Le,e,et),z=new zi(R,Le),Re.reversedDepthBuffer&&m&&z.buffers.depth.setReversed(!0),ie=R.createFramebuffer(),M=R.createFramebuffer(),N=R.createFramebuffer(),ze=new Sn(R),B=new yi,V=new Bi(R,Le,z,B,Re,et,ze),Ve=new vn(A),H=new Wt(R),K=new Xt(R,H),He=new bn(R,H,ze,K),U=new wn(R,He,H,K,ze),G=new Cn(R,Re,V),qe=new $t(B),W=new vi(A,Ve,Le,Re,K,qe),We=new Ji(A,B),Ge=new Ci,Ke=new Ai(Le),Ye=new Yt(A,Ve,z,U,_,c),Je=new Ri(A,U,Re),nt=new Yi(R,ze,Re,z),Qe=new Zt(R,Le,ze),$e=new xn(R,Le,ze),ze.programs=W.programs,A.capabilities=Re,A.extensions=Le,A.properties=B,A.renderLists=Ge,A.shadowMap=Je,A.state=z,A.info=ze}v!==1009&&(k=new En(v,t.width,t.height,s,i,a));let at=new Gi(A,R);this.xr=at,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(ve,L,!1))},this.getSize=function(e){return e.set(ve,L)},this.setSize=function(e,n,r=!0){at.isPresenting?Fe(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,L=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*ye,L*ye).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,L=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)me(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Fe(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.viewport(de.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),z.scissor(he.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){z.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=b.has(t)}if(e){let e=F.texture.type,t=x.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,R.clearBufferuiv(R.COLOR,0,S)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,R.clearBufferiv(R.COLOR,0,C))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),Ye.dispose(),Ge.dispose(),Ke.dispose(),V.dispose(),B.dispose(),Ve.dispose(),U.dispose(),He.dispose(),K.dispose(),nt.dispose(),W.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,bt),at.removeEventListener(`sessionend`,xt),St.stop()};function ct(e){e.preventDefault(),tt(`WebGLRenderer: Context Lost.`),re=!0}function lt(){tt(`WebGLRenderer: Context Restored.`),re=!1;let e=ze.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;rt(),ze.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function ut(e){me(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),ft(t)}function ft(e){pt(e),B.remove(e)}function pt(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){W.releaseProgram(e)}),e.isShaderMaterial&&W.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Nt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;K.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=H.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?H.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),De===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,kt(e,t,r),e.side=0,e.needsUpdate=!0,kt(e,t,r),e.side=2):kt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),E=Ke.get(n),E.init(t),D.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),j!==null&&j.updateLights(E.state.lightsArray),Oe=this.localClippingEnabled,De=qe.init(this.clippingPlanes,Oe),De===!0&&qe.setGlobalState(this.clippingPlanes,t),j!==null&&Je.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),E=D.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function yt(e){gt&&gt(e)}function bt(){St.stop()}function xt(){St.start()}let St=new Ut;St.setAnimationLoop(yt),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){gt=e,at.setAnimationLoop(e),e===null?St.stop():St.start()},at.addEventListener(`sessionstart`,bt),at.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){me(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;j!==null&&j.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=k!==null&&(F===null||n)&&k.begin(A,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,F),E=Ke.get(e,D.length),E.init(t),E.state.textureUnits=V.getTextureUnits(),D.push(E),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,d,t.reversedDepth),Oe=this.localClippingEnabled,De=qe.init(this.clippingPlanes,Oe),T=Ge.get(e,ee.length),T.init(),ee.push(T),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&Ct(e,t,-1/0,A.sortObjects)}Ct(e,t,0,A.sortObjects),T.finish(),j!==null&&j.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(be,xe),Ne=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ne&&Ye.addToRenderList(T,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&qe.beginShadows();let i=E.state.shadowsArray;if(Je.render(i,e,t),De===!0&&qe.endShadows(),(r&&k.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tt(n,r,e,i[t]);Ne&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wt(T,e,n,n.viewport)}}else r.length>0&&Tt(n,r,e,t),Ne&&Ye.render(e),wt(T,e,t)}F!==null&&oe===0&&(V.updateMultisampleRenderTarget(F),V.updateRenderTargetMipmap(F)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),K.resetDefaultState(),le=-1,ue=null,D.pop(),D.length>0?(E=D[D.length-1],V.setTextureUnits(E.state.textureUnits),De===!0&&qe.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,ee.pop(),T=ee.length>0?ee[ee.length-1]:null,j!==null&&j.renderEnd()};function Ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=U.update(e),a=e.material;a.visible&&T.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=U.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&T.push(e,i,c,n,je.z,s,t)}}else a.visible&&T.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ct(i[e],t,n,r)}function wt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),De===!0&&qe.setGlobalState(A.clippingPlanes,n),r&&z.viewport(de.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new y(1,1,{generateMipmaps:!0,type:e?f:O,minFilter:pe,samples:Math.max(4,Re.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let i=E.state.transmissionRenderTarget[r.id],o=r.viewport||de;i.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(i),A.getClearColor(I),_e=A.getClearAlpha(),_e<1&&A.setClearColor(0xffffff,.5),A.clear(),Ne&&Ye.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),De===!0&&qe.setGlobalState(A.clippingPlanes,r),Et(e,n,r),V.updateMultisampleRenderTarget(i),V.updateRenderTargetMipmap(i),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Dt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(i),V.updateRenderTargetMipmap(i))}A.setRenderTarget(s,c,l),A.setClearColor(I,_e),d!==void 0&&(r.viewport=d),A.toneMapping=u}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Dt(o,t,n,s,l,c)}}function Dt(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function Ot(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function kt(e,t,n){t.isScene!==!0&&(t=Me);let r=B.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=W.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=W.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Mt(e,s),d}else s.uniforms=W.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,A),d=W.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),Mt(e,s),r.needsLights=Ft(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ot(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function At(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=kt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function jt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Fr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Mt(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Nt(e,t,n,r,i){t.isScene!==!0&&(t=Me),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:mt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),y=E.state.lights;if(De===!0&&(Oe===!0||e!==ue)){let t=e===ue&&r.id===le;qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ot(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?At(r,t,i,s,h):kt(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,S,v));let C=!1,T=!1,ee=!1,D=S.getUniforms(),O=v.uniforms;if(z.useProgram(S.program)&&(C=!0,T=!0,ee=!0),r.id!==le&&(le=r.id,T=!0),C||ue!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(R,`projectionMatrix`,e.projectionMatrix),D.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(R,Ae.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&D.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,T=!0,ee=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(R,`sunShadowMap`,y.state.sunShadowMap,V),y.state.directionalShadowMap.length>0&&D.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,V),y.state.spotShadowMap.length>0&&D.setValue(R,`spotShadowMap`,y.state.spotShadowMap,V),y.state.pointShadowMap.length>0&&D.setValue(R,`pointShadowMap`,y.state.pointShadowMap,V)),i.isSkinnedMesh){D.setOptional(R,i,`bindMatrix`),D.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(D.setOptional(R,i,`batchingTexture`),D.setValue(R,`batchingTexture`,i._matricesTexture,V),D.setOptional(R,i,`batchingIdTexture`),D.setValue(R,`batchingIdTexture`,i._indirectTexture,V),D.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&G.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Qi()),T){if(D.setValue(R,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&Pt(O,ee),a&&r.fog===!0&&We.refreshFogUniforms(O,a),We.refreshMaterialUniforms(O,r,ye,L,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=w,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Fr.upload(R,jt(v),O,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Fr.upload(R,jt(v),O,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(R,`center`,i.center),D.setValue(R,`modelViewMatrix`,i.modelViewMatrix),D.setValue(R,`normalMatrix`,i.normalMatrix),D.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,S),nt.bind(n,S)}}return S}function Pt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ft(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,z.viewport(de),z.scissor(he),z.setScissorTest(ge),le=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else de.copy(Se).multiplyScalar(ye).floor(),he.copy(Ce).multiplyScalar(ye).floor(),ge=we;if(n!==0&&(r=ie),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(de),z.scissor(he),z.setScissorTest(ge),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}le=-1};function It(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=It(o);if(u.__formatReadable===!1){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=F===null?null:B.get(F).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=It(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=F===null?null:B.get(F).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Xe(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,M),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,N);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ae=0,oe=0,F=null,z.reset(),K.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return d}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}},ea=.026,ta=Array.from({length:8},(e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function na(){let e=new Map,t=e=>Math.floor(e/2),n=new P,r=new P,i=new P,a=new P,o=new Se,s=new P,c=new P,l=null,u=new P,d=new P,f=new P(0,1,0),p=new P(1,0,0);function m(n,r,i){if([`ink`,`shade`,`aura`,`stripe`,`light`,`tread`,`water`,`glass`].includes(n))return;let a=r.attributes.position.array,o=0;for(let r of i){let i=o+r.attributes.position.array.length,s=1/0,c=-1/0,l=1/0,u=-1/0,d=1/0,f=-1/0;for(let e=o;e<i;e+=3)s=Math.min(s,a[e]),c=Math.max(c,a[e]),l=Math.min(l,a[e+1]),u=Math.max(u,a[e+1]),d=Math.min(d,a[e+2]),f=Math.max(f,a[e+2]);if(l<=16&&u>=-.15&&s<47&&c>-47&&d<38&&f>-73&&(c-s>=.02||u-l>=.02)){let r={id:n,xyz:a,start:o,end:i,x0:s,x1:c,y0:l,y1:u,z0:d,z1:f};for(let n=t(Math.max(s-.14,-47));n<=t(Math.min(c+.14,47));n++)for(let i=t(Math.max(d-.14,-73));i<=t(Math.min(f+.14,38));i++){let t=n*256+i;e.has(t)||e.set(t,[]),e.get(t).push(r)}}o=i}}function h(e,t,u,d,f,p){o.origin.set(t,u,d).addScaledVector(f,p),o.direction.copy(f).negate();let m=p*p*4,h=!1;for(let f of e){if(p<.01&&f!==l||t<f.x0-p||t>f.x1+p||u<f.y0-p||u>f.y1+p||d<f.z0-p||d>f.z1+p)continue;let{xyz:e,end:g}=f;for(let t=f.start;t<g;t+=9){if(n.fromArray(e,t),r.fromArray(e,t+3),i.fromArray(e,t+6),!o.intersectTriangle(n,r,i,!0,a))continue;let u=a.distanceToSquared(o.origin);if(!(u>=m)){if(p<.01)return!0;h=!0,l=f,m=u,c.copy(a),s.crossVectors(r.sub(n),i.sub(n)).normalize()}}}return h}function g(n){let{x:r,y:i,z:a,nx:o,ny:m,nz:g}=n,_=e.get(t(r)*256+t(a));if(!_||!Number.isFinite(o+m+g)||i<-.1)return null;let v=u.set(o,m,g);if(Math.abs(v.lengthSq()-1)>.01||!h(_,r,i,a,v,.115))return null;u.crossVectors(s,Math.abs(s.y)>.9?p:f).normalize().multiplyScalar(ea*1.1),d.crossVectors(s,u);for(let[e,t]of ta)if(!h(_,c.x+e*u.x+t*d.x,c.y+e*u.y+t*d.y,c.z+e*u.z+t*d.z,s,.0016))return null;return{point:c,normal:s,material:l.id}}return{record:m,locate:g}}function ra(){return R(512,256,e=>{let t=9451,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296;function r(t,r,i,a=29){e.beginPath();for(let i=0;i<a;i++){let o=2*Math.PI*i/a,s=t*(1+r*(n()-.5));e.lineTo(Math.cos(o)*s,Math.sin(o)*s)}e.closePath(),e.fillStyle=i,e.fill()}for(let t=0;t<2;t++)for(let i=0;i<4;i++){e.save(),e.translate(64+i*128,64+t*128),e.beginPath(),e.arc(0,0,61,0,Math.PI*2),e.clip();let a=i===0,o=i===1,s=i===3,c=[`#efc693`,`#d9dbd6`,`#c4bca9`,`#daedff`][i],l=[`#482615`,`#323335`,`#5f574e`,`#788f9f`][i],u=e.createRadialGradient(0,0,4,0,0,58);u.addColorStop(0,`#17100cdd`),u.addColorStop(.53,`#1c140f75`),u.addColorStop(1,`#160f0600`),e.fillStyle=u,e.fillRect(-64,-64,128,128);for(let t=0;t<34;t++){e.save(),e.rotate(a?t%2*Math.PI+(n()-.5)*.69:n()*Math.PI*2);let r=18+n()*40;e.fillStyle=t%3?c:l,e.globalAlpha=n()*.67+.28,e.beginPath();let i=n()*25-12;e.moveTo(6,i),e.lineTo(r,i+n()*6-3),e.lineTo(11,i+n()*(a?6:2.7)),e.fill(),e.restore()}a&&e.scale(1.38,.9),r(o?25:33,o?.26:.64,l),e.translate(0,2.5),r(o?23:28,o?.2:.52,c),r(o?19:23,.32,l),e.translate(0,-4),r(16,.29,s?`#586c80`:`#15120f`),r(12,.13,s?`#394e65`:`#06070a`),e.restore()}})}function ia(e,t){return e===`timber`?0:e===`steel`||e===`iron`?1:t&&e===`road`?3:2}function aa(e,t=ra()){let n=new Ge,r=(e,t)=>{let r=new ke(new Float32Array(288*t),t);return r.setUsage(Le),n.setAttribute(e,r),r},i=r(`position`,3),a=r(`uv`,2),o=r(`normal`,3),s=[];for(let e=0;e<288;e+=4)s.push(e,e+1,e+2,e,e+2,e+3);n.setIndex(s);let c=new Ie(n,new V({map:t,transparent:!0,depthWrite:!1,roughness:.88,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));c.frustumCulled=!1,c.receiveShadow=!0,e.add(c);let l=H(),u=H(),d=H(0,1,0),f=H(0,0,-1),p=[[-1,-1],[1,-1],[1,1],[-1,1]],m=0;function h(){m=0,c.visible=!1,n.setDrawRange(0,0)}h();function g(e,t){let{point:r,normal:s}=e,h=m%72*4,g=Math.sin(91*r.x+13*r.y+72*r.z)*(t===0?.075:3.14);l.crossVectors(Math.abs(s.y)>.91?f:d,s).normalize().applyAxisAngle(s,g),u.crossVectors(s,l);let _=ea*(.93+.07*Math.sin(113*r.y+29*r.x));for(let e=0;e<4;e++){let[n,c]=p[e],d=n*_,f=c*_;i.setXYZ(h+e,r.x+s.x*55e-5+d*l.x+f*u.x,r.y+s.y*55e-5+d*l.y+f*u.y,r.z+s.z*55e-5+d*l.z+f*u.z),o.setXYZ(h+e,s.x,s.y,s.z),a.setXY(h+e,(t+.5+.49*n)/4,(m%2+.5+.49*c)/2)}i.needsUpdate=o.needsUpdate=a.needsUpdate=!0,n.setDrawRange(0,Math.min(++m,72)*6),c.visible=!0}return{place:g,clear:h,stats:()=>({count:n.drawRange.count/6,batches:Number(c.visible)})}}function oa(e,t,n,r){let i=e.trace(t,n+.003,r,0,-Math.max(32,n+24),0);return i?.ny===1?i.y:null}function sa(e,t,n,r,i){let a=Math.cos(i),o=Math.sin(i),s;for(let i=-1;i<4;i++){let c=i<0?0:i&1?.073:-.073,l=i<0?0:i&2?.15:-.15,u=e.trace(t+a*c+o*l,n+.065,r-o*c+a*l,0,-.123,0);if(!u||u.ny!==1||Math.abs(u.y-n)>.045)return null;if(i<0)s=u;else if(s.b!==u.b||Math.abs(s.y-u.y)>.003)return null}return s.y}function ca(e,t){if(t.y<.001)return{y:.025,scale:1};let n=oa(e,t.x,t.y+.01,t.z);if(n===null||n<-.01||n>t.y+.012||t.y-n>1.38)return null;if(n>.02)for(let[r,i]of[[-.22,0],[.22,0],[0,-.22],[0,.22]]){let a=oa(e,t.x+r,n+.02,t.z+i);if(a===null||Math.abs(a-n)>.005)return null}return{y:n+(n>.02?.002:.025),scale:(n>.02?.25:1)/(1+Math.max(0,t.y-n)*1.65)}}function la(e,t,n){let r=11.7,i=e.trace(t.x,t.y,t.z,n.x*r,n.y*r,n.z*r,.009),a=i?r*i.t-.012:r,o=Math.min(1.51,a-.86);return o<.08?null:{length:o,start:.86+o*.5,end:a-o*.5}}function ua(e=36){let t=Array.from({length:e},()=>({life:0})),n=0,r=0;function i(){for(let e of t)e.life=0;n=r=0}function a(r,i,a,o){if(a===12||a===13)return;let s=[1,3,6,7].includes(a),c=a===4,l=a===10||a===11,u=t[n++%e];return Object.assign(u,{x:r.x,y:r.y,z:r.z,vx:i.x,vy:i.y,vz:i.z,radius:c?.0105:l?.0066:s?.0052:.0058,length:c?.059:l?.052:s?.021:.038,turn:o*6.283185307,tilt:o*1.87,omega:24+13*o,hull:c,life:11+o*3,asleep:!1,impacts:0,floor:null}),u}function o(e,n,i=!1){for(r+=Math.min(.25,e);r>=Tt-1e-9;){r-=Tt;for(let e of t){if(e.life<=0||(e.life-=Tt,e.asleep))continue;let t=e.vx*Tt,r=e.vz*Tt,a=e.vy*Tt-4.905*Tt*Tt,o=n.trace(e.x,e.y,e.z,t,a,r,e.radius);if(e.vy-=9.81*Tt,e.tilt+=e.omega*Tt,e.turn+=e.omega*Tt*.37,!o){e.x+=t,e.y+=a,e.z+=r,e.y<-1&&(e.life=0);continue}if(o.y<-1){e.life=0;continue}let s=e.vx*o.nx+e.vy*o.ny+e.vz*o.nz,c=i&&o.ny===1,l=c?.41:.74,u=c?.11:e.hull?.27:.36;e.x=o.x+o.nx*3e-4,e.y=o.y+o.ny*3e-4,e.z=o.z+o.nz*3e-4;let d=s*(l+u);e.vx=l*e.vx-d*o.nx,e.vy=l*e.vy-d*o.ny,e.vz=l*e.vz-d*o.nz,e.omega*=c?.21:.56,s<-.5&&e.impacts++,o.ny===1&&e.vy<.22&&Math.hypot(e.vx,e.vz)<.41&&(e.asleep=!0,e.floor=o.y-e.radius,e.vx=e.vy=e.vz=e.omega=0,e.tilt=Math.PI/2)}}}return{tick:o,eject:a,reset:i,slots:t}}var Y=1582384,da=1532024,X=594714,fa=0xddd2ac,pa=0xf2a241,ma=8249845,ha=8228249,ga=[-1,1];function _a(e,t){let n=t*15.8;for(let r=0;r<4;r++){let i=-24+r*16;e.box(n,1.92,i,3.6,3.88,15.88,t>0?2642275:9650475,`steel`,.34),e.box(n,3.84,i,3.34,.47,15.77,ha,`iron`,.21),e.box(n-t*1.8,2.11,i,.055,1.76,15.36,X,`glass`);for(let r of[.35,.51,1.04,3.18])e.box(n-t*1.805,r,i,.028,.069,15.64,r>1?pa:fa,`steel`);for(let t of[-1,1]){e.box(n,4.12,i+t*3.86,2.48,.34,4.76,Y,`steel`,.12);for(let r=-6;r<=6;r++)e.box(n,4.3,i+t*3.86+r*.28,2.17,.04,.13,ha)}for(let n=-3;n<=3;n++){let a=i+n*2.12;if(n===2||n===-2){e.box(t*13.94,1.63,a,.11,3.15,1.88,7504009,`iron`,.045),e.box(t*13.87,1.48,a,.04,2.96,.048,Y);for(let n of[-1,1])e.box(t*13.873,2.08,a+.47*n,.05,1.32,.62,Y,`plain`,.024),e.box(t*13.84,2.08,a+.47*n,.035,1.23,.55,2705743,`glass`),e.cyl(t*13.82,1.16,a+.36*n,.055,.086,0xfc9944,`light`,`x`),e.box(t*13.839,.25,a+.47*n,.05,.14,.73,0xcca753);e.box(t*13.87,3.39,a,.056,.19,1.6,X),e.label(`NOT IN SERVICE`,t*13.837,3.39,a,1.37,.118,pa,-t*W)}else{e.box(t*13.945,2.09,a,.09,1.36,1.92,ha,`iron`,.042),e.box(t*13.886,2.09,a,.05,1.275,1.82,(r*5+n+3)%3?2570562:9334866,`glass`),e.box(t*13.85,2.62,a,.03,.048,1.62,(r+n)%3?4092027:0xc58450,`light`),e.box(t*13.84,2.08,a,.04,1.26,.044,X);for(let n of[-1,1])e.box(t*13.85,1.73,a+.48*n,.04,.51,.51,Y,`plain`,.017)}}e.label(`LIN 04`,t*13.96,.776,i,2.61,.36,fa,-t*W)}}function va(e,t,n,r,i,a,o,s=fa,c=0){let l=c?-1:1;e.box(t,n,r,i,a,.12,Y,`iron`,.035),e.box(t,n+a*.415,r+.067*l,i*.96,.038,.015,s,`light`),e.label(o,t,n-.027,r+.072*l,i*.83,a*.58,s,c)}function ya(e,t){let{x:n,w:r,h:i,d:a,z:o,kind:s}=t,c=i/2;if(e.plane(n,.018,o,r*2.35,a*2.84,X,`shade`,0,!0),s===`bench`){for(let t=0;t<4;t++){let r=n-1.41+t*.94;e.box(r,.49,o,.87,.12,.73,8998969,`steel`,.055),e.box(r,.79,o-.36,.85,.45,.091,7488304,`steel`,.042,[-.12,0,0]),e.box(r,.775,o-.35,.775,.027,.15,Y),e.box(r+.423,.623,o,.039,.25,.59,ha,`iron`,.018)}e.box(n,.382,o,r,.13,.14,Y,`iron`);for(let t of ga)e.box(n+t*1.22,.19,o,.086,.38,.68,Y,`iron`)}else if(s===`clock`){e.box(n,1.51,o,.49,3.02,.49,Y,`iron`,.056),e.box(n,.31,o,.72,.62,.72,ha,`iron`,.04),e.cyl(n,3.68,o,.88,.44,X,`iron`,`z`,56);for(let t of ga){e.cyl(n,3.68,o+t*.226,.782,.027,0xf7d7a1,`light`,`z`,60);for(let n=0;n<60;n++){let r=n*Math.PI/30;e.box(.7*Math.sin(r),3.68+.7*Math.cos(r),o+t*.251,n%5?.012:.045,n%5?.047:.111,.015,X,`plain`,0,[0,0,-r])}for(let[n,r]of[[17/60,.65],[17/720,.42]]){let i=n*2*Math.PI*t;e.rod([0,3.68,o+t*.28],[Math.sin(i)*r,3.68+Math.cos(i)*r,o+t*.28],.031,X)}e.cyl(n,3.68,o+t*.3,.06,.025,0xb94c22,`plain`,`z`),va(e,n,2.48,o+t*.28,1.62,.48,`00:17`,pa,t===1?0:Math.PI)}va(e,0,1.48,o+.253,.68,.83,`04`,ma)}else if(s===`advert`||s===`info`){e.box(n,c,o,r,i,a,Y,`iron`,.078);for(let t of ga){let l=o+t*(a*.5+.018),u=t>0?0:Math.PI;e.box(n,c,l,r-.18,i-.35,.034,1127239),e.label(s===`advert`?`PLATFORM`:`ARRIVALS`,n,2.16,l+.023*t,r*.75,.214,fa,u),e.label(s===`advert`?`04`:`00:17`,n,1.49,l+.023*t,r*.66,.81,ma,u),e.label(s===`advert`?`MONT VALE`:`LAST TRAIN`,n,.79,l+.023*t,r*.73,.22,fa,u);for(let i of[.48,1.96,2.36])e.box(n,i,l+.021*t,r-.28,.019,.022,ma,`light`);e.plane(n,1.76,l+.05*t,3.9,3.8,1661817,`aura`,u)}}else if(s===`gate`)e.box(n,c,o,r,i,a,7767433,`steel`,.09),e.box(n,1,o,r+.012,.18,a+.03,Y,`glass`,.055),e.box(n,1.09,o+.43,.24,.058,.35,X,`glass`,.022),e.box(n,1.122,o+.43,.164,.012,.18,ma,`light`),e.box(n,.9,o+.839,.15,.056,.015,6356932,`light`);else if(s===`lockers`){let t=n>0?8:6;e.box(n,c,o,r,i,a,Y,`steel`,.056);for(let i=0;i<t;i++)for(let a=0;a<3;a++){let s=n-r/2+(i+.5)*r/t,c=.455+.73*a;if(!(n>0&&i===4&&a===1)){e.box(s,c,o+.676,r/t-.035,.699,.052,6518145,`steel`,.015),e.box(s+.235,c,o+.721,.123,.213,.046,X),e.cyl(s+.235,c,o+.758,.036,.042,ha,`light`,`z`,12);for(let t=0;t<3;t++)e.box(s,c+.196+.036*t,o+.709,.322,.012,.018,X)}}va(e,n,2.692,o+.32,3.16,.606,`LOCKERS`,pa);for(let t of ga)e.box(n+t,2.48,o+.264,.044,.29,.04,Y)}else if(s===`punch`){e.box(n,.401,o,1.02,.802,.754,Y,`steel`,.05),e.box(n,1.067,o,r,.62,a,0xa45724,`steel`,.072),e.box(n,1.095,o+.446,1.018,.373,.039,Y,`iron`,.019),e.box(n,1.104,o+.473,.783,.139,.03,X),e.box(n,1.058,o+.478,.55,.022,.049,Y),e.box(n,1.224,o+.48,.66,.018,.019,pa,`light`),va(e,n,.536,o+.39,.86,.31,`TICKETS`,pa);for(let t of ga)e.cyl(t*.543,.882,o+.451,.041,.044,ha,`iron`,`z`,8)}else if(s===`column`){e.box(n,c,o,r,i,a,4340791,`steel`),e.box(n,.507,o,.68,1.014,.68,ha,`iron`,.05);for(let t of[1.1,1.29,3.11,4.66])e.box(n,t,o,.592,.123,.592,pa,`steel`);for(let t of ga)e.box(n+.25*t,c,o,.073,i,.74,Y,`iron`),e.rod([n,3.71,o],[n+t*2.02,5.39,o],.098,Y,`iron`),e.box(n,4.27,o+.392*t,.313,.47,.09,0xffc574,`light`),e.plane(n,4.27,o+.49*t,4.64,4.64,0xa64a10,`aura`,t>0?0:Math.PI),e.label(`04`,n,2.54,o+t*.281,.344,.463,fa,t>0?0:Math.PI)}else if(s===`door`){e.box(n,c,o,r,i,a,Y,`iron`);for(let t of ga)e.box(n+.736*t,1.44,o+.21,1.437,2.88,.09,da,`steel`),e.box(n+.736*t,1.92,o+.28,1.12,1.044,.091,1259331,`glass`),e.box(n+.736*t,1.1,o+.32,1.15,.11,.12,ha,`iron`);va(e,n,3.35,o+.28,2.23,.631,`EXIT`,8387523),e.box(n,2.982,o+.33,2.96,.084,.15,4784058,`light`),e.plane(n,3,o+.46,6,3,955480,`aura`)}else if(s===`bin`)e.cyl(n,c,o,.363,i,3625828,`steel`,`y`,20),e.cyl(n,i,o,.365,.103,X,`iron`,`y`,20),e.cyl(n,i-.16,o,.366,.075,pa,`steel`,`y`,20);else if(s===`kiosk`){e.box(n,c,o,r,i,a,Y,`steel`,.114),e.box(n,1.788,o,r+.066,1.468,a+.068,3162956,`glass`,.03);for(let t of ga)for(let r=-2;r<3;r++)e.box(n+1.976*t,1.8,o+1.47*r,.12,1.554,.071,ha);e.box(n,2.814,o,r+.133,.047,a+.11,pa,`light`),va(e,n,2.736,o+a/2+.087,3.47,.7,`TICKETS`,fa),va(e,n,2.736,o-a/2-.087,3.47,.7,`TICKETS`,fa,Math.PI)}else if(s===`facade`){let t=Math.sign(o);e.box(0,c,o,r,i,a,4543587,`wall`);for(let n=-5;n<6;n++){e.box(n*2.47,3.6,o-t*1.12,2.324,6.84,.16,1516337,`glass`);for(let r=0;r<8;r++)e.box(n*2.47,.654+r*.816,o-t*1.224,2.37,.073,.066,ha);e.box(n*2.47,6.6,o-t*1.32,1.745,.146,.154,(n+t)%3?0xa18153:4351618,`light`)}va(e,0,5.01,o-t*1.45,11.758,1.39,`NORTH STATION`,fa,t>0?Math.PI:0)}}function ba(e,t,r){e.environment=t.sky,e.fog=new b(3691888,.021);let i=new ae(9682403,7824470,1.39),a=new n(8957662,1.62);a.position.set(-25,43,-4),a.castShadow=!0,Object.assign(a.shadow.camera,{left:-40,right:40,bottom:-40,top:40,near:.1,far:120}),a.shadow.mapSize.set(2048,2048),a.shadow.bias=-3e-4,a.shadow.normalBias=.025,a.shadow.autoUpdate=!1,a.shadow.needsUpdate=!0,e.add(i,a);let o=new K(t);o.box(0,-.19,0,42,.38,69,8491419,`road`);for(let e=-7;e<=7;e++)o.box(e*2,.003,0,.019,.005,64,Y,`steel`);for(let e=-16;e<=16;e++)o.box(0,.003,e*2,28,.006,.018,Y,`steel`);for(let e of ga){_a(o,e);for(let t=-15;t<=15;t++){o.box(e*12.55,.011,t*2,.257,.012,1.99,0xd8aa51,`stripe`);for(let n=-4;n<=4;n++)o.box(e*12.55,.023,t*2+n*.211,.211,.015,.047,9594147,`steel`);o.box(e*12.98,.01,t*2,.097,.015,1.24,fa,`stripe`),o.box(e*6.35,.009,t*2,.16,.014,1.965,Y,`iron`);for(let n=-5;n<=5;n++)o.box(e*6.35,.018,t*2+n*.172,.144,.01,.033,ha);t%3==0&&o.plane(e*2,.012,t*2,.407,.235,0xb8ad8a,`plain`,.874*t,!0)}o.box(e*8.45,5.73,0,10.1,.176,64,4477008,`steel`);for(let t of[3.46,6.65,10.88,13.44])o.box(e*t,5.48,0,.138,.417,64,Y,`iron`);for(let t=-5;t<=5;t++){o.box(e*8.45,5.441,t*6,10.1,.32,.211,Y,`steel`),o.box(e*8.84,5.16,t*6,5.6,.162,.544,X,`iron`),o.box(e*8.84,5.047,t*6,5.38,.083,.44,t%3?0xb9e5ee:0xffca77,`light`);for(let n of ga)o.rod([e*8.4,5.23,t*6],[e*(8.4+n*4.7),5.69,t*6],.041,ha),o.box(e*3.44,5.24,t*6,.14,.061,5.8,0xffb661,`light`)}for(let t of[-18,15.8]){for(let n of[-1,1])o.rod([e*5.7+n,3.72,t],[e*5.7+n,5.74,t],.037,ha);va(o,e*5.7,3.87,t,3.526,.875,`PLATFORM`,fa),va(o,e*5.7,3.87,t-.16,3.526,.875,`04`,ma,Math.PI)}for(let t=-5;t<6;t++){let n=12+5*Math.sin(t*4.91+e)+.6*Math.abs(t);o.box(e*28,n/2,t*9,12,n,8.89,2701379,`wall`);for(let r=0;r<4;r++)for(let i=1;i<4;i++)o.box(e*21.814,n-i*2.5,t*9+r*2.018-3.028,.31,1.29,1.44,(t+2*r+i)%4?2701377:0xd79867,`light`)}}for(let e of r.blocks)e.kind!==`train`&&ya(o,e);o.build(e);for(let[t,n,r,i,a]of[[-.4,3.2,18.9,0xffa049,16],[0,3.53,10.5,0xffdeb6,43],[2,4.1,-.6,0xffa148,21],[-5.2,4,-14,6345471,17],[4.6,3.8,-21.74,0xff9937,20],[-8.2,3.8,-27.8,5240017,12]]){let o=new xe(i,a,9,1.87);o.position.set(t,n,r),e.add(o)}o.box(0,0,0,.48,.009,.204,fa),o.box(0,.006,.04,.48,.006,.026,0xb45125),o.label(`17 / 04`,0,.007,-.017,.31,.047,Y,0,!0);let s=o.build(e,!1);o.box(4.975,1.185,-23.31,.731,.708,.05,X,`rubber`),o.box(4.975,1.04,-23.25,.624,.031,.147,ha,`iron`),o.build(e,!1),o.box(.35,0,0,.717,.697,.05,0xc9602e,`steel`,.012),o.label(`17`,.299,0,.029,.352,.277,0xf4deb2),o.box(.61,0,.029,.102,.213,.041,X),o.cyl(.61,0,.064,.036,.042,pa,`light`,`z`,12);for(let e=0;e<3;e++)o.box(.35,.195+e*.039,.026,.313,.013,.008,X);let c=o.build(e,!1);c.position.set(4.621,1.185,-23.181),o.box(0,0,0,.256,.172,.037,2566433,`iron`,.009),o.box(0,.008,.02,.231,.119,.013,fa,`plain`,.005),o.box(0,.042,.028,.226,.039,.004,0xb64827),o.label(`04`,-.084,.044,.033,.037,.033,fa);for(let e of ga)o.cyl(.055*e,-.013,.032,.031,.014,X,`plain`,`z`,22),o.cyl(.055*e,-.013,.043,.016,.012,ha,`iron`,`z`,10),o.cyl(.055*e,-.013,.051,.009,.006,X,`plain`,`z`,7);let l=o.build(e,!1),u=G(e,new gt(2,1),new L({transparent:!0,map:t.glow,depthWrite:!1,blending:2,color:0xfd8534}),0,1.27,18.622);return{sky:i,sun:a,update(e,t){let n=e.reducedMotion?e.stage===3&&e.story.hold>.13?.63:0:e.story.hold;s.visible=e.stage===0,s.position.set(0,1.085,18.566+.22*n);let r=e.stage>=4?1:e.stage===3?Math.min(1,n*2):0;c.rotation.y=-r*1.74,l.visible=e.stage===3&&r>.21,l.position.set(4.975,1.15,-23.244+Math.max(0,n-.5)*.52),u.visible=e.stage===0||e.stage>=3,e.stage===3?u.position.set(4.98,1.2,-23.18):e.stage===4?u.position.set(-8.2,2.98,-29.45):u.position.set(0,1.22,18.63),u.material.opacity=e.reducedMotion?.6:.52+.23*Math.sin(t*2.4)}}}function xa(e,t){let n=0xc28764,r=3678491,i=I(t,0,.133,0),a=I(i);e.put(new N(1,28,24).scale(.115,.153,.133),0,.128,-.028,n,`rubber`),e.ball(0,.119,-.149,.014,.046,.02,n,`rubber`);for(let t of ga)e.ball(t*.059,.113,-.122,.042,.048,.027,n,`rubber`),e.ball(t*.112,.132,-.02,.021,.038,.024,0xb47d5d),e.ball(t*.097,.134,-.078,.017,.064,.031,2628380,`fabric`),e.ball(t*.048,.159,-.15,.035,.0048,.006,r,`plain`,[0,-t*.24,t*.028]),e.ball(t*.078,.158,-.135,.014,.004,.005,r,`plain`,[0,-t*.5,-t*.29]),e.ball(t*.044,.137,-.15,.031,.014,.006,0xb67755,`plain`,[0,-t*.23,t*.06]),e.ball(t*.044,.12,-.151,.029,.005,.004,n,`plain`,[0,-t*.23,t*.15]);let o=new N(1,36,24),s=o.attributes.position;for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getY(e),r=s.getZ(e),i=Math.max(0,-r)**3*Math.exp(-15*t*t),a=.0046*Math.sin(25*n-1.8*Math.abs(t))*Math.max(0,-r);s.setXYZ(e,t*.129,.048+n*.075+i*.054,-.045+r*.151-.015*i+a)}o.computeVertexNormals(),e.put(o,0,0,0,2307136,`fabric`);for(let t of ga)e.rod([.107*t,.074,-.113],[.116*t,.133,-.038],.0034,Y,`fabric`),e.rod([.12*t,.026,-.073],[.116*t,.103,-.024],.0045,Y,`fabric`);e.cyl(0,.001,-.018,.157,.099,8862753,`fabric`,`y`,24,.168),e.build(t,!1);for(let t of ga){let n=t*.043;e.ball(n,0,-.154,.025,.009,.006,0xe7d6c7,`plain`,[0,-t*.26,t*.069]),e.ball(n,.008,-.157,.025,.0027,.0035,r,`plain`,[0,-t*.245,t*.051]),e.rod([n+t*.013,.007,-.156],[n+t*.031,.01,-.145],.0023,r)}e.build(i,!1);for(let t of ga){let n=t*.0445;e.ball(n,.001,-.159,.0097,.0095,.0032,5781290,`rubber`),e.ball(n,.002,-.162,.0053,.006,.0021,1183503,`rubber`),e.ball(n-.003,.005,-.164,.0017,.0015,.001,fa,`light`)}return e.build(a,!1),{eyes:i,irises:a}}function Sa(e,t,n,r=null){let a=new oe,o=I(a),s=I(o,0,1.49,-.018),c=new K(e),l=r?3764329:t===1?4544359:6510407,u=t===1?5649956:2367518,d=r?.319:.446,f=new i(.208,.227,d,24,6),p=f.attributes.position;for(let e=0;e<p.count;e++){let t=p.getX(e),n=p.getY(e),r=p.getZ(e);p.setXYZ(e,t,n+.004*Math.cos(37*t),r*.828+.005*Math.sin(t*71+2*n))}f.computeVertexNormals(),c.put(f,0,1.096-d*.5,0,l,`fabric`);for(let e of[.02,.041])c.put(new i(.227,.228,.011,24).scale(1,1,.83),0,1.096-d+e,0,e===.02?Y:l,`fabric`);c.box(0,1.21,0,.452,.596,.324,l,`fabric`,.111),c.box(0,1.108,-.17,.034,.67,.035,Y,`fabric`,.008);for(let e=0;e<24;e++)c.box(0,.801+e*.024,-.19,.012,.009,.005,ha,`iron`);for(let e=0;e<5;e++)c.cyl(0,.85+.115*e,-.19,.014,.021,ha,`plain`,`z`,9);for(let e of ga)c.rod([e*.171,1.469,-.102],[e*.044,1.217,-.171],.043,Y,`fabric`),c.box(e*.146,.97,-.155,.114,.032,.037,X,`plain`,.008,[0,0,.43*e]),c.ball(e*.22,1.381,0,.1,.118,.121,l,`fabric`),c.rod([e*.213,1.399,0],[e*.285,1.1,-.064],.082,l,`fabric`,13,.095);let m=r?I(o,.284,1.1,-.064):null,h=r?null:I(o,.245,.775,-.094);if(r){c.rod([-.281,1.1,-.064],[-.158,1.314,-.232],.068,l,`fabric`,16,.081),c.box(-.164,1.333,-.233,.084,.162,.063,Y,`rubber`,.016,[0,0,.17]),c.rod([-.192,1.394,-.217],[-.216,1.552,-.209],.006,X),c.ball(-.145,1.302,-.265,.063,.072,.038,Y,`fabric`);for(let e=0;e<4;e++)c.box(-.14,1.264+.024*e,-.29,.101,.023,.03,1648174,`rubber`,.01,[0,0,-.05]);c.box(-.154,1.386,-.268,.042,.009,.006,ma,`light`),c.rod([-.207,1.276,-.267],[-.194,1.348,-.262],.017,Y,`fabric`),c.cyl(-.145,1.419,-.228,.012,.023,X,`rubber`);for(let e=0;e<5;e++)c.box(-.153,1.357+e*.004,-.266,.042,.002,.006,ha,`iron`);for(let e=0;e<3;e++)c.cyl(-.267,1.13+e*.009,-.083,.084,.004,1653568,`fabric`,`y`,16);c.box(-.22,1.211,-.161,.114,.055,.116,2306363,`fabric`,.016,[.18,.07,-.34]),c.build(o,!1),c.rod([0,0,0],[-.026,-.296,-.061],.068,l,`fabric`,16,.079),c.ball(0,.006,.001,.082,.083,.087,l,`fabric`),c.rod([-.022,-.253,-.053],[-.026,-.293,-.061],.068,Y,`fabric`,16),c.ball(-.029,-.336,-.068,.052,.086,.059,Y,`fabric`);for(let e=0;e<4;e++)c.rod([-.03,-.354,-.101+e*.022],[-.04,-.428,-.103+e*.023],.014,X);c.build(m,!1)}else{c.rod([-.282,1.1,-.064],[.043,1.223,-.293],.067,l,`fabric`,14,.08),c.ball(.077,1.239,-.305,.078,.058,.051,X),c.rod([.286,1.1,-.064],[.246,.813,-.145],.066,l,`fabric`,12,.084),c.ball(.24,.796,-.146,.066,.077,.068,X),c.rod([-.057,1.188,-.225],[-.012,1.201,-.262],.074,u),c.cyl(-.03,1.22,-.308,.045,.029,0xc39c63,`iron`,`z`,22),c.cyl(-.03,1.22,-.324,.036,.008,0xefe1c2,`light`,`z`,24);for(let e=0;e<12;e++){let t=e*Math.PI/6;c.cyl(-.03-.031*Math.sin(t),1.22+.031*Math.cos(t),-.329,.0018,.003,X,`plain`,`z`,6)}for(let e of[60,720]){let t=(n?8:17)*2*Math.PI/e,r=e===60?.029:.02;c.rod([-.03,1.22,-.332],[-.03-r*Math.sin(t),1.22+r*Math.cos(t),-.332],.0023,X)}}for(let e of ga){c.rod([e*.113,1.369,-.164],[e*.035,1.248,-.179],.007,ha);for(let t=0;t<4;t++)c.box(e*(.11+.016*t),.996-.007*t,-.173,.011,.005,.005,ha);c.cyl(.14*e,1.376,-.166,.009,.014,0xb6996a,`iron`,`z`,10)}if(!r){c.build(o,!1),c.box(.266,.509,-.086,.144,.373,.52,u,`fabric`,.032);for(let e of ga)c.box(.266,.687,-.085+.111*e,.053,.164,.031,X),c.box(.266,.514,-.085+.157*e,.153,.384,.031,Y);c.box(.266,.76,-.086,.045,.03,.239,X);for(let e of ga)c.box(.269,.677,-.086+e*.167,.151,.041,.059,9852468,`iron`,.005),c.box(.265,.327,-.086+e*.231,.157,.062,.058,X,`rubber`,.012),c.box(.339,.56,-.086+e*.17,.007,.105,.04,0xa78148,`iron`,.003);c.box(.266,.627,-.352,.11,.068,.027,fa,`fabric`,.008),c.label(`17`,.266,.625,-.369,.052,.044,X,Math.PI),c.build(h,!1).position.copy(h.position).multiplyScalar(-1)}if(r){c.ball(0,1.442,.062,.247,.132,.19,1849409,`fabric`);for(let e of ga){c.rod([e*.194,1.44,-.12],[e*.135,1.358,-.207],.018,fa,`fabric`),c.rod([e*.2,1.4,-.099],[e*.102,1.293,-.186],.008,pa);for(let t=0;t<4;t++)c.box(e*.111,.964+t*.067,-.156,.182,.058,.048,3234132,`fabric`,.021);let t=t=>[e*(.213+.072*t),1.399-.299*t,-.064*t];for(let[e,n,r,i]of[[.27,.097,.014,Y],[.38,.094,.15,pa],[.48,.093,.018,fa],[.67,.09,.023,2967881]])c.rod(t(e),t(e+r),n,i,`fabric`,24,n+.001)}c.rod([.041,1.471,-.137],[.041,1.417,-.19],.009,3555660,`fabric`),c.box(.041,1.416,-.197,.035,.036,.019,ha,`iron`,.004),c.box(.049,1.37,-.18,.157,.121,.015,0xaa3c26,`rubber`,.006),c.box(.041,1.366,-.188,.149,.118,.039,fa,`rubber`,.006);for(let e=0;e<15;e++)c.box(.001+e*.006,1.317,-.209,e%3==2?.004:.0018,.009,.001,Y,`rubber`);c.label(r,.041,1.362,-.209,.095,.068,X,Math.PI),c.box(.041,1.406,-.211,.131,.013,.006,0xc64528),c.box(0,1.216,.153,.366,.437,.221,2505797,`fabric`,.038),c.box(0,1.21,.255,.299,.304,.076,1978426,`fabric`,.03),c.label(`NING`,0,1.299,.298,.204,.06,fa),c.box(0,1.17,.301,.32,.064,.043,pa,`fabric`,.01);for(let e of ga){c.box(.104*e,1.12,.333,.036,.135,.028,Y),c.box(.104*e,1.113,.352,.048,.032,.017,ha,`iron`,.004),c.box(.104*e,1.113,.362,.032,.019,.007,X,`rubber`),c.box(.18*e,1.179,.213,.062,.237,.119,1649723,`fabric`,.02),c.rod([.138*e,1.316,.289],[.126*e,1.204,.329],.005,X);for(let t=0;t<5;t++)c.box(.104*e,1.31+t*.015,.283,.068,.004,.006,4149331,`fabric`)}}c.build(o,!1);let g=r?xa(c,s):null;if(!r){c.ball(0,.127,-.028,.128,.17,.137,9525305),c.ball(0,.042,-.054,.137,.099,.157,Y,`fabric`),c.cyl(0,.007,-.016,.165,.124,t===1?7877928:2505545,`fabric`,`y`,20),c.ball(0,.117,-.161,.022,.034,.025,9854022);for(let e=0;e<4;e++)c.rod([-.103,.062+e*.011,-.161],[.096,.066+e*.011,-.174],.012,2503748,`fabric`,12);for(let e of ga)c.ball(.056*e,.149,-.152,.062,.042,.02,X),c.ball(.056*e,.151,-.162,.052,.031,.023,3558232,`glass`),c.rod([e*.122,.153,-.132],[e*.128,.144,-.004],.009,X),c.ball(.124*e,.129,-.01,.019,.037,.029,8606525);c.box(0,.16,-.184,.029,.008,.009,X)}if(r){s.scale.set(.82,.873,.87);let e=0xab5426;for(let e of ga)c.ball(.115*e,.102,.032,.045,.131,.083,2233878,`fabric`),c.box(.142*e,.101,-.017,.021,.096,.034,Y,`plain`,.008);c.ball(0,.237,-.021,.154,.142,.164,e,`fabric`),c.cyl(0,.219,-.021,.16,.077,e,`fabric`,`y`,36);for(let e=0;e<54;e++){let t=2*Math.PI*e/54;c.cyl(.159*Math.sin(t),.217,-.021+.159*Math.cos(t),.006,.076,8929053,`plain`,`y`,6)}c.box(.025,.221,-.18,.055,.048,.015,2502444,`plain`,.003),c.label(`03`,.025,.221,-.19,.042,.03,fa,Math.PI),c.ball(0,.124,.101,.119,.149,.088,2693401,`fabric`),c.ball(0,.119,.165,.065,.074,.065,2430999,`fabric`)}else c.ball(0,.239,-.009,.146,.116,.164,l,`fabric`),c.cyl(0,.236,-.018,.153,.078,Y,`fabric`,`y`,24,.147),c.ball(0,.203,-.127,.152,.018,.134,l,`fabric`,[-.139,0,0]);c.build(s,!1);let _=H(0,-1,0),v=H(),y=[];for(let e of ga){let t=I(a),n=I(a),r=I(a);c.rod([0,0,0],[0,-Ot,0],.084,Y,`fabric`,14,.094),c.rod([.089*e,-.111,0],[.082*e,-.387,.013],.004,2504516,`fabric`),c.box(e*.077,-.238,0,.036,.148,.111,2372673,`fabric`,.014),c.box(e*.084,-.186,-.004,.035,.049,.118,1649204,`fabric`,.009),c.cyl(e*.102,-.191,-.006,.01,.007,ha,`iron`,`x`,8),c.build(t,!1),c.rod([0,.047,0],[0,-bt,0],.07,Y,`fabric`,14,.088),c.ball(0,0,0,.084,.093,.086,Y);for(let t=0;t<3;t++)c.cyl(0,-.05-.029*t,0,.086-t*.001,.022,2175290,`fabric`,[.04*t,0,e*.052]);c.box(0,-.026,-.074,.12,.132,.044,1780534,`fabric`,.019),c.cyl(0,-.344,0,.084,.133,X,`rubber`,`y`,14,.083);for(let e=0;e<4;e++)c.box(0,-.328-e*.025,-.078,.082,.008,.012,6710875,`fabric`,.003,[0,0,e%2?.12:-.12]);c.build(n,!1),c.box(0,-.014,-.044,.146,.157,.287,X,`plain`,.051),c.box(0,-.077,-.044,.15,.031,.292,725014,`plain`,.012),c.box(0,-.027,-.151,.15,.068,.094,1516587,`rubber`,.025);for(let e=0;e<7;e++)c.box(0,-.082,-.166+.039*e,.152,.02,.019,1187107,`rubber`,.002);c.build(r,!1),y.push({hip:t,knee:n,foot:r,s:e})}let b=G(a,new gt(1.64,1.32),e.shade,0,.033,0);return b.rotation.x=-W,{root:a,dispose(){a.traverse(e=>e.geometry?.dispose())},update(e,n){a.position.set(e.x,e.y,e.z),a.rotation.y=e.yaw;let r=e.walking,i=Math.sin(e.stride)*r,c=.004*Math.sin(n*2+t)-.046*r-.029*r*Math.cos(e.stride*2);if(o.position.set(i*.039,c,0),o.rotation.y=-e.twist*.41-i*.16,o.rotation.z=i*.027,s.rotation.y=-.09+.19*Math.sin(n*1.21+t)+e.twist*.86,s.rotation.x=-.21+.06*Math.sin(n*.73+t)+.14*r,h&&(h.rotation.x=i*.207+.07*r,h.rotation.z=r*.052),g){let{eyes:a,irises:c}=g;c.position.x=.0021*Math.tanh(4*Math.sin(n*1.21+t+.24))-.001*e.twist;let l=(n+.21)%3.87;a.scale.y=Math.min(1,.065+Math.abs(l-.077)*13.55),s.rotation.x*=.32,s.rotation.y*=.74,s.rotation.x+=.012*Math.sin(n*2.61+1),o.rotation.x=-.047*r,m.rotation.x=.11-i*.42+.029*Math.sin(n*1.73)}let l=Math.cos(e.yaw),u=Math.sin(e.yaw);for(let[t,{hip:n,knee:r,foot:a,s:o}]of y.entries()){let s=e.feet[t],d=s.x-e.x,f=s.z-e.z;a.position.set(l*d-u*f,s.y,u*d+l*f),a.rotation.set(s.roll,s.yaw-e.yaw,0,`YXZ`),n.position.set(o*.108+i*.039,.952+c,0),v.subVectors(a.position,n.position);let p=Bt(v.x,v.y,v.z,o);r.position.copy(n.position).add(v.set(p.x,p.y,p.z)),n.quaternion.setFromUnitVectors(_,v.normalize()),v.subVectors(a.position,r.position),r.scale.y=v.length()/bt,r.quaternion.setFromUnitVectors(_,v.normalize())}}}}function Ca(e,t){let n=I(e),r=I(n),i=1845294,a=8885915,o=0xffad36,s=923417,c=new K(t),l=3754322;c.box(0,0,0,.48,.21,.68,i,`gun`,.055),c.box(0,.093,0,.45,.088,.64,a,`gun`,.031),c.box(0,.144,0,.27,.045,.45,s,`rubber`,.016);for(let e=-3;e<=3;e++)c.box(0,.167,e*.053,.22,.007,.026,l,`iron`);c.box(0,-.126,0,.393,.094,.54,s,`rubber`,.022),c.box(0,-.196,0,.36,.107,.474,o,`gun`,.019),c.box(0,-.254,0,.37,.022,.47,i,`iron`,.006);let u=[];for(let e of[-1,1]){c.box(.232*e,.011,0,.04,.14,.42,o,`gun`,.014),c.box(.139*e,-.198,0,.039,.129,.497,s,`rubber`,.009),c.cyl(0,-.013,.345*e,.091,.059,s,`iron`,`z`,18),c.cyl(0,-.013,.379*e,.064,.018,2440785,`glass`,`z`,18),c.cyl(.019,-.002,.39*e,.018,.008,7795199,`light`,`z`,10),c.box(0,.084,.318*e,.25,.021,.039,0xffe5ac,`light`),c.cyl(.258*e,-.309,0,.017,.59,s,`rubber`,`z`);for(let n of[-1,1]){let d=.483*e,f=.384*n;c.rod([e*.18,0,n*.129],[d,.07,f],.043,l,`iron`,10),c.rod([e*.2,-.041,n*.271],[d,.072,f],.022,s,`iron`,8),c.rod([e*.175,-.052,n*.16],[.258*e,-.308,n*.184],.016,a,`iron`),c.box(.26*e,-.301,.184*n,.048,.039,.056,i,`rubber`,.006),c.cyl(d,.081,f,.083,.13,s,`rubber`),c.cyl(d,.12,f,.085,.027,o,`iron`),c.cyl(d,.173,f,.035,.069,a,`iron`),c.cyl(d,.202,f,.028,.028,s,`iron`);for(let e=0;e<24;e++){let t=e*Math.PI/12;c.box(d+.274*Math.sin(t),.127,f+.274*Math.cos(t),.075,.049,.017,e%12<2?o:l,`iron`,0,[0,t,0]),e%6==0&&c.rod([d,.054,f],[d+.27*Math.sin(t),.114,f+.27*Math.cos(t)],.009,i,`iron`,6)}let p=n<0?8972031:0xff593b;c.cyl(d+e*.274,.123,f,.023,.027,p,`light`,`x`,8);let m=I(r,d,.165,f),h=new K(t);for(let e=0;e<3;e++){let t=e*Math.PI*2/3;h.box(.143*Math.sin(t),0,.143*Math.cos(t),.04,.009,.208,1778471,`iron`,0,[0,t,0])}h.build(m,!1),u.push({spin:m,sign:e*n})}}c.build(r,!1);let d=[6417916,0xff7d42,0xffc357],f=d.map(e=>{for(let t of[-1,1])c.box(0,-.192,.247*t,.192,.038,.012,e,`light`),c.plane(0,-.18,.265*t,.45,.225,e,`aura`,t===1?0:Math.PI);return c.box(0,-.27,0,.203,.009,.136,e,`light`),c.build(r,!1)});for(let e=0;e<56;e++){let t=e*Math.PI/28;c.box(Math.sin(t)*Mt,.047,Math.cos(t)*Mt,e%7?.276:.41,.007,e%7?.043:.11,0xffffff,`light`,0,[0,t,0])}let p=c.build(n,!1),m=p.children[0];m.material=t.light.clone();let h=[0,1].map(e=>{for(let t=-5;t<=5;t++)c.box(t*.58,.052,0,.394,.012,.102,d[e],`light`),c.box(t*.58,.031,0,.56,.021,.235,i,`rubber`);for(let t of[-1,1])c.box(t*3.21,.45,0,.139,.9,.14,s,`iron`),c.box(t*3.21,.71,0,.146,.26,.15,d[e],`light`);return c.build(n,!1)});c.plane(0,0,0,1.91,1.81,0xffffff,`shade`,0,!0);let g=c.build(n,!1),_;return{reset(){n.visible=!1,_=void 0},update(e){n.visible=!0;let t=e.escort,i=e.elapsed,a=kt(t),o=a<0?2:a;_===void 0&&h.forEach((t,n)=>t.position.z=Ht(e,n)),m.material.color.setHex(d[o]),f.forEach((e,t)=>e.visible=t===o),r.position.set(0,Nt(i),t.z),r.rotation.set(-.045*t.v,.035*Math.sin(i*.66),.023*Math.sin(1.6*i),`YXZ`);for(let{spin:e,sign:t}of u)e.rotation.y=t*i*(106+t*2);if(p.position.z=t.z,t.z!==_){let n=oa(e.yard,0,r.position.y,t.z);g.visible=n!=null,n!=null&&g.position.set(0,n+.029,t.z),_=t.z}}}}function wa(e,t){let n=new K({plain:t}),r=0xffb445,i=0xffd985;return n.cyl(0,-.45,0,1,.09,r,`plain`,`y`,12),n.cyl(0,-.385,0,.79,.045,5649954,`plain`,`y`,12),n.cyl(0,-.29,0,.965,.16,i,`plain`,`y`,12),n.cyl(0,.088,0,.94,.603,e?0x9a2322:0xda9336,`plain`,`y`,12),n.cyl(0,.434,0,e?.89:.68,.096,e?0xc3352a:r,`plain`,`y`,12,.94),n.cyl(0,.486,0,e?.896:.69,.024,i,`plain`,`y`,12),n.cyl(0,.5,0,e?.81:.58,.004,2626825,`plain`,`y`,12),n.cyl(0,-.496,0,.33,.014,0xaf9a73,`plain`,`y`,8),n.build(new oe,!1).children[0].geometry}function Ta(e,t,n){let r=ua(36),i=new Ve,a=new V({vertexColors:!0,metalness:.61,roughness:.31,envMapIntensity:1.6});function o(t,n){let r=new F(t,n,36);return r.count=0,r.frustumCulled=!1,r.visible=!1,e.add(r),r}let s=o(wa(!1,a),a),c=o(wa(!0,a),a),l=o(new gt(1,1),t.shade),u=[s,c,l],d=!0,f=0,p,m=H(),h=H();function g(e,t,n){let i=Math.random();m.set(.159,-.131,-.34).applyQuaternion(n.quaternion).add(n.position),h.set(1.72+i*.97,1.21+Math.random()*.7,.12+Math.random()*1.17).applyQuaternion(n.quaternion),h.x+=e.vx*.81,h.z+=e.vz*.81,h.y+=e.vy*.74,r.eject(m,h,t,i)}function _(e,t,n){t===10?f=.34:t<12&&g(e,t,n)}function v(){f=0,p=void 0,d=!0,r.reset();for(let e of u)e.visible=!1,e.count=0}function y(e,t,a){p&&p!==e.recovery?.leg&&v(),p=e.recovery?.leg,f>0&&(e.current.id!==10||e.player.hp<=0||e.recovery?.pause?f=0:(f-=a)<=0&&g(e.player,10,t)),r.tick(a,e.yard,e.weather.id===`snow`);for(let e of u)e.count=0;for(let t of r.slots){if(t.life<=0)continue;let r=t.hull?c:s,a=Math.min(1,t.life*3),o=!e.contract&&t.floor===0?.021:0;i.position.set(t.x,t.y+o,t.z),i.rotation.set(t.tilt,t.turn,0,`YXZ`),i.scale.set(t.radius*a,t.length*a,t.radius*a),i.updateMatrix(),r.setMatrixAt(r.count++,i.matrix),t.asleep&&n.detail&&(i.position.y=t.floor+o+.001,i.rotation.set(-W,t.turn,0,`YXZ`),i.scale.set(t.radius*6*a,t.length*1.94*a,1),i.updateMatrix(),l.setMatrixAt(l.count++,i.matrix))}if(d){i.position.set(0,-500,0),i.updateMatrix();for(let e of u)e.count||=(e.setMatrixAt(0,i.matrix),1);d=!1}for(let e of u)e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0)}return{shot:_,render:y,reset:v,slots:r.slots}}var Ea=1382941,Da=3094589,Oa=9872555,ka=0xefa446;function Aa(e,t,n,r){let i=t===10?5002838:7435618;for(let[t,r,a,o,s]of[[-.044,.33,.027,.027,Da],[-.202,.084,.027,.05,i],[-.274,.067,.05,.05,Ea],[.108,.079,.04,.04,i],[.143,.019,.044,.044,Ea],[.154,.005,.035,.035,3233923],[-.309,.005,.044,.044,4797994]])e.cyl(0,n,t,a,r,s,s===3233923||s===4797994?`glass`:`gun`,`z`,40,o);for(let t of[-.293,-.231,.093,.124,.141])for(let r=0;r<4;r++)e.cyl(0,n,t+r*.0034,t<0?.0506:.044,.0014,r===0&&t===.093?ka:Da,`iron`,`z`,40);for(let t of[-.13,.033]){e.box(0,.071,t,.053,.045,.037,Ea,`gun`,.004),e.cyl(0,n,t,.034,.025,Ea,`gun`,`z`,32);for(let r of[-1,1])e.box(r*.031,n,t,.014,.015,.033,Da,`gun`,.004),e.cyl(r*.03,n+.008,t,.004,.003,Oa,`iron`,`y`,8)}for(let t=0;t<3;t++){let r=[0,-1,1][t],i=+!r;for(let[t,a,o,s]of[[.036,.023,.035,Da],[.049,.025,.013,Ea],[.058,.023,.002,Oa]])e.cyl(t*r,n+t*i,-.047,a,o,s,`gun`,r?`x`:`y`,26);for(let t=0;t<24;t++){let a=t*Math.PI/12,o=.025*Math.sin(a);e.box(r*.048+o*i,n+.048*i+o*Math.abs(r),-.047+.025*Math.cos(a),r?.014:.002,r?.002:.014,.002,t%6?5988962:ka,`iron`)}}for(let t of[-1,1])e.cyl(t*.048,-.036,r+.16,.019,.026,Oa,`iron`,`x`),e.rod([t*.049,-.036,r+.16],[t*.062,-.064,r-.028],.013,Ea,`gun`),e.cyl(t*.062,-.064,r-.028,.019,.035,Da,`rubber`,`z`),e.box(t*.039,.036,.24,.009,.049,.112,Da,`gun`,.003);e.box(0,.059,.24,.083,.016,.115,Ea,`rubber`,.008)}function ja(e){for(let[t,n,r,i,a]of[[.246,.102,.082,.053,Ea],[.073,.28,.057,.057,7693644],[-.245,.45,.051,.051,5331265],[-.455,.086,.057,.057,Da]])e.cyl(0,0,t,r,n,a,`gun`,`z`,32,i);for(let t=0;t<18;t++)e.cyl(0,0,.19-t*.013,.058,.004,5326128,`rubber`,`z`,28);for(let t of[-.457,-.407,-.235,-.089,.202,.286])e.cyl(0,0,t,t>.26?.085:.061,.016,Ea,`gun`,`z`,32);for(let t of[-1,1])e.box(t*.05,0,-.163,.005,.044,.109,Da,`iron`,.004),e.label(`RPG-6`,t*.053,0,-.163,.077,.018,0xe3d6bb,t*W);for(let t of[-.281,.061]){e.box(0,-.086,t,.047,.127,.046,Ea,`rubber`,.011);for(let n=0;n<6;n++)e.box(0,-.059-n*.014,t,.048,.006,.048,Da,`gun`,.002)}e.box(0,.067,-.121,.052,.05,.166,Da,`gun`,.004)}function Ma(e){for(let[t,n,r,i,a]of[[-.469,.129,.04,.04,4542266],[-.584,.126,.036,.074,5329718],[-.682,.07,.074,.074,6712134],[-.78,.14,.074,.018,7566158],[-.849,.029,.018,.013,Oa],[-.69,.019,.075,.075,ka],[-.646,.012,.075,.075,Ea]])e.cyl(0,0,t,r,n,a,`gun`,`z`,32,i)}function Na(e){let t=new j;t.moveTo(.004,.018);for(let[e,n]of[[.144,.018],[.218,.004],[.178,-.014],[.13,-.022],[.004,-.022]])t.lineTo(e,n);t.closePath(),e.put(new D(t,{depth:.004,bevelSegments:2,bevelSize:.0014,bevelThickness:.001}),-.002,-.096,.015,8621969,`gun`,[0,W,0]);for(let t of[-1,1]){e.box(t*.003,-.094,-.066,.001,.008,.104,Da,`iron`,.001),e.label(`EDGE`,t*.0038,-.106,-.039,.043,.008,0xf7f7ec,t*W);for(let n=0;n<8;n++)e.box(.004*t,-.078,-.026-n*.006,.002,.004,.002,Ea,`gun`)}e.box(0,-.096,.014,.032,.087,.011,Da,`gun`,.005),e.box(0,-.096,.082,.035,.046,.136,Ea,`rubber`,.012);for(let t=0;t<10;t++)e.box(0,-.096,.03+t*.012,.036,.047,.006,t===0?ka:3554879,`rubber`,.002);e.box(0,-.096,.151,.036,.048,.016,Oa,`gun`,.004)}function Pa(e,t){let n=[5857345,7768717,4346717,6836023][t],r=[0xf0b334,0xe8ecde,7790574,0xf47e37][t],i=t===0?.049:.041;e.cyl(0,0,0,i,.127,n,`gun`,`y`,26);for(let n of[-1,1])e.cyl(0,n*.059,0,i+.003,.011,Ea,`gun`,`y`,26),e.cyl(0,n*.044,0,i+.001,.007,r,`iron`,`y`,26),e.box(0,.004,n*i,.059,.032,.006,Ea,`gun`,.002),e.label([`FRAG`,`STUN`,`SMOKE`,`DECOY`][t],0,.004,n*(i+.0034),.052,.014,0xdadacc,n<0?Math.PI:0);for(let n=0;n<14;n++){let r=n*Math.PI/7;for(let n of[-.027,.028])e.box(i*Math.sin(r),n,i*Math.cos(r),.012,.017,.004,t===1?Ea:Da,`gun`,.001,[0,r,0])}e.cyl(0,.075,0,.022,.024,Da,`gun`),e.box(0,.093,0,.083,.011,.02,Oa,`iron`,.002),e.box(.046,.054,0,.009,.082,.019,Oa,`iron`,.003,[0,0,.21]),e.put(new ze(.019,.002,7,24),-.043,.077,0,Oa,`iron`)}var Fa=(e,t=1)=>new L({color:e,transparent:t<1,opacity:t,depthWrite:!1,toneMapped:!1});function Ia(e,t){let n=new K(t),r=1317404,i=7304554;n.rod([.24,-.27,.24],[.091,-.077,.046],.059,3621698,`fabric`,16,.105);for(let e=0;e<5;e++){let t=.021*e;n.rod([.104+t,-.096-t,.065+t],[.095+t,-.086-t,.055+t],.065+.005*e,e===1?i:r,`fabric`,15,.066+.005*e)}n.ball(.065,-.029,.021,.045,.067,.057,r,`fabric`,[.22,-.21,.3]);for(let e=0;e<3;e++){let t=.012*e;n.rod([.052+t,.006-t*.65,.066],[.064+t,-.009-t*.65,.07],.004,3752776,`rubber`,9)}n.box(.096,-.03,.01,.026,.072,.081,2699311,`rubber`,.011,[.2,-.11,.37]);for(let e=0;e<4;e++){let t=.024-.022*e,i=.011+e*.003;n.rod([.073,t,-.009],[i,t+.002,-.051],.014,r,`fabric`,11,.017),n.ball(.061,t,-.026,.022,.014,.021,4278860,`rubber`),n.rod([i,t+.002,-.051],[-.039+e*.004,t,-.038],.013,1975847,`fabric`,12,.014),n.ball(-.039+e*.004,t,-.038,.014,.013,.012,r,`rubber`),n.rod([-.04+e*.004,t,-.037],[-.049+e*.003,t-.002,-.013],.011,r,`fabric`,10,.012)}n.rod([.072,-.031,.051],[.026,-.03,.061],.02,2633520,`fabric`,12,.026),n.ball(.024,-.029,.062,.022,.022,.018,2435886,`rubber`),n.rod([.027,-.029,.06],[-.014,-.025,.056],.016,r,`fabric`,12,.019),n.ball(-.014,-.025,.056,.015,.016,.015,r,`fabric`),n.box(.019,-.029,.078,.029,.014,.004,1514268,`rubber`,.002,[0,.04,-.14]);for(let e=0;e<4;e++)n.box(.01+.006*e,-.029,.081,.0016,.011,.001,i,`fabric`,0,[0,.04,-.14]);n.build(e,!1)}function La(e){let t=I(e),n=I(t),r=Fa(5893614),i=Fa(0xffaf46),a=Fa(0xfff6e6);for(let e of[It,.29]){let t=G(n,new Ke(e-.045,e,64),r);t.rotation.x=-W}G(n,new Ke(.02,It,48),Fa(52976,.13)).rotation.x=-W;for(let e=0;e<4;e++){let t=e*W,r=G(n,new we(.065,.008,.31),a,Math.cos(t)*.93,.007,Math.sin(t)*.93);r.rotation.y=W-t}let o=I(t),s=new Ge,c=new ke(new Float32Array(1536),3);s.setAttribute(`position`,c);let l=new de(s,new g({color:0xffd489,toneMapped:!1}));l.frustumCulled=!1,o.add(l);let u=I(o);G(u,new N(.095,14,9),i);let d=G(u,new Ke(.174,.221,40),i),f=Array.from({length:8},()=>G(o,new N(.087,10,8),a)),p;return(e,t,r)=>{if(n.visible=!!e?.pin,n.visible&&n.position.set(e.pin.x,e.pin.y-.017,e.pin.z),o.visible=!!r,!r){p=null;return}if(d.quaternion.copy(t.quaternion),p===r)return;p=r;let{points:i,contacts:a,end:l}=r;u.position.set(l.x,l.y,l.z);let m=0;for(let e=1;e<i.length;e++){let t=i[e-1],n=i[e];c.setXYZ(m++,t.x,t.y,t.z),c.setXYZ(m++,t.x+(n.x-t.x)*.74,t.y+(n.y-t.y)*.74,t.z+(n.z-t.z)*.74)}s.setDrawRange(0,m),c.needsUpdate=!0,f.forEach((e,t)=>{let n=a[t];e.visible=!!n,n&&e.position.set(n.x,n.y,n.z)})}}function Ra(e,t,n){let r=I(t),i=I(e);r.visible=i.visible=!1;let a=[],o=[];function s(e){if(!a[e]){let t=new K(n);Pa(t,e);let o=t.build(i,!1),s=o.clone();r.add(s),s.visible=!1,a[e]={root:o,held:s}}return a[e]}let c=0,l,u=!1,d,f;function p(e){if(!(e.contract||e.mode===8)){for(let e=0;e<St.length;e++)s(e);e.practice&&!u&&(Ia(r,n),u=!0)}}let m=new we(.026,.014,.026),h=Fa(5893614),g=[],_=(e,t)=>{e.position.set(t.x,t.y,t.z);let n=t.spin||0;e.rotation.set(n,n*.37,.38+Math.sin(n*.44)*.51),t.y<.12&&(e.position.y=Math.max(t.y,.055+Math.abs(Math.cos(n))*.051))},v=()=>{r.visible=!1,d&&(d.visible=!1),d=null,f=null,l?.(null,null,null)};function y(t,i){let a=t.player,u=t.elapsed;t.practice&&!l&&(l=La(e)),l&&l(t,i,xt(t));let p=St.indexOf(t.throwing);if(p>=0){let e=s(p).held;d&&d!==e&&(d.visible=!1),e.visible=!0,d=e,f=t.throwing}let v=f&&!t.throwing&&d&&a.swapping>.32&&t.grenades.some(e=>e.owner===a&&e.kind===f),y=p>=0?yt((u-t.raisedAt)*6,0,1):0,b=v?yt((a.swapping-.32)/.18,0,1):y*(2-y);if(c=0,r.visible=!!(b>0&&a.hp>0&&!t.drill&&t.practice),r.visible){v&&(d.visible=!1);let e=.003*Math.sin(a.stride*2)*a.walking;r.position.set(.176+.023*(1-b),-.101-.32*(1-b)+e,-.482-(v?.16*(1-b):0)),r.rotation.set(-.09+(v?1-b:0),-.27,.21+.018*Math.cos(u*2)),c=.51*b}else p<0&&(f=null);for(let n=0;n<Math.max(o.length,t.grenades.length);n++){let r=t.grenades[n],i=o[n];if(!r){i.root.visible=!1;continue}let a=Math.max(0,St.indexOf(r.kind));i||=o[n]={root:I(e),models:[]},i.index!==a&&(i.active&&(i.active.visible=!1),i.active=i.models[a]||=s(a).root.clone(),i.active.visible=!0,i.root.add(i.active),i.index=a),i.root.visible=!0,_(i.root,r)}for(let r=0;r<Math.max(g.length,t.decoys.length);r++){let i=t.decoys[r];if(!g[r]){let t=I(e);t.add(s(3).root.clone());let r=G(t,m,h,0,.025,.047),i=new K(n);i.plane(0,-.051,0,.39,.36,0xffffff,`shade`,0,!0),i.build(t,!1),g.push({root:t,light:r})}let{root:a,light:o}=g[r];a.visible=!!i,i&&(a.position.set(i.x,i.y-.024,i.z),o.visible=u%.54<.25)}}return{frame:y,reset:v,prepare:p,lower:()=>c}}function za(e,t,n){let r=new K(t);for(let e=0;e<48;e++){let t=e*Math.PI/24,i=Math.sin(t),a=Math.cos(t),o=e%12==0;r.box(i*zt,.037,a*zt,.292,.012,o?.18:.07,2503738,`iron`,0,[0,t,0]),r.box(i*zt,.046,a*zt,e%3?.18:.28,.004,o?.115:.026,n,`light`,0,[0,t,0]),e%6==0&&(r.plane(i*zt,.053,a*zt,1.14,.65,n,`aura`,-t,!0),r.plane(i*2.08,.039,a*2.08,.16,.061,0xe3d9be,`plain`,-t,!0))}for(let e of[-1,1])r.label(`DATA`,0,.041,e*1.43,.85,.25,0xc6cac2,e===1?0:Math.PI,!0),r.label(`▸▸▸`,0,.041,e*1.06,.52,.2,n,e*Math.PI/2,!0);return r.build(e,!1)}function Ba(e,t){let n=I(e),r=[za(n,t,4644325),za(n,t,0xff7031)],i=new K(t),a=1317404,o=3818052;i.box(0,.092,0,.53,.174,.346,2568241,`gun`,.032),i.box(0,.143,0,.538,.046,.351,a,`rubber`,.012),i.box(0,.178,0,.53,.05,.34,0xf29724,`gun`,.018),i.box(0,.206,0,.272,.012,.206,o,`gun`,.007),i.label(`DATA`,0,.213,-.025,.178,.06,0xe9ece1,0,!0),i.label(`BPX · 210824`,0,.213,.045,.176,.033,0xe9ece1,0,!0);for(let e of[-1,1]){i.box(e*.206,.109,0,.035,.206,.356,o,`rubber`,.008),i.box(e*.16,.209,0,.017,.013,.25,0xfcd68a,`iron`);for(let t of[-1,1])i.box(e*.239,.109,t*.15,.065,.218,.067,a,`rubber`,.009),i.box(e*.235,-.009,t*.147,.064,.032,.067,1119257,`rubber`,.005),i.box(e*.235,.006,t*.15,.068,.006,.069,5330515,`iron`,.001),i.cyl(e*.238,.217,t*.15,.008,.004,0x9e9ea0,`iron`,`y`,8),i.box(e*.175,.12,t*.18,.05,.075,.015,9868686,`iron`,.004),i.box(e*.175,.119,t*.192,.027,.034,.008,a,`rubber`),i.cyl(e*.163,.078,t*.174,.015,.013,0xffbd58,`light`,`z`);i.box(e*.084,.089,.201,.024,.034,.067,a,`rubber`,.008)}i.box(0,.089,.234,.184,.029,.024,o,`rubber`,.009),i.box(0,.201,-.128,.151,.019,.019,0xffdf88,`light`,.003);for(let e=0;e<41;e++){let t=Math.sin(e*45.31),n=e%2?1:-1,r=Math.sin(e*9.7)*.221;i.box(r,.2033,n*(.14+.014*t),.003+.011*Math.abs(t),5e-4,.0019,e%3?7821624:0xc0b8a4,`iron`,0,[0,.53*t,0]),e%3==0&&i.box(r,.174+.009*t,n*.1702,.0029,.006+.007*Math.abs(t),7e-4,6905160,`iron`,0,[0,0,-.78*t])}let s=i.build(n,!1);i.plane(0,0,0,1.17,.8,0xffffff,`shade`,0,!0);for(let e of[-1,1])i.plane(.188*e,0,0,.49,.68,0xffffff,`shade`,0,!0);let c=i.build(n,!1),l=c.children[0];l.material=t.shade.clone(),l.renderOrder=2;let u=0,d,f,p;function m(){f=void 0,n.add(s),n.visible=s.visible=!1}function h(e,t){let i=e.recovery,a=Lt(e);n.visible=!0,r.forEach((t,n)=>{let r=jt(e,n);t.position.set(r.x,0,r.z)});let o=a&&a!==e.player?t[a.id-1].top:null,m=o||n;if(s.parent!==m&&m.add(s),s.visible=a!==e.player,c.visible=!a,o)s.position.set(0,.182,.217),s.rotation.set(Math.PI/2,0,0),s.scale.setScalar(.79);else if(!a){s.scale.setScalar(1),s.position.set(i.x,i.y+.025,i.z),s.rotation.set(0,-.27,0),(d!==i.x||f!==i.y||p!==i.z)&&(d=i.x,f=i.y,p=i.z,u=oa(e.yard,i.x,i.y,i.z)??0);let t=Math.max(0,i.y-u);c.position.set(i.x,u+(u<.001?.036:.003),i.z),c.rotation.y=s.rotation.y,l.material.opacity=.76/(1+t*3),c.scale.setScalar(1+Math.min(.36,t*.45))}}return{reset:m,update:h}}function Va(e){let t={value:0},n={value:0};function r(r){let i=r?6950:3450,a=new Ge,o=[],s=[],c=1389564,l=()=>(c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<i;e++){let e=[l()*44,l()*18,l()*44];o.push(...e),s.push(0),r||(o.push(...e),s.push(1))}a.setAttribute(`position`,new u(o,3)),a.setAttribute(`tip`,new u(s,1));let d=new ft({transparent:!0,depthWrite:!1,uniforms:{time:t,platform:n},defines:r?{FLAKE:1}:{},vertexShader:`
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
        }`}),f=r?new pt(a,d):new de(a,d);return f.frustumCulled=!1,f.renderOrder=5,e.add(f),f}let i=r(!1),a=r(!0);return(e,r,o)=>{t.value=e,n.value=r.archive?2:+!!r.platform,i.visible=r.id===`rain`,a.visible=r.id===`snow`;let s=o===0?.47:1;for(let e of[i,a])e.geometry.setDrawRange(0,Math.floor(e.geometry.attributes.position.count*s*.5)*2)}}function Ha(e,t,n,r){let{sun:i,sky:a}=t;i.color.setHex(r.sun),a.color.setHex(r.sky),a.intensity=r.fill,i.intensity=r.key,i.position.set(24,r.id===`sun`?13:r.id===`snow`?30:18,-37),i.shadow.needsUpdate=!0,e.environmentIntensity=r.env,e.backgroundIntensity=r.exposure,e.background=r.id===`haze`?new ot(r.fog):n.storm,e.backgroundRotation.y=r.id===`snow`?3.01:1.49,e.backgroundRotation.x=r.id===`snow`?.27:.315,e.fog.color.setHex(r.fog),e.fog.density=r.density,n.water.value=+!!r.wet,n.rainfall&&(n.rainfall.value=+(r.id===`rain`)),n.snow.value=+(r.id===`snow`),n.tread&&(n.tread.opacity=r.id===`snow`?.58:.79),n.road.roughness=r.wet?.76:1,n.road.normalScale.setScalar(r.id===`snow`?.42:.84)}var Ua=class e extends Ie{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new ot(8355711):new ot(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new ct,d=new P,p=new P,m=new P,h=new Ze,g=new P(0,0,-1),_=new ce,v=new P,b=new P,x=new ce,S=new Ze,C=new y(a,o,{samples:l,type:f}),T=new ft({name:c.name===void 0?`unspecified`:c.name,uniforms:w.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=C.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=S,this.material=T,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(p.setFromMatrixPosition(r.matrixWorld),m.setFromMatrixPosition(n.matrixWorld),h.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(h),v.subVectors(p,m),v.dot(d)>0&&this.forceUpdate===!1)return;v.reflect(d).negate(),v.add(p),h.extractRotation(n.matrixWorld),g.set(0,0,-1),g.applyMatrix4(h),g.add(m),b.subVectors(p,g),b.reflect(d).negate(),b.add(p),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(h),i.up.reflect(d),i.lookAt(b),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(i.projectionMatrix),S.multiply(i.matrixWorldInverse),S.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,p),u.applyMatrix4(i.matrixWorldInverse),_.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(x.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],x.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],x.z=-n.far,x.w=1):(x.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],x.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],x.z=-1,x.w=(1+a.elements[10])/a.elements[14]),_.multiplyScalar(2/_.dot(x)),a.elements[2]=_.x,a.elements[6]=_.y,i.isOrthographicCamera?(a.elements[10]=_.z-s,a.elements[14]=_.w-1):(a.elements[10]=_.z+1-s,a.elements[14]=_.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(C),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let f=n.viewport;f!==void 0&&e.state.viewport(f),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=function(){C.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};Ua.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Wa(){let e=7061,t=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296,n=R(768,768,(e,n,r)=>{e.fillStyle=`#39271f`,e.fillRect(0,0,n,r);let i=[`#be9467`,`#ceaa7e`,`#c6a175`,`#dab683`,`#b89268`,`#cfa976`,`#bf9162`,`#cea477`,`#b99972`];for(let a=0;a<9;a++){let o=Math.floor(r*a/9),s=Math.floor(r*(a+1)/9);e.save(),e.beginPath(),e.rect(0,o+1,n,s-o-2),e.clip(),e.fillStyle=i[a],e.fillRect(0,o,n,s-o);let c=t()*n,l=o+t()*42+18;for(let r=0;r<148;r++){let r=o+t()*110-12,i=t()*1.4+1,s=t()*n+90;e.strokeStyle=t()<.68?`#4d2f1a`:`#fff4d0`,e.globalAlpha=.04+t()*.2,e.lineWidth=t()*1.5+.3,e.beginPath();for(let n=Math.max(0,s-80-t()*720);n<=s;n+=4){let o=(n-c)/59,s=15*Math.exp(-o*o-Math.abs(r-l)/30)*Math.sign(r-l);e.lineTo(n,r+s+i*Math.sin(.022*n+.9*a)+1.3*Math.sin(.065*n+a)+t())}e.stroke()}e.globalAlpha=.48;for(let n=0;n<4;n++)e.beginPath(),e.ellipse(c,l,6+5*n,2+1.9*n,.04,0,2*Math.PI),e.lineWidth=.6+t()*1.5,e.fillStyle=e.strokeStyle=`#63472e`,n?e.stroke():e.fill();e.fillStyle=`#ffebbb`,e.fillRect(0,o+1,n,1),e.fillStyle=`#3a291b`,e.fillRect(0,s-3,n,2),e.restore()}e.save(),e.translate(n/2,r/2),e.globalAlpha=.77,e.fillStyle=`#b24d23`,e.fillRect(-389,-17,778,34),e.fillStyle=`#e8dfc2`;for(let t of[-1,1])e.fillRect(-389,t*22-2,778,4);e.strokeStyle=`#643f27`,e.lineWidth=4,e.beginPath(),e.arc(0,0,363,0,Math.PI*2),e.stroke(),e.fillStyle=`#362e25`,e.textAlign=`center`,e.font=`bold 19px monospace`,e.fillText(`BP   /   07`,0,309),e.fillRect(-64,318,128,3),e.restore();let a=e.getImageData(0,0,n,r),o=a.data;for(let e=0;e<o.length;e+=4){let i=e/4%n/n-.5,a=Math.floor(e/(4*n))/r-.5,s=Math.sqrt(i*i+a*a),c=(t()-.5)*28+Math.sin(a*650+i*19)*5,l=(s<.19?.67+Math.max(0,s-.16)*11:1)*(.8+.2*Math.min(1,(.5-s)*42));for(let t=0;t<3;t++)o[e+t]=o[e+t]*l+c}e.putImageData(a,0,0);for(let i=0;i<2400;i++)e.fillStyle=i%3?`#39221437`:`#ffe3bd66`,e.fillRect(t()*n,t()*r,t()*9+1,.4+t())});return new V({vertexColors:!0,map:n,bumpMap:n,bumpScale:.0025,roughness:.84,metalness:0})}function Ga(e){e.baffle=new V({vertexColors:!0,roughness:.88,metalness:.18,envMapIntensity:.11}),e.anodized=new V({vertexColors:!0,roughness:.48,metalness:.64,envMapIntensity:.75});let t=R(384,384,e=>{let t=e.createRadialGradient(187,183,12,192,192,193);for(let[e,n]of[[0,`#30677311`],[.69,`#1f596928`],[.83,`#28546151`],[.94,`#0b293d96`],[.982,`#192834d0`],[1,`#03090dec`]])t.addColorStop(e,n);e.fillStyle=t,e.fillRect(0,0,384,384);let n=e.createLinearGradient(105,0,288,377);for(let[e,t]of[[0,`#dc8464b0`],[.2,`#b34d6430`],[.39,`#9966af04`],[.7,`#196e8d00`],[1,`#8ae2ec58`]])n.addColorStop(e,t);e.fillStyle=n,e.fillRect(0,0,384,384),e.strokeStyle=`#baeff06c`,e.lineWidth=1.6,e.beginPath(),e.arc(191,191,183,.7,2.01),e.stroke();for(let t=0;t<85;t++){let n=t*3.817,r=146+40*Math.sin(81*t)**2;e.fillStyle=t%3==0?`#dfffff52`:`#06172a3a`,e.beginPath(),e.arc(192+r*Math.cos(n),192+r*Math.sin(n),.38+t%4*.18,0,7),e.fill()}});e.coating=new L({map:t,transparent:!0,depthWrite:!1,side:2,toneMapped:!1})}function Ka(e,t,n){let r=2370612,i=5002842,a=1053721,o=7766667,s=n?.8:1,c=n?-.042:-.031,l=(n,r,i=`anodized`)=>{let a=new v(n.map(([e,t])=>new p(e*s*.001,t*s*.001)),80);e.put(a,0,t,c,r,i,[W,0,0])},u=(n,r,i,a,o=`anodized`)=>e.put(new ze(n*s*.001,i*s*.001,6,80),0,t,c+r*s*.001,a,o);l([[46,-53],[49,-53],[51,-50],[51,-40],[50,-37],[50,25],[53,29],[53,43],[51,46],[45,46],[44,44],[44,39],[42,37],[42,34]],r),l([[42,34],[40,33],[39,29],[43,-42],[44,-51],[46,-53]],856599,`baffle`);for(let e=0;e<7;e++)u(39.92+e*.56,27-e*9.8,.74,e%3?2238768:3291195,`baffle`);for(let[e,t,n,r]of[[51,45.7,.56,i],[49.7,46,.53,a],[46,46,.54,5199454],[43,38,.9,527377],[41.7,35,.47,o],[39.2,30,.45,2835533],[51,-43,.67,i],[50,-33,1.3,a],[50,22,1.4,a]])u(e,t,n,r);e.put(new Me(.0425*s,80),0,t,c-.024*s,0xffffff,`coating`),e.put(new Me(.043*s,80),0,t,c-.027*s,6588301,`lens`),e.box(0,.054,c,.073,.012,.111,r,`anodized`,.002),e.box(0,t-.049*s,c,.064*s,.014*s,.085*s,r,`anodized`,.004);for(let n of[-1,1]){e.box(n*.023*s,t-.049*s,c,.011*s,.026*s,.065*s,r,`anodized`,.002,[0,0,-n*.39]),e.cyl(n*.034,.056,c,.007,.012,i,`iron`,`x`,12);let l=n*.022*s,u=t-.049*s;e.cyl(l,u,c+.043*s,.0038*s,.002,o,`anodized`,`z`,18),e.cyl(l,u,c+.044*s,.002*s,.002,a,`baffle`,`z`,6),e.box(n*.049*s,t,c+.01,.009*s,.042*s,.046*s,r,`anodized`,.007)}for(let n of[!1,!0]){let l=+!n,u=+!!n,d=(r,i,a,o)=>e.cyl(l*r*s,t+u*r*s,c,.001*i*s,a*s,o,`anodized`,n?`y`:`x`,36);d(.051,19,.012,r),d(.057,16,.004,a),d(.06,17,.002,o),d(.067,18,.013,3160129),d(.074,15,.002,i),d(.075,12,.001,a);for(let n=0;n<36;n++){let a=n*Math.PI/18,o=.018*s*Math.cos(a);e.box(.067*s*l+u*o,t+.067*s*u+l*o,c+.018*s*Math.sin(a),s*(l?.012:.0016),s*(l?.0016:.012),.0018,n%4?r:i,`anodized`)}for(let n=-3;n<4;n++)e.box((l*.052+n*u*.003)*s,t+(u*.052+n*l*.003)*s,c+.0183*s,l?.0035:7e-4,u?.0035:7e-4,5e-4,n===0?0xf4a259:o,`iron`)}for(let n=0;n<36;n++){let r=n*Math.PI/18;(n%9==0||n%9==4)&&e.box(Math.sin(r)*.047*s,t+Math.cos(r)*.047*s,c+.0462*s,.003*s,.004*s,6e-4,a,`baffle`,0,[0,0,-r]),n%9==0&&e.box(Math.sin(r)*.051*s,t+Math.cos(r)*.051*s,c+.0464*s,.0012,.0028,6e-4,n===0?0xff9143:o,`iron`,0,[0,0,-r])}e.box(0,t-.049*s,c+.045*s,.022*s,.0068*s,.003,a,`baffle`,6e-4);for(let n=0;n<8;n++)e.box((n-3.5)*.002*s,t-.049*s,c+.0468*s,n%3?45e-5:.001,.0027*s,3e-4,o,`iron`)}function qa(){let e=R(512,512,(e,t,n)=>{let r=e.createImageData(t,n),i=2037,a=()=>(i=Math.imul(1664525,i)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<r.data.length;e+=4){let t=165+a()*89;r.data.set([t,t,t,255],e)}e.putImageData(r,0,0);for(let r=0;r<3400;r++){let r=a()*t,i=a()*n;e.strokeStyle=a()<.5?`#fff9`:`#0305064b`,e.lineWidth=a()*1.16,e.beginPath(),e.moveTo(r,i),e.lineTo(r+a()*10,i-a()*3),e.stroke()}});return e.wrapS=e.wrapT=Te,e.repeat.set(1.4,1.6),e}function Ja(e){Ga(e),e.timber=Wa();let t=qa();e.lens=new Ce({vertexColors:!0,metalness:.2,roughness:.17,opacity:.18,transparent:!0,depthWrite:!1,side:2,envMapIntensity:.82}),e.gun.onBeforeCompile=t=>{t.vertexShader=`varying vec3 pointOnGun;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
pointOnGun=position;`),t.fragmentShader=`varying vec3 pointOnGun; uniform sampler2D grit;
`+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
    vec2 st = vec2(pointOnGun.x+pointOnGun.z*.69,pointOnGun.y+pointOnGun.z*.56);
    float grain=texture2D(grit,st*3.17).r;
    float worn=smoothstep(.152,.21,grain);
    diffuseColor.rgb *= .72+grain*2.23;
    diffuseColor.rgb+=vec3(.049,.044,.041)*worn;
    `),t.uniforms.grit={value:e.road.map}},e.gun.map=t,e.gun.bumpMap=t,e.gun.bumpScale=13e-5,e.gun.normalScale.set(.42,.42),e.gun.roughness=.83;let n=R(512,512,e=>{e.fillStyle=`#b3b6bb`,e.fillRect(0,0,512,512);for(let t=0;t<512;t+=4)for(let n=0;n<512;n+=4)e.fillStyle=(n+t)%8?`#d5d8db`:`#8a8d8e`,e.fillRect(n,t,3,3)});n.wrapS=n.wrapT=Te;for(let r of[`rubber`,`iron`,`fabric`]){let i=e[r];i.map=r===`fabric`?n:t,i.bumpMap=i.map,i.bumpScale=23e-5}e.road.roughness=.76,e.location={value:0},e.skyTime={value:0};let r=`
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
       #include <opaque_fragment>`)};for(let t of[e.steel,e.wall,e.plain,e.timber])t.onBeforeCompile=t=>{t.uniforms.solarTime=e.skyTime,t.uniforms.snowpack=e.snow,t.uniforms.siteId=e.location,t.uniforms.rainSurface=e.water,t.vertexShader=`varying vec3 location; varying float faceUp;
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
    `),t.uniforms.grit={value:e.road.map}}}function Ya(e,t){let n={...Ua.ReflectorShader,vertexShader:`varying vec2 surface;
`+Ua.ReflectorShader.vertexShader.replace(`void main() {`,`void main() {surface = position.xy;`),fragmentShader:`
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
   }`},r=new Ua(new gt(48,64),{textureWidth:640,textureHeight:384,clipBias:.002,multisample:0,shader:n});return r.material.uniforms.stone={value:t.steel.roughnessMap},r.material.uniforms.norms={value:t.road.normalMap},r.material.uniforms.dropTime=t.skyTime,r.material.uniforms.rainfall=t.rainfall={value:0},r.material.transparent=!0,r.material.depthWrite=!1,r.renderOrder=1,r.rotation.x=-W,r.position.y=.034,e.add(r),r}function Xa(e,t,n){let r=new K(t);function i(n,r,i,a,o){let c=new l(new s({map:t.glow,transparent:!0,blending:2,depthWrite:!1,color:a,opacity:.47,fog:!1}));c.position.set(n,r,i),c.scale.set(o,o,1),e.add(c)}if(n===2){for(let t of[-1,1]){for(let[n,r,a]of[[-7.21,2.59,20],[9.9,2.59,10]]){i(t*n,r,t*a,0xff9f41,4);let o=new xe(0xffa247,53,12,2);o.position.set(t*(n-Math.sign(n)*.42),r,t*a),e.add(o)}i(-13.9*t,13.01,20*t,0xff2511,1.35)}return}if(n){for(let t of[-1,1]){let n=new xe(8967423,112,15,2);n.position.set(0,4.54,t*16.2),e.add(n),i(0,4.91,t*16.3,8645119,5);let a=new xe(0xff7233,91,14,2);a.position.set(t*8.8,4.9,t*5),e.add(a);for(let e of[-1,1]){let n=t===1?e<0?-13.2:15.6:e<0?-15.6:13.2;for(let e of[-1,1])i(n,3.92,(Math.abs(n)===13.2?19.1:10.4)*t+e*(Math.abs(n)===13.2?5.42:4.71),0xeb9b52,5.36);for(let n=0;n<4;n++){let a=22*t,o=e*(6+n*7),s=t*24.5;r.box(s,3.48,o,.57,.22,.55,4807015,`steel`),r.cyl(s,6.03,o,.124,5.08,3623251,`iron`),r.box((a+s)/2,8.54,o,2.81,.18,.185,3623251,`iron`),r.rod([s,7.32,o],[a+t*.34,8.5,o],.072,5793651,`iron`);for(let e of[4.28,7.3,8.38])r.cyl(s,e,o,.16,.1,7438480,`steel`);r.box(a,8.8,o,.266,.447,1.27,2238765),r.box(a-t*.13,8.81,o,.094,.31,1.09,0xe2faff,`light`),i(a-t*.21,8.83,o,9624831,4.5)}i(e*9,16.44,t*32.2,0xff5124,3)}i(3,9.1,t*30,7976657,21)}r.build(e,!1);return}for(let t of[-1,1]){for(let e of[-1,1]){let n=e*6.94,a=13.1*t;r.cyl(n,6.11,a,.16,.44,2765882),r.cyl(n,6.47,a,.119,.271,0xffeb9b,`light`),i(n,6.46,a+.16*t,0xff7717,2.9),i(n,6.46,a-.16*t,0xff7b24,1.3);for(let e=0;e<5;e++)r.box(n,4.7+e*.33,a,.37,.051,.38,5591889,`steel`);for(let i=0;i<4;i++)r.box(n+e*.21,4.7+i*.34,a+.255*t,.046,.046,.044,0x9d9b85);for(let t=0;t<2;t++)r.box(e*5.18,5.04+t*.305,a,4.4,.075,.42,4735547,`steel`),r.box(e*5.18,5.67+t*.195,a,4.4,.037,.057,7628371);for(let t=0;t<6;t++)r.box(e*(t+2),5.51,a,.054,.73,.044,6445391)}for(let e=0;e<3;e++){let n=-9.57*t,a=t*(14.7+3.25*e);r.box(n,5.45,a,.3,.17,1.34,4146503),r.box(n+.161*t,5.392,a,.038,.084,1.15,0xffe1b0,`light`),i(n+t*.22,5.38,a,0xff943e,2.4)}let n=new xe(0xffa957,43,13,2);n.position.set(-8.55*t,5.2,t*17.6),e.add(n);let a=new xe(0xff9c43,81,16,2);a.position.set(t*6.8,6.85,t*13.92),e.add(a);for(let e of[-1,1])r.box(-8.87*t,5.28,18*t+e*4.37,1.44,.115,.094,2304041),r.box(-8.22*t,5.17,18*t+e*4.37,.51,.195,.86,2368804,`plain`,0,[0,0,.29*t]),r.box(-8.22*t,5.05,18*t+e*4.37,.48,.077,.73,0xffebb3,`light`,0,[0,0,.29*t]),i(-8.14*t,5.04,18*t+e*4.37,0xff9d4a,2.3),i(-8*t,4.64,18*t+e*4.37,0xff9a3c,4.2);for(let e=0;e<5;e++){let n=e*9-18,a=-t*31.87;r.box(n,3.41,a,.47,.38,.25,2567473),r.box(n,3.41,a+t*.16,.29,.16,.088,0xffddad,`light`),i(n,3.41,a+t*.27,0xff7930,3.8)}}r.build(e,!1),i(18,10,-26,0xff8d32,20),i(19,11,-26,0xffc483,5.5),i(32,23,-46,0xff971d,29),i(-21,28.8,-44,0xff3411,3.1),i(9,7,-48,0xff8033,19),i(6,6,-19,0xff7630,14),i(-3,8,-30,0xff9c4d,13);let a=new s({map:t.glow,color:7372946,opacity:.088,transparent:!0,depthWrite:!1});for(let t of[-1,1])for(let n=0;n<6;n++){let r=new l(a);r.position.set((n-3)*8,3+n*.52,t*(30+n*3)),r.scale.set(43,10,1),e.add(r)}}function Za(e,t,n){let r=2752,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;function a(t,n,r,i,a,o){e.lineWidth=a,e.strokeStyle=o,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()}e.lineCap=`round`;for(let e=0;e<4;e++){let r=(e+.5)*t/4,o=n-14,s=t=>r+7*Math.sin(t*3+e*4)+t*4;for(let e=0;e<90;e++)a(s(e/90),8+e*o/90,s((e+1)/90),8+(e+1)*o/90,2+e*.126,`#40332a`);for(let e=80;e>=0;e--){let t=e/91,n=12+t*o;for(let e of[-1,1]){let r=(10+t**.83*218)*(.35+.67*i()),o=.11+.36*i(),c=i(),l=c<.34?`#142829`:c<.58?`#273f3e`:`#365353`,u=c<.34?`#435f69`:c<.58?`#748f9b`:`#a1bbc6`,d=s(t);a(d,n,d+r*e,n+r*o,1+2*t,l);for(let s=0;s<32;s++){let c=s/32,f=d+r*c*e,p=n+o*r*(c+.22*Math.sin(c*3)),m=(5+28*t)*(.3+i())*(1-.61*c);a(f,p,f+m*.93*e,p+m*(.48+i()),1.7+3*i(),l),a(f,p,f+m*e,p-m*i(),1.4+2.8*i(),l),i()<.58&&a(f,p-1,f+m*e,p-m*(.08+i()*.52),.7+1.6*i(),u)}}}}}function Qa(e,t){t.spruce=new L({map:R(2048,1024,Za),vertexColors:!0,side:2,alphaTest:.36});let n=191,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;for(let t=0;t<314;t++){let n=t%2?-1:1,i=t%4<2,a=i?(26+r()*22)*n:r()*87-43.5,o=i?r()*74-37:(34+r()*21)*n;if(o>5&&o<17&&Math.abs(a)<36)continue;let s=5.3+r()*12.7,c=s*(.37+.19*r()),l=r()*Math.PI;for(let n=0;n<2;n++){let r=new gt(c,s),i=r.attributes.uv;for(let e=0;e<4;e++)i.setX(e,((t+n)%4+i.getX(e))/4);e.put(r,a,s/2-.38,o,t%2?0xe4ebf3:0xf8f7de,`spruce`,[0,l+n*Math.PI*.5,0])}}}function $a(e){let t=new L({vertexColors:!0,side:2});return t.onBeforeCompile=t=>{t.uniforms.rockMap={value:e.wall.map},t.uniforms.rockRelief={value:e.steel.roughnessMap},t.vertexShader=`varying vec3 terrain;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 terrain=position;`),t.fragmentShader=`varying vec3 terrain; uniform sampler2D rockMap; uniform sampler2D rockRelief;
`+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        vec2 uv=vec2(atan(terrain.x,terrain.z)*11.+terrain.y*.15,terrain.y*.091);
        float seam=texture2D(rockRelief,uv*.36).g-.5;
        uv+=seam*vec2(.04,.12);
        float relief=texture2D(rockRelief,uv*1.18).g;
        vec3 base=texture2D(rockMap,uv*.7).rgb;
        float broken=texture2D(rockMap,uv*2.5).r;
        float veins=texture2D(rockRelief, vec2(uv.x*.58,uv.y*2.4+seam+uv.x*.22)).g;
        float deposit=smoothstep(.20,.46,diffuseColor.b+.47*seam+.26*(relief-.5)+broken*.21+.33*(veins-.5));
        vec3 face=(base*.49+vec3(.027,.043,.064))*(.24+.71*relief+.52*veins)*vec3(.77,.82,.87);
        vec3 frost=diffuseColor.rgb*(.53+.47*relief+.24*veins)+broken*.21+vec3(.067,.092,.12);
        diffuseColor.rgb=mix(face,frost,.11+.89*deposit);
      `).replace(`#include <fog_fragment>`,`
        float mist=1.-exp(-.27*fogDensity*fogDensity*vFogDepth*vFogDepth);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,min(.93,mist+.08));
      `)},t}var Z=2306106,eo=6910841,to=0xe3dbc7,no=0xffb65f,ro=0xe34223,io=1252902,ao=[-1,1];function oo(e,t,n,r,i,a){for(let o of[!0,!1])e.box(t,n,r+i*.012,a*(o?.31:1),a*(o?1:.31),.018,0xffffff)}function so(e,t){let{x:n,z:r,w:i,h:a,d:o,paint:s}=t,c=s<2;e.box(n,a/2,r,i,a,o,0xc2beb4,`wall`),e.box(n,a*.67,r,i+.06,a*.62,o+.06,7753785,`steel`);for(let t of[.27,2.78,a-.19])e.box(n,t,r,i+.19,.17,o+.17,Z);for(let t of ao){let l=n+t*i/2,u=r+t*o/2,d=t<0?Math.PI:0;e.box(n-.8,.14+1.18,u+.055*t,4.55,2.6,.11,Z),e.box(n-.8,1.23,u+.126*t,4.16,2.46,.06,8817033,`steel`);for(let r=1;r<=13;r++)e.box(n-.8,r*.18,u+.162*t,4.18,.021,.021,3818054);for(let r=0;r<4;r++)e.box(n-2.27+r*.98,1.66,u+.18*t,.8,.3,.035,io,`glass`);e.box(n+2.44,1.24,u+.052*t,1.45,2.48,.15,ro,`steel`),e.box(n+2.44,1.74,u+.132*t,.87,.57,.028,io,`glass`),e.box(n+2.1,.93,u+.178*t,.26,.036,.036,to);for(let r of ao){e.box(n+r*(i*.5-.2),a*.5,u+.06*t,.22,a,.19,Z),e.cyl(n-.8+r*2.36,.55,u+.24*t,.068,1.09,0xffb228);for(let i=0;i<2;i++)e.cyl(n-.8+r*2.36,.72+i*.18,u+.24*t,.069,.09,Z)}for(let[d,f,p]of[[!0,l,o],[!1,u,i]]){let i=(i,a,o,s,c,l,u=`plain`,p=.08)=>e.box(d?f+t*p:n+i,a,d?r+i:f+t*p,d?c:s,o,d?s:c,l,u),o=Math.ceil(p/.225);for(let e=0;e<o;e++)i((e+.5-o*.5)*p/o,(a+2.8)/2,a-2.84,p/o-.023,.083,[9462592,0xa07a56,0x9f7250,8409908,0xb8865c][(e*7+s)%5]);i(0,3.8,1.36,p-.82,.11,Z,`plain`,.15);for(let e=0;e<8;e++){let t=p/8-.12,n=(e-3.5)*t,r=(e*7+s)%5<2;i(n,3.82,1.08,t-.09,.042,r?0xc9874c:3033430,r?`light`:`glass`,.23),i(n,4.07,.048,t,.046,Z,`plain`,.262),r&&i(n,4.27,.08,t-.17,.05,0xffddad,`light`,.256)}i(0,3.06,.09,p,.36,eo,`steel`,.21),d&&(i(0,1.6,1.25,p*.84,.12,1978943,`plain`,.075),e.label(c?`CABLE STATION`:`RIDGE 09`,l+t*.16,1.64,r,p*.61,.61,to,t*W),i(0,2.66,.16,2.5,.34,Z,`plain`,.25),i(0,2.59,.065,2.26,.14,0xffcc73,`light`,.43))}c&&(e.box(n,5.42,u+t*.25,i*.81,1.41,.21,Z),e.label(`S U M M I T`,n,5.43,u+t*.375,i*.63,.81,to,d));for(let r of ao){let a=n+r*i*.32;e.box(a,3.07,u+t*.155,1.15,.14,.29,Z),e.box(a,3.01,u+t*.235,.98,.046,.128,0xffd49d,`light`)}for(let n=1;n<a;n+=1.27)e.cyl(l+.34*t,n,r-o*.43,.096,.067,Z,`iron`),e.box(l+t*.16,n,r-o*.43,.33,.062,.05,Z);e.rod([l+.34*t,a-.33,r-o*.43],[l+.68*t,a,r-o*.43],.076,eo,`iron`);let f=.24,p=(i/2+.77)/Math.cos(f),m=a+.09+Math.sin(f)*p/2,h=[0,0,-t*f];e.box(n+t*(i/4+.385),m,r,p,.31,o+1.34,Z,`steel`,0,h);for(let a=-5;a<=5;a++)e.box(n+t*(i/4+.385),m+.17,r+a*(o+1)/10,p,.083,.065,eo,`steel`,0,h);e.box(l+t*.69,a+.08,r,.14,.27,o+1.49,Z);for(let n=0;n<4;n++){let i=r+(n-1.5)*o*.29;e.rod([l,a-.8,i],[l+.68*t,a,i],.07,Z)}e.box(l,a+.021,r,.155,.22,o+.08,6112815,`steel`);for(let t=0;t<5;t++)e.box(n,a+.16+t*.26,u,i*(1-t*.2),.28,.16,7819832,`steel`);e.cyl(l+.34*t,a/2,r-o*.43,.076,a,eo,`iron`)}if(e.cyl(n+2.4,a+1.08,r-1.5,.24,2.46,Z,`iron`),e.cyl(n+2.4,a+2.39,r-1.5,.355,.09,Z),c){e.cyl(n-1,a+3.5,r,.085,5.26,eo);for(let t=0;t<5;t++)e.cyl(n-1,a+4.25+t*.22,r,.033,1.94-t*.25,Z,`plain`,`x`);e.cyl(n-1,a+6.21,r,.076,.14,0xff3b20,`light`)}}function co(e,t){let{x:n,z:r,w:i,d:a,h:o,paint:s}=t,c=s?5794149:0xdbc4a2;e.box(n,o*.5,r,i,o,a,c,`steel`);for(let t of[.17,o-.13])e.box(n,t,r,i+.08,.22,a+.08,Z);for(let t of ao){let l=r+t*a/2,u=n+t*i/2,d=t<0?Math.PI:0;e.box(n-i*.19,1.3,l+.04*t,i*.5,1.78,.075,io);for(let r=0;r<12;r++)e.box(n-i*.19,.5+r*.14,l+.096*t,i*.47,.06,.13,eo,`steel`,0,[t*.35,0,0]);e.box(n+i*.26,1.37,l+.039*t,i*.27,1.45,.095,Z),e.box(n+i*.26,1.54,l+.104*t,i*.21,.32,.037,ro),e.label(`HIGH VOLTAGE`,n+i*.26,1.55,l+.129*t,i*.19,.16,to,d);for(let r=0;r<3;r++)e.cyl(n+i*.26+(r-1)*.145,1.17,l+.139*t,.041,.065,r?no:4846288,`light`,`z`,8);for(let n of ao)e.box(u,1.32,r+n*(a/2-.09),.13,2.61,.15,Z),e.box(u+t*.064,1.36,r+n*a*.37,.09,2.12,.088,eo,`iron`);e.box(u+.04*t,1.46,r,.08,1.84,a*.64,c,`steel`),e.label(`09`,u+.094*t,1.45,r,1.01,1.09,s?to:Z,t*W),e.cyl(n+t*i*.21,o+.073,r,.475,.17,Z),e.cyl(n+t*i*.21,o+.16,r,.34,.04,eo,`iron`);for(let a=0;a<7;a++)e.box(n+t*i*.21,o+.19,r+(a-3)*.096,.73,.033,.033,io)}}function lo(e,t){let n=[],r=[],i=[],a=e=>Math.sin(e*5+.6)*6+Math.sin(e*13)*5+Math.sin(e*35+1.7)*3+Math.sin(e*73);function o(e,t){let n=e/832*Math.PI*2,r=t/46,i=n+.027*Math.sin(6*r+13*n)*Math.sin(r*Math.PI),o=43+r*37+3*Math.sin(55*n+4*r)+2*Math.cos(21*n-5*r)+.27*Math.cos(n*297+r*84)+.28*Math.sin(176*n+7*r),s=-3+(30+a(i)+2*Math.sin(39*r+17*n)+4*Math.sin(9*n-2*r))*r+.37*Math.cos(51*n+120*r)+.66*Math.sin(166*n+40*r)+.53*Math.cos(99*n-24*r);return new P(o*Math.sin(n),s,o*Math.cos(n))}for(let e=0;e<832;e++)for(let t=0;t<=46;t++){let i=o(e,t);if(n.push(i.x,i.y,i.z),t===46)continue;let a=e*47+t,s=(e+1)%832*47+t;r.push(a,s,s+1,a,s+1,a+1)}let s=new Ge;s.setAttribute(`position`,new u(n,3)),s.setIndex(r),s.computeVertexNormals();let c=s.attributes.normal;for(let e=0;e<c.count;e++){let t=n[3*e+1],r=Math.abs(c.getY(e)),a=.56+.27*c.getX(e)-.18*c.getZ(e)+.22*r,o=(.14+nt.clamp((t-11)*.038+(r-.44)*1.05,0,1)*.75)*Math.max(.23,a);i.push(.82*o,.92*o,o)}s.setAttribute(`color`,new u(i,3)),G(e,s,$a(t))}function uo(e,t,n){e.box(0,-2.66,0,2.37,.97,1.97,ro,`plain`,.15),e.box(0,-3.11,0,2.21,.21,1.79,Z,`plain`,.08),e.box(0,-1.64,0,2.34,1.39,1.91,2374472,`glass`,.16),e.box(0,-.98,0,2.45,.2,2.02,Z,`plain`,.077);for(let t of ao){e.box(0,-2.62,.997*t,.032,.82,.019,Z),e.box(1.181*t,-2.61,0,.029,.89,.038,Z),e.box(1.192*t,-2.35,0,.019,.077,1.79,to),e.box(.143*t,-2.69,t*1.029,.05,.253,.056,eo,`iron`),e.cyl(.143*t,-2.791,t*1.038,.034,.045,Z,`iron`,`z`,8),e.box(0,-3.211,.62*t,1.81,.054,.165,eo,`steel`);for(let n=0;n<7;n++)e.box((n-3)*.17,-3.23,t*.43,.087,.052,.41,Z);e.label(`RIDGE 09`,1.214*t,-2.75,.42,.57,.146,to,t*W),e.box(0,-2.34,t*.99,2.26,.078,.026,to),e.label(n,t*.71,-2.68,t*1.001,.46,.29,to,t>0?0:Math.PI),oo(e,-t*.76,-2.68,t*.997,t,.426);for(let n of[-1,0,1])e.box(n*1.02,-1.63,t*.95,.058,1.28,.049,Z),e.box(t*1.17,-1.63,n*.76,.046,1.28,.054,Z);for(let n of ao)e.box(.54*n,-1.96,t*.971,.91,.046,.042,eo,`iron`),e.box(.45*n,-2.926,t*.985,.439,.047,.036,to),e.box(t*1.168,-1.96,.428*n,.042,.042,.716,eo,`iron`);e.rod([t*.68,-.93,0],[.04,-.18,0],.063,eo,`steel`),e.cyl(t*.23,0,0,.107,.144,Z,`iron`,`z`),e.box(0,-.99,t*.99,.28,.072,.064,0xffca86,`light`)}return e.box(0,-.096,0,.79,.21,.21,Z),e.build(t,!1)}function fo(e,t,n){lo(t,n),Qa(e,n);let r=e=>10.8+.0032*e*e;for(let t of ao){let n=26*t;e.cyl(n,6.39,11,.57,12.78,5464688,`steel`,`y`,10,1),e.box(n,12.35,11,1.2,.55,8,Z);for(let t of[8,14]){e.rod([n,9.36,11],[n,12.33,t],.14,eo),e.box(n,12.55,t,4.6,.39,.35,eo);for(let r=-3;r<=3;r++)e.cyl(n+r*.61,12.77,t,.245,.42,Z,`iron`,`z`,9)}}for(let t of[8,14])for(let n=-36;n<36;n+=2)for(let i of[0,.42])e.rod([n,r(n)+i,t],[n+2,r(n+2)+i,t],i?.026:.039,Z,`iron`,6);for(let t of ao){let n=t*19,r=-35*t;e.cyl(n,5,r,.93,10,eo,`steel`,`y`,10,1.6),e.cyl(n,9,r,3,.45,Z),e.ball(n,11,r,2.77,2.77,2.77,0xe5e6e1,`wall`),e.cyl(n-5,10,r,.106,20,Z);for(let t=0;t<8;t++)e.cyl(n-5,6.63+t*1.63,r,.119,.83,ro);e.cyl(n-5,20.2,r,.12,.21,0xff351a,`light`)}e.build(t,!1);let i=[`09`,`04`,`02`,`07`].map(e=>uo(new K(n),t,e));return e=>i.forEach((t,n)=>{let i=(n%2?-1:1)*((e*2.68+(n%2?35:28)+Math.floor(n/2)*33)%66-33);t.position.set(i,r(i),n%2?8:14),t.rotation.x=Math.sin(e*.97+n*2)*.017})}var po=2635328,mo=0xe09d31,ho=0xbabdb6,go=3694698,_o=1055008,vo=0xc75329,yo=0xffbd63,bo=4587441,xo=8488840,So=[-1,1];function Co(e,t){let n=new ft({uniforms:{clockTime:t.skyTime,storm:t.water},vertexShader:`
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
      }`}),r=G(e,new gt(280,214,86,88),n,0,-3.1,-45);r.rotation.x=-W}function wo(e,t,r){e.environment=t.sky,e.fog=new b(7837103,.006);let i=new ae(ho,7432024,1.65),a=new n(yo,2);a.target.position.set(0,0,-20),a.castShadow=!0,Object.assign(a.shadow.camera,{left:-58,right:58,bottom:-60,top:60,near:.2,far:195}),a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.024,a.shadow.bias=-18e-5,a.shadow.autoUpdate=!1,e.add(a,a.target,i);let o=I(e,0,-5,-55);lo(o,t),o.scale.set(3.24,.78,2.76),Co(e,t);let s=new K(t),c=(e,t,n,r,i,a,o=po)=>s.box(e,t,n,r,i,a,o,`iron`),l=(e,t,n,r=yo,i=1.95)=>{s.ball(e,t,n,.125,.114,.125,r,`light`),s.plane(e,t,n+.16,i,i,r,`aura`)},u=(t,n,r,i,a,o)=>{let s=new xe(i,a,o);return s.position.set(t,n,r),e.add(s),s};s.box(0,-2.5,-68,226,5,8,4541267,`wall`),s.box(0,-2.5,-56,116,5,32,7503749,`wall`),s.box(0,-.055,-56,116,.11,32,0x9b9f9c,`road`),c(0,-.13,-39.98,116,.22,.18,xo);for(let e=-17;e<=17;e++){let t=e*3.11;s.box(t,-1.64,-39.91,2.95,2.9,.14,e%3?8025968:9275265,`wall`),c(t,-1.76,-39.7,1.06,2.56,.37,_o);for(let e of So){c(t+.32*e,-1.76,-39.47,.061,2.56,.105,po);for(let n=0;n<3;n++)s.cyl(t+e*.396,-.74-.86*n,-39.386,.047,.07,xo,`iron`,`z`,8)}e%2==0&&(s.cyl(t,.224,-40.6,.22,.48,mo,`iron`),s.cyl(t,.47,-40.6,.28,.095,mo),c(t,.065,-40.6,.86,.122,.67)),c(t,.57,-40.4,.047,1.18,.047,xo),e%3==0&&(c(t,.178,-39.85,.29,.55,.34,po),l(t,.28,-39.65,yo,1.02))}for(let e of[.53,1.1])c(0,e,-40.4,106,.044,.044,0xa7a999);for(let e of[-20.32,-7.86,7.86,20.32]){for(let t of So)c(e+t*.39,-1,-39.02,.066,4.1,.066,mo);for(let t=0;t<11;t++)c(e,.31-t*.32,-39,.84,.052,.065,mo);s.put(new ze(.36,.079,8,30),e+1.4,1.08,-40.23,vo);for(let t of So)c(e+1.4+t*.35,1.08,-40.14,.151,.12,.024,ho)}for(let e of r.blocks){let{x:t,z:n,w:r,h:i,d:a,top:o,kind:u}=e,d=n+a*.5;if(u!==`receiver`&&u!==`reel`){if(s.box(t,o-i*.5,n,r,i,a,u===`gallery`?7504010:u===`radio`||u===`switch`?4805721:0xb1ada0,u===`deck`?`road`:[`switch`,`radio`,`pier`].includes(u)?`steel`:`wall`),u===`pier`){for(let e of So)c(t+e*.69,.93,d,.098,i,.12);for(let e=0;e<4;e++)c(t,.39+e*.3,d+.028,1.28,.061,.04);c(t,i+.012,n,r+.045,.11,a+.045,po),s.plane(t,.019,n,3.4,2.6,0,`shade`,0,!0)}if(u===`tower`){s.label(`05`,t,7.1,d+.036,3.55,4.35,vo),c(t,o,n,r+.21,.25,a+.16);for(let e of So)c(t+e*2.76,5.92,d+.12,.16,12.16,.16,xo);for(let e of So)c(t+e*.74,13.5,d-1,.13,3.2,.13);for(let e=0;e<9;e++)c(t,12.42+e*.275,d-1,1.58,.05,.06);c(t,15,d-1,2.23,.19,2.3),l(t,15.47,d-1,bo,3.8);for(let e=0;e<13;e++)c(t-2.04+Math.sin(e*8)*.13,11-e*.46,d+.028,.085,.97,.045,8480859);l(t,3.8,d+.26)}}}for(let e=-2;e<=2;e++){let t=e*8.48;c(t,3.11,-51.38,7.88,6.21,.41),s.box(t,2.87,-51.15,7.42,5.45,.18,8554891,`steel`);for(let e=0;e<28;e++)c(t,.24+e*.195,-51.032,7.45,.044,.048,4605768);for(let e of So)c(t+e*3.93,3.71,-50.91,.23,7.46,.56),c(t+e*3.93,.51,-50.61,.26,.94,.077,mo);c(t,5.96,-50.86,2.35,.13,.84),s.box(t,5.87,-50.48,1.94,.11,.085,yo,`light`),s.plane(t,5.85,-50.23,5.9,3.45,yo,`aura`),e%2==0&&u(t,5.62,-49.91,yo,62,13)}c(0,6.48,-50.94,45,.24,1.52);for(let e=-14;e<=14;e++)c(e*1.56,7.11,-50.25,.052,1.25,.063,xo);for(let e of[6.97,7.68])c(0,e,-50.25,44,.063,.063,xo);c(0,8.93,-55,46,.49,11,go);for(let e=0;e<65;e++)c(e*.701-22.48,9.22,-55,.088,.21,11,3163210);s.box(12.91,9.96,-52,17.6,4.8,6.55,ho,`wall`),s.box(12.91,10.59,-48.62,17.46,2.66,.23,2503223,`glass`);for(let e=0;e<16;e++){let t=4.94+1.05*e;s.box(t,10.63,-48.43,.98,2.44,.072,e%4?0xf5c780:9729888,e%4?`light`:`glass`),c(t,9.65+e%3*.22,-48.32,.99,.75,.18,e%2?4606534:po),c(t+.5,10.56,-48.29,.074,2.9,.125)}c(12.9,12.39,-52,18.51,.34,7.99,go);for(let e=0;e<4;e++){let t=6.82+e*3.91;c(t,14.04,-51,.088,4.6-e*.42,.08),c(t,14.65,-51,1.34,.055,.08)}for(let e of So){let t=34*e;for(let e of So)c(t+4.35*e,3.85,-46,.51,7.69,.89,mo),c(t+4.35*e,.58,-46,.73,1.16,1.34);c(t,7.73,-46,10.11,.9,1.29,mo),c(t,7.21,-46,1.56,.7,1.24);for(let e of So)c(t+e*.25,5.93,-46,.039,2.55,.065);c(t,4.59,-46,.62,.7,.61,mo);for(let t=0;t<9;t++)s.rod([e*(30+t*.39),.71+t*.96,-42],[e*(30+(t+1)*.39),.71+(t+1)*.96,-42],.12,t%2?vo:ho);for(let t=0;t<13;t++){let n=e*(32+5.41*t),r=2.4+t*13%7;s.box(n,r*.5,-68,5.36,r,8,6647929,`wall`);for(let e=0;e<4;e++)s.box(n+e-1.4,r-1.2,-63.93,.66,.56,.1,(t+e)%3?6644833:yo,(t+e)%3?`glass`:`light`)}}s.cyl(-61,7,-61,3.31,19,ho,`wall`,`y`,14,2.03),s.cyl(-61,13.2,-61,2.55,2.62,vo),s.cyl(-61,16.73,-61,3.6,.47,po),s.cyl(-61,18,-61,2.1,2.37,0xfabb6c,`light`),s.cyl(-61,19.32,-61,2.6,1.3,po,`iron`,`y`,16,.2),l(-61,18,-58.8,yo,7),s.box(0,-2.2,27,14,4.5,10,6911349,`wall`);for(let e=-4;e<=4;e++)c(e*1.68,3.853,22.14,.042,.68,.043,xo);c(0,4.183,22.14,13.62,.046,.053,xo);for(let e of So)c(e*6.55,4.94,23,.25,4.1,.24),c(e*6.55,5.8,23.26,.095,.27,.62),l(e*6.55,5.57,23.46,yo,1.42);let d=-1.35,f=22.83;s.box(d,4.044,f,1.07,.62,.64,_o,`iron`,.038),s.box(d,4.06,23.162999999999997,.684,.314,.064,1060153,`glass`);for(let e=0;e<36;e++)s.box(-1.6400000000000001+e*.0166,4.044,23.200999999999997,.008,.043+.165*Math.sin(e*2.61)**6,.014,5627900,`light`);for(let e of So){s.cyl(d+e*.43,4.08,23.189999999999998,.066,.085,8622746,`iron`,`z`);for(let t=0;t<6;t++)c(d+e*.39,3.19+t*.058,23.319999999999997,.29,.026,.019)}s.plane(-1.76,3.012,23,3.8,1.94,0,`shade`,0,!0),s.label(`RELAY`,-1.2530000000000001,4.27,23.159999999999997,.315,.048,ho),s.label(`BP-01`,-1.3,4.363,22.781,.31,.118,9678004,0,!0);for(let e of So){s.box(d+.47*e,4.344,f,.091,.05,.613,po,`gun`,.012),c(d+.351*e,4.06,23.191999999999997,.016,.346,.03,xo),c(d,4.06+e*.169,23.191999999999997,.71,.018,.03,xo),s.cyl(d+.431*e,4.08,23.244,.051,.031,po,`gun`,`z`,24),s.cyl(d+.431*e,4.08,23.262999999999998,.038,.008,_o,`rubber`,`z`,24);for(let t=0;t<15;t++){let n=t*.34-.81;s.box(d+.431*e+Math.cos(n)*.083,4.08+Math.sin(n)*.083,23.162999999999997,.004,t%5?.009:.016,.014,ho,`plain`,0,[0,0,n-W])}s.box(d+.432*e,4.106,23.269,.005,.024,.007,mo,`light`);for(let t=0;t<7;t++)c(d+.534*e,3.919+.047*t,f,.036,.014,.433,5400181);for(let t of So)s.box(d+.468*e,4.046+.252*t,23.147,.093,.074,.031,po,`gun`,.007),s.cyl(d+.468*e,4.046+.252*t,23.165999999999997,.017,.016,xo,`iron`,`z`,6),s.cyl(d+.47*e,4.367,f+.224*t,.02,.019,xo,`iron`,`y`,6);c(d+.443*e,3.902,23.198999999999998,.027,.179,.06,xo),s.rod([d+.443*e,3.974,23.217],[d+.443*e,3.949,23.273999999999997],.014,xo)}for(let e=0;e<11;e++)s.box(-1.639+.058*e,3.807,23.177999999999997,.042,.042,.052,[4,8].includes(e)?vo:5664889,`gun`,.01);for(let e=0;e<7;e++)s.box(-1.6420000000000001+e*.027,4.271,23.163999999999998,.014,.019,.022,e<4?bo:po,e<4?`light`:`iron`);for(let e=0;e<9;e++)s.cyl(-1.7400000000000002,4.365+e*.013,f,.031,.011,xo,`gun`);let p=I(e,d,4.061,23.22),m=new K(t);m.box(0,0,0,.003,.281,.007,0xc4f8ff,`light`),m.build(p,!1),s.cyl(-1.7400000000000002,4.65,f,.014,1.11,po),s.label(`05`,d,3.34,23.319999999999997,.32,.25,ho);for(let e=0;e<8;e++)s.put(new ze(.438,.051,6,32),-2.51,3.076+e*.1,22.88,_o,`iron`,[W,.014*e,.02]);for(let e of So){let t=e*5.57;s.box(t,3.008,26.99,.442,.012,8.864,_o,`iron`);for(let e=0;e<78;e++)c(t,3.023,22.652+e*.113,.401,.023,.053,xo);for(let t=0;t<17;t++)s.box(e*5.932,3.011,23.05+t*.47,.115,.024,.316,mo,`plain`,0,[0,.43*e,0]);if(e===1)for(let e=0;e<4;e++){let t=3.43+e*.26;s.cyl(0,t,31.284,.091,13.67,e%2?xo:go,`gun`,`x`);for(let e of[-6,-4,-2,0,2,4,6])s.cyl(e,t,31.284,.115,.126,po,`iron`,`x`)}c(e*4.85,4.6,31.338,.141,3.03,.22,po),c(e*4.85,5.93,31.055,1.82,.151,.511,xo),s.box(e*4.85,5.84,31.019,1.67,.079,.16,yo,`light`),s.plane(e*4.85,5.785,30.854,2.07,.67,yo,`aura`,Math.PI)}s.label(`PORT AUTHORITY`,0,5.262,31.38,4.57,.559,ho,Math.PI),s.label(`KEEP CLEAR`,4.564,3.027,26.254,1.635,.249,mo,Math.PI,!0);let h=4.5,g=27.45;s.plane(h,3.015,g,3.9,2.69,0,`shade`,0,!0),s.box(h,3.048,g,1.57,.085,1.147,po,`iron`,.02),s.box(h,4.051,g,1.43,.081,1.057,go,`iron`,.022),s.box(h,3.91,26.944,1.219,.284,.052,po,`iron`,.011),s.label(`GATE`,4.719,3.918,26.909,.47,.141,ho,Math.PI),s.label(`05`,4.25,3.913,26.909,.252,.203,mo,Math.PI),s.label(`CONTROL`,4.69,3.51,26.949,.46,.073,ho,Math.PI);for(let e of So){for(let t of So)s.cyl(h+e*.714,3.098,g+t*.477,.033,.032,xo,`iron`,`y`,6),s.cyl(h+e*.54,3.91+.099*t,26.904,.015,.03,xo,`iron`,`z`,6);s.box(h+.647*e,3.577,26.942,.057,.9,.056,xo,`iron`,.011),s.box(3.795,3.58,g+.456*e,.054,.885,.069,xo,`iron`,.009)}for(let e=0;e<6;e++)c(4.279,3.249+e*.071,26.94,.414,.026,.07,po);s.box(3.8,3.573,g,.088,.779,.79,po,`iron`,.016),s.cyl(3.735,3.688,g,.193,.047,_o,`iron`,`x`,32),s.cyl(3.698,3.688,g,.175,.042,0xaeafa2,`plain`,`x`,32);for(let e=-7;e<=7;e++){let t=e*.305;s.rod([3.674,3.688+.13*Math.cos(t),g+.13*Math.sin(t)],[3.674,3.688+.159*Math.cos(t),g+.159*Math.sin(t)],.005,e<5?po:vo)}s.cyl(3.654,3.688,g,.028,.049,xo,`iron`,`x`,9);let _=I(e,3.662,3.688,g),v=new K(t);v.box(0,.066,0,.009,.131,.013,vo),v.build(_,!1),c(3.742,3.322,g,.048,.126,.648,_o);for(let e=0;e<11;e++)s.box(3.708,3.323,27.195999999999998+e*.051,.019,.057,.032,e<7?9822658:3490886,e<7?`light`:`plain`);for(let e=0;e<3;e++)s.cyl(4.544+e*.145,3.326,26.924,.053,.064,_o,`iron`,`z`),s.cyl(4.544+e*.145,3.326,26.882,.042,.041,[vo,yo,bo][e],e===1?`light`:`iron`,`z`);let y=I(e,h,4.16,g);y.rotation.set(-.46,-2.16,0,`YXZ`),s.cyl(h,4.129,g,.236,.18,po,`gun`,`y`,24),v.cyl(0,0,.088,.19,.339,go,`gun`,`z`,18),v.cyl(0,0,.273,.205,.065,xo,`iron`,`z`,24),v.cyl(0,0,.357,.109,.113,_o,`gun`,`z`,18);for(let e=0;e<8;e++){let t=e*Math.PI/4;v.cyl(.162*Math.cos(t),.162*Math.sin(t),.318,.02,.041,po,`iron`,`z`,6)}v.build(y,!1);let x=I(y,0,0,.506);v.put(new ze(.338,.032,12,48),0,0,0,vo,`gun`);for(let e=0;e<6;e++){let t=e*Math.PI/3;v.rod([0,0,-.043],[.338*Math.cos(t),.338*Math.sin(t),0],.017,vo,`gun`,8,.027),v.ball(.315*Math.cos(t),.315*Math.sin(t),.001,.041,.041,.033,vo,`gun`)}v.cyl(0,0,-.083,.053,.208,xo,`iron`,`z`),v.cyl(0,0,-.012,.088,.105,vo,`gun`,`z`,24),v.cyl(0,0,.05,.056,.039,po,`iron`,`z`,6),v.cyl(0,0,.077,.031,.019,xo,`iron`,`z`,12),v.cyl(.336,0,.064,.018,.141,xo,`iron`,`z`),v.cyl(.336,0,.151,.031,.104,_o,`rubber`,`z`),v.cyl(.336,0,.211,.027,.02,mo,`iron`,`z`),v.build(x,!1),u(-2.55,5.12,23.4,yo,4.6,5.5);let S=u(3.27,4.55,26.428,0xffab60,0,3.44),C=u(d,4.34,23.319999999999997,4774655,3,2.2),w=na();s.build(e,!0,w);let T=I(e,0,0,-50.55),E=new K(t);for(let e=0;e<19;e++)E.box((e-9)*.4,3.34,0,.4,.35,.26,e%2?mo:_o);return E.build(T,!1),{sky:i,marks:w,sun:a,update(e,t){let n=e.stage===2?e.disarm/e.duration:0;x.rotation.z=-n*Math.PI*2,_.rotation.x=-1.71+n*3.021,T.position.y=-2.92*n,p.position.x=d+.314*(e.tuned?1:e.disarm?2*e.disarm/e.duration-1:Math.sin(t*2.8)),C.intensity=e.tuned?.35:2.66+1.41*Math.sin(t*4),S.intensity=e.stage===2?3.67+.67*Math.sin(t*5.1):1.74}}}var To=2635067,Eo=0xa1b1ae,Do=0xffab48,Oo=1120543,ko=0xcc5324,Ao=0xe2e3dd;function jo(e,t,n,r,i,a){let o=I(e,n,r,i),s=I(o),c=new K(t);s.scale.setScalar(a);let l=new v(Array.from({length:11},(e,t)=>new p(t*.5,t*t*.016)),32),u=G(s,l,new V({color:0xedebe1,metalness:.19,roughness:.63,side:2}));u.receiveShadow=!0;for(let e=0;e<32;e++){let t=e*Math.PI*2/32,n=Math.cos(t),r=Math.sin(t);c.rod([n*.53,-.33,r*.53],[5*n,1.62,5*r],.048,Eo,`iron`),e%8==0&&c.rod([5*n,1.61,5*r],[0,4.7,0],.051,To)}for(let[e,t,n]of[[5,1.62,Ao],[4.94,1.49,ko],[3.02,.38,Eo]])c.put(new ze(e,.074,7,32),0,t,0,n,`gun`,[W,0,0]);return c.cyl(0,4.7,0,.36,.67,To,`gun`),c.cyl(0,5.1,0,.34,.18,ko),c.cyl(0,-.35,0,.86,.69,To),c.build(s,!1),s.rotation.x=1.1,o}function Mo(e,t,r){e.environment=t.sky,e.fog=new b(0x9aafb3,.006);let i=new ae(Ao,9404021,1.55),a=new n(Do,3);a.target.position.set(0,0,-21),a.castShadow=!0,Object.assign(a.shadow.camera,{left:-65,right:65,bottom:-58,top:58,near:.1,far:200}),a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.029,a.shadow.bias=-18e-5,a.shadow.autoUpdate=!1,e.add(i,a,a.target);let o=I(e,0,-1,-22);lo(o,t),o.scale.set(2.3,1.39,2.5);let c=new K(t);Qa(c,t);let u=c.build(e,!1);u.position.set(0,-4,-17),u.scale.set(1.4,1.3,1.75);let d=new K(t);d.box(0,-13,-53,67,26,30,7895664,`wall`),d.box(0,-.081,-53,68,.16,30,0xc4c9c4,`road`),d.box(0,-12,31,36,24,24,9608856,`wall`),d.box(0,-21,0,185,1,146,3755094,`glass`);let f=[];function p(t,n,r,i,a=49){let o=new xe(i,a,13);o.position.set(t,n,r),e.add(o),d.plane(t,n,r,4,3,i,`aura`)}for(let n of r.blocks){let{x:r,z:i,w:a,d:o,h:s,top:c,bottom:l,kind:u}=n,m=u===`deck`,h=[`wing`,`hut`].includes(u);if(d.box(r,c-s/2,i,a,s,o,m?0x9a9d9b:u===`crate`?8483676:0xa5b1b4,m?`road`:u===`crate`?`steel`:`wall`),h){let n=i+o*.5;d.box(r,c+.05,i,a+.39,.27,o+.54,To,`steel`),d.box(r,c-1.7,n+.036,a,2.09,.11,To);for(let e=-a/2+1;e<a/2;e+=2){d.box(r+e,c-1.67,n+.13,1.86,1.77,.09,3426640,`glass`),d.box(r+e,c-1,n+.185,1.41,.036,.02,(e+1)%3?7572104:0xffc27b,`light`),d.box(r+e,c-1.58,n+.19,.033,1.91,.02,To),d.box(r+e,1.39,n+.077,1.97,2.69,.16,e%5?5661808:9005642,`steel`),d.box(r+e,.36,n+.17,1.97,.19,.02,0xf49137);for(let t=0;t<5;t++)d.box(r+e,1.24+t*.131,n+.169,1.03,.053,.035,Oo)}d.box(r,c-.42,n+.092,a,.36,.18,ko,`steel`);for(let e of[-1,1]){let t=r+e*(a/2-.55);d.cyl(t,c*.5,n+.31,.154,c,To,`iron`),d.box(t,c-.56,n+.47,1.17,.15,.23,0xffdb99,`light`),d.plane(t,c-.56,n+.62,3.5,2.9,Do,`aura`)}if(u===`wing`)d.cyl(r,10,i,2.63,3,To,`steel`),d.cyl(r,12,i,1.13,2.2,Eo,`iron`),f.push(jo(e,t,r,14.04,i,1.35)),d.label(`16`,r,3.54,n+.26,3.4,2.2,Ao);else{d.box(0,3.56,n+.24,10.7,1.8,.22,To),d.label(`ARRAY 16`,0,3.55,n+.37,8.9,1.49,Ao);for(let e=-3;e<=3;e++)d.box(e*4.7,6.23,i,2.46,1.19,1.74,7504003,`steel`),d.cyl(e*4.7,6.86,i,.77,.14,To)}}if(u===`crate`){for(let e of[-1,1]){d.box(r+e*a*.38,s*.5,i,.136,s+.033,o+.092,To,`steel`);for(let t=0;t<4;t++)d.box(r+e*a*.38,.26+t*.24,i+o/2+.056,.06,.11,.026,Do)}d.label(`SECTOR 03`,r,s*.74,i+o/2+.014,a*.54,.23,Ao),d.plane(r,.035,i,a*2.1,o*2.3,0,`shade`,0,!0)}if(u===`lip`){d.box(r,c+.019,i,a+.02,.063,o+.04,To,`steel`);for(let e=-a/2+.16;e<a/2;e+=.4)d.box(r+e,c-.082,i+o/2+.016,.21,.092,.015,ko,`iron`,0,[0,0,.15]),d.cyl(r+e,c-.27,i+o/2+.017,.029,.041,To,`iron`,`z`,6)}if(u===`post`&&(d.box(r,c,i,1.45,.44,.68,To,`steel`),d.box(r,c,i+.36,1.28,.32,.07,0xffdf99,`light`),p(r,c-.31,i+.52,Do,96)),u===`console`){d.box(r,c+.11,i,1.23,.218,.54,Oo,`gun`,.05),d.box(r,c+.38,i+.12,1.06,.52,.09,To,`iron`,.024),d.box(r,c+.38,i+.066,.91,.397,.04,535865,`glass`),d.label(`UPLINK`,r,c+.39,i+.032,.74,.164,7796731,Math.PI),d.box(r,c-.57,i-.421,1.34,.89,.053,5135452,`steel`);for(let e of[-1,1]){d.box(r+e*.72,c-.55,i,.084,1.07,.87,To,`steel`),d.box(r+e*.72,c-.21,i-.45,.084,.156,.055,ko),d.cyl(r+e*.59,c+.39,i+.203,.013,.65,To,`iron`),d.cyl(r+e*.59,c+.79,i+.203,.007,.24,Oo,`iron`);for(let t=0;t<3;t++)d.cyl(r+e*.59,c+.12+t*.056,i+.203,.021,.033,Eo,`iron`);for(let t=0;t<5;t++)d.box(r+e*.34,c-.35-t*.094,i-.456,.43,.048,.051,Oo,`iron`);for(let t of[-1,1])for(let n of[-1,1])d.cyl(r+e*.338+t*.249,c-.56+.356*n,i-.455,.021,.023,Eo,`iron`,`z`,6)}for(let e=0;e<6;e++)d.box(r-.225+e*.09,c+.235,i-.069,.064,.022,.044,Eo,`gun`,.004),d.box(r-.225+e*.09,c+.249,i-.063,.029,.002,.008,Oo);for(let e=0;e<2;e++){let t=t=>[r-.59-.42*(1-Math.cos(Math.PI*t/24)),c+.12-1.17*t/24,i+.018+e*.14-.28*Math.sin(t*Math.PI/24)];for(let n=0;n<24;n++)d.rod(t(n),t(n+1),.021,e?ko:Oo,`rubber`,8)}d.label(`BP-01`,r,c-.184,i-.458,.31,.071,0xe4dcc1,Math.PI),p(r,c+.63,i-.2,3131361,5);for(let e=0;e<10;e++)d.box(r-.54+e*.117,c+.224,i-.15,.083,.016,.085,e%4?Eo:Do)}}for(let e of[-1,1]){let t=30*e;for(let e=0;e<3;e++){let n=2*Math.PI*e/3,r=n+2*Math.PI/3;for(let e=0;e<11;e++){let i=(e,n)=>[t+Math.cos(e)*(1.25-n*.029),n,-43+Math.sin(e)*(1.25-n*.029)],a=e*2.3,o=e%2?Ao:ko;d.rod(i(n,a),i(n,a+2.3),.112,o),d.rod(i(n,a),i(r,a+2.3),.054,o),d.rod(i(n,a),i(r,a),.071,o)}}d.cyl(t,25.51,-43,.184,.66,0xff4121,`light`),d.plane(t,25.51,-43,5,5,0xff3110,`aura`);let n=e*9.93;d.box(n,4.95,32.6,.28,9.91,.28,To,`steel`),d.box(n,9.71,32.6,3.09,.19,.24,To,`steel`),d.box(e*30.93,17.72,-43,3.13,.18,.25,To,`steel`);for(let e of[-1,1])d.rod([n,8.31,32.6],[n+e*1.24,9.64,32.6],.055,To,`iron`),d.rod([n,7.43,32.6],[n+e*2.9,0,33.5],.034,Eo,`iron`);for(let t=0;t<4;t++)for(let[n,r,i]of[[e*(9+t*.62),10.02,32.6],[e*(30+t*.62),18,-43]]){d.cyl(n,r-.136,i,.046,.317,Eo,`iron`);for(let e=1;e<4;e++)d.cyl(n,r-.061*e,i,.084,.032,4744293,`glass`)}for(let t=0;t<4;t++){let n=n=>[e*(30-n*.5+t*.62),18-12*Math.sin(Math.PI*n/42)-n*.19,-43+n*1.8];for(let e=0;e<42;e++)d.rod(n(e),n(e+1),.025,Oo,`iron`,5)}for(let t=-18;t<=18;t++)d.box(t*1.35,.016,-49+e*7.4,1,.022,.081,0xf5dbac);for(let t=0;t<4;t++){let n=e*(6.19-t*.139);d.cyl(n,6.092,26.58,.049,7.66,To,`iron`,`z`);for(let e=0;e<6;e++)d.cyl(n,6.092,23+e*1.32,.057,.091,Eo,`iron`,`z`)}d.box(0,6.007,26+e*2.66,12.68,.012,.057,0xd7b57e),d.box(e*4.5,6.006,26,.046,.01,6.99,0xdaab60),d.box(e*5,8.63,31.32,1.57,.12,.15,0xffb94e,`light`)}for(let e=-16;e<=16;e++){let t=e*2;if(d.cyl(t,.51,-38.49,.037,1.01,Eo),e<16)for(let e of[.54,1.02])d.cyl(t+1,e,-38.49,.031,2,To,`iron`,`x`);d.box(t,.042,-38.24,.98,.073,.21,e%2?Oo:0xdfac45)}for(let e=0;e<27;e++)d.box(-6.52+e*.5,6.009,22.72,.22,.018,.31,0xc89f5e,`plain`,0,[0,-.58,0]),d.box(-6.52+e*.5,6.012,30.54,.39,.018,.29,To,`steel`);for(let e=0;e<9;e++)d.box(0,6.004,23.24+e*.89,12.98,.008,.012,To);let m=na();d.build(e,!0,m);let h=new xe(0xff3917,0,16,2);h.position.set(0,3.8,-55),e.add(h);let g=G(e,new we(5.2,.12,.08),new L({color:0xff4014}),0,2.55,-58.49),_=[];for(let n=0;n<14;n++){let r=new l(new s({map:t.glow,color:0xa3b5c4,transparent:!0,depthWrite:!1,opacity:.16}));r.position.set((n-7)*10,-8-n%4*1.86,-10+Math.sin(n)*13),r.scale.set(59,16,1),e.add(r),_.push(r)}return{marks:m,sun:a,sky:i,update(e,t){g.visible=!!(e.alertTime||e.stage===2),h.intensity=g.visible?119+65*Math.sin(t*4.5):0,f.forEach((e,n)=>e.rotation.y=(n?-.59:.61)+.32*Math.sin(t*.11+n*1.25)),_.forEach((e,n)=>e.position.x=(n-7)*10+Math.sin(.08*t+n)*9)}}}var No=3623251,Po=0xd35e31,Fo=0xeaeadd,Io=0xffb83e,Lo=924449,Ro=0x9eb6bc;function zo(e,t,n,r,i){e.cyl(t,n,r,.081,.34,No,`iron`,`z`),e.put(new ze(i,.021,6,20),t,n,r+.148,Po,`plain`);for(let a=0;a<3;a++)e.box(t,n,r+.148,.03,i*2,.023,Po,`plain`,0,[0,0,a*1.047]);e.cyl(t,n,r+.174,.056,.044,Ro,`iron`,`z`,6)}function Bo(e,t){let{x:n,z:r,w:i,h:a,d:o,paint:s}=t,c=Math.max(i,o),l=i<o;e.box(n,.23,r,i,.46,o,9608609,`wall`),e.box(n,a*.56,r,i-.21,a-.55,o-.21,5466481,`steel`),e.box(n,a-.1,r,i,.19,o,No);for(let t of[-1,1]){let c=r+t*(o/2-.12);e.box(n,a*.56,c,i-.37,a-.91,.18,2306619,`steel`);for(let r=0;r<12;r++)e.box(n,.64+r*(a-.97)/12,c+t*.075,i-.47,.068,.097,Ro,`iron`);e.box(n,a*.7,c+t*.114,i*.74,.53,.12,No),e.label(String(1+Math.round(Math.abs(n+r))%9).padStart(2,`0`),n+i*.17,a*.7,c+t*.184,.39,.26,Fo,t===1?0:Math.PI),e.label(`▲`,n-i*.15,a*.7,c+t*.184,.26,.21,Io,t===1?0:Math.PI);for(let t of[-1,1]){let r=n+t*(i/2-.095);e.box(r,a*.5,c,.186,a,.25,s%2?0xe1e0cf:Po);for(let t=0;t<3;t++)e.box(r,.51+t*.287,c,.194,.12,.26,Lo)}let l=n+t*(i/2-.12);e.box(l,a*.54,r,.187,a-.52,o-.48,8494498,`steel`),e.label(`12`,l+t*.12,a*.6,r,.92,.78,Fo,t*W);for(let n=0;n<4;n++)e.box(l+t*.082,.7+n*.109,r,.062,.062,o-.62,No);e.box(n,a-.21,c+t*.145,.92,.071,.07,0xffc075,`light`)}zo(e,n-.24,1.07,r+o/2-.015,.22);for(let t of[-1,1]){let i=n+(l?0:t*c*.23),o=r+(l?t*c*.23:0);e.cyl(i,a+.06,o,.74,.165,Lo,`plain`,`y`,32);for(let t=0;t<6;t++)e.box(i,a+.161,o,.044,.061,1.45,No,`plain`,0,[0,t*Math.PI/6,0])}}function Vo(e,t){let{x:n,z:r,w:i,h:a,d:o}=t;e.box(n,a/2,r,i,a,o,0x9caca9,`wall`),e.box(n,1.01,r,i+.06,2,o+.06,4226432,`steel`),e.box(n,2.2,r,i+.09,.29,o+.09,Po),e.box(n,a-.76,r,i+.12,1.58,o+.12,No,`steel`);for(let t of[-1,1]){let s=t>0?0:Math.PI,c=r+t*o/2,l=n+t*i/2;e.box(n,.17,c,4,.34,.25,No),e.box(n,1.98,c,3.86,3.96,.11,Lo);for(let r=0;r<22;r++)e.box(n,.12+r*.173,c+t*.061,3.67,.153,.089,8491418,`steel`);e.box(n,4.1,c+t*.46,4.86,.151,1.44,No),e.box(n,4,c+t*.987,3.62,.082,.174,0xffe0bf,`light`),e.label(`RESTRICTED`,n,2.25,c+t*.124,2.75,.373,Fo,s),e.label(`12`,n+t*2.69,3.23,c+t*.126,1.33,1.5,2635324,s),e.label(`LOCK  12`,l+t*.08,3.62,r,5.41,1.14,Lo,t*W),e.label(`CONTROL`,l+t*.075,1.4,r,2.24,.37,Fo,t*W);for(let i=-3;i<=3;i++){e.box(n+i*.98,a-.79,c+t*.067,.88,1.23,.103,i%3?3626593:0xaf8251,`glass`),e.box(l+t*.092,a-.79,r+i*.94,.083,1.21,.84,i%3?4217189:9537392,`glass`);for(let o=0;o<2;o++)e.box(n+i*.98,a-.52-o*.47,c+t*.12,.93,.053,.075,No),e.box(l+t*.151,a-.52-o*.47,r+i*.94,.06,.044,.92,No)}for(let s of[-1,1]){let u=n+s*(i/2-.112);e.box(u,a/2,c,.245,a,.32,No),e.cyl(u-s*.213,a*.5,c+t*.104,.098,a+.3,Po),e.cyl(l+t*.117,a*.5,r+s*(o/2-.51),.11,a+.61,Ro,`iron`),e.box(l,a+.68,r+s*(o/2-.09),.064,1.19,.064,Io)}for(let t of[a+.11,a+.66,a+1.21])e.box(n,t,c,i,.068,.068,t===a+.11?No:Io),e.box(l,t,r,.068,.068,o,t===a+.11?No:Io);for(let t=-2;t<=2;t++)e.box(n+t*1.36,a+.66,c,.044,1.18,.044,Io),e.box(l,a+.66,r+t*1.34,.044,1.18,.044,Io)}for(let t=0;t<3;t++)e.cyl(n-1.65+t*1.62,a+1.12,r,.61,2.36,0xa0b6b6,`steel`,`y`,24),e.cyl(n-1.65+t*1.62,a+2.23,r,.74,.17,Po),e.cyl(n-1.65+t*1.62,a+2.34,r,.63,.087,Lo)}function Ho(e){for(let t of[-1,1]){let n=t*16.3;for(let r of[-1,1]){for(let t=0;t<2;t++){let i=5.41+t*.63;e.cyl(0,i,n+r*.31,.275,36.8,t?Po:9874088,`steel`,`x`,18);for(let t=-8;t<=8;t++)e.cyl(t*2.15,i,n+r*.31,.315,.094,No,`iron`,`x`)}for(let t of[5,6.44,7.41])e.box(0,t,n+r*.69,37,.086,.091,t===7.41?Io:No);for(let t=-9;t<=9;t++)e.box(t*2,5.72,n+r*.7,.127,1.64,.127,No),e.box(t*2,6.91,n+r*.69,.063,1,.061,Io),e.rod([t*2,5.03,n+r*.7],[t*2+r,6.39,n+r*.7],.058,No,`plain`,6);for(let i of[-5.04,6.9])e.box(t*i,4.08,n+r*.55,.219,2.25,.218,No),e.rod([t*i,3.74,n+r*.55],[t*i+1.63,4.99,n+r*.55],.1,No),e.rod([t*i,3.74,n+r*.55],[t*i-1.63,4.99,n+r*.55],.1,No);e.box(0,5.72,n+r*.827,5.72,1.72,.184,Lo),e.box(-2*r,5.72,n+r*.925,1.56,1.61,.044,Po),e.label(`12`,-2*r,5.72,n+r*.96,1.26,1.06,Fo,r>0?0:Math.PI),e.label(`PUMP`,.72*r,5.93,n+r*.96,2.98,.67,Fo,r>0?0:Math.PI),e.label(`▸▸▸`,.72*r,5.24,n+r*.96,1.78,.31,Io,r>0?0:Math.PI)}e.box(0,6.41,n,37,.088,1.44,No);for(let r of[-1,1]){e.box(0,4.93,n+r*.51,2.45,.095,.17,0xd8f9fa,`light`);let i=r*27.1;e.box(i,5,n,4.7,10,46,7898500,`wall`),e.box(i,10.43,n,5.2,1.09,46,No);for(let t=-4;t<5;t++){let a=n+t*5;e.box(i-r*2.34,5.5,a,.76,11,.87,9476242,`wall`),e.box(i-r*2.64,8.34,a,.21,.32,.76,0xffc78e,`light`)}for(let n=0;n<4;n++){let i=r*(7.8+4*n),a=13+n*3;e.cyl(i,a*.5,41*t,1.44,a,9343371,`wall`,`y`,24);for(let n=0;n<3;n++)e.cyl(i,a-1.3-n*2,41*t,1.48,.87,Po,`plain`,`y`,24);e.cyl(i,a+.11,41*t,.19,.24,0xff431b,`light`)}e.box(r*9,8,t*36,4.77,16,6,0xadb2a6,`wall`),e.box(r*9,15,t*36,5.92,2.5,6.6,No,`steel`);for(let n=-2;n<=2;n++)e.box(r*9+n,15,t*32.66,.89,1.39,.11,8675653,`glass`);e.box(r*9,12.45,t*32.97,4.4,2.4,.13,Po),e.label(`12`,r*9,12.43,t*32.87,2.71,1.89,Fo,t>0?Math.PI:0)}e.box(0,6,t*35,14.4,12,3,3761001,`steel`);for(let n=0;n<14;n++)e.box(0,n*.775+1,t*33.41,14.4,.28,.35,No);e.box(0,12.72,t*35,15.8,1.66,4,No),e.label(`LOCK  12`,0,12.69,t*32.97,6,1,Fo,t>0?Math.PI:0);for(let n=-30;n<=30;n+=5){e.box(-23.96*t,2.86,n,.14,1.1,.14,No),e.box(-23.7*t,2.34,n,.72,.1,.132,No),e.rod([-23.97*t,2.02,n],[-23.49*t,2.35,n],.043,No);for(let r=0;r<3;r++)e.cyl(-23.51*t,2.55+r*.32,n,.159,.086,No,`iron`,`z`,18)}for(let n=0;n<3;n++)e.cyl(-23.51*t,2.55+n*.32,0,.132,63,n===1?Po:Ro,`steel`,`z`)}}var Uo=1516072,Wo=1316890,Go=0xdedccf,Ko=9081999,qo=0xd54920,Jo=0xffad32,Yo=4871771,Xo=[-1,1];function Zo(e,{x:t,z:n,w:r,h:i,d:a}){let o=n+a*.5,s=n-a*.5;e.box(t,.42,n,r-.3,.37,a-.26,Uo,`steel`,.06),e.box(t,.93,n,r-.05,.85,a-.17,qo,`plain`,.1),e.box(t,1.79,n+.69,r-.09,1.35,a-1.6,Go,`plain`,.082),e.box(t,1.55,n+.69,r-.062,.45,a-1.58,qo),e.box(t,2.47,n+.69,r-.06,.11,a-1.58,Go,`plain`,.043),e.box(t,1.72,n-1.36,r-.18,.93,1.38,Uo,`glass`,.099),e.box(t,2.17,n-1.26,r-.14,.19,1.39,Go,`plain`,.078),e.box(t,1.81,n-2.04,r-.17,.93,.08,2766916,`glass`,0,[-.26,0,0]),e.box(t,1.37,n-2.05,r-.13,.134,.61,qo,`plain`,.048),e.box(t,.59,s+.09,r,.27,.17,Yo,`steel`,.041),e.box(t,.48,o-.08,r,.23,.16,Uo,`steel`,.03),e.box(t,1.06,s+.075,r*.5,.42,.094,Wo);for(let n=0;n<5;n++)e.box(t,.896+n*.075,s+.019,r*.48,.024,.025,Ko,`iron`);e.cyl(t,1.052,s,.104,.044,Ko,`iron`,`z`),e.box(t,2.31,n-1.25,1.74,.088,.31,Uo),e.box(t,2.393,n-1.25,.63,.105,.27,Go),e.box(t,.74,o-.024,.52,.122,.045,Jo),e.label(`H · 09`,t,.74,o+.002,.42,.094,Uo);for(let i of Xo){let a=t+i*(r/2-.045);e.box(t+i*.589,2.405,n-1.25,.543,.128,.26,0xff7830,`light`,.046),e.box(t+i*.845,1.12,s+.098,.397,.248,.054,0xe9dbb0,`light`,.042),e.box(t+i*.577,1.526,o-.1,1.088,1.77,.066,4739160,`steel`,.026),e.box(t+i*.577,1.526,o-.055,1.03,1.701,.042,Go),e.box(t+i*.577,1.45,o-.026,1.033,.326,.021,qo),e.box(t+i*.577,1.976,o-.024,.81,.56,.031,2439236,`glass`,.067),e.box(t+i*.189,1.19,o-.025,.251,.044,.06,Uo),e.box(t+i*1.125,1,o-.042,.116,.53,.089,5312009,`glass`);for(let n=0;n<3;n++)e.box(t+i*1.125,.841+n*.153,o+.005,.094,.082,.023,n===2?Jo:0xe24531,`light`);e.box(a,1.604,n+.72,.028,1.2,2.93,Go),e.box(a+i*.021,1.45,n+.72,.029,.33,2.97,qo),e.box(a+i*.02,1.91,n+.72,.03,.613,2.95,Go);for(let t of[-1,0,1]){let r=n+.74+t*.88,o=a+i*.043;e.box(o,.996,r,.027,.606,.832,Uo,`rubber`),e.box(o+i*.014,.996,r,.03,.555,.79,0xbc3723,`steel`),e.box(o+i*.033,1.16,r,.027,.107,.174,Uo,`rubber`),e.box(o+i*.05,1.153,r,.014,.036,.132,Ko,`iron`);for(let t of Xo)e.box(o+i*.03,.738,r+t*.265,.018,.044,.139,Ko,`iron`)}for(let t of Xo)e.box(a+i*.045,1.954,n+.718+t*1.437,.025,.795,.034,Yo),e.box(a+i*.046,1.952,n+.718+t*1.37,.04,.152,.055,Ko,`iron`),e.box(a+i*.065,1.413,n+.718+t*1.244,.024,.081,.185,0xe8d8a3,`light`);e.box(a+i*.053,1.333,n+.73,.019,.033,2.84,Go,`iron`),e.box(a+i*.039,2.279,n+.73,.021,.037,2.85,Ko,`iron`),e.box(a+i*.037,2.183,n+.73,.017,.034,2.7,qo),e.box(a+i*.046,1.728,n-1.227,.026,.725,.04,Uo),e.box(a+i*.045,1.331,n-1.243,.026,.022,.86,Go),e.box(a+i*.05,2.418,n-.499,.041,.078,.21,0xffb454,`light`);for(let n=0;n<6;n++)e.box(t+i*.577,1.8+.066*n,o-.006,.706,.007,.009,Yo,`iron`);for(let n of[.817,1.368,2.16])e.box(t+i*1.048,n,o-.007,.148,.093,.035,Yo,`iron`),e.cyl(t+i*1.088,n,o+.018,.022,.139,Ko,`iron`);e.box(t+i*.335,2.364,o-.014,.534,.067,.044,0x9a2617,`glass`),e.box(t+i*.335,2.36,o+.008,.449,.021,.009,0xf34423,`light`),e.rod([t+i*.85,1.47,n-2.181],[t+i*.211,1.555,n-2.163],.015,Uo,`rubber`),e.label(`RESCUE`,a+i*.04,1.92,n+.78,1.76,.33,qo,i*W),e.box(a,1.41,n-1.23,.067,1.381,.96,qo),e.box(a+i*.041,1.735,n-1.23,.022,.734,.836,2438983,`glass`),e.box(a+i*.046,1.212,n-.89,.026,.047,.235,Uo),e.box(a+i*.07,.457,n-.06,.115,.063,1.83,Yo,`steel`),e.rod([a,1.38,n-1.71],[a+i*.131,1.62,n-1.78],.022,Uo),e.box(a+i*.145,1.68,n-1.78,.137,.253,.158,Yo,`plain`,.035),e.box(a,1.788,n-2.02,.076,.951,.08,Go,`plain`,0,[-.26,0,0]);for(let r of Xo){e.box(a+i*.051,1.91,n+.73+r*1.17,.022,.39,.097,qo,`plain`,0,[i*.42,0,0]),e.box(a+i*.052,1.91,n+.73+r*1.17+i*.158,.024,.39,.097,qo,`plain`,0,[i*.42,0,0]),e.box(t+i*.59+r*.084,1.467,o-.007,.087,.26,.014,Go,`plain`,0,[0,0,-.38]);let s=n+r*1.446;for(let t=0;t<32;t++){let n=t*Math.PI/16;e.box(a+i*.048,.461+.436*Math.sin(n),s+.436*Math.cos(n),.057,.041,.041,2369066,`rubber`,0,[-n,0,0])}e.cyl(a-i*.075,.461,s,.445,.278,Wo,`rubber`,`x`,28),e.cyl(a+i*.074,.461,s,.255,.044,Yo,`steel`,`x`,20),e.cyl(a+i*.102,.461,s,.165,.056,Ko,`iron`,`x`,18),e.cyl(a+i*.137,.461,s,.077,.033,Uo,`iron`,`x`,8);for(let t=0;t<8;t++){let n=t*Math.PI/4;e.cyl(a+i*.134,.461+.117*Math.sin(n),s+.117*Math.cos(n),.021,.021,Uo,`iron`,`x`,6)}for(let t=0;t<=10;t++){let n=t*Math.PI/10;e.box(a+i*.044,.471+.475*Math.sin(n),s+.475*Math.cos(n),.116,.081,.152,Wo,`plain`,0,[W-n,0,0])}e.plane(a,.041,s,.84,1.28,Uo,`shade`,0,!0)}for(let r=0;r<3;r++)e.box(t+i*.876,2.551,n+.13+r*.79,.056,.135,.087,Uo);e.box(t+i*.876,2.633,n+.92,.059,.052,2.36,Ko,`iron`)}e.label(`RESCUE`,t,1.456,n-2.116,1.18,.242,Go,0,!0)}function Qo(e,{x:t,z:n,w:r,d:i,h:a}){let o=t*n>0?0xa1ada7:0xadb5af;e.box(t,.122,n,r,.238,i,Uo,`steel`),e.box(t,a*.5+.084,n,r-.128,a-.28,i-.128,o,`plain`,.105),e.cyl(t,a-.035,n,.193,.086,qo,`rubber`,`y`,20);for(let o of Xo){let s=t+o*(r/2-.027),c=n+o*(i/2-.027);for(let o=0;o<6;o++)e.box(s,.26+o*(a-.3)/5,n,.042,.033,i,Ko,`iron`),e.box(t,.26+o*(a-.3)/5,c,r,.033,.042,Ko,`iron`);for(let o=0;o<8;o++)e.box(s,a*.5+.1,n+(o/7-.5)*(i-.106),.026,a-.21,.032,Yo,`iron`),e.box(t+(o/7-.5)*(r-.106),a*.5+.1,c,.032,a-.21,.026,Yo,`iron`);e.box(t,a*.673,c+o*.03,r*.38,.36,.037,Go),e.box(t,a*.785,c+o*.053,r*.36,.061,.02,1337736),e.label(`SERVICE`,t,a*.68,c+o*.058,r*.32,.096,Uo,o<0?Math.PI:0),e.box(t,.364,c,.4,.258,.094,Uo),e.cyl(t,.37,c+o*.071,.088,.156,qo,`plain`,`z`,12),e.cyl(t,.37,c+o*.161,.061,.032,Yo,`steel`,`z`,12);for(let n of Xo)e.box(t+n*r*.251,.131,c,.232,.093,.071,Wo)}}function $o(e,{x:t,z:n,w:r,d:a,h:o}){let{radius:s,rim:c,width:l,hub:u,cable:d}=Et({w:r,d:a,h:o});e.box(t,.098,n,r,.185,a,Yo,`steel`),e.cyl(t,o-s,n,d,a-.12,Wo,`rubber`,`z`,32);let f=Math.max(12,Math.round((a-.27)/.067));for(let r=0;r<f;r++){let i=n+((r+.5)/f-.5)*(a-.262);e.put(new ze(d-.009,.034,6,32),t,o-s,i,r%3?2897208:2634035,`rubber`)}for(let d of Xo){let f=n+d*c,p=o-s,m=new i(s,s,l,64),{position:h,normal:g,uv:_}=m.attributes;for(let e=0;e<h.count;e++)Math.abs(g.getY(e))>.5&&_.setXY(e,.5+d*h.getX(e)/(s*2),.5-h.getZ(e)/(s*2));e.put(m,t,p,f,0xfff4e6,`timber`,[W,0,0]),e.cyl(t,p,f+d*.061,u,.038,7108475,`iron`,`z`,32),e.cyl(t,p,f+d*.081,u*.84,.011,3687754,`steel`,`z`,32),e.cyl(t,p,f+d*.089,u*.64,.014,9937048,`iron`,`z`,32),e.cyl(t,p,f+d*.097,s*.175,.008,1184788,`rubber`,`z`,32);for(let n=0;n<6;n++){let r=n*Math.PI/3,i=Math.sin(r),a=Math.cos(r),o=t+i*s*.625,c=p+a*s*.625;e.cyl(o,c,f+d*.061,.052,.009,4798507,`rubber`,`z`,16),e.cyl(o,c,f+d*.068,.044,.008,0xb7ae99,`iron`,`z`,16),e.cyl(o,c,f+d*.081,.031,.022,6845816,`iron`,`z`,6),e.cyl(o,c,f+d*.094,.015,.008,0xc6c9bd,`steel`,`z`,10),e.cyl(t+i*u*.745,p+a*u*.745,f+d*.089,.012,.012,0xafb3a9,`iron`,`z`,6)}e.label(`FREIGHT`,t,o-s*.224,f+d*(l*.5+.002),Math.min(.532,s*.84),Math.min(.11,s*.168),Uo,d<0?Math.PI:0),e.box(t+d*r*.34,.245,n,.185,.254,a-.14,0xc9aa8e,`timber`)}}var es=6580592,ts=9672847,ns=1448735,rs=()=>{let e=18743;return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296};function is(){let e=rs();return R(2048,2730,(t,n,r)=>{t.translate(n/2,r/2),t.scale(n/48,r/64);function i(e,n,r){t.strokeStyle=n,t.lineWidth=r,t.beginPath();for(let[n,r]of e)t.lineTo(n,r);t.stroke()}for(let[e,n,r]of[[-2.2,25,.75],[.53,22,.28],[3.14,19,.45],[-2.4,-9,1.2],[9,10,1.15],[-15,5,.51],[1,1,.73]]){let i=t.createRadialGradient(e,n,0,e,n,r);i.addColorStop(0,`#12141189`),i.addColorStop(.66,`#1315154a`),i.addColorStop(1,`#26221a00`),t.fillStyle=i,t.fillRect(e-r,n-r,2*r,2*r)}for(let t=0;t<68;t++){let t=e()*47-23.5,n=e()*64-32,r=e()*6.28,a=[[t,n]];for(let o=0;o<26;o++)t+=Math.sin(r)*.144+e()*.25-.125,n+=Math.cos(r)*.144+e()*.25-.125,a.push([t,n]),e()<.32&&i([[t,n],[t+.12,n-.05],[t+e()*.45,n+.19],[t+.38,n+.23]],`#0a111cb0`,.017);i(a,`#9a8e782f`,.069),i(a,`#080e14cb`,.028)}for(let[n,r,i,a]of[[0,18,.019,30],[.3,24,-.16,13],[.12,-18,-.05,28],[-16,1,1.45,13],[16,-2,1.36,15],[10,17,.14,24],[-16,-15,.02,22],[16,19,-.03,22],[0,26,1.54,46],[-9,-8,-.16,34]]){t.save(),t.translate(n,r),t.rotate(i);for(let n of[-1,1])for(let r=-a/2;r<a/2;r+=.118){let i=n*1.02+.53*Math.sin(r*.27);t.fillStyle=e()<.29?`#10121c37`:`#090c114a`,t.fillRect(i-.154,r,.308,.107),t.fillStyle=`#1110165b`;for(let e=0;e<4;e++)t.fillRect(i+e*.087-.15,r,.042,.127)}t.restore()}for(let n=0;n<18e3;n++)t.fillStyle=e()<.55?`#c5ba9179`:`#0911149a`,t.fillRect(e()*48-24,e()*64-32,.012+e()*.076,e()*.035+.011);for(let[n,r,i]of[[-2.1,26,.228],[2.4,-27,.04],[-18,13,.35],[12,-6,.71],[5.2,13,.44]]){t.save(),t.translate(n,r),t.rotate(i);for(let n=0;n<14;n++){t.save(),t.translate(.133*(-1)**n+e()*.06,-n*.635),t.rotate(e()*.26-.13),t.fillStyle=`rgba(17,15,12,`+(.17+e()*.36)+`)`;for(let e=0;e<5;e++)t.fillRect(-.061,e*.039,.122,.029);t.fillRect(-.045,.214,.09,.067),t.restore()}t.restore()}})}function as(e,t,n,r){if(!t.tread){t.tread=new L({map:is(),transparent:!0,depthWrite:!1,opacity:.83}),t.stripe=new V({vertexColors:!0,metalness:.05,roughness:.65});for(let e of[t.stripe,t.ink])e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 painted;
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
          }`),e.uniforms.snowpack=t.snow,e.uniforms.asphalt={value:t.road.map},e.uniforms.wear={value:t.iron.map}}}e.plane(0,.021,0,48,64,0xffffff,`tread`,0,!0);function i(t,n,r){e.box(t,.016,n,.386,.022,r+.12,es,`iron`),e.box(t,.029,n,.32,.007,r,ns);for(let i=0;i<r;i+=.075)e.box(t,.035,n-r/2+i+.023,.32,.012,.029,ts,`iron`);for(let i of[-1,1]){e.box(t+i*.124,.041,n,.013,.01,r,es,`iron`);for(let a of[-1,1])e.cyl(t+i*.163,.037,n+a*r*.46,.015,.02,ns,`plain`,`y`,6)}}function a(t,n){e.cyl(t,.012,n,.487,.03,ns,`plain`,`y`,40),e.cyl(t,.029,n,.462,.016,es,`iron`,`y`,40),e.cyl(t,.038,n,.4,.011,ns,`plain`,`y`,40),e.cyl(t,.043,n,.38,.009,6317931,`steel`,`y`,40);for(let r=0;r<12;r++){let i=r*Math.PI/6;e.cyl(t+.431*Math.sin(i),.051,n+.431*Math.cos(i),.016,.011,ns,`plain`,`y`,6)}for(let r=-6;r<=6;r++)e.box(t,.048,n+r*.05,.69*Math.sqrt(1-r*r/50),.007,.017,es,`iron`);e.box(t,.055,n,.365,.015,.108,ns),e.label(r?`RIDGE 09`:`PORT AUTHORITY`,t,.064,n,.334,.059,ts,0,!0)}for(let t of[-1,1]){for(let[e,n,r]of[[-3.23,23.52,2.1],[3.27,15.84,2.8],[9.28,7.8,3.6],[-20.85,18,4.62],[-14.72,2,2.8],[-9,26,1.8],[18,17,2.8],[-4,2.1,1.62]])i(e*t,n*t,r);for(let[e,n]of[[-1.86,22.47],[2.24,11.57],[-7.5,23.65],[19.3,26],[-17,4.5],[1.54,3.2],[11.23,3.25]])a(e*t,n*t);for(let n=-10;n<=10;n++)e.box(n*2,.019,t*28.4,1.9,.009,.018,ns),e.box(n*2,.019,t*28.34,1.9,.009,.019,es,`iron`);for(let r=0;r<8;r++){let i=(6.7+3.06*r)*t;for(let t of[-1,1]){let r=t*(n?4.52:3.93);e.box(r,.022,i,.12,.022,.21,ns),e.box(r,.034,i,.09,.02,.164,es,`iron`),e.box(r,.045,i,.076,.009,.079,0xe8b873,`light`)}}for(let i of[-1,1])e.label(`LANE`,i*5.46,.022,t*24.51,1.05,.31,0xc0bdad,t<0?Math.PI:0,!0),e.label(r?`09`:n?`12`:`07`,i*5.46,.022,t*25.08,.79,.6,0xebc976,t<0?Math.PI:0,!0)}let o=rs();for(let t=0;t<480;t++){let n=(o()<.5?-1:1)*(2.55+o()*19),r=o()*62-31;e.box(n,.019,r,.016+o()*.083,.02+o()*.04,.045,t%3?4869189:0x998c71,`plain`,0,[.32,o()*6,.1])}}var os=3357762,ss=7436673,cs=0xdde3de,ls=0xff5724,us=0xffbb38,ds=1581610,fs=[0xb34127,3562866,4620408,0xc4974d,5398901];function ps(e,t,n){let{x:r,z:i,w:a,h:o,d:s,bottom:c}=t,l=c+o/2,u=a<s,d=Math.max(a,s),f=Math.min(a,s),p=fs[t.paint%fs.length],m=new ot(p).multiplyScalar(.62);function h(t,n,a,o,s,l,d,f=`plain`){e.box(r+(u?a:t),c+n,i+(u?-t:a),u?l:o,s,u?o:l,d,f)}function g(t,n,a,o,s,l,d,f=0){e.label(t,r+(u?o:n),c+a,i+(u?-n:o),s,l,d,f+(u?W:0))}e.box(r,l,i,a-.13,o-.11,s-.13,p,`steel`);for(let e of[-1,1]){let t=f/2*e,r=d/2*e,i=Math.round(d/.29);for(let n=0;n<i;n++)h(-d/2+(n+.5)*d/i,o/2,t-e*.058,.125,o-.18,.095,m,`steel`);for(let n of[.065,o-.065])h(0,n,t-e*.06,d,.13,.12,p),h(r-e*.06,n,0,.12,.13,f,p);for(let t of[-1,1]){h(r-e*.071,o/2,(f/2-.069)*t,.143,o,.14,p),h(r-e*.058,o/2,t*.56,.06,o-.29,1.08,m,`steel`);for(let n of[.25,.86]){h(r+e*.015,o/2,n*t,.053,o-.2,.045,ss,`iron`);for(let i of[.32,1.04,2.23])h(r+e*.025,i,n*t,.065,.058,.105,cs,`iron`)}h(r+e*.024,1.1,t*.53,.047,.069,.7,ds),h(r+e*.061,1.096,t*.554,.034,.04,.427,0xa5a39a,`iron`);for(let n of[.18,.91,1.54,2.41])h(r+e*.013,n,t*1.095,.064,.08,.222,ss,`iron`),h(r+e*.026,n,t*1.119,.063,.152,.056,4736836);h(r+e*.093,1.08,t*.443,.056,.142,.075,ss,`iron`),h(r+e*.132,1.075,t*.443,.033,.062,.031,ds);for(let n of[.139,2.475])h(r+e*.041,n,t*.855,.08,.15,.081,ss,`iron`),h(r+e*.045,n,t*.25,.073,.157,.08,ss,`iron`);for(let n of[.12,o-.12])h(r-e*.085,n,(f/2-.06)*t,.2,.17,.17,os)}g(`NORTHLINE`,0,1.52,t+.015*e,Math.min(4.4,d-.72),.72,0xe4e4d7,e===1?0:Math.PI),g(`BPX · 210824`,0,.88,t+.018*e,1.71,.19,cs,e===1?0:Math.PI),g(String(n%9+1).padStart(2,`0`),r+e*.077,1.87,-e*.56,.5,.37,cs,e*W);for(let n of[-1,1]){h(n*(d*.5-.45),.191,t+.002*e,.54,.063,.024,0xf2db89),h(n*(d*.5-.44),o-.27,t+.002*e,.413,.183,.025,ds);for(let r=0;r<3;r++)h(n*(d*.5-.44),o-.322+r*.053,t+.019*e,.354,.02,.01,ss,`iron`)}g(`CAUTION`,r+e*.078,.47,e*.54,.53,.109,us,e*W),g(`BPX · 210824`,r+e*.08,1.98,e*.54,.54,.125,cs,e*W),g(`9  6  0  4`,r+e*.08,1.805,e*.54,.52,.126,cs,e*W),g(`▲`,r+e*.08,1.365,e*.54,.236,.207,us,e*W),g(`FREIGHT`,r+e*.08,.765,-e*.54,.44,.125,cs,e*W),g(`0 2 1`,r+e*.08,.61,-e*.54,.38,.122,cs,e*W)}for(let e=-1;e<=1;e++)h(0,o-.026,e*.74,d,.04,.08,m)}function ms(e,{x:t,z:n,w:r,h:i,d:a,paint:o}){let s=o?9867125:9270867;e.box(t,i/2,n,r-.06,i-.05,a-.06,s,`steel`);for(let o of[.09,i-.09,i*.47])e.box(t,o,n,r,.105,a,os);for(let o of[-1,1]){for(let s of[-1,1]){e.box(t+o*(r/2-.08),i/2,n+s*(a/2-.08),.155,i,.16,os),e.box(t+o*r*.31,i/2,n+s*a*.487,.05,i,.055,2371375);for(let c of[.09,i-.09])e.box(t+o*(r/2-.08),c,n+s*(a/2-.08),.19,.14,.19,ss)}let s=n+o*(a/2+.014);e.box(t,i*.731,s,r*.54,.2,.026,2239026);for(let c of[-1,1]){let l=t+c*r*.31;e.box(l,i*.5,s,.05,i-.05,.017,5003086),e.box(l,i+.013,n,.052,.025,a,5660755),e.box(l,i*.5,s+o*.025,.089,.157,.053,9145467,`iron`),e.box(l,i*.5,s+o*.054,.053,.087,.01,ds),e.box(l,i*.88,s,.094,.052,.057,0xeac769);for(let n of[.098,i-.098])e.cyl(t+c*(r/2-.08),n,s,.028,.04,cs,`iron`,`z`,6),e.box(t+c*r*.2,n,s,.125,.075,.036,ss,`iron`);e.box(t+o*(r/2+.007),i/2,n+c*a*.303,.036,i,.06,4608327)}e.label(`LIFT`,t,i*.27,s+o*.012,.33,.099,0xcfb475,o>0?0:Math.PI),e.label(`BPX · 210824`,t,i*.73,n+o*(a/2+.033),r*.46,.12,cs,o===1?0:Math.PI),e.label(`▲`,t+o*(r/2+.005),i*.69,n,.27,.27,us,o*W),e.box(t+o*r*.395,i/2,n,.06,i,a,os)}}function hs(e,t){let{x:n,z:r,w:i,h:a,d:o}=t;e.box(n,a/2,r,i,a,o,0xb0bac5,`wall`),e.box(n,a*.738,r,i+.09,a*.48,o+.09,7308685,`steel`);for(let t=0;t<3;t++)e.box(n,a+t*.12,r,i+.48-t*.1,.12,o+.48-t*.1,t===1?ss:os);for(let t of[-1,1]){let s=r+o*.5*t,c=t===1?0:Math.PI;e.box(n,1.92,s,5.5,3.84,.14,os);for(let t=0;t<25;t++)e.box(n,.1+t*.15,s,5.3,.119,.19,6844793,`steel`);e.box(n,4,s+t*.48,6,.16,1.2,os),e.box(n,3.905,s+t*.92,2.8,.055,.07,0xfff6d0,`light`),e.label(`DOCK  07`,n,6.11,s+t*.08,5.4,1.35,cs,c),e.label(`RESTRICTED`,n,2.2,s+t*.107,2.65,.34,us,c);let l=n+i/2*t;e.box(l,a*.69,r,.22,1.8,o-.35,ds);for(let n=0;n<4;n++)e.box(l+t*.15,a*.55+.62*n,r,.044,.05,o,os);for(let t=-5;t<=5;t++)e.box(l,5.23,r+t*.75,.26,1.5,.68,t%5==0?0x997d5e:2439241,`glass`),e.box(l,5.4,r+t*.75,.27,.05,.7,os);for(let n of[-1,1]){let i=r+n*(o/2-1.13);e.box(l+t*.086,1.53,i,.18,1.17,.781,4610400,`steel`),e.box(l+t*.181,1.53,i,.033,1.02,.72,8753298,`steel`),e.box(l+t*.219,1.61,i,.044,.09,.117,ds),e.label(`CAUTION`,l+t*.205,1.84,i,.455,.113,us,t*W);for(let n of[-1,1])e.cyl(l+t*.099,3.07,i+n*.22,.036,2.03,ss,`iron`);for(let n=0;n<5;n++)e.box(l+t*.21,1.21+n*.043,i,.024,.022,.52,ds)}e.label(`17`,l+t*.085,2.6,r,2.4,1.95,3554109,t*W);for(let i of[-1,1]){e.box(l,3.9,r+i*(o/2-.1),.25,7.9,.3,os),e.cyl(l+t*.18,3.94,r+i*(o/2-.44),.085,7.9,ss,`iron`),e.cyl(n+i*2.95,1,s+t*.32,.095,2,us);for(let r=0;r<3;r++)e.cyl(n+i*2.95,1.85-r*.36,s+t*.32,.1,.17,ds)}}e.box(n-2,8.7,r,3.4,1.35,3.4,0x9d9b8f,`steel`);for(let t=0;t<7;t++)e.box(n-2,8.23+t*.15,r,3.54,.06,3.54,os);e.cyl(n+3,10.3,r,.066,5,os);for(let t=0;t<5;t++)e.cyl(n+3,11.6+t*.28,r,.027,1.3-t*.14,os,`plain`,`z`)}function gs(e,t){let{x:n,z:r,w:i,h:a,d:o}=t;e.box(n,.14,r,i,.28,o,0xcfcbbb,`wall`),e.box(n,a/2+.086,r,i>o?i:.43,a-.17,i>o?.43:o,0xd8d8d8,`wall`);let s=i>o,c=Math.max(i,o);for(let t of[-1,1]){e.box(n+(s?0:t*.217),a-.244,r+(s?t*.217:0),s?c:.022,.451,s?.022:c,ds);let l=Math.floor(c/.63);for(let i=0;i<l;i++){let o=(i+.5)*c/l-c*.5,u=new gt(.31,.43),d=u.attributes.position;for(let e=0;e<4;e++)d.setX(e,d.getX(e)+d.getY(e)*.63);e.put(u,n+(s?o:t*.231),a-.245,r+(s?t*.231:o),us,`stripe`,[0,(s?0:W)+(t===1?0:Math.PI),0])}for(let l of[-1,1]){let u=l*(c/2-.23);e.box(n+(s?u:t*.237),a-.1,r+(s?t*.237:u),s?.138:.019,.057,s?.019:.138,0xffd9ae,`light`),e.box(n+(s?u:t*i*.492),.109,r+(s?t*o*.492:u),s?.287:.021,.136,s?.021:.287,ds)}}}function _s(e,t,n){let{x:r,z:i,w:a,h:o,d:s}=t,c=a<s,l=Math.max(a,s);e.box(r,o/2,i,a,o,s,0xcacaca,`wall`),e.box(r,o,i,a+.12,.16,s+.12,os),e.box(r,.6,i,a+.06,1.2,s+.06,6386041,`wall`);for(let t=-l/2+1;t<l/2;t+=4){let n=r+(c?0:t),a=i+(c?t:0);e.box(n,o/2,a,c?1.23:.19,o+.4,c?.19:1.23,0xb9b4ac,`wall`),e.cyl(n,o+.52,a,.035,1.18,os)}for(let t=0;t<4;t++)e.box(r,o+.36+t*.22,i,c?.019:l,.019,c?l:.019,os);if(c)for(let t of[-1,1])e.label(n===2?`ALPINE`:`PORT AUTHORITY`,r-Math.sign(r)*.68,2.25,t*9,5.6,.69,2503483,-Math.sign(r)*W);else{e.label(n===2?`FROST LINE`:n===1?`LOCK  12`:`B R E A K W A T E R`,0,2.42,i-Math.sign(i)*.68,8.75,.8,cs,i<0?0:Math.PI);for(let t of[-1,1])e.label([`07`,`12`,`09`][n],t*11,2.31,i-Math.sign(i)*.68,1.9,1.7,ls,i<0?0:Math.PI)}}function vs(e,t,n,r){let i=0xb6502c;for(let a of[-1,1]){for(let r of[-1,1])e.rod([t+6*r,0,n+4*a],[t+r*2,19,n+a*1.35],.58,i,`plain`,4),e.rod([t+4*r,6,n+3*a],[t-2*r,18,n+a*1.4],.15,7944231);e.box(t+r*7,20.45,n+a*1.86,44,1.05,.74,i),e.box(t+r*7,18.5,n+a*1.86,44,.65,.66,i);for(let o=-14;o<29;o+=2)e.rod([t+r*o,18.6,n+a*1.86],[t+r*(o+1),20.4,n+a*1.86],.11,i);e.rod([t,20,n+a*1.86],[t,28,n+a*1.86],.34,i);for(let i of[-12,14,27])e.rod([t,28,n+a*1.86],[t+r*i,20.7,n+a*1.86],.06,os);for(let i=0;i<2;i++)e.rod([t+r*(16+i*2),18.9,n+a],[t+r*(16+i*2),11.7,n+a],.042,ds)}e.box(t+17*r,11.55,n,3.9,.57,3.3,us),e.box(t,28,n,.86,.9,4.3,i),e.cyl(t,28.68,n,.17,.44,ls,`light`),e.box(t+7*r,17.05,n,3,2.5,3.4,0xd8c5a4),e.box(t+7*r,17.45,n,3.1,1.18,3.57,ds,`glass`),e.box(t-8*r,22.03,n,7,2.7,4.1,9210492,`steel`);for(let i of[-1,1])e.label(`NORTHLINE`,t-8*r,22,n+2.1*i,5.3,1,cs,i===1?0:Math.PI)}function ys(e){vs(e,-21,-44,1),vs(e,31,41,-1),vs(e,56,-24,-1);for(let t of[-1,1]){for(let n=0;n<6;n++){let r=t*(31+n%2*9),i=t*(4-n*8),a=9+n%3*2;e.cyl(r,a/2,i,4,a,0xe7e5d2,`wall`,`y`,32),e.cyl(r,a,i,4.18,.24,os,`plain`,`y`,32),e.cyl(r,a+.6,i,2.45,1.13,0xb9bab1,`plain`,`y`,32,4.1),e.cyl(r,a*.74,i,4.03,.87,0xc45d35,`plain`,`y`,32);for(let t=0;t<3;t++)e.cyl(r,t*2.4+1,i,4.02,.09,ss,`plain`,`y`,32);e.cyl(r-t*4,a/2,i,.14,a+1,os),e.label(`FUEL`,r-t*4.07,a*.55,i,2.4,1,os,-t*W)}for(let n=0;n<4;n++){let r=13+n*4.3,i=t*(8+n*5),a=t*58;e.cyl(i,r/2,a,1.28,r,0xe7d6be,`wall`,`y`,16,1.78);for(let t=0;t<3;t++)e.cyl(i,r-1.47-t*3,a,1.33+t*.07,1.5,0xa94c39);e.cyl(i,r+.22,a,.16,.32,ls,`light`)}for(let n=0;n<16;n++){let r=n*7-54,i=5+n*13%9;e.box(r,i/2,t*(46+n%4*2),6.8,i,10,fs[n%5],`steel`),e.box(r,i,t*(46+n%4*2),7.2,.36,10.3,os)}for(let n of[-29,-9,14,31]){let r=25.4*t;e.cyl(r,6,n,.114,12,os),e.box(r,12,n,.3,1.45,3.1,os);for(let i=0;i<4;i++)for(let a of[11.7,12.32]){let o=n-1.11+i*.74;e.box(r-t*.16,a,o,.12,.44,.57,0xfaffff,`light`),e.plane(r-t*.25,a,o,3,2,9674144,`aura`,-t*W)}}for(let n=0;n<3;n++){let r;for(let i=0;i<=24;i++){let a=[-25+i*50/24,10.5-Math.sin(Math.PI*i/24)*(2.1+n*.7),t*(22-i*.47+n*.31)];r&&e.rod(r,a,.023,1647140,`plain`,5),r=a}let i=t*25;e.cyl(i,5.35,t*(22-(t===1?11.28:0)+n*.31),.096,10.7,os)}}}function bs(e,t,r){let{points:a,blocks:o,id:s}=r,c=s===1,l=s===2;e.background=t.storm,e.backgroundRotation.y=c?3.09:1.49,e.backgroundRotation.x=.315,e.backgroundIntensity=c?1.17:1.45,e.environment=t.sky,e.environmentIntensity=c?.54:.57,e.fog=new b(c?6324105:6650254,c?.023:.0178);let u=new ae(0xadc9e2,9536642,c?1.69:1.58),d=new n(c?0xcceded:0xffbc78,c?1.48:2.52);d.position.set(24,18,-37),d.castShadow=!0,Object.assign(d.shadow.camera,{left:-44,right:44,bottom:-41,top:41,near:.1,far:125}),d.shadow.mapSize.set(2048,2048),d.shadow.bias=-3e-4,d.shadow.normalBias=.024,d.shadow.autoUpdate=!1,d.shadow.needsUpdate=!0,e.add(d,u);let f=new K(t);as(f,t,c,l),f.box(0,-.16,0,98,.32,110,0xa3aebd,`road`);for(let e=-22;e<23;e+=4)for(let t=-30;t<32;t+=4)(t+30)%12==0&&f.box(e,.008,t,3.87,.008,.045,3160892,`steel`);for(let e of[-1,1]){for(let t of[-1,1]){for(let n of[3.6,9.5,21.76])f.box(t*n,.005,e*18.6,.106,.008,25.5,n===3.6?0xe6b34a:0xb9bbb0,`stripe`);for(let n=0;n<9;n++)f.box(15*t,.007,e*(27.5-n*.36),3.1,.01,.15,0xd9b243,`stripe`);for(let n=0;n<12;n++)f.box(2.88*t,.006,e*(9.9+n*2),.15,.007,.79,0xdee1d8,`stripe`);for(let n=0;n<5;n++)f.box(9*t,.009,e*(7+4*n),5.3,.012,.112,0xe0c263,`stripe`)}f.label(l?`SLOW`:c?`RESTRICTED`:`KEEP CLEAR`,0,.018,23.82*e,4.28,.87,0xe3c480,e<0?Math.PI:0,!0);for(let t=0;t<6;t++)f.box(0,.008,e*(22.4-t*.43),2.4+t*.49,.01,.16,0xe8cb82,`stripe`);for(let t=0;t<2;t++)f.box(0,.012,e*(29+t*.28),47.5,.007,.11,0xead79b,`stripe`),f.box(e*(22.15+t*.24),.019,0,.07,.009,64,2435114);f.box(0,.006,17*e,46,.006,.12,0xdbd8be,`stripe`)}o.forEach((e,t)=>{if(e.bottom===0){if(f.plane(e.x,.024,e.z,e.w*1.65+2,e.d*1.65+2,1118481,`shade`,0,!0),e.kind!==`wall`)for(let t of[-1,1])f.plane(e.x+t*e.w*.49,.042,e.z,.79,e.d*1.36,1118481,`shade`,0,!0),f.plane(e.x,.042,e.z+t*e.d*.49,e.w*1.36,.79,1118481,`shade`,0,!0);[`wall`,`van`].includes(e.kind)||f.box(e.x,.028,e.z,e.w+.24,.014,e.d+.24,4475210,`steel`)}if(e.kind===`lodge`&&so(f,e),e.kind===`plant`&&co(f,e),e.kind===`hall`&&Vo(f,e),e.kind===`filter`&&Bo(f,e),e.kind===`warehouse`&&hs(f,e),e.kind===`container`&&ps(f,e,t),e.kind===`van`&&Zo(f,e),e.kind===`cargo`&&(e.shape===`tote`?Qo(f,e):e.shape===`spool`?$o(f,e):ms(f,e)),e.kind===`cover`&&gs(f,e),e.kind===`wall`&&_s(f,e,s),e.kind===`drums`)for(let t of[-.34,.34])for(let n of[-.34,.34]){let{x:r,z:i}=e;f.cyl(r+t,.52,i+n,.324,1.04,n>0?0xbc462f:4155502,`steel`);for(let e of[.05,.31,.72,1.03])f.cyl(r+t,e,i+n,.34,.039,os);f.cyl(r+t,1.045,i+n,.31,.034,ss,`iron`),f.cyl(r+t+.14,1.067,i+n,.045,.029,ds,`iron`),f.cyl(r+t,.52,i+n,.327,.18,0xcec9af),f.cyl(r+t,1.065,i+n,.27,.006,n>0?9516573:3426636,`steel`),f.cyl(r+t-.15,1.073,i+n,.039,.024,ss,`iron`,`y`,6),f.cyl(r+t+.14,1.079,i+n,.029,.011,9016211,`iron`,`y`,6),f.box(r+t,.827,i+n+Math.sign(n)*.323,.15,.142,.016,0xa46929),f.label(`▲`,r+t,.827,i+n+Math.sign(n)*.335,.1,.089,0xeac470,n>0?0:Math.PI);for(let e of[.404,.629])f.cyl(r+t,e,i+n,.329,.013,4535854)}});for(let{x:e,z:t,label:n}of a){f.label(n,e,.026,t,2.6,3.1,0xe8bf6c,0,!0);for(let n=0;n<36;n++){let r=n*Math.PI/18;f.box(e+Math.sin(r)*Ft,.022,t+Math.cos(r)*Ft,.57,.01,.13,0xdfd1ab,`steel`,0,[0,r,0])}}for(let e of[-1,1]){let t=c||l?23.92:19.72,n=e*(l?1.9:2.62);f.box(e*t,1.58,n,.18,2.57,2.48,1782590,`steel`),f.box(e*(t-.093),1.58,n,.024,2.38,2.31,2180179,`steel`);for(let r of[-1,1])for(let i of[-1,1])f.cyl(e*(t-.118),1.58+r*1.08,n+i*1.03,.045,.046,ss,`iron`,`x`,8);if(f.label(e===1?`C`:`B`,e*(t-.11),1.85,n,1.25,1.34,l?cs:us,-e*W),f.label(e===1?`EAST`:`WEST`,e*(t-.11),.8,n,1.51,.36,cs,-e*W),!(c||l)){f.box(0,5.2,e*13.1,14.9,.42,.45,os);for(let t of[-1,1])f.box(t*6.94,3.8,e*13.1,.32,2.82,.31,os),f.box(t*6.94,5.84,e*13.1,.15,1.13,.15,us),f.cyl(t*6.94,6.46,e*13.1,.095,.18,ls,`light`);f.box(0,5.4,e*13.1,5.96,1.61,.23,1388089);for(let t of[-1,1])f.box(-2.17*t,5.4,e*13.1+t*.24,1.42,1.6,.057,0xe45322),f.label(`A`,-2.17*t,5.4,e*13.1+t*.281,.87,1.23,cs,t<0?Math.PI:0),f.label(`TRANSIT`,.74*t,5.76,e*13.1+t*.248,3.17,.54,cs,t<0?Math.PI:0),f.label(`▸▸▸`,.64*t,4.92,e*13.1+t*.248,2.2,.33,us,t<0?Math.PI:0)}}let p=na();f.build(e,!0,p);let m=l?fo(f,e,t):null;c?Ho(f):l||ys(f),f.build(e,!1);let h=G(e,new i(Ft,Ft,.53,72,1,!0),new L({transparent:!0,opacity:.105,side:2,depthWrite:!1}),0,.28,0),g=G(e,new Ke(Ft-.085,Ft+.03,96),new L({side:2}),0,.052,0);return g.rotation.x=-W,{marks:p,sun:d,sky:u,update(e,t){if(m?.(t),g.visible=h.visible=!e.mode||e.defense,h.visible){let t=[6092287,0xff5639,0xffb638][e.owner]||0xfdf1d8;h.material.color.setHex(t),g.material.color.setHex(t),g.position.set(e.point.x,.052,e.point.z),h.position.set(e.point.x,.28,e.point.z),h.material.opacity=.12+.055*Math.sin(e.elapsed*5)}}}}var xs=2107436,Ss=4279120,Q=1053718,Cs=6646891,ws=0xaa9775,Ts=0xcbd1c3,Es=0xf45422,Ds=2369833,Os=3752002,ks=1515297,As=[{end:-.485,body:4673104,guard:3357504,stock:.295,scope:.112,mark:`5.56   ×   45`},{end:-.344,body:5399132,guard:4411723,stock:.235,scope:.105,mark:`VOLT  /  9`},{end:-.631,body:9996912,guard:9536105,stock:.312,scope:.121,mark:`7.62   ×   51`},{end:-.163,body:4805206,guard:xs,scope:.052,mark:`K-17`},{end:-.53,body:5528665,guard:2700088,stock:.29,scope:.109,mark:`12 GA`},{end:-.407,body:8227190,guard:5661261,stock:.249,scope:.117,mark:`BR-3`},{end:-.19,body:0xaf9b7c,guard:xs,scope:.052,mark:`KITE 45`},{end:-.308,body:3489609,guard:7694422,stock:.219,scope:.105,mark:`WISP PDW`},{end:-.523,body:7173230,guard:5654588,stock:.31,scope:.112,mark:`FALCON 6`},{end:-.372,body:8753559,guard:3489348,stock:.24,scope:.112,mark:`LYNX C`},{end:-.708,body:4477781,guard:6317657,stock:.323,scope:.134,mark:`SABLE 98`},{end:-.591,body:9800309,guard:3357244,stock:.3,scope:.128,mark:`VIGIL 20`},{end:-.46,scope:.132},{end:-.2,scope:0}];function js(e,t,n){let r=new j,i=new Ne;function o(e,t,n,r){e.moveTo(-t+r,-n),e.lineTo(t-r,-n),e.quadraticCurveTo(t,-n,t,-n+r),e.lineTo(t,n-r),e.quadraticCurveTo(t,n,t-r,n),e.lineTo(-t+r,n),e.quadraticCurveTo(-t,n,-t,n-r),e.lineTo(-t,-n+r),e.quadraticCurveTo(-t,-n,-t+r,-n)}o(r,.045,.037,.016),o(i,.039,.0315,.014),r.holes.push(i);let s=e=>new D(r,{depth:e,bevelSegments:2,curveSegments:6,bevelThickness:6e-4,bevelSize:45e-5});e.put(s(.019),0,n,t-.021,xs,`gun`),e.put(s(.002),0,n,t-.022,Cs,`iron`),e.put(s(.003),0,n,t-.002,Q,`gun`);let c=new j;o(c,.039,.0315,.014),e.put(new a(c,8),0,n,t-.013,8495037,`lens`);let l=new a(c,8),u=l.attributes.uv;for(let e=0;e<u.count;e++)u.setXY(e,.5+u.getX(e)/.092,.5+u.getY(e)/.079);e.put(l,0,n,t-.012,0xffffff,`coating`);for(let r of[-1,1]){e.cyl(r*.036,n-.036,t+.049,.0039,.004,Cs,`iron`,`z`,18),e.cyl(r*.036,n-.036,t+.051,.0022,.004,Q,`baffle`,`z`,6);for(let i=0;i<5;i++)e.box(r*(.025+i*.002),n+.034,t+.0035,68e-5,.0014,35e-5,Ss,`iron`)}e.box(0,n-.036,t+.016,.091,.014,.067,Q,`gun`,.004),e.box(0,n-.052,t+.004,.079,.017,.085,xs,`gun`,.003),e.box(0,n-.036,t+.047,.036,.01,.011,Ss,`gun`,.003),e.box(0,n-.035,t+.053,.019,.004,.002,Q,`rubber`);for(let r of[-1,1]){e.cyl(r*.045,n-.041,t+.02,.008,.008,Ss,`gun`,`x`,18),e.cyl(r*.049,n-.041,t+.02,.004,.002,Q,`iron`,`x`,6),e.box(r*.036,n-.034,t+.029,.009,.008,.037,Ss,`gun`,.002);for(let i of[n+.023,n-.021])e.cyl(r*.041,i,t+.001,.0026,.001,Cs,`iron`,`z`,10),e.cyl(r*.041,i,t+.002,.0016,.001,Q,`rubber`,`z`,6)}}function Ms(e,t,n){if(t!==0&&t!==4)return Ka(e,n,t===1);let r=-.053;e.box(0,.058,r,.067,.021,.124,Q,`gun`,.004),e.box(0,.073,r,.054,.019,.089,Ss,`gun`,.003);for(let t of[-1,1])e.cyl(t*.035,.063,-.027999999999999997,.009,.007,Cs,`iron`,`x`,8),e.cyl(t*.035,.063,-.077,.009,.007,Cs,`iron`,`x`,8);js(e,r,n)}function Ns(e,t,n,r){let i=[-.27,0,0];e.box(0,-n/2-.034,t,r,n,.056,Q,`rubber`,.011,i),e.box(0,-n/2-.04,t,r+.002,n*.77,.048,xs,`rubber`,.007,i);for(let n=0;n<8;n++)e.box(0,-.063-n*.01,t+(n-4)*.0027,r+.003,.004,.051,Q,`rubber`,.001,i)}function Ps(e,t){e.box(0,-.021,-.04,.041,.04,.19,Q,`rubber`,.006),e.box(0,.012,-.052,.043,.041,.221,t?0x998365:Ss,`gun`,.006),e.box(0,.031,-.052,.031,.006,.209,xs,`iron`);for(let n of[-1,1]){for(let t=0;t<7;t++)e.box(n*.0215,.012,.043-t*.006,.003,.032,.003,Q,`iron`,0,[-.22,0,0]);e.box(n*.015,.042,.032,.008,.018,.018,Q,`gun`),e.cyl(n*.014,.048,.041,.0025,.002,Ts,`light`,`z`),e.box(n*.022,-.012,-.013,.008,.008,.027,Cs,`gun`,.003),e.label(t?`KITE 45`:`K-17`,n*.0218,.014,-.112,.04,.009,Ts,n*W)}if(e.box(0,.04,-.145,.006,.015,.012,Q),e.cyl(0,.046,-.138,.002,.003,Es,`light`,`z`),e.cyl(0,.011,-.159,.012,.019,Q,`iron`,`z`),e.cyl(0,.011,-.168,.008,.002,0,`rubber`,`z`),e.box(0,-.073,-.035,.014,.009,.067,xs,`gun`,.002),e.box(0,-.053,-.066,.014,.043,.011,xs,`gun`,.003),e.box(0,-.055,-.024,.011,.028,.009,Cs,`gun`,.003,[-.28,0,0]),t){e.box(0,.01,-.182,.049,.043,.041,xs,`gun`,.004);for(let t=0;t<3;t++)e.box(0,.029,-.169-t*.012,.051,.006,.006,Cs,`iron`);e.cyl(0,.011,-.204,.012,.008,Q,`iron`,`z`),e.box(0,-.04,-.123,.039,.034,.071,Cs,`gun`,.004),e.cyl(0,-.041,-.16,.012,.011,Q,`glass`,`z`)}Ns(e,.023,.125,.043)}function Fs(e,t,n,r){e.box(0,0,-.088,.095,.096,.214,4542799,`gun`,.014),e.cyl(0,.011,(t-.089)/2,.025,-t-.079,Ss,`gun`,`z`,20),e.cyl(0,-.038,(t-.064)/2,.018,-t-.12,xs,`iron`,`z`,16),e.cyl(0,-.038,t+.022,.022,.046,Q,`gun`,`z`),e.box(0,-.022,-.269,.088,.071,.209,r,`rubber`,.021);for(let t=0;t<13;t++)e.box(0,-.022,-.366+t*.015,.092,.079,.008,t%4==0?Ss:xs,`gun`,.003),e.box(0,.05,.067-t*.014,.044,.012,.009,Q,`gun`);for(let t of[-.384,-.462,-.505])e.box(0,-.017,t,.047,.062,.019,Q,`iron`,.005),e.cyl(0,.011,t,.028,.018,Q,`iron`,`z`);e.box(0,.05,t+.024,.009,.04,.027,xs,`gun`),e.cyl(0,.074,t+.024,.003,.028,Es,`light`,`z`),e.cyl(0,.011,n+.025,.029,.099,Q,`gun`,`z`,24),e.cyl(0,.011,n-.025,.02,.001,395272,`rubber`,`z`);for(let t=0;t<5;t++)e.cyl(0,.011,n+t*.012,.03,.003,Ss,`iron`,`z`);e.box(-.05,.002,-.084,.011,.08,.172,Q,`rubber`,.004);for(let t=0;t<5;t++){let n=-.023-t*.032;e.cyl(-.058,.002,n,.012,.093,0xab361f,`gun`,`y`,12),e.cyl(-.058,.044,n,.013,.019,0xc4994b,`iron`),e.cyl(-.058,.055,n,.006,.004,ws),e.cyl(-.058,-.016,n,.015,.018,Q,`rubber`)}e.box(0,-.076,-.097,.084,.05,.129,r,`gun`,.008),e.label(`SG-8`,.048,.002,-.101,.081,.023,Ts,W),e.box(0,-.007,.204,.078,.102,.201,r,`rubber`,.027),e.box(0,.034,.211,.081,.045,.143,Ss,`gun`,.017);for(let t=0;t<5;t++)e.box(0,-.016,.201+t*.016,.08,.075,.006,xs,`rubber`)}function Is(e,t){e.cyl(0,.001,t-.018,.035,.145,3489852,`gun`,`z`,24);for(let n=0;n<9;n++)e.cyl(0,.001,t+.038-n*.011,.036,.004,n===2?Es:xs,`rubber`,`z`);e.cyl(0,.001,t-.092,.016,.012,Q,`gun`,`z`),e.cyl(0,.001,t-.099,.009,.002,329480,`rubber`,`z`),e.box(0,-.076,-.262,.058,.082,.089,4278594,`rubber`,.016,[-.31,0,0]),e.box(0,-.096,-.228,.052,.031,.071,Ss,`gun`,.006,[-.55,0,0]);for(let t of[-1,1]){e.box(t*.037,.008,-.259,.012,.076,.205,6977112,`gun`,.006),e.box(t*.044,.009,-.256,.004,.022,.183,Q,`rubber`),e.rod([t*.022,-.009,.091],[t*.022,-.079,.231],.011,8029286,`gun`,12);for(let n=0;n<9;n++)e.box(t*.044,.001,-.174-n*.021,.012,.078,.011,3488306,`gun`,.003,[-.38,0,0]);e.box(t*.038,.007,.254,.011,.034,.087,5134404,`gun`,.005)}}function Ls(e,t,n,r=!1){if(n>=14){let r=I(e),i=new K(t);return Pa(i,n-14),i.build(r,!1),{root:r,id:n}}let i=I(e),a=new K(t),o=As[n],{body:s,guard:c,mark:l,stock:u,end:d}=o,f=n===1||n===7,p=n===2||!!Rt[n].high,m=n===3||n===6,h=n===4,g=n===5,_=d-(p?.106:f?.069:.064);if(n===13)Na(a);else if(n===12)ja(a),Ms(a,0,o.scope);else if(m)Ps(a,n===6);else{let e=(d-.143)/2,t=-d-.146;a.box(0,0,-.022,.071,.084,.242,s,`gun`,.009),a.box(0,-.037,-.024,.062,.052,.235,c,`gun`,.005),a.box(0,-.066,-.092,.063,.052,.1,s,`gun`,.006,[-.08,0,0]),a.cyl(0,.018,-.046,.033,.26,xs,`gun`,`z`,10),a.box(0,.024,-.03,.069,.034,.231,s,`gun`,.006),a.box(0,-.091,-.016,.017,.009,.073,Q,`gun`,.005),a.box(0,-.075,-.008,.012,.025,.01,Q,`gun`,.002,[-.33,0,0]),Ns(a,.065,.136,.043);for(let e of[-1,1]){a.box(e*.035,.014,-.056,.006,.025,.103,Q,`gun`,.003),a.box(e*.038,.013,-.037,.004,.02,.059,Cs,`iron`,.002),a.box(e*.038,-.003,-.059,.008,.005,.112,xs,`iron`,.002),a.cyl(e*.0345,-.027,.03,.01,.008,Q,`gun`,`x`),a.box(e*.04,-.025,.042,.009,.011,.033,Ss,`gun`,.003,[.28,0,0]),a.label(l,e*.0361,-.019,-.093,.079,.012,Ts,e*W),a.label(g?`SAFE   •   BURST`:h||p?`SAFE   •   SEMI`:`SAFE   •   AUTO`,e*.0362,-.013,.037,.051,.008,Ts,e*W);for(let t of[.074,-.024,-.131])for(let n of[-.028,.025])a.cyl(e*.036,n,t,.0047,.005,Q,`iron`,`x`,12),a.cyl(e*.039,n,t,.0029,.002,Cs,`iron`,`x`,6)}a.box(0,.035,.097,.11,.015,.028,xs,`gun`,.004),a.box(0,.035,.112,.087,.012,.006,Cs,`iron`,.002);for(let e of[-1,1]){a.box(e*.036,.026,.055,.008,.016,.054,xs,`gun`,.002);for(let t=0;t<7;t++)a.box(e*.041,.026,.077-t*.006,.003,.013,.002,Ss,`iron`);a.cyl(e*.036,.038,.099,.005,.003,Q,`iron`,`z`,10),a.cyl(e*.036,.038,.101,.003,.001,8488321,`iron`,`z`,6)}a.cyl(0,.003,(u+.076)/2,.026,u-.065,Q,`iron`,`z`),a.cyl(0,.002,.12,.032,.023,Ss,`gun`,`z`,16),a.box(0,0,u-.055,.064,.064,.13,s,`gun`,.013),a.box(0,.026,u-.041,.069,.035,.137,xs,`rubber`,.012),a.box(0,-.037,u,.06,.142,.046,c,`gun`,.01,[-.08,0,0]),a.box(0,-.038,u+.024,.067,.148,.02,Q,`rubber`,.007,[-.08,0,0]),a.box(0,-.058,u-.058,.046,.026,.122,s,`gun`,.006,[.61,0,0]);for(let e=0;e<6;e++)a.box(0,-.092+e*.02,u+.035,.055,.006,.006,xs);if(h)Fs(a,d,_,c);else{a.cyl(0,0,e,.021,t+.08,Q,`iron`,`z`),a.box(0,0,e,.067,.071,t,c,`gun`,.011),a.box(0,.037,e,.039,.016,t,Ss,`gun`,.002),a.box(0,-.039,e,.038,.014,t,Q,`gun`,.002);for(let e=0;e<Math.floor(t/.05);e++)for(let t of[-1,1]){let n=-.178-e*.05;a.box(.033*t,0,n,.005,.013,.038,Q,`rubber`,.002),a.box(.032*t,.023,n,.005,.009,.027,Q,`iron`,.002),a.box(.032*t,-.023,n,.005,.009,.027,Q,`iron`,.002),a.cyl(.035*t,0,n+.024,.0028,.002,Cs,`iron`,`x`,6)}for(let e=.079;e>d+.008;e-=.0125)a.box(0,.046,e,.04,.008,.008,xs,`gun`,.001);a.box(0,.053,d+.047,.029,.018,.043,Q,`iron`,.003),a.box(0,.071,d+.047,.008,.027,.009,Ss),a.cyl(0,.08,d+.053,.0026,.005,6844016,`iron`,`z`),a.cyl(0,0,d,.029,.023,xs,`gun`,`z`,12),a.cyl(0,0,(_+d)/2,.017,d-_,Q,`iron`,`z`);let n=p?.123:.046;a.cyl(0,0,_,.024,n,xs,`gun`,`z`,16);for(let e=-2;e<=2;e++)a.cyl(0,0,_+e*n*.16,.025,.003,Q,`rubber`,`z`);a.cyl(0,0,_-n*.5,.011,.002,460552,`rubber`,`z`),!f&&!g&&(a.cyl(-.05,-.005,d+.077,.021,.14,xs,`gun`,`z`),a.cyl(-.05,-.005,d+.146,.024,.018,Ss,`iron`,`z`),a.cyl(-.05,-.005,d+.158,.014,.011,Q,`rubber`,`z`),a.box(-.05,-.005,d+.164,.013,.008,.002,Es,`gun`),a.box(-.043,.003,d+.096,.04,.044,.036,Q,`gun`,.003)),g&&Is(a,_)}if(n===7||n===9){for(let e of[-1,1]){a.box(.035*e,0,-.218,.012,.087,.129,c,`gun`,.009);for(let t=0;t<6;t++)a.box(.042*e,0,-.177-t*.016,.004,.052,.008,Q,`rubber`,.002,[.32,0,0])}n===7&&a.box(0,-.072,-.245,.039,.095,.051,xs,`gun`,.01)}if(n===8)for(let e of[-1,1])a.box(e*.039,-.012,-.276,.009,.06,.209,c,`gun`,.004);Rt[n].high?Aa(a,n,o.scope,d):Ms(a,n===7?1:n===9?0:n===8?5:n,o.scope)}a.build(i,!1);let v=I(i,0,m?-.16:-.08,m?.038:-.094);if(n===12)v.position.set(0,0,0),Ma(a);else if(n===13)v.position.set(0,0,0);else if(m)a.box(0,0,0,.048,.016,.057,xs,`gun`,.004),a.box(0,.052,-.015,.034,.103,.038,Cs,`iron`,.004,[-.26,0,0]);else if(h){a.box(0,-.082,0,.067,.187,.102,xs,`gun`,.012,[.09,0,0]);for(let e=0;e<6;e++)a.box(0,-.041-e*.021,-e*.0019,.07,.006,.107,Ss,`gun`,.002);a.box(0,-.172,-.015,.072,.019,.109,Q,`rubber`,.005)}else{let e=p?.089:f?.183:.144,t=f?.052:.079;a.box(0,-e*.5,0,.048,e,t,f?Q:xs,`gun`,.006),a.box(0,-e,0,.053,.018,t+.006,Q,`rubber`,.004);for(let n of[-1,1])for(let r=-1;r<=1;r++)a.box(n*.024,-e*.53,t*.251*r,.003,e*.67,.006,Q,`rubber`,.001);for(let n=0;n<3;n++)a.box(0,-e*(.4+n*.17),0,.049,.005,t+.001,Ss,`gun`);p||a.box(0,-e*.84,0,.05,.016,t+.002,Es,`rubber`),v.rotation.x=f?-.09:.135}a.build(v,!1);let y=I(i,0,m||h?.011:0,m?-.173:_-(g?.102:p?.065:.026)),b=I(i);if(n===0||h){let e=G(i,new Me(.0013,16),new L({color:0xff3921,toneMapped:!1}),0,o.scope,-.057),n=G(i,new gt(.012,.012),new L({color:0xff3110,map:t.glow,blending:2,transparent:!0,depthWrite:!1}),0,o.scope,-.056);i.userData.reticle=[e,n]}if(n===10){let e=I(i,0,.016,.037);a.rod([.03,0,0],[.085,-.018,.036],.007,Cs,`iron`),a.ball(.085,-.018,.036,.014,.014,.018,Q,`rubber`),a.build(e,!1),i.userData.handle=e}return r&&Rs(t,b,i,n),{root:i,mag:v,magY:v.position.y,muzzle:y,support:b,scope:o.scope,id:n}}function Rs(e,t,n,r){let i=new K(e),a=r===3||r===6,o=a?-.011:r===1||r===7?-.22:-.294;function s(e,t,n){let r=H(...t).sub(H(...e)),a=t=>H(...e).addScaledVector(r,t).toArray();i.rod(e,t,.059,Os,`fabric`,13,n);for(let e=0;e<7;e++){let t=.22+e*.095;i.rod(a(t),a(t+.063),n*(1-t)+.061*t,e%2?4279114:3160121,`fabric`,13,n*(1-t)+.065*t)}i.rod(a(.82),a(1.02),.061,ks,`rubber`,14,.068),i.rod(a(.86),a(.89),.07,6645853,`fabric`,16)}s([-.265,-.295,.093],[-.093,-.096,o+.066],.091),i.ball(-.067,-.072,o+.032,.059,.056,.082,Ds,`fabric`,[-.52,-.38,.17]),i.rod([-.12,-.105,o+.046],[-.072,-.057,o+.019],.032,2369834,`fabric`,13,.054);for(let e=0;e<3;e++){let t=e*.013;i.box(-.132+t,-.075-t*.23,o+.063+t*.29,.012,.017,.057,1119769,`rubber`,.003,[.37,-.3,.19])}i.box(-.112,-.083,o+.084,.074,.039,.081,ks,`rubber`,.012,[.62,-.44,.33]),i.box(-.112,-.067,o+.086,.055,.025,.058,5661274,`gun`,.008,[.62,-.44,.33]),i.box(-.11,-.059,o+.084,.041,.018,.042,1256756,`glass`,.005,[.62,-.44,.33]),i.ball(-.048,-.023,o+.022,.022,.028,.069,Os,`fabric`,[-.44,0,.15]),i.rod([-.09,-.102,o+.059],[-.044,-.018,o+.006],.026,ks,`fabric`,14,.036),i.rod([-.111,-.079,o+.064],[-.069,-.015,o+.013],.014,Os,`fabric`,14,.025);for(let e=0;e<9;e++){let t=e*.006;i.rod([-.072-t*.81,-.016-t,o+.025+t*.93],[-.075-t*.81,-.019-t,o+.028+t*.93],76e-5,0x9a9891,`plain`,5)}for(let e=0;e<3;e++)i.box(-.078-e*.009,-.022-e*.012,o+.042+e*.013,.028,.007,.013,ks,`rubber`,.003,[.72,-.56,.29]);for(let e=0;e<4;e++){let t=o-.038+e*.022;i.rod([-.07,-.047,t],[.024,-.052,t],.013,Ds,`rubber`,10,.016),i.rod([.029,-.054,t],[.042,-.01,t],.011,Os,`fabric`,10,.014),i.ball(-.063,-.05,t,.024,.018,.016,ks,`rubber`)}i.build(t,!1),s([.179,-.31,.34],[.058,-.137,.093],.089),i.ball(.047,-.096,.067,.053,.064,.057,ks,`rubber`);for(let e=0;e<3;e++)i.ball(.004,-.094-e*.02,a?-.009:.036,.043,.014,.019,Os,`fabric`),i.ball(-.024,-.09-e*.02,a?.006:.049,.013,.015,.031,Ds,`rubber`);i.rod([.039,-.075,.051],[.01,-.067,-.019],.011,Os,`fabric`,10,.015),i.build(n,!1)}function zs(e,t,n){let r=e.id,i=t.ads,a=1-i,o=r===3||r===6,s=t.rush*a,c=Math.sin(t.stride),l=t.walking*a,u=t.reloading?1-t.reloading/Rt[r].reload:0,d=(e,t)=>Vt((u-e)/(t-e)),f=d(0,.24)-d(.73,1),p=d(.205,.444)-d(.53,.745),m=d(.035,.217)-d(.75,.94),h=d(.7,.747)-d(.75,.872),g=t.healing?Math.sin(Math.PI*t.healing/1.6):0,_=t.swapFrom===t.kit[t.slot].id?t.swapping?Math.sin(Math.PI*t.swapping/.5):0:Vt(1-Math.abs(t.swapping-.16)/.16),v=t.kick,y=Math.sin(t.landing*Math.PI)*t.landing;for(let t of e.root.userData.reticle||[])t.visible=i<.5;let b=(o?.134:.164)*a+c*.011*l+.047*f+.021*p+.029*s-.074*t.twist*a,x=-e.scope*i+(-.18-.04*s-.024*y+.014*t.skid)*a-.008*Math.cos(t.stride*2)*l+.022*f-.045*p+.015*h-.39*_-.36*g+Math.sin(n*2.5)*.0017*a-.083*t.tilt*a,S=(o?-.392:-.334)+(o?.03:.008)*i+v*.96+.023*f+.025*s;e.root.position.set(b,x-.104*t.lowReady,S+.095*t.lowReady),e.root.rotation.set(.02*a+v*1.77+.216*f-.13*s-.69*t.lowReady-.038*y*a-.48*t.tilt*a-.31*_,.137*a+.535*s+.027*c*l+.22*f-t.twist*.39*a,-.07*a-.47*s-.76*f-.27*g-.124*t.lateral*a+.046*c*l+.082*t.skid-.26*_+.25*Math.sin(Math.PI*i)*.15,`YXZ`),e.mag.position.y=e.magY-p*(o?.184:.232),e.mag.position.z=(o?.038:-.094)+p*(o?.051:-.018),e.mag.position.x=-.026*p;let C=o?-.011:r===1||r===7?-.22:-.294;if(e.support.position.set(.013*m-.026*p,-(o?.079:.103)*m+e.mag.position.y-e.magY,(o?.045:-.092-C)*m+p*(o?.051:-.018)),e.support.rotation.z=-.143*m,r===13){let n=Math.sin(t.slash/.46*Math.PI);e.support.visible=!1,e.root.rotation.x+=.55-.32*n,e.root.rotation.y+=.76+.87*n,e.root.rotation.z+=-.52+.86*n,e.root.position.x-=.27*n,e.root.position.y+=.103+.083*n,e.root.position.z-=.135*n}if(r===12&&(e.mag.visible=!!t.kit[t.slot].count||u>.43,e.mag.position.set(-p*.13,.16*p,-.46*p),e.support.position.z=-.163*p,e.root.position.z-=.038),r===10){let n=e.root.userData.handle,r=Math.sin(Math.PI*Vt((1.2-t.bolt)/.9));n.rotation.z=r*1.15,n.position.z=.037+r*.098,e.root.rotation.z+=r*.112}}var Bs=1120025,Vs=0xa08352,Hs=5857896,Us=[{cloth:3361107,shell:2636097,vest:2371377,lens:0xbc743a},{cloth:4085610,shell:2900301,vest:1781047,lens:0xe79132},{cloth:5724493,shell:4936265,vest:3291441,lens:9291462},{cloth:5592929,shell:5068384,vest:2436405,lens:0xd9b269}],Ws=e=>Us[e]||Us[0];function Gs(e,t,n,r,i){for(let t of[-1,1]){e.box(t*.106,.788,-.168,.055,.024,.029,Hs,`plain`,.005,[.21,-t*.5,0]),e.rod([t*.078,.844,-.07],[t*.099,.806,-.142],.008,r,`plain`),e.box(t*.036,.56,-.216,.009,.074,.022,Bs,`plain`,.003,[0,0,t*.38]),e.cyl(t*.18,.655,-.03,.041,.022,Bs,`plain`,`x`,14),e.cyl(t*.192,.655,-.03,.028,.009,Hs,`plain`,`x`,14),e.box(t*.196,.657,-.03,.003,.014,.033,r,`plain`),e.cyl(t*.148,.659,-.125,.021,.024,Hs,`plain`,`x`,10),e.rod([t*.16,.615,-.078],[t*.079,.54,-.175],.008,4739158);for(let n=0;n<3;n++)e.cyl(t*.171,.745,-.082+n*.066,.006,.012,8358275,`plain`,`x`,7)}if(t===1||t===3){for(let n of[-1,1]){let r=[-.1,-n*.35,n*.1];if(e.box(.076*n,.649,-.206,.144,.079,.055,1317403,`plain`,.026,r),e.box(.076*n,.649,-.221,.127,.064,.038,6448224,`plain`,.018,r),e.box(.076*n,.649,-.225,.122,.059,.037,Ws(t).lens,`glass`,.018,r),i)for(let t=0;t<5;t++)e.cyl(n*(.036+.019*t),.688+.002*t,-.23+.007*t,.0038,.006,791061,`plain`,`z`,8)}e.box(0,.65,-.239,.025,.051,.035,Bs,`plain`,.009)}if(t===1||t===2){e.box(0,.802,-.225,.107,.066,.038,r,`plain`,.013),e.box(0,.806,-.247,.067,.046,.012,Bs,`plain`,.005),e.cyl(0,.806,-.258,.019,.017,Hs,`plain`,`z`,16),e.cyl(0,.806,-.269,.015,.01,t===1?4749447:1581087,`glass`,`z`,16);for(let t of[-1,1])e.cyl(t*.042,.803,-.245,.005,.006,Vs,`plain`,`z`,7)}if(e.box(0,.582,-.21,.058,.036,.025,2699317,`plain`,.008),e.box(0,.689,-.221,.077,.013,.032,Bs,`plain`,.005),e.cyl(0,.782,-.24,.012,.015,Bs,`plain`,`z`,10),e.cyl(0,.782,-.249,.006,.005,Vs,`plain`,`z`,8),t===1){e.box(.18,.71,.021,.048,.061,.091,Bs,`plain`,.012),e.rod([.182,.736,.044],[.167,.913,.145],.006,Bs),e.cyl(.202,.722,.002,.008,.008,0xff9931,`plain`,`x`);for(let t=0;t<3;t++)e.box(.204,.711,.009+t*.014,.004,.023,.006,Vs);e.box(.006,.84,.064,.064,.042,.12,0xc58437,`plain`,.009,[.34,0,0])}else if(t===2){for(let t of[-1,1]){let n=[-1.72,0,-.58*t];e.cyl(t*.092,.548,-.194,.051,.069,Bs,`plain`,n,16),e.cyl(t*.109,.543,-.218,.052,.025,7700597,`plain`,n,16),e.cyl(t*.119,.54,-.232,.043,.014,1251609,`plain`,n,16),e.cyl(t*.125,.54,-.242,.025,.012,3620409,`plain`,n,16),e.cyl(t*.13,.54,-.247,.01,.012,Hs,`plain`,n,10)}for(let t=-4;t<=4;t++){let n=.748+Math.cos(t*.23)*.124,r=-.025+Math.sin(t*.23)*.191;e.box(0,n,r,.029,.009,.047,0xcccdbf,`plain`,.003,[t*.16,0,0])}}else if(t===3){for(let t of[-1,1]){e.rod([0,.8,-.213],[t*.066,.838,-.225],.021,Bs);let n=[t*.063,.793,-.179],i=[t*.063,.881,-.3];e.rod(n,i,.042,r,`plain`,20),e.rod([t*.063,.865,-.278],i,.045,Bs,`plain`,20),e.rod(i,[t*.063,.885,-.306],.035,Hs,`plain`,20),e.rod(i,[t*.063,.887,-.308],.03,5014414,`glass`,20),e.rod(n,[t*.063,.817,-.212],.046,Bs,`plain`,20)}e.rod([-.13,.81,-.083],[.13,.81,-.083],.013,n)}if(i)for(let t=0;t<74;t++){let n=t*2.39%6.283,r=.16+t%13*.82/13,i=Math.sqrt(1-r*r);e.box(Math.sin(n)*i*.171,.748+r*.125,-.025+Math.cos(n)*i*.192,.002+t%4*.008/4,.003,.003,t%3?7569536:1317141,`plain`,0,[0,n,t*.94])}}function Ks(e,t,n,r,i){for(let t of[-1,1]){e.rod([t*.166,.42,-.19],[t*.182,.268,-.221],.015,Bs),e.box(t*.17,.343,-.203,.06,.042,.028,Hs,`plain`,.005),e.box(t*.17,.343,-.22,.037,.021,.007,Bs),e.box(t*.132,.217,.316,.04,.12,.024,1515813),e.box(t*.132,.217,.332,.024,.053,.012,Hs);for(let n=0;n<3;n++)e.box(t*.136,.204+.013*n,.341,.022,.006,.005,Bs)}let a=t?`0`+t:`OPS`;if(e.box(0,.367,-.211,.168,.071,.019,1713708,`plain`,.007),e.label(a,0,.37,-.223,.111,.051,0xdedaca,Math.PI),t&&(e.box(0,.242,.312,.15,.066,.009,n),e.label(a,0,.241,.319,.088,.048,0xdededa)),t===1){e.box(-.159,.248,.301,.135,.21,.089,2573397,`plain`,.014),e.box(-.157,.256,.349,.117,.061,.008,859686),e.box(-.157,.25,.355,.078,.014,.006,r);for(let t=0;t<2;t++)e.cyl(-.2+.068*t,.358,.299,.013,.031,Bs);e.rod([-.212,.336,.308],[-.239,.762,.315],.006,Bs),e.rod([-.239,.76,.315],[-.24,.787,.314],.008,Vs)}else if(t===2){e.box(.016,.11,.334,.256,.151,.101,5855047,`plain`,.024),e.box(.016,.11,.391,.082,.088,.012,0xd2d0bb),e.label(`+`,.016,.11,.399,.078,.078,0xbd3932);for(let t of[-.075,.105])e.box(t,.11,.383,.022,.146,.01,Bs)}else if(t===3){e.cyl(0,.072,.331,.081,.328,5396061,`plain`,`x`,16);for(let t of[-1,1])e.cyl(t*.089,.072,.331,.083,.028,Bs,`plain`,`x`,16)}if(i){for(let t=0;t<23;t++){let n=(t-11)*.014;e.box(n,.449,-.2,.009,.0025,.003,0x9aaab0),e.box(n,.307,.303,.009,.0025,.003,8686727)}for(let t=0;t<11;t++){let n=t/10;e.rod([.152+.059*Math.sin(n*Math.PI),.301+n*.015,-.21+n*.35],[.152+.059*Math.sin((n+.1)*Math.PI),.301+(n+.1)*.015,-.21+(n+.1)*.35],.007,Bs)}}}var qs=2896950,$=1317148,Js=7764081;function Ys(e,t=!1,n=!1,r=!1,i=!1,a=0,o=!1){let s=new oe,c=I(s,0,1,0),l=Ws(a),u=r?2306103:t?7431251:l.cloth,d=t?4276023:l.vest,f=r?0xd7d6bd:t?6708556:l.shell,p=r?0xffc531:t?0xe34c23:2605783,m=t?5721665:l.cloth,h=new K(e),g,_,v,y,b,x=-1,S,C=[],w=I(c,0,.495,0),T=I(c,0,.392,0);if(n){h.box(0,.197,0,.49,.58,.172,6778993,`iron`,.048),h.cyl(0,.22,-.098,.192,.023,0xf6efdb,`plain`,`z`,28),h.cyl(0,.22,-.121,.116,.024,0xef4720,`plain`,`z`,28),h.cyl(0,.22,-.136,.06,.015,2368034,`plain`,`z`),h.box(0,.62,0,.274,.314,.17,0xd7542c,`iron`,.043),h.box(0,.62,-.087,.165,.063,.014,0xfdf6ce,`light`),h.box(0,-.426,0,.088,.766,.088,Js,`iron`);for(let e of[-1,1]){h.box(.182*e,.19,.064,.034,.52,.095,4739413,`iron`);for(let t of[-.04,.43])h.cyl(.19*e,t,-.087,.017,.019,Js,`iron`,`z`,8)}let t=new K(e);t.box(0,.063,0,.74,.125,.6,qs,`iron`,.03),t.box(0,.117,0,.56,.082,.32,5792106,`iron`,.02),t.cyl(0,.208,0,.097,.38,2897207,`iron`,`x`);for(let e of[-1,1]){t.cyl(e*.195,.208,0,.074,.031,8884368,`iron`,`x`);for(let n of[-.228,.228])t.cyl(.298*e,.133,n,.026,.03,9936027,`iron`,`y`,6);t.box(.255*e,.081,-.302,.137,.035,.01,0xf2ac42,`plain`)}t.build(s,!1),g=I(s,0,.208,0),g.add(c),c.position.y=.792;let n=new K(e);n.box(0,.196,-.158,.51,.605,.038,1455171,`plain`,.018),n.box(0,.615,-.125,.28,.33,.034,1455171,`plain`);for(let e of[-1,1])n.box(0,.208,-.184,.47,.084,.013,6942463,`light`,0,[0,0,e*.7854]);n.box(0,.62,-.15,.19,.059,.022,0xa0edff,`light`),_=n.build(c,!1);for(let e of[-1,1])n.box(.229*e,.205,-.09,.034,.45,.019,0xff8e31,`light`);v=n.build(c,!1)}else{if(h.ball(0,.226,.01,.24,.34,.167,u,`fabric`),h.ball(0,-.023,.005,.212,.154,.157,m),h.box(0,.278,0,.435,.45,.335,d,`fabric`,.068),h.box(0,.271,-.161,.322,.358,.081,m,`plain`,.041),h.box(0,.235,.186,.335,.453,.148,d,`fabric`,.047),h.box(0,.253,.265,.312,.34,.056,m,`plain`,.024),h.box(0,.345,.295,.245,.086,.014,$),i){h.box(-.214,.359,.222,.134,.228,.113,2700343,`gun`,.015);for(let e of[-1,1])h.box(e*.192,.408,.19,.063,.076,.194,9410964,`fabric`,.009),h.box(e*.193,.413,.291,.034,.028,.011,6543077,`light`);h.cyl(-.203,.85,.21,.019,.039,0xf07a30,`light`)}if(r)for(let e of[-1,1]){h.box(e*.153,.384,0,.083,.186,.424,0xffbd13,`light`,.012);for(let t of[-1,1])h.box(e*.153,.38,t*.215,.084,.038,.012,2169875)}h.label(t?`D 7`:`OPS`,0,.346,.304,.154,.065,0xf7e9c8),h.box(0,.44,-.189,.219,.061,.014,p),h.box(0,-.003,0,.431,.09,.338,$,`plain`,.027),h.box(0,-.008,-.173,.082,.073,.025,Js);for(let e=0;e<4;e++){let t=(e-1.5)*.081;h.box(t,.185,-.205,.072,.167,.095,d,`fabric`,.013),h.box(t,.24,-.251,.065,.058,.022,u),h.box(t,.201,-.254,.025,.032,.024,$),h.box(t,.15,.297,.045,.117,.014,d)}for(let e of[-1,1]){for(let t=0;t<4;t++)h.box(e*.105,.073+t*.048,.305,.09,.014,.014,$);h.box(e*.168,.262,.251,.023,.28,.032,u),h.box(e*.167,.133,.257,.033,.043,.035,Js),h.box(e*.175,.08,.173,.071,.185,.092,d,`plain`,.015),h.box(e*.17,.12,.216,.063,.036,.015,u),h.box(e*.188,-.041,.154,.035,.048,.066,$)}for(let e of[-1,1]){h.rod([.17*e,.448,.203],[.2*e,.513,-.087],.035,m,`plain`,7),h.rod([.2*e,.513,-.087],[.125*e,.361,-.193],.033,d,`plain`,7),h.box(e*.19,.012,-.107,.11,.159,.105,m,`plain`,.021),h.box(e*.194,.022,-.155,.09,.034,.044,d),h.box(e*.194,.021,-.181,.025,.026,.012,Js),h.box(e*.09,-.051,.168,.124,.096,.065,$,`plain`,.014);for(let t=0;t<5;t++)h.box(e*.21,.087+t*.044,0,.038,.017,.303,$),h.box(e*.177,.09+t*.051,.259,.021,.012,.062,qs);h.box(e*.126,.383,.299,.021,.172,.018,qs)}h.box(-.194,.256,.176,.105,.234,.093,$,`plain`,.013);for(let e=0;e<4;e++)h.box(-.247,.296-e*.021,.158,.009,.013,.041,m);h.rod([-.14,.308,.175],[-.203,.885,.21],.008,qs),t||Ks(h,a,d,p,o),h.build(c,!1),h.cyl(0,.504,-.015,.108,.139,$),h.ball(0,.638,-.045,.139,.169,.149,$,`fabric`),h.ball(0,.571,-.127,.108,.103,.094,qs),h.ball(0,.639,-.149,.157,.063,.098,1514782,`plain`),(t||a!==1&&a!==3)&&h.ball(0,.65,-.164,.145,.047,.086,t?0xbf6823:l.lens,`glass`),h.box(0,.625,-.243,.039,.022,.023,$,`plain`,.008);for(let e=0;e<4;e++)h.box(0,.535+e*.018,-.211,.089,.009,.018,$,`plain`,.004);for(let e=0;e<3;e++)h.rod([-.119,.492+e*.024,.017],[.119,.492+e*.024,.017],.041,m,`plain`,9);if(h.box(0,.735,.144,.139,.05,.045,d,`plain`,.012),h.box(0,.735,.17,.103,.022,.009,Js),h.ball(0,.748,-.025,.17,.124,.191,f,`fabric`),h.box(0,.724,-.077,.321,.043,.307,f,`plain`,.02),h.box(0,.777,-.202,.083,.094,.042,$,`plain`,.012),h.box(0,.792,-.226,.064,.036,.023,Js),!t&&(a===0||a===4))for(let e of[-1,1])h.cyl(e*.036,.818,-.239,.031,.094,qs,`plain`,[.51,0,0],9);for(let e of[-1,1]){h.box(e*.152,.659,-.023,.058,.132,.101,d,`plain`,.021),h.box(e*.172,.667,-.023,.031,.091,.072,m,`plain`,.014),h.box(e*.148,.75,-.021,.037,.039,.189,$,`plain`,.009);for(let t=0;t<4;t++)h.box(e*.17,.75,-.088+t*.04,.013,.018,.023,Js);h.rod([e*.163,.704,-.06],[e*.085,.843,-.014],.008,m),h.rod([e*.127,.738,.064],[e*.11,.545,-.129],.012,$),h.rod([e*.129,.734,-.195],[e*.173,.7,-.04],.021,qs),t||a!==0&&a!==4||(h.rod([e*.078,.842,-.17],[e*.044,.813,-.222],.015,$),h.cyl(e*.049,.833,-.266,.028,.023,1119765,`plain`,[.51,0,0]),h.cyl(e*.049,.83,-.27,.021,.027,2569780,`glass`,[.51,0,0]))}h.rod([-.182,.632,-.046],[-.114,.551,-.244],.009,$),h.ball(-.113,.551,-.244,.024,.016,.018,$),t||Gs(h,a,f,d,o),h.build(w,!1).position.y=-.495;let n=.106;for(let e of[-1,1]){let t=e>0?[.333,.176,-.034]:[-.245,.199,-.257],n=e>0?[.115,.321,-.242]:[.063,.372,-.505],r=H(.232*e,.395,-.023),i=e=>r.clone().lerp(H(...t),e).toArray(),a=e=>H(...t).lerp(H(...n),e).toArray();if(h.ball(...i(.014),.112,.109,.116,u,o?`fabric`:`plain`),h.rod(i(0),t,.088,u,o?`fabric`:`plain`,14,.106),h.rod(i(.205),i(.641),.11,d,`plain`,16,.121),h.rod(i(.312),i(.52),.116,p,`plain`,20,.122),o)for(let e of[.218,.575])h.rod(i(e),i(e+.028),e<.3?.122:.114,Js,`plain`,20);for(let e of[.05,.66,.77,.91])h.rod(i(e),i(e+.053),.103,e>.7?u:$,`plain`,10,.111);h.ball(...t,.097,.102,.092,d),h.rod(t,n,.055,u,`plain`,12,.094);for(let e=0;e<6;e++){let t=.06+e*.122,n=.092-.032*t;h.rod(a(t),a(t+.07),n,e===1||e===5?d:m,`plain`,11,n+.009)}h.rod(a(.72),a(.85),.067,$,`plain`,12,.076),h.rod(a(.77),a(.79),.075,Js,`plain`,12,.076),h.ball(...n,.062,.067,.077,$);for(let e=0;e<4;e++)h.box(n[0]-.027,n[1]+.013-.01*e,n[2]+.041-e*.022,.101,.046,.02,qs,`plain`,.006);let s=h.build(T,!1);s.position.y=-.392,e===-1&&(S=s)}h.box(n,.411,-.308,.079,.106,.536,$,`plain`,.017),h.box(n,.483,-.304,.058,.069,.111,qs,`plain`,.009),h.box(n,.298,-.319,.063,.17,.1,qs,`plain`,.01,[.19,0,0]),h.cyl(n,.417,-.633,.023,.238,qs,`plain`,`z`,10),h.cyl(n,.417,-.738,.035,.089,$,`plain`,`z`,10),h.box(n,.437,-.53,.074,.084,.203,qs,`plain`,.009),h.box(n,.421,-.084,.077,.138,.126,d,`plain`,.015),h.box(n,.407,-.021,.086,.153,.031,$,`plain`,.008),h.cyl(n,.504,-.317,.047,.112,2501939,`plain`,`z`),h.cyl(n,.504,-.375,.031,.008,9202234,`glass`,`z`);for(let e of[-1,1]){for(let t=0;t<6;t++)h.box(n+e*.037,.41,-.442-t*.029,.011,.024,.017,m);h.box(n+e*.037,.422,-.269,.014,.034,.135,qs);for(let t=0;t<3;t++)h.box(n+e*.031,.302,-.283-t*.03,.009,.128,.017,d)}h.rod([.158,.434,-.112],[.312,.225,-.011],.015,$),h.rod([.312,.225,-.011],[.162,.382,-.441],.014,$);for(let e=0;e<12;e++)h.box(n,.467,-.527+e*.022,.054,.012,.016,qs);y=h.build(T,!1),y.position.y=-.392;for(let t of[-1,1]){let n=I(s,t*.116,.936,0),r=I(s),i=I(s),a=new K(e);a.rod([0,0,0],[0,-Ot,0],.089,u,`plain`,12,.124),a.box(t*.08,-.232,.008,.084,.178,.162,m,`plain`,.021),a.cyl(0,-.296,-.019,.114,.058,d,`plain`,`y`,12),a.box(t*.124,-.208,.008,.012,.061,.156,d),a.box(t*.13,-.236,.008,.012,.053,.031,Js);for(let e=0;e<5;e++)a.cyl(0,-.102-.061*e,0,.118-e*.005,.019,e===2?d:m,`plain`,`y`,13,.123-e*.005);a.cyl(0,-.389,0,.107,.041,d,`plain`,`y`,12),a.build(n,!1),a.rod([0,.012,0],[0,-bt,0],.073,u,`plain`,11,.097),a.ball(0,.018,0,.099,.106,.101,u),a.box(0,-.013,-.076,.156,.162,.093,d,`plain`,.036),a.cyl(0,-.295,.01,.094,.11,m),a.cyl(0,-.373,.001,.084,.082,$),a.box(0,-.016,-.119,.124,.119,.026,m,`plain`,.02),a.box(0,-.018,-.131,.091,.056,.019,qs,`plain`,.009);for(let e=0;e<4;e++)a.cyl(0,-.069-e*.057,0,.107-e*.004,.023,e===1?d:m,`plain`,`y`,11,.1-e*.004),a.box(0,-.313-e*.029,-.068,.118,.016,.026,d);a.build(r,!1),a.box(0,.008,-.036,.162,.139,.28,$,`plain`,.039),a.box(0,-.073,-.036,.17,.042,.296,1119251,`plain`,.011),a.box(0,.045,-.079,.117,.05,.1,m,`plain`,.017);for(let e=0;e<4;e++)a.box(0,.063,-.117+e*.022,.124,.018,.009,qs);for(let e=0;e<7;e++)a.box(0,-.072,-.153+e*.039,.179,.026,.024,qs);a.box(0,-.014,-.14,.167,.074,.089,2370089,`plain`,.022),a.box(0,.034,.058,.163,.113,.078,qs,`plain`,.014),a.build(i,!1),C.push({hip:n,knee:r,foot:i,s:t})}}h.build(c,!1);let E=G(s,new gt(1.84,1.48),e.shade,0,.041,0);E.rotation.x=-W;let ee=G(T,new gt(.48,.48),new L({map:e.glow,color:0xffb849,blending:2,transparent:!0,depthWrite:!1,side:2}),.106,.026,-.816),D=H(0,-1,0),O=H();s.traverse(e=>{e.isMesh&&e.material?.isMeshStandardMaterial&&(e.receiveShadow=!0)});function k(e){if(e===x)return;x=e,b&&=(b.removeFromParent(),b.traverse(e=>e.geometry?.dispose()),null);let t=.106,n=[1,7,9].includes(e),r=Rt[e].high,i=[3,6,13].includes(e);if(S.position.z=i?.22:0,S.position.x=i?-.122:0,y.visible=!i&&e!==12,y.scale.z=n?.87:1,ee.position.z=i?-.53:e===12?-1:r?-1.034:n?-.7:-.816,e===12){h.cyl(t,.038,-.348,.072,.846,7365444,`gun`,`z`),h.cyl(t,.038,-.823,.086,.169,6581833,`gun`,`z`),h.cyl(t,.038,-.97,.082,.13,6777930,`gun`,`z`,12,.014);for(let e of[-.691,-.779,-.311,.043])h.cyl(t,.038,e,.083,.03,$,`gun`,`z`);h.box(t,.118,-.413,.054,.061,.096,$)}else if(e===13)h.rod([t,-.084,-.235],[t,-.078,-.42],.016,0xc6cdcf,`iron`,5,.024),h.box(t,-.064,-.276,.024,.091,.012,qs);else if(i)h.box(t,-.047,-.281,.057,.123,.068,$,`gun`,.007),h.box(t,.012,-.352,.052,.065,e===6?.261:.223,e===6?9602152:qs,`gun`,.006),h.cyl(t,.012,-.472,.012,.034,$,`gun`,`z`);else if(r||e===2){h.cyl(t,.117,-.329,.046,.328,4541776,`gun`,`z`),h.cyl(t,.117,-.481,.059,.082,qs,`gun`,`z`),h.cyl(t,.117,-.525,.053,.009,3296864,`glass`,`z`),h.cyl(t,.025,-.859,.025,.289,qs,`gun`,`z`);for(let e of[-1,1])h.rod([t+e*.03,.011,-.52],[t+e*.05,-.061,-.735],.017,$)}else if(e===4||e===8)h.cyl(t,-.008,-.642,.029,.37,e===4?$:6509122,`gun`,`z`);else return;b=h.build(T,!1)}function A(e,t,r){if(s.visible=e.hp>0||e.dead>2.17,!s.visible)return;if(s.position.set(e.x,e.y,e.z),n){g.rotation.x=(1-(e.plate??1))*W,_.visible=!!e.protectedPlate,v.visible=!!e.livePlate&&!e.protectedPlate,s.rotation.y=e.yaw,ee.visible=!1;return}k(e.kit[e.slot].id);let i=e.hp>0?0:Vt((3-e.dead)*1.83);s.rotation.set(-i*1.48,e.yaw+i*.36,.32*Math.sin(i*Math.PI),`YXZ`),s.position.y+=i*.173;let o=e.walking,l=Math.max(.78*Math.sin(i*Math.PI),(1.62-e.eye)/.47),u=o*Math.sin(e.stride)*.028,d=e.flash/.048,f=.005*Math.sin(t*2+e.id),p=e.reloading?Math.sin(Math.PI*e.reloading/Rt[x].reload):0,m=e.swapping?Vt(Math.min(1,e.swapping/.32)):0,h=e.blind?Vt(Math.min(1,e.blind*1.2)):0,y=e.relaxed?(.5+.5*Math.sin(t*1.2+a))**4:0,b=.949-.452*l-o*(.051+.021*Math.cos(e.stride*2))-.102*i-.082*Math.sin(e.landing*Math.PI),S=e.lean||0;c.position.set(u+.071*S,b+.072+f-.019*S*S,0),c.rotation.set(-.119-.119*l-.11*e.forward+d*.023,-.047*o*Math.sin(e.stride)-e.twist*.23,-u*.85-.052*e.lateral-.453*S),T.rotation.x=Xs(e.pitch)-c.rotation.x-.092*o*!e.focus-.51*p-.47*m+.048*d,T.rotation.z=-p*.34+m*.21,T.rotation.x+=.56*h,x===13?T.rotation.y=.87*Math.sin(e.slash/.46*Math.PI):T.rotation.y=0,T.position.y=.436+.017*l-.047*o+.024*!!e.focus,T.position.z=.028*d-.024,w.position.x=e.relaxed?.006:.048,w.position.z=-.051,w.rotation.set(e.relaxed?.082+.025*Math.sin(t*1.4)+(a===2?-.13:.046)*y:.72*Xs(e.pitch)-.51*c.rotation.x-.24*p-.25*h-.105*m,.69*e.twist+.023*Math.sin(t*1.15+e.id)+(e.relaxed?.127*Math.sin(t*.71+e.id):0),.044*e.lateral-.17*h+(a===1?.105:-.043)*y),ee.visible=!!e.flash;let A=r&&ca(r,e);E.visible=!i&&(!r||!!A),A&&(E.position.y=A.y-e.y,E.scale.setScalar(A.scale));let te=Math.cos(e.yaw),ne=Math.sin(e.yaw);for(let[t,{hip:n,knee:r,foot:i,s:a}]of C.entries()){let o=e.feet[t],s=o.x-e.x,c=o.z-e.z;i.position.set(te*s-ne*c,o.y,ne*s+te*c),i.rotation.set(o.roll,o.yaw-e.yaw,0,`YXZ`),n.position.set(u+a*.116,b,0),O.subVectors(i.position,n.position);let l=Bt(O.x,O.y,O.z,a);r.position.copy(n.position).add(O.set(l.x,l.y,l.z)),n.quaternion.setFromUnitVectors(D,O.normalize()),O.subVectors(i.position,r.position),r.scale.y=O.length()/bt,r.quaternion.setFromUnitVectors(D,O.normalize())}}return{root:s,top:c,update:A,dispose(){s.traverse(e=>e.geometry?.dispose()),ee.material.dispose()}}}var Xs=e=>Math.max(-.54,Math.min(.54,e)),Zs=H(0,0,1);function Qs(e){let t=new be,r=new ge(29,1,.01,10);t.environment=e.sky,t.environmentIntensity=.96;let i=new n(0xffdfc0,1.95),a=new n(0xb1e5ff,4);return i.position.set(-2,3,1),a.position.set(.2,2,-2),t.add(i,a,new ae(0xdce7ff,0xf4d4be,.88)),{scene:t,camera:r,light:i,rim:a}}var $s=(e,t={})=>new L({color:e,...t});function ec(e,t){let n=new K(t);n.box(0,.147,0,.86,.285,.57,2897977,`plain`,.036),n.box(0,.27,.27,.86,.03,.02,0xbdb697);for(let e of[-1,1])n.box(e*.29,.145,0,.056,.29,.58,1317661),n.box(e*.29,.148,.287,.05,.075,.02,0xb09d76);n.box(0,.141,.293,.095,.22,.015,0xe4e3cb),n.box(0,.141,.294,.218,.096,.015,0xe4e3cb),n.box(0,.303,0,.8,.016,.45,4350042),n.label(`SUPPLY`,0,.315,0,.48,.154,0xe5e6cd,0,!0);for(let e of[-1,1]){n.box(e*.394,.145,0,.081,.284,.599,2700336,`plain`,.017),n.box(e*.389,.223,0,.071,.039,.604,7569525,`iron`),n.box(e*.227,.267,0,.043,.084,.603,1449245),n.box(e*.287,.21,.297,.069,.089,.025,9734516,`iron`),n.box(e*.287,.21,.315,.035,.055,.012,2566955);for(let t=0;t<3;t++)n.box(e*(.167+t*.031),.113,.29,.014,.179,.022,1055004);n.box(e*.439,.151,0,.036,.071,.236,2895661,`plain`,.012),n.cyl(e*.29,.212,.326,.009,.008,0xe2cca6,`iron`,`z`,6)}n.plane(0,.026,0,1.89,1.3,1118481,`shade`,0,!0);let r=n.build(e,!1);n.box(0,.14,0,.93,.28,.6,2107173,`plain`,.037),n.box(0,.53,-.282,.93,.54,.062,3488570,`plain`,.024,[-.08,0,0]),n.box(0,.538,-.246,.821,.438,.042,1581090,`glass`,.021),n.label(`DANGER`,0,.652,-.21,.58,.12,0xf35a30);for(let e=0;e<14;e++)n.box(-.335+e*.05,.458,-.203,.034,.079,.014,e<10?0xe52d15:4739152,`light`);for(let e of[-1,1])n.box(e*.31,.164,0,.073,.328,.62,4146758),n.box(e*.31,.16,.317,.066,.073,.02,8619384);n.box(0,.28,.024,.497,.045,.31,0xb4af84),n.box(0,.31,.026,.401,.023,.21,2502450),n.label(`CAUTION`,0,.324,0,.34,.118,0xffb651,0,!0);let a=n.build(e,!1),o=G(a,new gt(1.35,.94),$s(0xff2200,{map:t.glow,blending:2,transparent:!0,depthWrite:!1,side:2}),0,.52,-.17);n.box(0,.24,0,.66,.48,.5,2239795,`plain`,.049),n.box(0,.814,-.142,.64,.674,.117,4214353,`plain`,.03),n.box(0,.834,-.074,.567,.537,.042,859942,`glass`),n.label(`DATA`,0,.938,-.039,.418,.128,0xaefff4);for(let e=0;e<3;e++)n.box(-.046*e,.703+e*.064,-.041,.402-.091*e,.021,.015,6350841,`light`);for(let e of[-1,1])n.box(e*.302,.231,0,.043,.485,.525,0xfe7028);let c=n.build(e,!1);n.box(0,.176,0,.82,.326,.692,2438201,`plain`,.053),n.box(0,.39,0,.767,.17,.63,4609115,`steel`,.021),n.box(0,.527,0,.639,.123,.551,2372408,`plain`,.023),n.cyl(0,.622,0,.208,.095,6189432,`iron`),n.cyl(0,.746,0,.126,.165,2172456,`rubber`),n.cyl(0,.951,0,.048,.3,0xc1c7b7,`steel`),n.cyl(0,1.164,0,.052,.141,1778984,`iron`);for(let e of[-1,1]){n.box(.317*e,.238,0,.052,.445,.736,1383715),n.box(.317*e,.294,0,.063,.099,.739,0xff8a3b),n.label(`RELAY`,0,.184,.353*e,.347,.099,0xe8e8dc,e>0?0:Math.PI);for(let t=0;t<7;t++)n.box(.392*e,.391,(t-3)*.065,.029,.091,.033,1251611);n.cyl(.238*e,.905,-.193,.012,.773,2306360,`iron`,`y`,8),n.cyl(.238*e,.675,-.193,.031,.245,1186079),n.cyl(.238*e,1.293,-.193,.021,.057,0xff8931,`light`)}n.plane(0,.044,0,2.08,1.76,1118481,`shade`,0,!0);let u=n.build(e,!1),d=G(u,new i(.079,.079,.116,14),$s(6087663),0,1.056,0),f=new l(new s({map:t.glow,transparent:!0,depthWrite:!1,blending:2}));f.position.set(0,1.054,0),u.add(f);let p=G(e,new Ke(2.09,2.2,64),$s(7792091,{side:2}));return p.rotation.x=-W,{kit:r,device:a,beacon:o,terminal:c,exit:p,radio:u,pulse:d,halo:f}}var tc=class{constructor(e,t){this.scene=e,this.m=t,this.items=[],this.waves=Array.from({length:18},()=>{let t=G(e,new Ke(.92,1,30),$s(0xc1deef,{transparent:!0,opacity:0,depthWrite:!1}));return t.rotation.x=-W,t.visible=!1,{ring:t,age:1}}),this.waveIndex=0;let n=R(64,128,e=>{e.fillStyle=`#fff`,e.beginPath(),e.ellipse(32,39,27,36,0,0,Math.PI*2),e.roundRect(10,79,44,41,14),e.fill(),e.globalCompositeOperation=`destination-out`,e.lineWidth=5;for(let t=0;t<9;t++)e.beginPath(),e.moveTo(0,t*14),e.lineTo(32,t*14+10),e.lineTo(64,t*14),e.stroke()}),r=new gt(.151,.315);this.prints=Array.from({length:60},()=>{let t=G(e,r,$s(3361107,{transparent:!0,opacity:.5,map:n,depthWrite:!1}));return t.visible=!1,t.rotation.x=-W,t}),this.press=0,this.left=!1,this.pixel=new we(1,1,1),this.flare=new gt(1,1),this.solid=[$s(0xff9540),$s(0xffda93),$s(0xcac2ad)],this.chips=[$s(5067089),$s(0xaaa496),$s(0xe4e7e7),$s(0xb58853)],this.flash=$s(0xff9940,{map:t.glow,transparent:!0,blending:2,depthWrite:!1}),this.holes=aa(e),this.smoke=[],this.tags=[],this.rockets=[],this.rings=[],this.light=new xe(0xff9a42,0,5,2),e.add(this.light)}spawn(e,t,n,r,i){if(this.items.length>140)return;let a=G(this.scene,e,t,n.x,n.y,n.z);return this.items.push({o:a,v:r,life:i}),a}event(e,t,n,r,i,a){if(this.m.water.value&&(e===`step`||e===`land`||e===`impact`||e===`bounce`)&&(t.actor||t).y>=0&&(t.actor||t).y<.12&&a.id!==3&&a.id!==4){let n=t.actor||t,r=this.waves[this.waveIndex++%this.waves.length];r.ring.position.set(t.foot?.x??n.x,.036,t.foot?.z??n.z),r.age=0,r.base=e===`land`?.56:e===`step`?.28:.15}if(e===`step`&&t.actor.grounded&&this.m.snow.value&&!(this.m.location.value===6&&Ct(t.foot?.x??t.actor.x,t.foot?.z??t.actor.z))){let e=t.actor,n=t.foot;n||(this.left=!this.left);let r=this.left?-.137:.137,i=n?.x??e.x+Math.cos(e.yaw)*r,o=n?.z??e.z-Math.sin(e.yaw)*r,s=n?.yaw??e.yaw,c=sa(a,i,e.y,o,s);if(c===null)return;let l=this.prints[this.press++%this.prints.length];l.visible=!0,l.position.set(i,c+(c<.001?.022:.001),o),l.rotation.z=s,l.userData.age=0}if(e===`impact`||e===`blast`){let n=e===`blast`,r=n?45:6,a=!n&&i?.locate(t),o=ia(a?.material,this.m.snow.value);a&&this.holes.place(a,o);let s=n||o===1,c=o===0?3:o===3?2:1;for(let e=0;e<r;e++){let r=H(Math.random()-.5,Math.random()-.22,Math.random()-.5).multiplyScalar(n?11:3.6);if(!n){let e=r.x*t.nx+r.y*t.ny+r.z*t.nz;if(e<.2){let n=.2-e+.55*Math.max(0,-e);r.x+=n*t.nx,r.y+=n*t.ny,r.z+=n*t.nz}}this.spawn(this.pixel,s?this.solid[e%3]:this.chips[e%3?c:0],a?.point||t,r,.1+Math.random()*(n?.62:.18))?.scale.set(.015,.015,n?.17:s?.052:.022)}n&&(this.spawn(this.flare,this.flash,t,null,.22)?.scale.setScalar(8),this.light.position.set(t.x,t.y+.3,t.z),this.light.intensity=90)}if(e===`stun`&&(this.light.position.set(t.x,t.y,t.z),this.light.intensity=64,this.spawn(this.flare,this.flash,t,null,.09)?.scale.setScalar(2.5)),e===`shot`){let e=t.actor,i=e===n;if(i){let e=H(.204,-.145,-.31).applyQuaternion(r.quaternion).add(r.position);this.light.position.copy(e).addScaledVector(r.getWorldDirection(H()),.47),this.light.intensity=1.7}if(!i&&e.shots%3==1){let n=H(t.d.x,t.d.y,t.d.z).normalize(),r=wt(e),i=la(a,r,n);if(!i)return;let o=this.spawn(this.pixel,this.solid[1],H(r.x,r.y,r.z).addScaledVector(n,i.start),n.clone().multiplyScalar(105),Math.min(.089,(i.end-i.start)/105));o&&(o.quaternion.setFromUnitVectors(H(0,0,1),n),o.scale.set(.016,.016,i.length))}}}update(e,t,n){for(let t of this.prints)if(t.visible){let n=t.userData.age+=e;t.material.opacity=.54*Math.max(0,1-n/15),n>15&&(t.visible=!1)}for(let t of this.waves){if(t.age>=1)continue;let n=t.age=Math.min(1,t.age+e*2.35);t.ring.visible=n<1,t.ring.scale.setScalar((.17+.88*n)*t.base),t.ring.material.opacity=.205*(1-n)*(1-n)}this.light.intensity*=Math.exp(-26*e);for(let e=0;e<Math.max(this.smoke.length,t.clouds.length);e++){if(!this.smoke[e]){let e=I(this.scene);for(let t=0;t<27;t++){let n=new l(new s({map:this.m.glow,color:t%3?7570059:6583422,depthWrite:!1,transparent:!0,opacity:.69})),r=2.4*t,i=.72*Math.sqrt(t/27);n.position.set(Math.sin(r)*i,.78*Math.cos(t*1.27),Math.cos(r)*i),n.scale.setScalar(1.72+.23*Math.sin(r)),e.add(n)}this.smoke.push(e)}let n=t.clouds[e],r=this.smoke[e];r.visible=!!n,n&&(r.position.set(n.x,n.y,n.z),r.rotation.y=t.elapsed*.16,r.scale.set(n.r,n.r*.79,n.r))}let r=t.bullets.filter(e=>e.g.rocket);for(let e=0;e<Math.max(this.rockets.length,r.length);e++){let t=r[e];if(!this.rockets[e]){let e=I(this.scene),t=G(e,new i(.049,.066,.41,10),$s(3486507));t.rotation.x=W;let n=G(e,new i(.005,.043,.69,10),$s(0xffbd6f),0,0,.53);n.rotation.x=W;let r=new l(new s({map:this.m.glow,blending:2,color:0xff8b36,depthWrite:!1}));r.position.z=.39,r.scale.setScalar(1.35),e.add(r),this.rockets.push(e)}let n=this.rockets[e];n.visible=!!t,t&&(n.position.set(t.x,t.y,t.z),n.lookAt(t.x-t.vx,t.y-t.vy,t.z-t.vz))}for(let e=0;e<Math.max(this.tags.length,t.tags.length);e++){let n=t.tags[e];if(!this.tags[e]){let e=I(this.scene);G(e,new we(.21,.31,.043),$s(0xffffff)),G(e,new we(.136,.053,.048),$s(2372409));let t=G(e,new ze(.083,.013,7,18),$s(0xb7bebe),0,.167,0);t.rotation.y=1.39,this.tags.push(e)}let r=this.tags[e];r.visible=!!n,n&&(r.position.set(n.x,.54+Math.sin(n.life*3)*.061,n.z),r.rotation.y=n.life*1.55,r.children[0].material.color.setHex(n.team?0xff8021:5692649))}for(let e=0;e<Math.max(this.rings.length,t.sites.length);e++){let n=t.sites[e];if(!this.rings[e]){let e=G(this.scene,new Ke(4.26,4.36,80),$s(0xffffff));e.rotation.x=-W,this.rings.push(e)}let r=this.rings[e];r.visible=!!n,n&&(r.position.set(n.x,.06,n.z),r.material.color.setHex([5692649,0xff8021][n.owner]||0xf2f2ec))}for(let t=this.items.length-1;t>=0;t--){let{o:r,v:i}=this.items[t];(this.items[t].life-=e)<0?(r.removeFromParent(),this.items.splice(t,1)):i?(r.position.addScaledVector(i,e),i.lengthSq()<250&&(i.y-=e*9.81,r.rotation.x+=e*13,r.rotation.z+=e*20,r.position.y<.02&&(r.position.y=.02,i.y=Math.abs(i.y)*.35))):r.quaternion.copy(n.quaternion)}}clear(){for(let e of this.prints)e.visible=!1;for(let e of this.waves)e.age=1,e.ring.visible=!1;this.holes.clear();for(let e of this.items)e.o.removeFromParent();this.items=[],this.light.intensity=0}};async function nc(e,t){let r=new $i({canvas:e,antialias:!0,alpha:!0,powerPreference:`high-performance`});r.setClearColor(0,0),r.autoClear=!1,r.shadowMap.enabled=!0,r.shadowMap.type=1,r.toneMapping=4,r.toneMappingExposure=1.08;let i=await Qe(),a=new oe,o=I(a),s=new ge(71,1,.035,290);Ja(i);let c=Ya(a,i),l=Va(a),u=[],d,f,p,m=Qs(i),h=Qs(i),g=Ta(o,i,t),_=Ra(o,m.scene,i),v=new tc(o,i),{kit:y,device:b,beacon:x,terminal:S,exit:C,radio:w,pulse:T,halo:E}=ec(o,i),ee=[y],D=[],O=[],k=[],A=I(h.scene),te=G(m.scene,new gt(.27,.27),$s(0xffb851,{map:i.glow,transparent:!0,depthWrite:!1,blending:2})),ne=new xe(0xffaf61,0,.92),re=new n(0xffd9a5,0),j=[],M=new ie;m.scene.add(ne,re);let N,ae=0;function P(){let e=innerWidth,n=innerHeight,a=[.73,1,1.45][t.detail]||1,o=Math.min(devicePixelRatio,Math.sqrt(24e5/(e*n)),a);r.setSize(Math.round(e*o),Math.round(n*o),!1);for(let t of[m.camera,s,h.camera])t.aspect=e/n,t.updateProjectionMatrix();r.shadowMap.enabled=t.detail!==0,c.visible=!N?.contract&&t.detail!==0&&!!i.water.value}function se(e,n){N=e;let r=e.yard;if(!u[r.id]){let t=new be;!e.contract&&!e.story&&Xa(t,i,r.id),u[r.id]={world:t,...(e.archive?n.valeScene:e.story?ba:e.tidal?wo:e.contract?Mo:bs)(t,i,r)}}if(d=u[r.id],i.location.value=r.id,e.weather||=e.archive?{...At(2,3),archive:!0,sky:0xadc6df,sun:0x9fc9fb,fill:1.45,key:2.04,fog:5600915,density:.018,env:.47,exposure:.85}:e.story?{...At(0,1),platform:!0,sky:0xa6c9ec,sun:0xacc6f1,env:.43,fill:1.38,key:1.55,exposure:.47,fog:3491929,density:.021}:At(r.id,t.weather),Ha(d.world,d,i,e.weather),e.archive?d.sun.position.set(-23,29,24):e.story&&d.sun.position.set(-25,43,-4),e.contract&&(d.world.fog.density=e.weather.id===`haze`?.009:.0058,d.sun.position.set(-46,49,11),e.tidal&&(d.world.backgroundRotation.x=.115,d.sun.position.set(44,28,32),d.world.fog.color.setHex(7048609),d.world.fog.density=e.weather.id===`haze`?.011:.0066,e.weather.id===`rain`&&(d.world.backgroundIntensity=.87,d.world.environmentIntensity=.44,d.sky.intensity=1.13,d.sun.intensity=1.6)),d.world.fog.color.lerp(new ot(7837103),.39),d.sun.shadow.needsUpdate=!0),m.light.color.copy(d.sun.color),m.rim.color.copy(d.sky.color),m.scene.environmentIntensity=e.weather.env*1.58,j=d.world.children.filter(e=>e.isPointLight),re.intensity=0,c.visible=!e.contract&&t.detail!==0&&e.weather.wet,d.world.add(a),o.visible=!e.survey,!e.survey){v.clear(),g.reset(),_.reset(),_.prepare(e),e.recovery&&!f&&(f=Ba(o,i)),f?.reset(),e.escort&&!p&&(p=Ca(o,i)),p?.reset(),ae=0;for(let e of D)e.root.removeFromParent(),e.dispose();D.length=0;for(let t of e.actors.slice(1)){let n=t.team||t.dummy?0:(t.seat??t.id)%5,r=e.story?Sa(i,t.id,e.story.contact===t.id,e.archive?e.story.code:null):Ys(i,t.team===1,t.dummy,t.courier,e.tidal,n);o.add(r.root),D.push(r)}if(!e.story)for(let t of e.player.kit.map(e=>e.id))O[t]||(O[t]=Ls(m.scene,i,t,!0));for(let t=0;t<e.supply.length;t++)ee[t]||(ee[t]=y.clone(),o.add(ee[t])),ee[t].position.set(e.supply[t].x,0,e.supply[t].z);b.visible=e.mode===1,b.position.set(e.device.x,0,e.device.z)}}function F(e,t){e===`shot`&&t.actor===N.player&&g.shot(t.actor,t.id,s),e===`hit`&&t.victim===N.player?ae=.038:v.event(e,t,N.player,s,d.marks,N.yard)}function ce(e,n){s.position.set(n.x,n.y,n.z),s.rotation.set(n.pitch,n.yaw,0,`YXZ`),s.fov=n.fov,s.updateProjectionMatrix(),s.updateMatrixWorld(),i.skyTime.value=e.time,d.update(e,e.time),l(e.time,e.weather,t.detail),r.clear(),r.render(d.world,s)}function le(e,n){let a=e.player,o=e.elapsed,c=a.swapping>.16?a.swapFrom:e.current.id,u=Rt[c],h=e.story?null:O[c]||=Ls(m.scene,i,c,!0),y=a.walking*(1-a.ads),b=Math.sin(a.landing*Math.PI)*a.landing,k=a.hp<=0?yt((3-a.dead)*2,0,1):0,A=wt(a);s.position.set(A.x,A.y+.016*Math.sin(a.stride*2)*y-.076*b-k*1.16,A.z),s.rotation.set(a.pitch+a.kick+a.swayY+ae-k*.15,a.yaw+a.swayX,-a.lean*(e.reducedMotion?.035:.117)+.0055*Math.cos(a.stride)*y+.049*a.skid-.011*a.lateral*(1-a.ads)+k*.57,`YXZ`),ae*=Math.exp(-16*n);let ie=t.fov+4*a.rush*(1-a.ads);s.fov=2*Math.atan(Math.tan(ie*Math.PI/360)/(1+(e.story?1.65:Pt(a)-1)*a.ads))*180/Math.PI;let N=e.entry||0;if(N>0){let t=N*N*(3-2*N);if(e.archive)s.position.x-=4.65*t,s.position.y+=3.28*t,s.position.z+=2.63*t,s.rotation.set(-.169*t,-.318*t,-.022*t,`YXZ`),s.fov-=16*t;else if(e.story)s.position.x+=2.94*t,s.position.y+=2.47*t,s.position.z+=2.4*t,s.rotation.set(-.15*t,.205*t,-.018*t,`YXZ`),s.fov-=17*t;else if(e.tidal){let e=Math.sin(N*Math.PI);s.position.x-=10.2*t,s.position.y+=1.98*t+.77*e*e,s.position.z-=17.4*t,s.rotation.set(a.pitch*(1-t)-.09*t,-.18*t+.012*e*e,.012*e*e,`YXZ`),s.fov+=(43-s.fov)*t}else{let n=e.yard.id===1?-1:1;s.position.x+=n*(7.4*t+Math.sin(N*Math.PI)*1.15),s.position.y+=t*(e.yard.id===2?8.1:6.9),s.position.z+=2.7*t,s.rotation.set(-.335*t+(1-t)*a.pitch,n*(.318*t+.072*Math.sin(Math.PI*N)),-n*.026*Math.sin(N*Math.PI),`YXZ`),s.fov+=(47-s.fov)*t}}s.updateProjectionMatrix(),s.updateMatrixWorld(),D.forEach((t,n)=>t.update(e.actors[n+1],o,e.yard)),e.recovery&&f.update(e,D),e.escort&&p.update(e);for(let t=0;t<ee.length;t++)ee[t].visible=!!e.supply[t]&&!e.supply[t].cool;x.visible=o%1<.36,S.visible=e.mode===3&&e.stage<2,e.contract&&(S.visible=!1,x.visible=!1),w.visible=e.defense,e.defense&&(T.material.color.setHex(e.owner===1?0xff381a:e.owner===2?0xffa344:6087663),E.material.color.copy(T.material.color),E.scale.setScalar(1.12+.49*Math.sin(o*(e.owner===1?11:4)))),C.visible=e.mode===3&&e.stage===2,e.mode===3&&(S.position.set(e.device.x,0,e.device.z),S.rotation.y=e.stage===0?1.1:-1.1,C.position.set(e.device.x,.074,e.device.z));let P=o+(e.shotTime||0);if(i.skyTime.value=P,d.update(e,P),l(P,e.weather,t.detail),v.update(n,e,s),g.render(e,s,n),_.frame(e,s),r.clear(),r.render(d.world,s),!e.story&&a.hp>0&&N<.23&&!(u.high&&a.ads>.84)){for(let e of O)e&&(e.root.visible=e===h);zs(h,a,o),h.root.position.y-=_.lower(),h.root.position.y-=a.lower*.38+.46*(N/.23)**2;let t=a.lean*(e.reducedMotion?.024:.072);t&&(h.root.position.applyAxisAngle(Zs,t),h.root.rotateOnWorldAxis(Zs,t)),h.root.updateMatrixWorld();let i=!!a.flash&&!a.swapping&&!a.reloading;te.visible=i,ne.intensity=i?.15:0,i&&(h.muzzle.getWorldPosition(te.position),ne.position.copy(te.position),ne.position.y+=.059,te.rotation.z=Math.random()*6.28,te.scale.setScalar((.71+Math.random()*.47)*(1-.7*a.ads))),M.copy(s.quaternion).invert(),m.light.position.copy(d.sun.position).sub(d.sun.target.position).applyQuaternion(M);let c=d.sun.position,l=!!e.yard.trace(A.x,A.y,A.z,c.x,c.y,c.z);m.light.intensity+=((l?.36:.83)*e.weather.key-m.light.intensity)*(1-Math.exp(-14*n));let u=0,f=null;for(let e of j){let t=e.position.distanceTo(s.position),n=e.intensity/(t*t+1)*Math.max(0,1-t/e.distance);n>u&&(u=n,f=e)}f&&(re.color.copy(f.color),re.position.copy(f.position).sub(s.position).applyQuaternion(M)),re.intensity+=(Math.min(2.5,u*.76)-re.intensity)*(1-Math.exp(-10*n)),m.camera.fov=(innerWidth<innerHeight?72:54)-5*a.ads,m.camera.updateProjectionMatrix(),r.clearDepth(),r.render(m.scene,m.camera)}}function ue(e,t,n){if(!k[e]){k[e]=Ls(A,i,e);let t=k[e].root;t.position.z=-new rt().setFromObject(t).getCenter(H()).z}for(let t of k)t&&(t.root.visible=t.id===e);A.rotation.set(n,(e>=14?.2:W)+t,0,`XYZ`);let a=innerWidth<760||innerHeight>innerWidth,o=([1,.77,1.16,.37,1.04,.92,.38,.68,1.05,.86,1.29,1.17,1.31,.41][e]||.36)*(a?2.48/h.camera.aspect:Math.max(1.59,3.9/h.camera.aspect));h.camera.position.z=o,A.position.x=a?0:.065*o*h.camera.aspect,A.position.y=a?.041*o:0,r.clear(),r.render(h.scene,h.camera)}let de=Qs(i);de.camera.far=20,de.light.position.set(-2.5,2.3,2.1),de.light.intensity=2.65,de.rim.position.set(2.4,2,-2.3),de.rim.intensity=5.25;let fe=new n(0xff7237,3.25);fe.position.set(-2,1,-1.8),de.scene.add(fe);let pe=[],me;function he(e){return me??=e(i),(e,t,n,i)=>me(r,e,t,n,i)}function _e(e,t,n,a){i.snow.value=0,i.water.value=0;let o=pe[e];if(!o){let t=[0,1,0,2][e],n={id:e,hp:150,slot:0,kit:[{id:t}],primary:t,x:0,y:0,z:0,eye:1.62,yaw:0,pitch:-.51,flash:0,relaxed:!0};Dt(n);let r=e===4?Sa(i,1,!1,`ID`):Ys(i,!1,!1,!1,!1,e,!0),a=I(de.scene);a.add(r.root),pe[e]=o={mount:a,actor:n,rig:r}}for(let e of pe)e&&(e.mount.visible=e===o);let s=de.camera,c=innerWidth/innerHeight;s.aspect=c,s.updateProjectionMatrix();let l=c<=1,u=[2.39,5.58,e===3?1.6:1.41][n]*(l?n===1?2.4:2.15:1+Math.max(0,1.6-c)*.47),d=[1.45,.83,e===3?1.69:1.655][n];o.mount.rotation.y=Math.PI+t,o.mount.position.set(l?0:u*c*(innerWidth<1001?.111:.097),l?u*(n===1?.134:.117):0,0),o.actor.pitch=-.515+.012*Math.sin(a*1.3+e),o.rig.update(o.actor,a),s.position.set(0,d,u),r.clear(),r.render(de.scene,s)}function ve(e,t,n){let r=H(e,t,n).project(s);return{x:(.5+r.x/2)*innerWidth,y:(.5-r.y/2)*innerHeight,ahead:r.z>0&&r.z<1,visible:r.z>0&&r.z<1&&Math.abs(r.x)<1&&Math.abs(r.y)<1}}return P(),{resize:P,match:se,event:F,frame:le,survey:ce,portrait:_e,dutyRoom:he,preview:ue,screen:ve,canvas:e,cam:s}}export{nc as makeRenderer};