const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./shoulderModel-djSq83s9.js","./BufferGeometryUtils-DuThpVL5.js","./meshopt_decoder.module-txAykVMV.js","./operatorTrooper-DXW9UOgl.js","./geometry-CA1KCvtI.js","./index-BUqRNRq_.js","./index-DBzOKxJI.css","./operatorGear-Csz25Itl.js","./fieldModel-DS6pcjEu.js","./rackModel-CsMbwP1i.js","./districtModels-aZFzVc9h.js","./marketSet-CsrtZ-K-.js"])))=>i.map(i=>d[i]);
import{$n as e,A as t,An as n,Ar as r,At as i,B as a,Bn as o,C as s,Cr as c,Ct as l,D as u,Dn as d,Dr as f,Dt as p,E as m,En as h,Er as g,Et as _,Ft as v,G as y,Gt as b,H as x,Hn as S,Ht as C,I as w,It as T,J as E,L as D,Lt as O,M as k,Mn as A,Mr as j,Mt as ee,N as te,Nn as M,Nr as ne,Nt as re,O as N,On as P,Or as ie,Ot as F,P as ae,Pn as oe,Pt as se,Qn as ce,R as I,Rt as L,S as R,Sr as le,St as ue,T as de,Tr as fe,Tt as pe,U as me,Un as he,Vn as ge,W as _e,Wn as ve,Xt as ye,Yn as be,Yt as xe,Zn as Se,_ as z,_r as Ce,_t as we,b as Te,br as Ee,bt as De,c as Oe,ct as ke,d as B,dr as Ae,dt as je,fr as Me,g as Ne,gr as V,h as Pe,hr as H,ir as Fe,it as U,jn as Ie,jr as Le,k as W,kn as Re,kr as ze,kt as Be,l as Ve,lr as He,lt as Ue,mr as We,nt as Ge,o as Ke,or as qe,ot as Je,pr as Ye,rr as Xe,sr as Ze,st as Qe,tr as $e,tt as et,u as tt,ut as nt,v as rt,vt as G,w as it,wr as at,wt as ot,x as st,xr as ct,xt as lt,y as ut,yr as dt,yt as ft,z as pt,zn as mt,zt as ht}from"./BufferGeometryUtils-DuThpVL5.js";import{A as gt,B as _t,C as vt,D as yt,E as bt,F as xt,G as St,H as Ct,I as wt,K as Tt,N as Et,P as Dt,Q as Ot,R as kt,S as At,U as jt,V as Mt,Z as Nt,d as Pt,et as Ft,f as It,g as Lt,j as Rt,m as zt,n as Bt,p as Vt,t as Ht,tt as Ut,v as Wt,w as Gt,z as Kt}from"./index-BUqRNRq_.js";import{a as K,i as qt,n as Jt,o as q,r as Yt,s as Xt,t as Zt}from"./geometry-CA1KCvtI.js";import{t as Qt}from"./districtScene-CweBmKe8.js";function $t(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function en(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Y={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},tn={basic:{uniforms:r([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:r([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new z(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:r([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:r([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:r([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new z(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:r([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:r([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:r([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:r([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:r([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:r([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:r([Y.common,Y.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:r([Y.lights,Y.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};tn.physical={uniforms:r([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var nn={r:0,b:0,g:0},rn=new ft,an=new G;an.set(-1,0,0,0,1,0,0,0,1);function on(e,t,n,r,i,a){let s=new z(0),c=i===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),r=!0);let o=e.xr.getEnvironmentBlendMode();o===`additive`?n.buffers.color.setClear(0,0,0,1,a):o===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&i.isCubeTexture?(u===void 0&&(u=new De(new Ve(1,1,1),new S({name:`BackgroundCubeMaterial`,uniforms:le(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(an),u.material.toneMapped=rt.getTransfer(i.colorSpace)!==o,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new De(new O(2,2),new S({name:`BackgroundMaterial`,uniforms:le(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=rt.getTransfer(i.colorSpace)!==o,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,r){t.getRGB(nn,ie(e)),n.buffers.color.setClear(nn.r,nn.g,nn.b,r,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function sn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function cn(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ln(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(j(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&j(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&j(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function un(e){let t=this,n=null,r=0,i=!1,a=!1,o=new T,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var dn=class extends Ee{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new st(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ve(5,5,5),i=new S({name:`CubemapFromEquirect`,uniforms:le(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new De(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Qe),new ut(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fn=256,pn=3,mn=20,hn=256,gn=16,_n=3,vn=new V,yn=new z,bn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ut(1,10,null),this._boxMesh=new De(new Ve(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=vn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(yn));let h=new ut(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=En(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fn,g(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?fn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xn(e,!1,!1),n=Math.log2(e)-pn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=En()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cn(),this._integrationMaterial=wn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/gn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_n)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(hn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function xn(e,t,n){return new dn(e,{minFilter:ke,generateMipmaps:t,type:me,colorSpace:nt,depthBuffer:n})}function Sn(e,t,n){return new S({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Cn(){return Sn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hn}u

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
	`)}function wn(){return Sn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gn}},`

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
	`)}function Tn(){return Sn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mn}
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
	`)}function En(){return Sn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Dn(){return Sn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function On(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new dn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new bn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new bn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function kn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ne(`WebGLRenderer: `+e+` extension not supported.`),t}}}function An(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Fe:Xe)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function jn(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Mn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:fe(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Nn(e,t,n){let r=new WeakMap,i=new Ce;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new it(h,p,m,u);g.type=D,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Pn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Fn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function In(e,t,n,r,i,a){let o=new Ee(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,d=new B;d.setAttribute(`position`,new w([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new w([0,2,0,0,2,0],2));let f=new P({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new De(d,f),m=new re(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new Ee(t,n,{type:me,depthBuffer:!1,stencilBuffer:!1}),c=new Ee(t,n,{type:me,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new N(t,n),a===!0&&(l.format=u,l.type=He)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},rt.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=Fn[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}var Ln=new e,Rn=new N(1,1),zn=new Te(1),Bn=new it,Vn=new s,Hn=new st,Un=[],Wn=[],Gn=new Float32Array(16),Kn=new Float32Array(9),qn=new Float32Array(4);function Jn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Un[i];if(a===void 0&&(a=new Float32Array(i),Un[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Yn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Xn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Zn(e,t){let n=Wn[t];n===void 0&&(n=new Int32Array(t),Wn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Qn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function $n(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Yn(n,t))return;e.uniform2fv(this.addr,t),Xn(n,t)}}function er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Yn(n,t))return;e.uniform3fv(this.addr,t),Xn(n,t)}}function tr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Yn(n,t))return;e.uniform4fv(this.addr,t),Xn(n,t)}}function nr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Yn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Xn(n,t)}else{if(Yn(n,r))return;qn.set(r),e.uniformMatrix2fv(this.addr,!1,qn),Xn(n,r)}}function rr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Yn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Xn(n,t)}else{if(Yn(n,r))return;Kn.set(r),e.uniformMatrix3fv(this.addr,!1,Kn),Xn(n,r)}}function ir(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Yn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Xn(n,t)}else{if(Yn(n,r))return;Gn.set(r),e.uniformMatrix4fv(this.addr,!1,Gn),Xn(n,r)}}function ar(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function or(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Yn(n,t))return;e.uniform2iv(this.addr,t),Xn(n,t)}}function sr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Yn(n,t))return;e.uniform3iv(this.addr,t),Xn(n,t)}}function cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Yn(n,t))return;e.uniform4iv(this.addr,t),Xn(n,t)}}function lr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ur(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Yn(n,t))return;e.uniform2uiv(this.addr,t),Xn(n,t)}}function dr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Yn(n,t))return;e.uniform3uiv(this.addr,t),Xn(n,t)}}function fr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Yn(n,t))return;e.uniform4uiv(this.addr,t),Xn(n,t)}}function pr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function mr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?pr(Rn):Ln,n.setTexture2D(t||a,i)}function hr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Vn,i)}function gr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?pr(zn):Hn,n.setTextureCube(t||a,i)}function _r(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Bn,i)}function vr(e){switch(e){case 5126:return Qn;case 35664:return $n;case 35665:return er;case 35666:return tr;case 35674:return nr;case 35675:return rr;case 35676:return ir;case 5124:case 35670:return ar;case 35667:case 35671:return or;case 35668:case 35672:return sr;case 35669:case 35673:return cr;case 5125:return lr;case 36294:return ur;case 36295:return dr;case 36296:return fr;case 35678:case 36198:case 36298:case 36306:case 35682:return mr;case 35679:case 36299:case 36307:return hr;case 35680:case 36300:case 36308:case 36293:return gr;case 36289:case 36303:case 36311:case 36292:return _r}}function yr(e,t){e.uniform1fv(this.addr,t)}function br(e,t){let n=Jn(t,this.size,2);e.uniform2fv(this.addr,n)}function xr(e,t){let n=Jn(t,this.size,3);e.uniform3fv(this.addr,n)}function Sr(e,t){let n=Jn(t,this.size,4);e.uniform4fv(this.addr,n)}function Cr(e,t){let n=Jn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function wr(e,t){let n=Jn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Tr(e,t){let n=Jn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Er(e,t){e.uniform1iv(this.addr,t)}function Dr(e,t){e.uniform2iv(this.addr,t)}function Or(e,t){e.uniform3iv(this.addr,t)}function kr(e,t){e.uniform4iv(this.addr,t)}function Ar(e,t){e.uniform1uiv(this.addr,t)}function jr(e,t){e.uniform2uiv(this.addr,t)}function Mr(e,t){e.uniform3uiv(this.addr,t)}function Nr(e,t){e.uniform4uiv(this.addr,t)}function Pr(e,t,n){let r=this.cache,i=t.length,a=Zn(n,i);Yn(r,a)||(e.uniform1iv(this.addr,a),Xn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?pr(Rn):Ln;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Fr(e,t,n){let r=this.cache,i=t.length,a=Zn(n,i);Yn(r,a)||(e.uniform1iv(this.addr,a),Xn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Vn,a[e])}function Ir(e,t,n){let r=this.cache,i=t.length,a=Zn(n,i);Yn(r,a)||(e.uniform1iv(this.addr,a),Xn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?pr(zn):Hn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Lr(e,t,n){let r=this.cache,i=t.length,a=Zn(n,i);Yn(r,a)||(e.uniform1iv(this.addr,a),Xn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Bn,a[e])}function Rr(e){switch(e){case 5126:return yr;case 35664:return br;case 35665:return xr;case 35666:return Sr;case 35674:return Cr;case 35675:return wr;case 35676:return Tr;case 5124:case 35670:return Er;case 35667:case 35671:return Dr;case 35668:case 35672:return Or;case 35669:case 35673:return kr;case 5125:return Ar;case 36294:return jr;case 36295:return Mr;case 36296:return Nr;case 35678:case 36198:case 36298:case 36306:case 35682:return Pr;case 35679:case 36299:case 36307:return Fr;case 35680:case 36300:case 36308:case 36293:return Ir;case 36289:case 36303:case 36311:case 36292:return Lr}}var zr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vr(t.type)}},Br=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rr(t.type)}},Vr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Hr=/(\w+)(\])?(\[|\.)?/g;function Ur(e,t){e.seq.push(t),e.map[t.id]=t}function Wr(e,t,n){let r=e.name,i=r.length;for(Hr.lastIndex=0;;){let a=Hr.exec(r),o=Hr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ur(n,l===void 0?new zr(s,e,t):new Br(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Vr(s),Ur(n,e)),n=e}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Wr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Kr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var qr=37297,Jr=0;function Yr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Xr=new G;function Zr(e){rt._getMatrix(Xr,rt.workingColorSpace,e);let t=`mat3( ${Xr.elements.map(e=>e.toFixed(4))} )`;switch(rt.getTransfer(e)){case je:return[t,`LinearTransferOETF`];case o:return[t,`sRGBTransferOETF`];default:return j(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Qr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Yr(e.getShaderSource(t),r)}return i}function $r(e,t){let n=Zr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var ei={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ti(e,t){let n=ei[t];return n===void 0?(j(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var ni=new V;function ri(){return rt.getLuminanceCoefficients(ni),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ni.x.toFixed(4)}, ${ni.y.toFixed(4)}, ${ni.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ii(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(si).join(`
`)}function ai(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function oi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function si(e){return e!==``}function ci(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function li(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ui=/^[ \t]*#include +<([\w\d./]+)>/gm;function di(e){return e.replace(ui,fi)}function fi(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return di(n)}var pi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mi(e){return e.replace(pi,hi)}function hi(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function gi(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var _i={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function vi(e){return _i[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var yi={302:`ENVMAP_MODE_REFRACTION`};function bi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:yi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var xi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Si(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:xi[e.combine]||`ENVMAP_BLENDING_NONE`}function Ci(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=vi(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=bi(n),d=Si(n),f=ii(n),p=ai(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(si).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(si).join(`
`),g.length>0&&(g+=`
`)):(h=[gi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(si).join(`
`),g=[gi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:ti(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,$r(`linearToOutputTexel`,n.outputColorSpace),ri(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(si).join(`
`)),o=di(o),o=ci(o,n),o=li(o,n),s=di(s),s=ci(s,n),s=li(s,n),o=mi(o),s=mi(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Kr(i,i.VERTEX_SHADER,v),x=Kr(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Qr(i,b,`vertex`),n=Qr(i,x,`fragment`);fe(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):j(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Gr(i,m),w=oi(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,qr)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Jr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var wi=0,Ti=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ei(e),t.set(e,n)),n}},Ei=class{constructor(e){this.id=wi++,this.code=e,this.usedTimes=0}};function Di(e){return e===1030||e===37490||e===36285}function Oi(e,t,n,r,i,a){let o=new Ge,s=new Ti,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&j(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=tn[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,N=!!b,P=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,F=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,I=!!i.metalnessMap,L=!!i.roughnessMap,R=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=R&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,z=me&&!!i.sheenColorMap,Ce=me&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=he&&!!i.transmissionMap,Oe=he&&!!i.thicknessMap,ke=!!i.gradientMap,B=!!i.alphaMap,Ae=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let V=P?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Pe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:P,envMapMaxLod:P?V.length-1:null,envMapSize:P?V[0].width:null,aoMap:ie,lightMap:F,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&Di(i.normalMap.format),metalnessMap:I,roughnessMap:L,anisotropy:R,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:z,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:he,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:B,alphaTest:Ae,alphaHash:je,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:F&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:L&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:z&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:De&&p(i.transmissionMap.channel),thicknessMapUv:Oe&&p(i.thicknessMap.channel),alphaMapUv:B&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||R),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ne||B),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&rt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&rt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=tn[t];n=qe.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ci(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ki(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ai(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ji(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Mi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ai),r.length>1&&r.sort(t||ji),i.length>1&&i.sort(t||ji)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ni(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Mi,e.set(t,[i])):n>=r.length?(i=new Mi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Pi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new z};break;case`SpotLight`:n={position:new V,direction:new V,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function Fi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ii=0;function Li(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ri(e){let t=new Pi,n=Fi(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new ft,o=new ft;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Li);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ii++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function zi(e){let t=new Ri(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Bi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new zi(e),t.set(n,[a])):r>=i.length?(a=new zi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Vi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hi=`uniform sampler2D shadow_pass;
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
}`,Ui=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Wi=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Gi=new ft,Ki=new V,qi=new V;function Ji(e,t,n){let r=new pt,i=new H,a=new H,o=new Ce,s=new ue,c=new l,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new S({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:Vi,fragmentShader:Hi}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let _=new B;_.setAttribute(`position`,new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new De(_,p),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,s){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(j(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=b!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){j(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let g=u.getFrameExtents();i.multiply(g),a.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,u.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,u.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=_,u.map===null||p===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){j(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new Ee(i.x,i.y,{format:h,type:me,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new N(i.x,i.y,D),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=m,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=F,u.map.depthTexture.magFilter=F}else l.isPointLight?(u.map=new dn(i.x),u.map.depthTexture=new Te(i.x,Ae)):(u.map=new Ee(i.x,i.y),u.map.depthTexture=new N(i.x,i.y,Ae)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=m,this.type===1?(u.map.depthTexture.compareFunction=_?518:515,u.map.depthTexture.minFilter=Qe,u.map.depthTexture.magFilter=Qe):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=F,u.map.depthTexture.magFilter=F);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==i.x||u.map.height!==i.y)&&u.map.setSize(i.x,i.y);let v=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,s);let y=u.camera.layers.mask&0xfffffffe?u.camera.layers:s.layers;for(let t=0;t<v;t++){let i=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ki.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ki),qi.copy(e.position),qi.add(Ui[t]),e.up.copy(Wi[t]),e.lookAt(qi),e.updateMatrixWorld(),n.makeTranslation(-Ki.x,-Ki.y,-Ki.z),Gi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(Gi,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=u.getFrustum(t),w(n,s,i,l,y,this.type)}u.isPointLightShadow!==!0&&this.type===3&&x(u,s),u.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(c,l,u)};function x(n,r){let a=t.update(v);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ee(i.x,i.y,{format:h,type:me}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,v,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,g,v,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Yi(e,t){function n(){let t=!1,n=new Ce,r=null,i=new Ce(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=M[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new z(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),te=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),te=ne>=1);let N=null,P={},ie=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),ae=new Ce().fromArray(ie),oe=new Ce().fromArray(F);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),I(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),I(e.CULL_FACE),me(0);function I(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function L(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function R(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(L(e.BLEND),g=!1);else if(g===!1&&(I(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:fe(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:fe(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:fe(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:fe(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?L(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?L(e.CULL_FACE):(I(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(te&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):L(e.POLYGON_OFFSET_FILL)}function be(t){t?I(e.SCISSOR_TEST):L(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+ee-1),N!==t&&(e.activeTexture(t),N=t)}function Se(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+ee-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function B(){try{e.compressedTexSubImage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function Ne(){try{e.texImage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function V(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function H(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Fe(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function U(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ie(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,P={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new z(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:I,disable:L,bindFramebuffer:R,drawBuffers:le,useProgram:ue,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Me,texImage3D:Ne,pixelStorei:Pe,getParameter:V,updateUBOMapping:U,uniformBlockBinding:Ie,texStorage2D:Ae,texStorage3D:je,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:B,scissor:H,viewport:Fe,reset:Le}}function Xi(e,t,n,r,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new H,m=new WeakMap,h=new Set,g,_=new WeakMap,v=new Set,y=new FinalizationRegistry(e=>v.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,t){return b?new OffscreenCanvas(e,t):at(`canvas`)}function S(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);g===void 0&&(g=x(n,a));let o=t?x(n,a):g;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),j(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&j(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];j(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||j(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?je:rt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,j(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);r.get(e).__ref=t,v.add(t),y.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(v.delete(t),y.unregister(t))}function te(e){ne(e.target)}function M(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,te),ee(e),N(e),e.isVideoTexture&&m.delete(e),e.isHTMLTexture&&h.delete(e)}function re(e){e.removeEventListener(`dispose`,M),ee(e),ie(e)}function N(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=_.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&_.delete(n)}r.remove(e)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=_.get(i);delete a[n.__cacheKey],s.memory.textures--}function ie(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let ae=0;function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,i){let a=r.get(t);if(t.isVideoTexture&&z(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)j(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)j(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let I={[A]:e.REPEAT,[Ne]:e.CLAMP_TO_EDGE,[p]:e.MIRRORED_REPEAT},L={[F]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[Be]:e.NEAREST_MIPMAP_LINEAR,[Qe]:e.LINEAR,[Ue]:e.LINEAR_MIPMAP_NEAREST,[ke]:e.LINEAR_MIPMAP_LINEAR},R={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&j(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,I[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,I[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,I[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,L[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,L[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,R[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,a.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),k(n));let i=n.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let o=oe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function me(t,i,s){let c=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,i),d=i.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let p=r.get(d);if(d.version!==p.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=rt.getPrimaries(rt.workingColorSpace),r=i.colorSpace===``?null:rt.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=S(i.image,!1,a.maxTextureSize);t=Ce(i,t);let r=o.convert(i.format,i.colorSpace),m=o.convert(i.type),g=E(i.internalFormat,r,m,i.normalized,i.colorSpace,i.isVideoTexture);le(c,i);let _,v=i.mipmaps,y=i.isVideoTexture!==!0,b=p.__version===void 0||l===!0,x=d.dataReady,T=O(i,t);if(i.isDepthTexture)g=D(i.format===u,i.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,g,t.width,t.height,0,r,m,null));else if(i.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,T,g,v[0].width,v[0].height);for(let t=0,i=v.length;t<i;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,r,m,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,r,m,_.data);i.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,T,g,t.width,t.height),x&&pe(i,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,g,t.width,t.height,0,r,m,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,g,v[0].width,v[0].height,t.depth);for(let a=0,o=v.length;a<o;a++)if(_=v[a],i.format!==1023){if(r!==null){if(y){if(x){if(i.layerUpdates.size>0){let t=f(_.width,_.height,i.format,i.type);for(let o of i.layerUpdates){let i=_.data.subarray(o*t/_.data.BYTES_PER_ELEMENT,(o+1)*t/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,_.width,_.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,_.width,_.height,t.depth,r,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,g,_.width,_.height,t.depth,0,_.data,0,0)}else j(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,_.width,_.height,t.depth,r,m,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,g,_.width,_.height,t.depth,0,r,m,_.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,T,g,v[0].width,v[0].height);for(let t=0,a=v.length;t<a;t++)_=v[t],i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,r,m,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,r,m,_.data):r===null?j(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,r,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(i.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,g,t.width,t.height,t.depth),x){if(i.layerUpdates.size>0){let a=f(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,m,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,t.width,t.height,t.depth,0,r,m,t.data)}else if(i.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,T,g,t.width,t.height,t.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,g,t.width,t.height,t.depth,0,r,m,t.data);else if(i.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,T,g,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<T;t++)n.texImage2D(e.TEXTURE_2D,t,g,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),h.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of h)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let t=we(v[0]);n.texStorage2D(e.TEXTURE_2D,T,g,t.width,t.height)}for(let t=0,i=v.length;t<i;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,_):n.texImage2D(e.TEXTURE_2D,t,g,r,m,_);i.generateMipmaps=!1}else if(y){if(b){let r=we(t);n.texStorage2D(e.TEXTURE_2D,T,g,r.width,r.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,g,r,m,t);C(i)&&i.mipmapsAutoUpdate===!0&&w(c),p.__version=d.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,s){if(i.image.length!==6)return;let c=ue(t,i),l=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let d=r.get(l);if(l.version!==d.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=rt.getPrimaries(rt.workingColorSpace),r=i.colorSpace===``?null:rt.getPrimaries(i.colorSpace),f=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=i.isCompressedTexture||i.image[0].isCompressedTexture,m=i.image[0]&&i.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=S(i.image[e],!0,a.maxCubemapSize):h[e]=m?i.image[e].image:i.image[e],h[e]=Ce(i,h[e]);let g=h[0],_=o.convert(i.format,i.colorSpace),v=o.convert(i.type),y=E(i.internalFormat,_,v,i.normalized,i.colorSpace),b=i.isVideoTexture!==!0,x=d.__version===void 0||c===!0,T=l.dataReady,k=O(i,g);le(e.TEXTURE_CUBE_MAP,i);let A;if(i.isDepthTexture){if(y=D(i.format===u,i.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let r=0;r<A.length;r++){let a=A[r];i.format===1023?b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,v,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,_,v,a.data):_===null?j(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,a.data)}}}else{if(A=i.mipmaps,b&&x){A.length>0&&k++;let t=we(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}C(i)&&i.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),d.__version=l.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ge(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=E(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=E(a.internalFormat,s,l,a.normalized,a.colorSpace);Se(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let u=s.__webglTexture,d=xe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Se(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(a.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function z(e){let t=s.render.frame;m.get(e)!==t&&(m.set(e,t),e.update())}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(rt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&j(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):fe(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=ae;return e>=a.maxTextures&&j(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,M),k(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&Se(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=E(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);C(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),le(c,o),ge(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),C(o)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);C(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(C(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}v.clear(),h.clear()}}function Zi(e,t){function n(n,r=``){let i,a=rt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Qi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$i=`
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

}`,ea=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new te(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new S({vertexShader:Qi,fragmentShader:$i,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new De(new O(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ta=class extends k{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new ea,y={},x=t.getContextAttributes(),S=null,C=null,w=[],T=[],E=new H,D=null,O=null,k=new v;k.viewport=new Ce;let A=new v;A.viewport=new Ce;let ee=[k,A],M=new Ke,ne=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new ct,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new ct,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new ct,w[e]=t),t.getHandSpace()};function P(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,F);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in y)delete y[e];if(e.setRenderTarget(S),p=null,f=null,d=null,r=null,C=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&j(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&j(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(S=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,F),x.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;x.depth&&(o=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=x.stencil?u:m,a=x.stencil?He:Ae);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),C=new Ee(f.textureWidth,f.textureHeight,{format:xe,type:Ze,depthTexture:new N(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new Ee(p.framebufferWidth,p.framebufferHeight,{format:xe,type:Ze,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=A.near=k.near=t,M.far=A.far=k.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,k.layers.mask=M.layers.mask&-5,A.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(k.projectionMatrix),M.projectionMatrixInverse.copy(k.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,M,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=b*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return y[e]};let se=null;function ce(t,i){if(l=i.getViewerPose(c||a),h=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(C,p.framebuffer),e.setRenderTarget(C));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let o=ee[n];o===void 0&&(o=new v,o.layers.enable(n),o.viewport=new Ce,ee[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new te,y[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let I=new $t;I.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},na=new ft,ra=new G;ra.set(-1,0,0,0,1,0,0,0,1);function ia(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ie(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(na.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ra),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function aa(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?j(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):j(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var oa=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sa=null;function ca(){return sa===null&&(sa=new de(oa,16,16,h,me),sa.name=`DFG_LUT`,sa.minFilter=Qe,sa.magFilter=Qe,sa.wrapS=Ne,sa.wrapT=Ne,sa.generateMipmaps=!1,sa.needsUpdate=!0),sa}var la=class{constructor(e={}){let{canvas:t=c(),context:n=null,depth:r=!0,stencil:i=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:h=Ze}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=o;let _=h,v=new Set([ye,d,Ie]),y=new Set([Ze,Ae,We,He,Me,Ye]),b=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,w=null,T=[],E=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,A=null,ee=null,te=null,M=null;this._outputColorSpace=mt;let ne=0,re=0,N=null,P=-1,ie=null,F=new Ce,ae=new Ce,oe=null,se=new z(0),ce=0,I=t.width,L=t.height,R=1,le=null,ue=null,de=new Ce(0,0,I,L),pe=new Ce(0,0,I,L),he=!1,ge=new pt,_e=new a,ve=!1,be=!1,xe=new ft,Se=new V,we=new Ce,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Oe(){return N===null?R:1}let B=n;function je(e,n){return t.getContext(e,n)}let Ne,Pe,H,Fe,U,W,Re,Be,Ve,Ue,Ge,Ke,qe,Je,Xe,Qe,$e,et,tt,nt,G,it,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),B===null){let t=`webgl2`;if(B=je(t,e),B===null)throw je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),fe(`WebGLRenderer: `+e.message),e}function ot(){Ne=new kn(B),Ne.init(),G=new Zi(B,Ne),Pe=new ln(B,Ne,e,G),H=new Yi(B,Ne),Pe.reversedDepthBuffer&&m&&H.buffers.depth.setReversed(!0),ee=B.createFramebuffer(),te=B.createFramebuffer(),M=B.createFramebuffer(),Fe=new Mn(B),U=new ki,W=new Xi(B,Ne,H,U,Pe,G,Fe),Re=new On(O),Be=new en(B),it=new sn(B,Be),Ve=new An(B,Be,Fe,it),Ue=new Pn(B,Ve,Be,it,Fe),et=new Nn(B,Pe,W),Xe=new un(U),Ge=new Oi(O,Re,Ne,Pe,it,Xe),Ke=new ia(O,U),qe=new Ni,Je=new Bi(Ne),$e=new on(O,Re,H,Ue,g,l),Qe=new Ji(O,Ue,Pe),at=new aa(B,Fe,Pe,H),tt=new cn(B,Ne,Fe),nt=new jn(B,Ne,Fe),Fe.programs=Ge.programs,O.capabilities=Pe,O.extensions=Ne,O.properties=U,O.renderLists=qe,O.shadowMap=Qe,O.state=H,O.info=Fe}_!==1009&&(D=new In(_,t.width,t.height,s,r,i));let st=new ta(O,B);this.xr=st,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(e){e!==void 0&&(R=e,this.setSize(I,L,!1))},this.getSize=function(e){return e.set(I,L)},this.setSize=function(e,n,r=!0){st.isPresenting?j(`WebGLRenderer: Can't change size while VR device is presenting.`):(I=e,L=n,t.width=Math.floor(e*R),t.height=Math.floor(n*R),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(I*R,L*R).floor()},this.setDrawingBufferSize=function(e,n,r){I=e,L=n,R=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(_===1009)fe(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){j(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}D.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),H.viewport(F.copy(de).multiplyScalar(Oe()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),H.scissor(ae.copy(pe).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){H.setScissorTest(he=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=v.has(t)}if(e){let e=N.texture.type,t=y.has(e),n=$e.getClearColor(),r=$e.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(b[0]=i,b[1]=a,b[2]=o,b[3]=r,B.clearBufferuiv(B.COLOR,0,b)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,B.clearBufferiv(B.COLOR,0,x))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),A=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),$e.dispose(),qe.dispose(),Je.dispose(),W.dispose(),U.dispose(),Re.dispose(),Ue.dispose(),Ve.dispose(),it.dispose(),at.dispose(),Ge.dispose(),st.dispose(),st.removeEventListener(`sessionstart`,xt),st.removeEventListener(`sessionend`,St),Ct.stop()};function ct(e){e.preventDefault(),ze(`WebGLRenderer: Context Lost.`),k=!0}function lt(){ze(`WebGLRenderer: Context Restored.`),k=!1;let e=Fe.autoReset,t=Qe.enabled,n=Qe.autoUpdate,r=Qe.needsUpdate,i=Qe.type;ot(),Fe.autoReset=e,Qe.enabled=t,Qe.autoUpdate=n,Qe.needsUpdate=r,Qe.type=i}function ut(e){fe(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ht(e){let t=e.target;t.removeEventListener(`dispose`,ht),gt(t)}function gt(e){_t(e),U.remove(e)}function _t(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){Ge.releaseProgram(e)}),e.isShaderMaterial&&Ge.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Pt(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;it.setup(i,r,s,n,c);let h,g=tt;if(c!==null&&(h=Be.get(c),g=nt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*Oe()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*Oe()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function vt(e,t,n,r){A!==null&&e.isNodeMaterial&&A.setObject(r,e),ve===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,At(e,t,r),e.side=0,e.needsUpdate=!0,At(e,t,r),e.side=2):At(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),A!==null&&A.renderStart(e,t,n),w=Je.get(n),w.init(t),E.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),A!==null&&A.updateLights(w.state.lightsArray),be=this.localClippingEnabled,ve=Xe.init(this.clippingPlanes,be),ve===!0&&Xe.setGlobalState(this.clippingPlanes,t),A!==null&&Qe.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vt(o,n,t,e),r.add(o)}else vt(i,n,t,e),r.add(i)}}),w=E.pop(),A!==null&&A.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(e){yt&&yt(e)}function xt(){Ct.stop()}function St(){Ct.start()}let Ct=new $t;Ct.setAnimationLoop(bt),typeof self<`u`&&Ct.setContext(self),this.setAnimationLoop=function(e){yt=e,st.setAnimationLoop(e),e===null?Ct.stop():Ct.start()},st.addEventListener(`sessionstart`,xt),st.addEventListener(`sessionend`,St),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){fe(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;A!==null&&A.renderStart(e,t);let n=st.enabled===!0&&st.isPresenting===!0,r=D!==null&&(N===null||n)&&D.begin(O,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(t),t=st.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,N),w=Je.get(e,E.length),w.init(t),w.state.textureUnits=W.getTextureUnits(),E.push(w),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(xe,dt,t.reversedDepth),be=this.localClippingEnabled,ve=Xe.init(this.clippingPlanes,be),C=qe.get(e,T.length),C.init(),T.push(C),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,O.sortObjects)}wt(e,t,0,O.sortObjects),C.finish(),A!==null&&A.updateLights(w.state.lightsArray),O.sortObjects===!0&&C.sort(le,ue),De=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,De&&$e.addToRenderList(C,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&Xe.beginShadows();let i=w.state.shadowsArray;if(Qe.render(i,e,t),ve===!0&&Xe.endShadows(),(r&&D.hasRenderPass())===!1){let n=C.opaque,r=C.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Et(n,r,e,i[t]);De&&$e.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(C,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),De&&$e.render(e),Tt(C,e,t)}N!==null&&re===0&&(W.updateMultisampleRenderTarget(N),W.updateRenderTargetMipmap(N)),r&&D.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),it.resetDefaultState(),P=-1,ie=null,E.pop(),E.length>0?(w=E[E.length-1],W.setTextureUnits(w.state.textureUnits),ve===!0&&Xe.setGlobalState(O.clippingPlanes,w.state.camera)):w=null,T.pop(),C=T.length>0?T[T.length-1]:null,A!==null&&A.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let i=Ue.update(e),a=e.material;a.visible&&C.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&C.push(e,i,c,n,we.z,s,t)}}else a.visible&&C.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),ve===!0&&Xe.setGlobalState(O.clippingPlanes,n),r&&H.viewport(F.copy(r)),i.length>0&&Dt(i,t,n),a.length>0&&Dt(a,t,n),o.length>0&&Dt(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new Ee(1,1,{generateMipmaps:!0,type:e?me:Ze,minFilter:ke,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let a=w.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),c=O.getActiveCubeFace(),l=O.getActiveMipmapLevel();O.setRenderTarget(a),O.getClearColor(se),ce=O.getClearAlpha(),ce<1&&O.setClearColor(0xffffff,.5),O.clear(),De&&$e.render(n);let u=O.toneMapping;O.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),ve===!0&&Xe.setGlobalState(O.clippingPlanes,r),Dt(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ot(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}O.setRenderTarget(s,c,l),O.setClearColor(se,ce),d!==void 0&&(r.viewport=d),O.toneMapping=u}function Dt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ot(o,t,n,s,l,c)}}function Ot(e,t,n,r,i,a){A!==null&&i.isNodeMaterial&&A.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function kt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function At(e,t,n){t.isScene!==!0&&(t=Te);let r=U.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=Ge.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=Ge.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Re.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ht),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=Ge.getUniforms(e),A!==null&&e.isNodeMaterial&&A.build(e,n,s),e.onBeforeCompile(s,O),d=Ge.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Xe.uniform),Nt(e,s),r.needsLights=It(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=kt(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function jt(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=At(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Gr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t,n,r,i){t.isScene!==!0&&(t=Te),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?O.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:rt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Re.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=O.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),y=w.state.lights;if(ve===!0&&(be===!0||e!==ie)){let t=e===ie&&r.id===P;Xe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Xe.numPlanes||v.numIntersection!==Xe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===kt(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?jt(r,t,i,s,h):At(r,t,i),A&&r.isNodeMaterial&&A.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,k=C.getUniforms(),j=v.uniforms;if(H.useProgram(C.program)&&(T=!0,E=!0,D=!0),r.id!==P&&(P=r.id,E=!0),T||ie!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(B,`projectionMatrix`,e.projectionMatrix),k.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(B,Se.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&k.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&k.setValue(B,`sunShadowMap`,y.state.sunShadowMap,W),y.state.directionalShadowMap.length>0&&k.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,W),y.state.spotShadowMap.length>0&&k.setValue(B,`spotShadowMap`,y.state.spotShadowMap,W),y.state.pointShadowMap.length>0&&k.setValue(B,`pointShadowMap`,y.state.pointShadowMap,W)),i.isSkinnedMesh){k.setOptional(B,i,`bindMatrix`),k.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(B,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(k.setOptional(B,i,`batchingTexture`),k.setValue(B,`batchingTexture`,i._matricesTexture,W),k.setOptional(B,i,`batchingIdTexture`),k.setValue(B,`batchingIdTexture`,i._indirectTexture,W),k.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(B,`batchingColorTexture`,i._colorsTexture,W));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&et.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=ca()),E){if(k.setValue(B,`toneMappingExposure`,O.toneMappingExposure),v.needsLights&&Ft(j,D),a&&r.fog===!0&&Ke.refreshFogUniforms(j,a),Ke.refreshMaterialUniforms(j,r,R,L,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Gr.upload(B,Mt(v),j,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Gr.upload(B,Mt(v),j,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(B,`center`,i.center),k.setValue(B,`modelViewMatrix`,i.modelViewMatrix),k.setValue(B,`normalMatrix`,i.normalMatrix),k.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,C),at.bind(n,C)}}return C}function Ft(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function It(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,ne=t,re=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest,H.viewport(F),H.scissor(ae),H.setScissorTest(oe),P=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest}else F.copy(de).multiplyScalar(R).floor(),ae.copy(pe).multiplyScalar(R).floor(),oe=he;if(n!==0&&(r=ee),H.bindFramebuffer(B.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(F),H.scissor(ae),H.setScissorTest(oe),i){let r=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}P=-1};function Lt(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){fe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){H.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=Lt(o);if(u.__formatReadable===!1){fe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){fe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,G.convert(c),G.convert(l),a)}finally{let e=N===null?null:U.get(N).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=Lt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,G.convert(l),G.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=N===null?null:U.get(N).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Le(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=G.convert(t.format),_=G.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=B.TEXTURE_2D),H.activeTexture(B.TEXTURE0),H.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(B.UNPACK_ROW_LENGTH),b=H.getParameter(B.UNPACK_IMAGE_HEIGHT),x=H.getParameter(B.UNPACK_SKIP_PIXELS),S=H.getParameter(B.UNPACK_SKIP_ROWS),C=H.getParameter(B.UNPACK_SKIP_IMAGES);H.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(B.UNPACK_SKIP_PIXELS,l),H.pixelStorei(B.UNPACK_SKIP_ROWS,u),H.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(B.READ_FRAMEBUFFER,te),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,M);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(B.UNPACK_ROW_LENGTH,y),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(B.UNPACK_SKIP_PIXELS,x),H.pixelStorei(B.UNPACK_SKIP_ROWS,S),H.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){ne=0,re=0,N=null,H.reset(),it.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return dt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};function ua(e){e.baffle=new _({vertexColors:!0,roughness:.88,metalness:.18,envMapIntensity:.11}),e.anodized=new _({vertexColors:!0,roughness:.48,metalness:.64,envMapIntensity:.75});let t=qt(384,384,e=>{let t=e.createRadialGradient(187,183,12,192,192,193);for(let[e,n]of[[0,`#30677311`],[.69,`#1f596928`],[.83,`#28546151`],[.94,`#0b293d96`],[.982,`#192834d0`],[1,`#03090dec`]])t.addColorStop(e,n);e.fillStyle=t,e.fillRect(0,0,384,384);let n=e.createLinearGradient(105,0,288,377);for(let[e,t]of[[0,`#dc8464b0`],[.2,`#b34d6430`],[.39,`#9966af04`],[.7,`#196e8d00`],[1,`#8ae2ec58`]])n.addColorStop(e,t);e.fillStyle=n,e.fillRect(0,0,384,384),e.strokeStyle=`#baeff06c`,e.lineWidth=1.6,e.beginPath(),e.arc(191,191,183,.7,2.01),e.stroke();for(let t=0;t<85;t++){let n=t*3.817,r=146+40*Math.sin(81*t)**2;e.fillStyle=t%3==0?`#dfffff52`:`#06172a3a`,e.beginPath(),e.arc(192+r*Math.cos(n),192+r*Math.sin(n),.38+t%4*.18,0,7),e.fill()}});e.coating=new lt({map:t,transparent:!0,depthWrite:!1,side:2,toneMapped:!1})}function da(e,t,n){let r=2370612,i=5002842,a=1053721,o=7766667,s=n?.8:1,c=n?-.042:-.031,l=(n,r,i=`anodized`)=>{let a=new et(n.map(([e,t])=>new H(e*s*.001,t*s*.001)),80);e.put(a,0,t,c,r,i,[q,0,0])},u=(n,r,i,a,o=`anodized`)=>e.put(new $e(n*s*.001,i*s*.001,6,80),0,t,c+r*s*.001,a,o);l([[46,-53],[49,-53],[51,-50],[51,-40],[50,-37],[50,25],[53,29],[53,43],[51,46],[45,46],[44,44],[44,39],[42,37],[42,34]],r),l([[42,34],[40,33],[39,29],[43,-42],[44,-51],[46,-53]],856599,`baffle`);for(let e=0;e<7;e++)u(39.92+e*.56,27-e*9.8,.74,e%3?2238768:3291195,`baffle`);for(let[e,t,n,r]of[[51,45.7,.56,i],[49.7,46,.53,a],[46,46,.54,5199454],[43,38,.9,527377],[41.7,35,.47,o],[39.2,30,.45,2835533],[51,-43,.67,i],[50,-33,1.3,a],[50,22,1.4,a]])u(e,t,n,r);e.put(new Pe(.0425*s,80),0,t,c-.024*s,0xffffff,`coating`),e.put(new Pe(.043*s,80),0,t,c-.027*s,6588301,`lens`),e.box(0,.054,c,.073,.012,.111,r,`anodized`,.002),e.box(0,t-.049*s,c,.064*s,.014*s,.085*s,r,`anodized`,.004);for(let n of[-1,1]){e.box(n*.023*s,t-.049*s,c,.011*s,.026*s,.065*s,r,`anodized`,.002,[0,0,-n*.39]),e.cyl(n*.034,.056,c,.007,.012,i,`iron`,`x`,12);let l=n*.022*s,u=t-.049*s;e.cyl(l,u,c+.043*s,.0038*s,.002,o,`anodized`,`z`,18),e.cyl(l,u,c+.044*s,.002*s,.002,a,`baffle`,`z`,6),e.box(n*.049*s,t,c+.01,.009*s,.042*s,.046*s,r,`anodized`,.007)}for(let n of[!1,!0]){let l=+!n,u=+!!n,d=(r,i,a,o)=>e.cyl(l*r*s,t+u*r*s,c,.001*i*s,a*s,o,`anodized`,n?`y`:`x`,36);d(.051,19,.012,r),d(.057,16,.004,a),d(.06,17,.002,o),d(.067,18,.013,3160129),d(.074,15,.002,i),d(.075,12,.001,a);for(let n=0;n<36;n++){let a=n*Math.PI/18,o=.018*s*Math.cos(a);e.box(.067*s*l+u*o,t+.067*s*u+l*o,c+.018*s*Math.sin(a),s*(l?.012:.0016),s*(l?.0016:.012),.0018,n%4?r:i,`anodized`)}for(let n=-3;n<4;n++)e.box((l*.052+n*u*.003)*s,t+(u*.052+n*l*.003)*s,c+.0183*s,l?.0035:7e-4,u?.0035:7e-4,5e-4,n===0?0xf4a259:o,`iron`)}for(let n=0;n<36;n++){let r=n*Math.PI/18;(n%9==0||n%9==4)&&e.box(Math.sin(r)*.047*s,t+Math.cos(r)*.047*s,c+.0462*s,.003*s,.004*s,6e-4,a,`baffle`,0,[0,0,-r]),n%9==0&&e.box(Math.sin(r)*.051*s,t+Math.cos(r)*.051*s,c+.0464*s,.0012,.0028,6e-4,n===0?0xff9143:o,`iron`,0,[0,0,-r])}e.box(0,t-.049*s,c+.045*s,.022*s,.0068*s,.003,a,`baffle`,6e-4);for(let n=0;n<8;n++)e.box((n-3.5)*.002*s,t-.049*s,c+.0468*s,n%3?45e-5:.001,.0027*s,3e-4,o,`iron`)}var fa=1382941,pa=3094589,ma=9872555,ha=0xefa446;function ga(e,t,n,r){let i=t===10?5002838:7435618;for(let[t,r,a,o,s]of[[-.044,.33,.027,.027,pa],[-.202,.084,.027,.05,i],[-.274,.067,.05,.05,fa],[.108,.079,.04,.04,i],[.143,.019,.044,.044,fa],[.154,.005,.035,.035,3233923],[-.309,.005,.044,.044,4797994]])e.cyl(0,n,t,a,r,s,s===3233923||s===4797994?`glass`:`gun`,`z`,40,o);for(let t of[-.293,-.231,.093,.124,.141])for(let r=0;r<4;r++)e.cyl(0,n,t+r*.0034,t<0?.0506:.044,.0014,r===0&&t===.093?ha:pa,`iron`,`z`,40);for(let t of[-.13,.033]){e.box(0,.071,t,.053,.045,.037,fa,`gun`,.004),e.cyl(0,n,t,.034,.025,fa,`gun`,`z`,32);for(let r of[-1,1])e.box(r*.031,n,t,.014,.015,.033,pa,`gun`,.004),e.cyl(r*.03,n+.008,t,.004,.003,ma,`iron`,`y`,8)}for(let t=0;t<3;t++){let r=[0,-1,1][t],i=+!r;for(let[t,a,o,s]of[[.036,.023,.035,pa],[.049,.025,.013,fa],[.058,.023,.002,ma]])e.cyl(t*r,n+t*i,-.047,a,o,s,`gun`,r?`x`:`y`,26);for(let t=0;t<24;t++){let a=t*Math.PI/12,o=.025*Math.sin(a);e.box(r*.048+o*i,n+.048*i+o*Math.abs(r),-.047+.025*Math.cos(a),r?.014:.002,r?.002:.014,.002,t%6?5988962:ha,`iron`)}}for(let t of[-1,1])e.cyl(t*.048,-.036,r+.16,.019,.026,ma,`iron`,`x`),e.rod([t*.049,-.036,r+.16],[t*.062,-.064,r-.028],.013,fa,`gun`),e.cyl(t*.062,-.064,r-.028,.019,.035,pa,`rubber`,`z`),e.box(t*.039,.036,.24,.009,.049,.112,pa,`gun`,.003);e.box(0,.059,.24,.083,.016,.115,fa,`rubber`,.008)}function _a(e){for(let[t,n,r,i,a]of[[.246,.102,.082,.053,fa],[.073,.28,.057,.057,7693644],[-.245,.45,.051,.051,5331265],[-.455,.086,.057,.057,pa]])e.cyl(0,0,t,r,n,a,`gun`,`z`,32,i);for(let t=0;t<18;t++)e.cyl(0,0,.19-t*.013,.058,.004,5326128,`rubber`,`z`,28);for(let t of[-.457,-.407,-.235,-.089,.202,.286])e.cyl(0,0,t,t>.26?.085:.061,.016,fa,`gun`,`z`,32);for(let t of[-1,1])e.box(t*.05,0,-.163,.005,.044,.109,pa,`iron`,.004),e.label(`RPG-6`,t*.053,0,-.163,.077,.018,0xe3d6bb,t*q);for(let t of[-.281,.061]){e.box(0,-.086,t,.047,.127,.046,fa,`rubber`,.011);for(let n=0;n<6;n++)e.box(0,-.059-n*.014,t,.048,.006,.048,pa,`gun`,.002)}e.box(0,.067,-.121,.052,.05,.166,pa,`gun`,.004)}function va(e){for(let[t,n,r,i,a]of[[-.469,.129,.04,.04,4542266],[-.584,.126,.036,.074,5329718],[-.682,.07,.074,.074,6712134],[-.78,.14,.074,.018,7566158],[-.849,.029,.018,.013,ma],[-.69,.019,.075,.075,ha],[-.646,.012,.075,.075,fa]])e.cyl(0,0,t,r,n,a,`gun`,`z`,32,i)}function ya(e){let t=new he;t.moveTo(.004,.018);for(let[e,n]of[[.144,.018],[.218,.004],[.178,-.014],[.13,-.022],[.004,-.022]])t.lineTo(e,n);t.closePath(),e.put(new ae(t,{depth:.004,bevelSegments:2,bevelSize:.0014,bevelThickness:.001}),-.002,-.096,.015,8621969,`gun`,[0,q,0]);for(let t of[-1,1]){e.box(t*.003,-.094,-.066,.001,.008,.104,pa,`iron`,.001),e.label(`EDGE`,t*.0038,-.106,-.039,.043,.008,0xf7f7ec,t*q);for(let n=0;n<8;n++)e.box(.004*t,-.078,-.026-n*.006,.002,.004,.002,fa,`gun`)}e.box(0,-.096,.014,.032,.087,.011,pa,`gun`,.005),e.box(0,-.096,.082,.035,.046,.136,fa,`rubber`,.012);for(let t=0;t<10;t++)e.box(0,-.096,.03+t*.012,.036,.047,.006,t===0?ha:3554879,`rubber`,.002);e.box(0,-.096,.151,.036,.048,.016,ma,`gun`,.004)}function ba(e,t){let n=[5857345,7768717,4346717,6836023][t],r=[0xf0b334,0xe8ecde,7790574,0xf47e37][t],i=t===0?.049:.041;e.cyl(0,0,0,i,.127,n,`gun`,`y`,26);for(let n of[-1,1])e.cyl(0,n*.059,0,i+.003,.011,fa,`gun`,`y`,26),e.cyl(0,n*.044,0,i+.001,.007,r,`iron`,`y`,26),e.box(0,.004,n*i,.059,.032,.006,fa,`gun`,.002),e.label([`FRAG`,`STUN`,`SMOKE`,`DECOY`][t],0,.004,n*(i+.0034),.052,.014,0xdadacc,n<0?Math.PI:0);for(let n=0;n<14;n++){let r=n*Math.PI/7;for(let n of[-.027,.028])e.box(i*Math.sin(r),n,i*Math.cos(r),.012,.017,.004,t===1?fa:pa,`gun`,.001,[0,r,0])}e.cyl(0,.075,0,.022,.024,pa,`gun`),e.box(0,.093,0,.083,.011,.02,ma,`iron`,.002),e.box(.046,.054,0,.009,.082,.019,ma,`iron`,.003,[0,0,.21]),e.put(new $e(.019,.002,7,24),-.043,.077,0,ma,`iron`)}var xa=2107436,Sa=4279120,X=1053718,Ca=6646891,wa=0xaa9775,Ta=0xcbd1c3,Ea=0xf45422,Da=2369833,Oa=3752002,ka=1515297,Aa=[{end:-.485,body:4673104,guard:3357504,stock:.295,scope:.112,mark:`5.56   ×   45`},{end:-.344,body:5399132,guard:4411723,stock:.235,scope:.105,mark:`VOLT  /  9`},{end:-.631,body:9996912,guard:9536105,stock:.312,scope:.121,mark:`7.62   ×   51`},{end:-.163,body:4805206,guard:xa,scope:.052,mark:`K-17`},{end:-.53,body:5528665,guard:2700088,stock:.29,scope:.109,mark:`12 GA`},{end:-.407,body:8227190,guard:5661261,stock:.249,scope:.117,mark:`BR-3`},{end:-.19,body:0xaf9b7c,guard:xa,scope:.052,mark:`KITE 45`},{end:-.308,body:3489609,guard:7694422,stock:.219,scope:.105,mark:`WISP PDW`},{end:-.523,body:7173230,guard:5654588,stock:.31,scope:.112,mark:`FALCON 6`},{end:-.372,body:8753559,guard:3489348,stock:.24,scope:.112,mark:`LYNX C`},{end:-.708,body:4477781,guard:6317657,stock:.323,scope:.134,mark:`SABLE 98`},{end:-.591,body:9800309,guard:3357244,stock:.3,scope:.128,mark:`VIGIL 20`},{end:-.46,scope:.132},{end:-.2,scope:0}];function ja(e,t,n){let r=new he,i=new se;function a(e,t,n,r){e.moveTo(-t+r,-n),e.lineTo(t-r,-n),e.quadraticCurveTo(t,-n,t,-n+r),e.lineTo(t,n-r),e.quadraticCurveTo(t,n,t-r,n),e.lineTo(-t+r,n),e.quadraticCurveTo(-t,n,-t,n-r),e.lineTo(-t,-n+r),e.quadraticCurveTo(-t,-n,-t+r,-n)}a(r,.045,.037,.016),a(i,.039,.0315,.014),r.holes.push(i);let o=e=>new ae(r,{depth:e,bevelSegments:2,curveSegments:6,bevelThickness:6e-4,bevelSize:45e-5});e.put(o(.019),0,n,t-.021,xa,`gun`),e.put(o(.002),0,n,t-.022,Ca,`iron`),e.put(o(.003),0,n,t-.002,X,`gun`);let s=new he;a(s,.039,.0315,.014),e.put(new ve(s,8),0,n,t-.013,8495037,`lens`);let c=new ve(s,8),l=c.attributes.uv;for(let e=0;e<l.count;e++)l.setXY(e,.5+l.getX(e)/.092,.5+l.getY(e)/.079);e.put(c,0,n,t-.012,0xffffff,`coating`);for(let r of[-1,1]){e.cyl(r*.036,n-.036,t+.049,.0039,.004,Ca,`iron`,`z`,18),e.cyl(r*.036,n-.036,t+.051,.0022,.004,X,`baffle`,`z`,6);for(let i=0;i<5;i++)e.box(r*(.025+i*.002),n+.034,t+.0035,68e-5,.0014,35e-5,Sa,`iron`)}e.box(0,n-.036,t+.016,.091,.014,.067,X,`gun`,.004),e.box(0,n-.052,t+.004,.079,.017,.085,xa,`gun`,.003),e.box(0,n-.036,t+.047,.036,.01,.011,Sa,`gun`,.003),e.box(0,n-.035,t+.053,.019,.004,.002,X,`rubber`);for(let r of[-1,1]){e.cyl(r*.045,n-.041,t+.02,.008,.008,Sa,`gun`,`x`,18),e.cyl(r*.049,n-.041,t+.02,.004,.002,X,`iron`,`x`,6),e.box(r*.036,n-.034,t+.029,.009,.008,.037,Sa,`gun`,.002);for(let i of[n+.023,n-.021])e.cyl(r*.041,i,t+.001,.0026,.001,Ca,`iron`,`z`,10),e.cyl(r*.041,i,t+.002,.0016,.001,X,`rubber`,`z`,6)}}function Ma(e,t,n){if(t!==0&&t!==4)return da(e,n,t===1);let r=-.053;e.box(0,.058,r,.067,.021,.124,X,`gun`,.004),e.box(0,.073,r,.054,.019,.089,Sa,`gun`,.003);for(let t of[-1,1])e.cyl(t*.035,.063,-.027999999999999997,.009,.007,Ca,`iron`,`x`,8),e.cyl(t*.035,.063,-.077,.009,.007,Ca,`iron`,`x`,8);ja(e,r,n)}function Na(e,t,n,r){let i=[-.27,0,0];e.box(0,-n/2-.034,t,r,n,.056,X,`rubber`,.011,i),e.box(0,-n/2-.04,t,r+.002,n*.77,.048,xa,`rubber`,.007,i);for(let n=0;n<8;n++)e.box(0,-.063-n*.01,t+(n-4)*.0027,r+.003,.004,.051,X,`rubber`,.001,i)}function Pa(e,t){e.box(0,-.021,-.04,.041,.04,.19,X,`rubber`,.006),e.box(0,.012,-.052,.043,.041,.221,t?0x998365:Sa,`gun`,.006),e.box(0,.031,-.052,.031,.006,.209,xa,`iron`);for(let n of[-1,1]){for(let t=0;t<7;t++)e.box(n*.0215,.012,.043-t*.006,.003,.032,.003,X,`iron`,0,[-.22,0,0]);e.box(n*.015,.042,.032,.008,.018,.018,X,`gun`),e.cyl(n*.014,.048,.041,.0025,.002,Ta,`light`,`z`),e.box(n*.022,-.012,-.013,.008,.008,.027,Ca,`gun`,.003),e.label(t?`KITE 45`:`K-17`,n*.0218,.014,-.112,.04,.009,Ta,n*q)}if(e.box(0,.04,-.145,.006,.015,.012,X),e.cyl(0,.046,-.138,.002,.003,Ea,`light`,`z`),e.cyl(0,.011,-.159,.012,.019,X,`iron`,`z`),e.cyl(0,.011,-.168,.008,.002,0,`rubber`,`z`),e.box(0,-.073,-.035,.014,.009,.067,xa,`gun`,.002),e.box(0,-.053,-.066,.014,.043,.011,xa,`gun`,.003),e.box(0,-.055,-.024,.011,.028,.009,Ca,`gun`,.003,[-.28,0,0]),t){e.box(0,.01,-.182,.049,.043,.041,xa,`gun`,.004);for(let t=0;t<3;t++)e.box(0,.029,-.169-t*.012,.051,.006,.006,Ca,`iron`);e.cyl(0,.011,-.204,.012,.008,X,`iron`,`z`),e.box(0,-.04,-.123,.039,.034,.071,Ca,`gun`,.004),e.cyl(0,-.041,-.16,.012,.011,X,`glass`,`z`)}Na(e,.023,.125,.043)}function Fa(e,t,n,r){e.box(0,0,-.088,.095,.096,.214,4542799,`gun`,.014),e.cyl(0,.011,(t-.089)/2,.025,-t-.079,Sa,`gun`,`z`,20),e.cyl(0,-.038,(t-.064)/2,.018,-t-.12,xa,`iron`,`z`,16),e.cyl(0,-.038,t+.022,.022,.046,X,`gun`,`z`),e.box(0,-.022,-.269,.088,.071,.209,r,`rubber`,.021);for(let t=0;t<13;t++)e.box(0,-.022,-.366+t*.015,.092,.079,.008,t%4==0?Sa:xa,`gun`,.003),e.box(0,.05,.067-t*.014,.044,.012,.009,X,`gun`);for(let t of[-.384,-.462,-.505])e.box(0,-.017,t,.047,.062,.019,X,`iron`,.005),e.cyl(0,.011,t,.028,.018,X,`iron`,`z`);e.box(0,.05,t+.024,.009,.04,.027,xa,`gun`),e.cyl(0,.074,t+.024,.003,.028,Ea,`light`,`z`),e.cyl(0,.011,n+.025,.029,.099,X,`gun`,`z`,24),e.cyl(0,.011,n-.025,.02,.001,395272,`rubber`,`z`);for(let t=0;t<5;t++)e.cyl(0,.011,n+t*.012,.03,.003,Sa,`iron`,`z`);e.box(-.05,.002,-.084,.011,.08,.172,X,`rubber`,.004);for(let t=0;t<5;t++){let n=-.023-t*.032;e.cyl(-.058,.002,n,.012,.093,0xab361f,`gun`,`y`,12),e.cyl(-.058,.044,n,.013,.019,0xc4994b,`iron`),e.cyl(-.058,.055,n,.006,.004,wa),e.cyl(-.058,-.016,n,.015,.018,X,`rubber`)}e.box(0,-.076,-.097,.084,.05,.129,r,`gun`,.008),e.label(`SG-8`,.048,.002,-.101,.081,.023,Ta,q),e.box(0,-.007,.204,.078,.102,.201,r,`rubber`,.027),e.box(0,.034,.211,.081,.045,.143,Sa,`gun`,.017);for(let t=0;t<5;t++)e.box(0,-.016,.201+t*.016,.08,.075,.006,xa,`rubber`)}function Ia(e,t){e.cyl(0,.001,t-.018,.035,.145,3489852,`gun`,`z`,24);for(let n=0;n<9;n++)e.cyl(0,.001,t+.038-n*.011,.036,.004,n===2?Ea:xa,`rubber`,`z`);e.cyl(0,.001,t-.092,.016,.012,X,`gun`,`z`),e.cyl(0,.001,t-.099,.009,.002,329480,`rubber`,`z`),e.box(0,-.076,-.262,.058,.082,.089,4278594,`rubber`,.016,[-.31,0,0]),e.box(0,-.096,-.228,.052,.031,.071,Sa,`gun`,.006,[-.55,0,0]);for(let t of[-1,1]){e.box(t*.037,.008,-.259,.012,.076,.205,6977112,`gun`,.006),e.box(t*.044,.009,-.256,.004,.022,.183,X,`rubber`),e.rod([t*.022,-.009,.091],[t*.022,-.079,.231],.011,8029286,`gun`,12);for(let n=0;n<9;n++)e.box(t*.044,.001,-.174-n*.021,.012,.078,.011,3488306,`gun`,.003,[-.38,0,0]);e.box(t*.038,.007,.254,.011,.034,.087,5134404,`gun`,.005)}}function La(e,t,n,r=!1){if(n>=14){let r=K(e),i=new Zt(t);return ba(i,n-14),i.build(r,!1),{root:r,id:n}}let i=K(e),a=new Zt(t),o=Aa[n],{body:s,guard:c,mark:l,stock:u,end:d}=o,f=n===1||n===7,p=n===2||!!Lt[n].high,m=n===3||n===6,h=n===4,g=n===5,_=d-(p?.106:f?.069:.064);if(n===13)ya(a);else if(n===12)_a(a),Ma(a,0,o.scope);else if(m)Pa(a,n===6);else{let e=(d-.143)/2,t=-d-.146;a.box(0,0,-.022,.071,.084,.242,s,`gun`,.009),a.box(0,-.037,-.024,.062,.052,.235,c,`gun`,.005),a.box(0,-.066,-.092,.063,.052,.1,s,`gun`,.006,[-.08,0,0]),a.cyl(0,.018,-.046,.033,.26,xa,`gun`,`z`,10),a.box(0,.024,-.03,.069,.034,.231,s,`gun`,.006),a.box(0,-.091,-.016,.017,.009,.073,X,`gun`,.005),a.box(0,-.075,-.008,.012,.025,.01,X,`gun`,.002,[-.33,0,0]),Na(a,.065,.136,.043);for(let e of[-1,1]){a.box(e*.035,.014,-.056,.006,.025,.103,X,`gun`,.003),a.box(e*.038,.013,-.037,.004,.02,.059,Ca,`iron`,.002),a.box(e*.038,-.003,-.059,.008,.005,.112,xa,`iron`,.002),a.cyl(e*.0345,-.027,.03,.01,.008,X,`gun`,`x`),a.box(e*.04,-.025,.042,.009,.011,.033,Sa,`gun`,.003,[.28,0,0]),a.label(l,e*.0361,-.019,-.093,.079,.012,Ta,e*q),a.label(g?`SAFE   •   BURST`:h||p?`SAFE   •   SEMI`:`SAFE   •   AUTO`,e*.0362,-.013,.037,.051,.008,Ta,e*q);for(let t of[.074,-.024,-.131])for(let n of[-.028,.025])a.cyl(e*.036,n,t,.0047,.005,X,`iron`,`x`,12),a.cyl(e*.039,n,t,.0029,.002,Ca,`iron`,`x`,6)}a.box(0,.035,.097,.11,.015,.028,xa,`gun`,.004),a.box(0,.035,.112,.087,.012,.006,Ca,`iron`,.002);for(let e of[-1,1]){a.box(e*.036,.026,.055,.008,.016,.054,xa,`gun`,.002);for(let t=0;t<7;t++)a.box(e*.041,.026,.077-t*.006,.003,.013,.002,Sa,`iron`);a.cyl(e*.036,.038,.099,.005,.003,X,`iron`,`z`,10),a.cyl(e*.036,.038,.101,.003,.001,8488321,`iron`,`z`,6)}a.cyl(0,.003,(u+.076)/2,.026,u-.065,X,`iron`,`z`),a.cyl(0,.002,.12,.032,.023,Sa,`gun`,`z`,16),a.box(0,0,u-.055,.064,.064,.13,s,`gun`,.013),a.box(0,.026,u-.041,.069,.035,.137,xa,`rubber`,.012),a.box(0,-.037,u,.06,.142,.046,c,`gun`,.01,[-.08,0,0]),a.box(0,-.038,u+.024,.067,.148,.02,X,`rubber`,.007,[-.08,0,0]),a.box(0,-.058,u-.058,.046,.026,.122,s,`gun`,.006,[.61,0,0]);for(let e=0;e<6;e++)a.box(0,-.092+e*.02,u+.035,.055,.006,.006,xa);if(h)Fa(a,d,_,c);else{a.cyl(0,0,e,.021,t+.08,X,`iron`,`z`),a.box(0,0,e,.067,.071,t,c,`gun`,.011),a.box(0,.037,e,.039,.016,t,Sa,`gun`,.002),a.box(0,-.039,e,.038,.014,t,X,`gun`,.002);for(let e=0;e<Math.floor(t/.05);e++)for(let t of[-1,1]){let n=-.178-e*.05;a.box(.033*t,0,n,.005,.013,.038,X,`rubber`,.002),a.box(.032*t,.023,n,.005,.009,.027,X,`iron`,.002),a.box(.032*t,-.023,n,.005,.009,.027,X,`iron`,.002),a.cyl(.035*t,0,n+.024,.0028,.002,Ca,`iron`,`x`,6)}for(let e=.079;e>d+.008;e-=.0125)a.box(0,.046,e,.04,.008,.008,xa,`gun`,.001);a.box(0,.053,d+.047,.029,.018,.043,X,`iron`,.003),a.box(0,.071,d+.047,.008,.027,.009,Sa),a.cyl(0,.08,d+.053,.0026,.005,6844016,`iron`,`z`),a.cyl(0,0,d,.029,.023,xa,`gun`,`z`,12),a.cyl(0,0,(_+d)/2,.017,d-_,X,`iron`,`z`);let n=p?.123:.046;a.cyl(0,0,_,.024,n,xa,`gun`,`z`,16);for(let e=-2;e<=2;e++)a.cyl(0,0,_+e*n*.16,.025,.003,X,`rubber`,`z`);a.cyl(0,0,_-n*.5,.011,.002,460552,`rubber`,`z`),!f&&!g&&(a.cyl(-.05,-.005,d+.077,.021,.14,xa,`gun`,`z`),a.cyl(-.05,-.005,d+.146,.024,.018,Sa,`iron`,`z`),a.cyl(-.05,-.005,d+.158,.014,.011,X,`rubber`,`z`),a.box(-.05,-.005,d+.164,.013,.008,.002,Ea,`gun`),a.box(-.043,.003,d+.096,.04,.044,.036,X,`gun`,.003)),g&&Ia(a,_)}if(n===7||n===9){for(let e of[-1,1]){a.box(.035*e,0,-.218,.012,.087,.129,c,`gun`,.009);for(let t=0;t<6;t++)a.box(.042*e,0,-.177-t*.016,.004,.052,.008,X,`rubber`,.002,[.32,0,0])}n===7&&a.box(0,-.072,-.245,.039,.095,.051,xa,`gun`,.01)}if(n===8)for(let e of[-1,1])a.box(e*.039,-.012,-.276,.009,.06,.209,c,`gun`,.004);Lt[n].high?ga(a,n,o.scope,d):Ma(a,n===7?1:n===9?0:n===8?5:n,o.scope)}a.build(i,!1);let v=K(i,0,m?-.16:-.08,m?.038:-.094);if(n===12)v.position.set(0,0,0),va(a);else if(n===13)v.position.set(0,0,0);else if(m)a.box(0,0,0,.048,.016,.057,xa,`gun`,.004),a.box(0,.052,-.015,.034,.103,.038,Ca,`iron`,.004,[-.26,0,0]);else if(h){a.box(0,-.082,0,.067,.187,.102,xa,`gun`,.012,[.09,0,0]);for(let e=0;e<6;e++)a.box(0,-.041-e*.021,-e*.0019,.07,.006,.107,Sa,`gun`,.002);a.box(0,-.172,-.015,.072,.019,.109,X,`rubber`,.005)}else{let e=p?.089:f?.183:.144,t=f?.052:.079;a.box(0,-e*.5,0,.048,e,t,f?X:xa,`gun`,.006),a.box(0,-e,0,.053,.018,t+.006,X,`rubber`,.004);for(let n of[-1,1])for(let r=-1;r<=1;r++)a.box(n*.024,-e*.53,t*.251*r,.003,e*.67,.006,X,`rubber`,.001);for(let n=0;n<3;n++)a.box(0,-e*(.4+n*.17),0,.049,.005,t+.001,Sa,`gun`);p||a.box(0,-e*.84,0,.05,.016,t+.002,Ea,`rubber`),v.rotation.x=f?-.09:.135}a.build(v,!1);let y=K(i,0,m||h?.011:0,m?-.173:_-(g?.102:p?.065:.026)),b=K(i);if(n===0||h){let e=Yt(i,new Pe(.0013,16),new lt({color:0xff3921,toneMapped:!1}),0,o.scope,-.057),n=Yt(i,new O(.012,.012),new lt({color:0xff3110,map:t.glow,blending:2,transparent:!0,depthWrite:!1}),0,o.scope,-.056);i.userData.reticle=[e,n]}if(n===10){let e=K(i,0,.016,.037);a.rod([.03,0,0],[.085,-.018,.036],.007,Ca,`iron`),a.ball(.085,-.018,.036,.014,.014,.018,X,`rubber`),a.build(e,!1),i.userData.handle=e}return r&&Ra(t,b,i,n),{root:i,mag:v,magY:v.position.y,muzzle:y,support:b,scope:o.scope,id:n}}function Ra(e,t,n,r,i){let a=new Zt(e),o=r===3||r===6,s=i?-i:o?-.011:r===1||r===7?-.22:-.294;function c(e,t,n){let r=Jt(...t).sub(Jt(...e)),i=t=>Jt(...e).addScaledVector(r,t).toArray();a.rod(e,t,.059,Oa,`fabric`,13,n);for(let e=0;e<7;e++){let t=.22+e*.095;a.rod(i(t),i(t+.063),n*(1-t)+.061*t,e%2?4279114:3160121,`fabric`,13,n*(1-t)+.065*t)}a.rod(i(.82),i(1.02),.061,ka,`rubber`,14,.068),a.rod(i(.86),i(.89),.07,6645853,`fabric`,16)}c([-.265,-.295,.093],[-.093,-.096,s+.066],.091),a.ball(-.067,-.072,s+.032,.059,.056,.082,Da,`fabric`,[-.52,-.38,.17]),a.rod([-.12,-.105,s+.046],[-.072,-.057,s+.019],.032,2369834,`fabric`,13,.054);for(let e=0;e<3;e++){let t=e*.013;a.box(-.132+t,-.075-t*.23,s+.063+t*.29,.012,.017,.057,1119769,`rubber`,.003,[.37,-.3,.19])}a.box(-.112,-.083,s+.084,.074,.039,.081,ka,`rubber`,.012,[.62,-.44,.33]),a.box(-.112,-.067,s+.086,.055,.025,.058,5661274,`gun`,.008,[.62,-.44,.33]),a.box(-.11,-.059,s+.084,.041,.018,.042,1256756,`glass`,.005,[.62,-.44,.33]),a.ball(-.048,-.023,s+.022,.022,.028,.069,Oa,`fabric`,[-.44,0,.15]),a.rod([-.09,-.102,s+.059],[-.044,-.018,s+.006],.026,ka,`fabric`,14,.036),a.rod([-.111,-.079,s+.064],[-.069,-.015,s+.013],.014,Oa,`fabric`,14,.025);for(let e=0;e<9;e++){let t=e*.006;a.rod([-.072-t*.81,-.016-t,s+.025+t*.93],[-.075-t*.81,-.019-t,s+.028+t*.93],76e-5,0x9a9891,`plain`,5)}for(let e=0;e<3;e++)a.box(-.078-e*.009,-.022-e*.012,s+.042+e*.013,.028,.007,.013,ka,`rubber`,.003,[.72,-.56,.29]);for(let e=0;e<4;e++){let t=s-.038+e*.022,n=[i?.009:.024,-.052,t];if(a.rod([-.07,-.047,t],n,.013,Da,`rubber`,10,.016),i){let r=[.018,-.034,t+.002],i=[.009,-.017+(e-1)**2*.0025,t+.005];a.rod(n,r,.013,Oa,`fabric`,10,.014),a.ball(...r,.013,.014,.011,ka,`rubber`),a.rod(r,i,.011,Oa,`fabric`,10,.013),a.ball(...i,.011,.011,.01,Oa,`fabric`)}else a.rod([.029,-.054,t],[.042,-.01,t],.011,Oa,`fabric`,10,.014);a.ball(-.063,-.05,t,.024,.018,.016,ka,`rubber`)}a.build(t,!1),c([.179,-.31,.34],[.058,-.137,.093],.089),a.ball(.047,-.096,.067,.053,.064,.057,ka,`rubber`);for(let e=0;e<3;e++)a.ball(.004,-.094-e*.02,o?-.009:.036,.043,.014,.019,Oa,`fabric`),a.ball(-.024,-.09-e*.02,o?.006:.049,.013,.015,.031,Da,`rubber`);a.rod([.039,-.075,.051],[.01,-.067,-.019],.011,Oa,`fabric`,10,.015),a.build(n,!1)}function za(e,t,n){let r=e.id,i=t.ads,a=1-i,o=r===3||r===6,s=t.rush*a,c=Math.sin(t.stride),l=t.walking*a,u=t.reloading?1-t.reloading/Lt[r].reload:0,d=(e,t)=>kt((u-e)/(t-e)),f=d(0,.24)-d(.73,1),p=d(.205,.444)-d(.53,.745),m=d(.035,.217)-d(.75,.94),h=d(.7,.747)-d(.75,.872),g=t.healing?Math.sin(Math.PI*t.healing/1.6):0,_=t.swapFrom===t.kit[t.slot].id?t.swapping?Math.sin(Math.PI*t.swapping/.5):0:kt(1-Math.abs(t.swapping-.16)/.16),v=t.kick,y=Math.sin(t.landing*Math.PI)*t.landing;for(let t of e.root.userData.reticle||[])t.visible=i<.5;let b=(o?.134:.164)*a+c*.011*l+.047*f+.021*p+.029*s-.074*t.twist*a,x=-e.scope*i+(-.18-.04*s-.024*y+.014*t.skid)*a-.008*Math.cos(t.stride*2)*l+.022*f-.045*p+.015*h-.39*_-.36*g+Math.sin(n*2.5)*.0017*a-.083*t.tilt*a,S=(o?-.392:-.334)+(o?.03:.008)*i+v*.96+.023*f+.025*s;e.root.position.set(b,x-.104*t.lowReady,S+.095*t.lowReady),e.root.rotation.set(.02*a+v*1.77+.216*f-.13*s-.69*t.lowReady-.038*y*a-.48*t.tilt*a-.31*_,.137*a+.535*s+.027*c*l+.22*f-t.twist*.39*a,-.07*a-.47*s-.76*f-.27*g-.124*t.lateral*a+.046*c*l+.082*t.skid-.26*_+.25*Math.sin(Math.PI*i)*.15,`YXZ`),e.mag.position.y=e.magY-p*(o?.184:.232),e.mag.position.z=(o?.038:-.094)+p*(o?.051:-.018),e.mag.position.x=-.026*p;let C=e.reach?-e.reach:o?-.011:r===1||r===7?-.22:-.294;if(e.support.position.set(.013*m-.026*p,-(o?.079:.103)*m+e.mag.position.y-e.magY,(o?.045:-.092-C)*m+p*(o?.051:-.018)),e.support.rotation.z=-.143*m,r===13){let n=Math.sin(t.slash/.46*Math.PI);e.support.visible=!1,e.root.rotation.x+=.55-.32*n,e.root.rotation.y+=.76+.87*n,e.root.rotation.z+=-.52+.86*n,e.root.position.x-=.27*n,e.root.position.y+=.103+.083*n,e.root.position.z-=.135*n}if(r===12&&(e.mag.visible=!!t.kit[t.slot].count||u>.43,e.mag.position.set(-p*.13,.16*p,-.46*p),e.support.position.z=-.163*p,e.root.position.z-=.038),r===10){let n=e.root.userData.handle,r=Math.sin(Math.PI*kt((1.2-t.bolt)/.9));n&&(n.rotation.z=r*1.15,n.position.z=.037+r*.098),e.root.rotation.z+=r*.112}}var Ba;function Va(){if(Ba)return Ba;let e=new Uint8Array(1048576),t=70809,n=()=>(t=Math.imul(1664525,t)+0x3c6ef35f>>>0)/4294967296,r=(e,t,n)=>e+(t-e)*n,i=e=>e*e*(3-2*e),a=e=>Math.max(0,Math.min(255,Math.round(e))),o=new Float32Array(262144);for(let[e,t]of[[4,86],[8,57],[16,35],[32,24],[64,17],[128,12],[256,9]]){let a=Float32Array.from({length:e*e},()=>n()*2-1);for(let n=0;n<512;n++){let s=n*e/512,c=Math.floor(s),l=i(s-c),u=c*e,d=(c+1)%e*e;for(let s=0;s<512;s++){let c=s*e/512,f=Math.floor(c),p=i(c-f),m=(f+1)%e;o[n*512+s]+=t*r(r(a[u+f],a[u+m],p),r(a[d+f],a[d+m],p),l)}}}for(let t=0;t<512;t++){let r=(n()-.5)*110,i=0;for(let s=0;s<512;s++){let c=t*512+s;i=i*.92+8*(n()-.5),e[c*4]=a(128+(n()+n()-1)*142),e[c*4+1]=a(125+o[c]),e[c*4+3]=a(128+r+i*4+(n()-.5)*44)}}let s=(t,n,r)=>{let i=((n&511)*512+(t&511))*4+2;e[i]=Math.max(e[i],a(r))};for(let e=0;e<1e3;e++){let t=n()*512,r=n()*512,i=(n()-.5)*(e%3?3.14:.42),a=3+n()**4*75,o=42+n()*206;for(let e=0;e<a;e++){let c=t+Math.cos(i)*e,l=r+Math.sin(i)*e,u=Math.floor(c),d=Math.floor(l),f=c-u,p=l-d,m=o*Math.sin(Math.PI*e/a)*(.57+.57*n());s(u,d,m*(1-f)*(1-p)),s(u+1,d,m*f*(1-p)),s(u,d+1,m*(1-f)*p),s(u+1,d+1,m*f*p)}}return Ba=new de(e,512,512),Ba.name=`BP • surface grain`,Ba.wrapS=Ba.wrapT=A,Ba.minFilter=ke,Ba.magFilter=Qe,Ba.generateMipmaps=!0,Ba.anisotropy=4,Ba.needsUpdate=!0,Ba}var Ha=`
varying vec4 finishPoint;
uniform sampler2D finishTile;
uniform float finishId;
uniform vec3 finishLight;
uniform vec3 finishDark;
uniform vec2 finishPbr;
vec4 sampleFinish(vec3 p, vec3 weight) {
  return texture2D(finishTile,p.zy)*weight.x
       + texture2D(finishTile,p.zx+vec2(.31,.63))*weight.y
       + texture2D(finishTile,p.xy+vec2(.77,.09))*weight.z;
}
`,Ua=`
// Brushed receiver and micro-pitting on vertex-colour assets, including
// factory finish. The rest-space coordinates follow the bolt and magazine.
#ifdef BP_MACHINED
if (finishId<.5) {
  vec3 p=finishPoint.xyz;
  vec3 axes=abs(cross(dFdx(p),dFdy(p)));
  vec3 w=axes/max(1e-12,axes.x+axes.y+axes.z);
  vec4 patina=sampleFinish(p*5.6,w);
  float pores=patina.r-.5;
  float milling=patina.a-.5;
  float oil=patina.g-.5;
  float wear=clamp(patina.b*.34+max(.0,pores)*.045,.0,.16);
  float fresnel=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
  diffuseColor.rgb*=vec3(.97,.994,1.01)*(1.+.26*pores+.19*oil+.11*milling);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.37,.35,.32),wear*(.27+.65*fresnel));
  roughnessFactor=clamp(roughnessFactor+.19*pores-.13*milling+.27*oil-wear,.24,.82);
  metalnessFactor=clamp(metalnessFactor+.1*milling+.42*wear,.08,.86);
  vec3 u=dFdx(-vViewPosition),v=dFdy(-vViewPosition);
  vec3 sx=cross(v,normal),sy=cross(normal,u);
  float det=dot(u,sx);
  float h=pores+.26*milling-.35*wear;
  vec3 slope=sign(det)*(sx*dFdx(h)+sy*dFdy(h))*(.000048/max(abs(det),1e-11));
  normal=normalize(normal-slope/max(1.,8.*length(slope)));
}
#endif
if (finishId>.5) {
  vec3 p=finishPoint.xyz;
  vec3 plane=cross(dFdx(p),dFdy(p));
  vec3 axes=abs(plane)/max(1e-12,length(plane));
  vec3 w=axes*axes; w=w*w;
  w/=max(1e-5,w.x+w.y+w.z);
  vec4 detail=sampleFinish(p*6.2,w);
  vec4 patchy=sampleFinish(p*2.1+vec3(.19,.22,.64),w);
  float cloud=patchy.g;
  float grain=detail.r-.5;
  float lathe=detail.a-.5;
  float scratch=detail.b+.28*patchy.b;
  float noise=detail.g-.5;
  float exposure=finishPoint.w;
  float edge=0.;
  float panel=1.;
  float darkHardware=0., nylon=0.;
  #ifdef BP_RECEIVER
    float dist=min(creaseDistance.x,min(creaseDistance.y,creaseDistance.z));
    float falloff=clamp(fwidth(dist)*.55,.00007,.00095);
    float bevel=1.-smoothstep(.00036-falloff,.00036+falloff,dist);
    edge=bevel*smoothstep(.24,.82,detail.g+grain*.55+scratch*.6);
    // Keep the lower housing darker and leave the top rail phosphate-black.
    float fore=smoothstep(.478,.486,p.z);
    float upper=smoothstep(-.017,-.014,p.y);
    panel=mix(.42,1.,max(upper,fore));
    float rail=max(smoothstep(.0245,.028,p.y),fore*smoothstep(.021,.027,abs(p.x)));
    rail=max(rail,fore*(1.-smoothstep(-.031,-.024,p.y)));
    nylon=1.-step(.25,abs(exposure+1.));
    darkHardware=exposure<0.?1.:rail*exposure;
    exposure=abs(sign(exposure));
  #elif defined(BP_LONG) || defined(BP_MACHINED)
    exposure*=1.-smoothstep(.031,.047,p.y);
    exposure*=1.-.64*smoothstep(.042,.077,-p.y);
    panel=mix(.68,1.,smoothstep(-.034,-.018,p.y));
  #elif defined(BP_SIDEARM) || defined(BP_ENGRAVED)
    exposure*=1.-.88*smoothstep(.018,.034,-p.y);
  #elif defined(BP_STOCK)
    exposure*=1.-smoothstep(.037,.048,p.y);
    panel=mix(.65,1.,smoothstep(-.033,-.018,p.y));
  #endif

  // Retain stamps, recessed controls, existing scratches and coloured markings.
  vec3 src=diffuseColor.rgb;
  float luma=dot(src,vec3(.2126,.7152,.0722));
  float chroma=max(src.r,max(src.g,src.b))-min(src.r,min(src.g,src.b));
  float preserve=(1.-smoothstep(.24,.48,luma))*(1.-smoothstep(.14,.31,chroma));
  #if defined(USE_MAP) && !defined(BP_STOCK)
    preserve*=smoothstep(.0006,.009,luma);
    #ifdef BP_ENGRAVED
      // The inlaid slide is polished silver with gold relief. Keep the warm
      // inlay and tone only the pale metal around it.
      preserve=(1.-smoothstep(.18,.48,chroma))*smoothstep(.025,.19,luma);
    #endif
  #endif
  #ifdef BP_RECEIVER
    preserve=mix(preserve,1.,darkHardware);
  #endif
  float amount=clamp(exposure*preserve,0.,1.);
  float damp=clamp(.61+2.65*luma,.59,1.31);
  float tone=.55+.33*noise+.29*(cloud-.5)+.21*lathe;
  float rough=finishPbr.x;
  float metal=finishPbr.y;
  float topography=grain+.24*noise-.63*scratch;
  if(finishId<1.5){
    tone=.52+.36*lathe+.22*noise+.30*(cloud-.5);
    rough+=.17*lathe;
    topography+=.85*lathe;
  }else if(finishId<2.5){
    tone=.62+.41*(cloud-.5)+.28*noise+.42*grain;
    topography*=1.28;
  }else if(finishId<3.5){
    // Soft overlapping passes of moss and shale, no repeating hard stripes.
    tone=smoothstep(.31,.67,cloud+.36*noise+.12*grain);
    topography*=1.18;
  }else if(finishId<4.5){
    tone=.58+.55*(cloud-.5)+.26*noise+.22*lathe;
    rough-=.08*lathe;
  }else{
    float grazing=1.-abs(dot(normal,normalize(vViewPosition)));
    tone=.43+.32*(cloud-.5)+.15*noise+.14*lathe+.4*grazing;
    topography*=.63;
  }
  float abrasion=clamp(.82*edge+.3*scratch+.1*max(noise,0.),0.,.86);
  vec3 coat=mix(finishDark,finishLight,clamp(tone,0.,1.))*panel*damp;
  // Furniture scatters light; rail cuts and controls catch a narrower highlight.
  vec3 phosphate=vec3(.030,.032,.033)*(.69+.73*cloud+.37*noise);
  vec3 polymer=mix(vec3(.022,.024,.025),finishDark*.31,.29);
  coat=mix(coat,mix(phosphate,polymer,nylon)*damp,darkHardware);
  metal=mix(metal,mix(.64,.025,nylon),darkHardware);
  rough=mix(rough,mix(.44,.74,nylon),darkHardware);
  topography*=1.+nylon*.60;
  abrasion*=1.-.87*nylon;
  coat*=1.+.29*grain+.12*lathe;
  coat=mix(coat,vec3(.34,.329,.299),abrasion);
  #if defined(USE_MAP) && !defined(BP_STOCK)
    // Recover engraved detail and edge dirt from the original albedo atlas.
    vec3 soft=texture2D(map,vMapUv,2.).rgb*diffuse;
    vec3 relief=clamp(src-soft,vec3(-.055),vec3(.32));
    coat=max(.24*coat,coat+relief*.81);
  #endif
  diffuseColor.rgb=mix(src,coat,amount*(.94+.054*darkHardware));
  rough+=.16*noise+.2*grain+.11*(cloud-.5)+.22*(roughnessFactor-.5);
  roughnessFactor=mix(roughnessFactor,mix(clamp(rough,.2,.86),.32,abrasion),amount);
  metalnessFactor=mix(metalnessFactor,mix(.91*metal+.09*metalnessFactor,.93,abrasion),amount);

  // Surface gradient adds micrometre-scale texture after the artist's normal map.
  vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
  vec3 s=cross(dy,normal),t=cross(normal,dx);
  float determinant=dot(dx,s);
  vec3 slope=s*dFdx(topography)+t*dFdy(topography);
  vec3 perturb=sign(determinant)*slope*.000065/max(abs(determinant),1e-11);
  normal=normalize(normal-amount*perturb/max(1.,length(perturb)*5.));
}
`;function Wa(e,t){let n=e.onBeforeCompile,r={finishTile:{value:Va()},finishId:{value:0},finishLight:{value:new z},finishDark:{value:new z},finishPbr:{value:new H}};return e.customProgramCacheKey=()=>`bp-finish-v2-`+t,e.onBeforeCompile=function(e,...i){n.call(this,e,...i),Object.assign(e.uniforms,r);let a=[`STOCK`,`LONG`,`SIDEARM`,`BLADE`,`RECEIVER`,`ENGRAVED`,`MACHINED`][t],o=t===4?`varying vec3 creaseDistance;
`:``;e.vertexShader=o+(t===4?`attribute vec3 edgeDistance;
`:``)+(t?`attribute vec4 coatSpace;
`:``)+`varying vec4 finishPoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+(t?`finishPoint=coatSpace;`:`finishPoint=vec4(position,1.);`)+(t===4?`creaseDistance=edgeDistance;`:``)),e.fragmentShader=`#define BP_`+a+`
`+o+Ha+e.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+Ua)},e=>{let t=Pt[e]||Pt[0];r.finishId.value=Pt[e]?e:0,r.finishLight.value.set(t[2]),r.finishDark.value.set(t[3]),r.finishPbr.value.set(t[4],t[5])}}function Ga(e,t,n=0,r=0){if(e.coat!==n||e.role!==r){if(e.coat=n,e.role=r,t.coats??=[t.gun],t.sleeves??=[t.fabric],!t.coats[n]){let e=t.gun.clone();Wa(e,0)(n),t.coats[n]=e}if(!t.sleeves[r]){let e=t.fabric.clone();e.color.set([0xffffff,9233919,0xffb881,0xb5da91][r]),t.sleeves[r]=e}e.root.traverse(i=>{i.parent!==e.support&&t.coats.includes(i.material)&&i.material&&(i.material=t.coats[n]),t.sleeves.includes(i.material)&&i.material&&(i.material=t.sleeves[r])})}}function Ka(e,t=0){if(e?.finishType&&e.style!==t){if(!e.tones){e.tones=[];let t=new Set;e.scene.traverse(n=>{n.isMesh&&n.geometry.hasAttribute(`coatSpace`)&&!t.has(n.material)&&(t.add(n.material),e.tones.push(Wa(n.material,e.finishType)))})}e.style=t;for(let n of e.tones)n(t)}}var qa=14,Ja=768,Ya=6,Xa=new V,Za=new V,Qa=new V,$a=new V,eo=28/Ja;function to(e,t,n){Xa.copy(t.position).sub(t.target.position).normalize(),Qa.crossVectors(e.up,Xa).normalize(),$a.crossVectors(Xa,Qa);let r=e=>Math.round(e.dot(n)/eo)*eo;Za.copy(Qa).multiplyScalar(r(Qa)).addScaledVector($a,r($a)).addScaledVector(Xa,n.dot(Xa)),e.position.copy(Za).addScaledVector(Xa,24),e.lookAt(Za),e.updateMatrixWorld()}var no=`
  #ifdef USE_SHADOWMAP
    uniform highp sampler2DShadow castDepth;
    uniform float castStrength;
    varying vec3 castCoord;
    float bodyShade(){
      if(castStrength<.001)return 0.;
      vec3 t=castCoord;
      float limit=max(abs(t.x-.5),abs(t.y-.5));
      if(limit>.499||t.z<=.0||t.z>=1.)return 0.;
      t.z-=.00023;
      const vec2 offset=vec2(.63,.27)/${Ja.toFixed(1)};
      float a=texture(castDepth,t+vec3(offset,0.));
      a+=texture(castDepth,t-vec3(offset,0.));
      a+=texture(castDepth,t+vec3(offset.y,-offset.x,0.));
      a+=texture(castDepth,t+vec3(-offset.y,offset.x,0.));
      return (1.-.25*a)*castStrength*(1.-smoothstep(.387,.489,limit));
    }
  #endif
`,ro=J.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight );
   #if defined(USE_SHADOWMAP) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
     if (receiveShadow) directLight.color *= 1.-.96*bodyShade();
   #endif`);function io(e,t){let n=new ge;n.name=`Moving silhouettes`,t.add(n);let r=new re(-14,qa,qa,-14,.1,48);r.layers.set(Ya);let i=new N(Ja,Ja,Ae);i.compareFunction=515,i.minFilter=i.magFilter=Qe;let a=new Ee(Ja,Ja,{depthTexture:i,generateMipmaps:!1}),o=new lt({side:2,colorWrite:!1}),s={value:0},c={value:new ft},l={value:i},u=new WeakMap,d=!1;function f(){if(d)return;let t=e.getRenderTarget();e.setRenderTarget(a),e.clear(),e.setRenderTarget(t),d=!0}function p(e,t){if(s.value=0,t){f();for(let t of[`road`,`wall`,`steel`,`sand`,`loam`,`stripe`,`ink`,`windrow`,`backlot`]){let n=e[t];if(!n||u.get(n)===n.onBeforeCompile)continue;let r=n.onBeforeCompile,i=n.customProgramCacheKey();n.customProgramCacheKey=()=>i+`|moving-figures`,n.onBeforeCompile=function(e,t){r.call(this,e,t),Object.assign(e.uniforms,{castMatrix:c,castStrength:s,castDepth:l}),e.vertexShader=`uniform mat4 castMatrix; varying vec3 castCoord;
`+e.vertexShader.replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
           castCoord=(castMatrix*modelMatrix*vec4(transformed,1.)).xyz*.5+.5;`),e.fragmentShader=no+e.fragmentShader.replace(`#include <lights_fragment_begin>`,ro)},u.set(n,n.onBeforeCompile),n.needsUpdate=!0}}}let m=0;function h(t,i,l,u){if(s.value=0,m=0,!u||l.survey||!n.children.length)return;f();let d=i.sun;to(r,d,t),c.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let p=!1;for(let e of n.children){if(!e.visible)continue;let n=e.position.distanceToSquared(t)<361;e.traverseVisible(e=>{e.isMesh&&e.material.isMeshStandardMaterial&&!e.material.transparent&&(n?(e.layers.enable(Ya),p=!0):e.layers.disable(Ya))})}if(!p)return;let h=e.getRenderTarget();try{n.overrideMaterial=o,e.setRenderTarget(a),e.clear(!1,!0,!1),e.render(n,r),m=e.info.render.calls}finally{e.setRenderTarget(h),n.overrideMaterial=null}s.value=Math.min(1,.45+d.intensity*.155)}return{rig:n,prepare:p,draw:h,stats:()=>({drawn:m,strength:s.value})}}function ao(e,t,n){let r=1/St(t,2.6,95);return!e||n<=0||n>.2?r:e+(r-e)*(1-Math.exp(-n*7.2))}var oo={0:[10.9,10.5,3.3,.384,-.316,43,2.24],1:[-9.85,8.2,3.62,-.445,-.249,41,-1.6],2:[8.65,9.7,4.18,.294,-.254,44,1.63],3:[-9.32,3.09,2.94,-.252,-.162,36,-1.37],4:[-10.2,1.98,-17.4,-.18,-.09,43,1.1],5:[2.94,2.47,2.4,.205,-.15,40,.71],6:[-4.65,3.28,2.63,-.318,-.169,44,-.85],7:[-6.67,5.9,3.33,-.298,-.14,46,-1.43],8:[9.25,8.24,3.6,.35,-.248,39,1.76]};function so(e,t,n){let[r,i,a,o,s,c,l]=oo[e],u=kt(t),d=4*u*(1-u),f=e===4?.76:e===5||e===6?.18:.54,p=u+d*.103;return{x:n.x+r*u+l*d,y:n.y+i*u+f*d,z:n.z+a*u,yaw:n.yaw+(o-n.yaw)*p,pitch:n.pitch+(s-n.pitch)*u-.037*d,roll:n.roll*(1-u)-Math.sign(l)*.014*d,fov:n.fov+(c-n.fov)*kt(t*1.32)}}var co=`
  varying vec2 st;
  uniform sampler2D negative, distances;
  uniform vec2 pixel;
  uniform vec2 rangeZ;
  uniform mat4 reprojection;
  uniform float shutter, focus, aperture, maxRadius, action, seed, exposure;
  float inverseZ(float d){return mix(rangeZ.x,rangeZ.y,d);}
  float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
  float noise(vec2 v){return fract(52.982*fract(dot(v,vec2(.06711,.005837))));}
  vec3 sampleFilm(vec2 uv){return clamp(texture2D(negative,uv).rgb,0.,24.);}
  // Opposed depth samples cancel on a sloping plane, including at long range.
  // Only darken nearby seams. Exclude the silhouette against the sky.
  float recess(vec2 v,float centre) {
    float a=inverseZ(texture2D(distances,st-v).x)/centre-1.;
    float b=inverseZ(texture2D(distances,st+v).x)/centre-1.;
    return smoothstep(.002,.03,a+b)*(1.-smoothstep(.045,.23,max(abs(a),abs(b))));
  }
  void main(){
    vec2 uv=st*2.-1.;
    vec2 pos=uv*vec2(pixel.y/pixel.x,1.);
    float edge=smoothstep(.24,1.18,length(pos));
    float d=texture2D(distances,st).x, iz=inverseZ(d);
    float guard=mix(1.,edge,action);
    float coc=min(maxRadius,aperture*max(0.,abs(iz-focus)-.009))*guard;
    vec4 past=reprojection*vec4(uv,d*2.-1.,1.);
    vec2 travel=(uv-past.xy/max(.01,past.w))*.5/pixel;
    travel*=shutter*guard/max(1.,length(travel)*shutter/(1.+(1.-action)*4.));
    vec3 src=sampleFilm(st);
    vec3 colour=src;
    float h=1./pixel.y;
    float grain=noise(gl_FragCoord.xy);
    float blur=coc+length(travel);
    if(blur>.52){
      // A distributed disk, with highlights accumulated in linear light.
      // Reject foreground samples behind an in-focus edge.
      vec2 dir=vec2(cos(6.283*grain),sin(6.283*grain));
      float weight=1.;
      for(int i=0;i<10;i++){
        float u=(float(i)+.5)*.1;
        dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
        vec2 q=st+pixel*(dir*sqrt(u)*coc+travel*(u-.5));
        float z=inverseZ(texture2D(distances,q).x);
        float accept=1.-smoothstep(.045,.28,abs(z-iz)/max(.013,iz));
        colour+=sampleFilm(q)*accept;
        weight+=accept;
      }
      colour=mix(src,colour/weight,smoothstep(.52,1.32,blur));
    }
    vec2 delta=pixel*clamp(h*.004,1.8,6.);
    float ao=recess(vec2(delta.x,0.),iz)+recess(vec2(0.,delta.y),iz);
    // Preserve fine edges of cladding and smooth single-pixel stair stepping.
    vec2 a=pixel*vec2(.61,.61),b=vec2(a.x,-a.y);
    vec3 c0=sampleFilm(st-a),c1=sampleFilm(st+a),c2=sampleFilm(st-b),c3=sampleFilm(st+b);
    float contrast=abs(luma(c0-c1))+abs(luma(c2-c3));
    float aa=smoothstep(.032,.26,contrast)*.345*(1.-smoothstep(.62,1.24,blur));
    colour=mix(colour,(c0+c1+c2+c3)*.25,aa);
    colour*=1.-ao*.108;
    // Small, warm scatter around practical lights. Avoid lifting neutral fog.
    vec2 j=delta*vec2(1.14,.72);
    vec3 bleed=sampleFilm(st-j)+sampleFilm(st+j)+sampleFilm(st+vec2(j.x,-j.y))+sampleFilm(st+vec2(-j.x,j.y));
    colour+=min(vec3(1.85),max(vec3(0.),bleed*.25-.59))*vec3(.081,.061,.039);
    float falloff=dot(uv,uv);
    colour*=exposure/(1.+.097*falloff+.032*falloff*falloff);
    gl_FragColor=vec4(colour,1.);
    #include <tonemapping_fragment>
    vec3 printRGB=gl_FragColor.rgb;
    float value=luma(printRGB);
    // A muted toe, warm shoulder and a very fine monochrome grain.
    printRGB=mix(vec3(value),printRGB,.943);
    printRGB+=vec3(.0027,.0048,.0074)*(1.-smoothstep(.0,.23,value));
    printRGB*=mix(vec3(.977,1.004,1.019),vec3(1.024,1.006,.977),smoothstep(.03,.77,value));
    gl_FragColor.rgb=printRGB;
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(noise(gl_FragCoord.xy+seed)-.5)*.013;
  }`;function lo(e,t,n){let r=e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`),i=new N(1,1,Ae),a=new Ee(1,1,{type:me,depthTexture:i}),o=new ge,s=new re(-1,1,1,-1,0,1),c=new ft,l=new ft,u=new ft,d=new V,f=new H,p={negative:{value:a.texture},distances:{value:i},pixel:{value:new H},rangeZ:{value:new H(1/t.near,1/t.far)},reprojection:{value:c},shutter:{value:0},focus:{value:0},aperture:{value:0},maxRadius:{value:0},action:{value:0},seed:{value:0},exposure:{value:1}},m=new S({uniforms:p,fragmentShader:co,vertexShader:`varying vec2 st;void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }`,depthWrite:!1,depthTest:!1,blending:0}),h=new De(new O(2,2),m);h.frustumCulled=!1,o.add(h);let g=-1,_,v=!1,y=0;function b(){v=!1,g=-1,y=0}let x=new WeakSet,C=new Map;function w(e){e?.material&&!x.has(e.material)&&C.set(e.material,e)}function T(n){if(C.size){for(let[r,i]of C){x.add(r);for(let t of new Set([r.map,r.normalMap,r.metalnessMap,r.roughnessMap]))t&&e.initTexture(t);e.compileAsync(i,t,n).catch(()=>x.delete(r))}C.clear()}}function E(i,m){if(!r||n.detail===0||n.cinema===0){a.width>1&&a.setSize(1,1),b(),T(i),e.clear(),e.render(i,t);return}e.getDrawingBufferSize(f),(f.x!==a.width||f.y!==a.height)&&(a.setSize(f.x,f.y),p.pixel.value.set(1/f.x,1/f.y),b());let h=m.entry||0,x=!!m.survey,S=x?m.time:m.elapsed+(m.shotTime||0),C=S-g,w=v&&C>0&&C<.105&&m.shot===_,E=!m.reducedMotion,D=x?1:kt(h*3.2),O=x?0:m.player.ads,k=Math.min(1.63,f.y/870),A=t.position;t.getWorldDirection(d).multiplyScalar(110);let j=m.yard.trace(A.x,A.y,A.z,d.x,d.y,d.z),ee=j?110*j.t:85;y=ao(w?y:0,ee,C);let te=E?x&&m.moving?1-kt(m.drift/1.14):kt((h-.66)/.34):0;p.focus.value=y+(.17-y)*te*.68,p.aperture.value=(5.9+6.2*O+D*26)*k,p.maxRadius.value=(1.28+O*.83+3.81*D)*k,p.action.value=1-D,p.exposure.value=1.115,p.seed.value=E?Math.floor(S*24)%47:0,l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),w&&E?(c.multiplyMatrices(u,t.matrixWorld).multiply(t.projectionMatrixInverse),p.shutter.value=Math.min(1,.01667/C)*(.16+.28*D)*(1-O)):(c.identity(),p.shutter.value=0),u.copy(l),v=!0,_=m.shot,g=S,e.setRenderTarget(a);try{T(i),e.clear(),e.render(i,t)}finally{e.setRenderTarget(null)}e.clear(),e.render(o,s)}return{reset:b,draw:E,warm:w}}var uo=.026,fo=Array.from({length:8},(e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function po(){let e=new Map,t=e=>Math.floor(e/2),n=new V,r=new V,i=new V,a=new V,o=new Re,s=new V,c=new V,l=null,u=new V,d=new V,f=new V(0,1,0),p=new V(1,0,0);function m(n,r,i){if([`ink`,`shade`,`aura`,`stripe`,`light`,`tread`,`water`,`glass`,`understory`,`scrub`,`conifer`,`fronds`].includes(n))return;let a=r.attributes.position.array,o=0;for(let r of i){let i=o+r.attributes.position.array.length,s=1/0,c=-1/0,l=1/0,u=-1/0,d=1/0,f=-1/0;for(let e=o;e<i;e+=3)s=Math.min(s,a[e]),c=Math.max(c,a[e]),l=Math.min(l,a[e+1]),u=Math.max(u,a[e+1]),d=Math.min(d,a[e+2]),f=Math.max(f,a[e+2]);if(l<=16&&u>=-.15&&s<47&&c>-47&&d<51&&f>-73&&(c-s>=.02||u-l>=.02)){let r={id:n,xyz:a,start:o,end:i,x0:s,x1:c,y0:l,y1:u,z0:d,z1:f};for(let n=t(Math.max(s-.14,-47));n<=t(Math.min(c+.14,47));n++)for(let i=t(Math.max(d-.14,-73));i<=t(Math.min(f+.14,51));i++){let t=n*256+i;e.has(t)||e.set(t,[]),e.get(t).push(r)}}o=i}}function h(e,t,u,d,f,p){o.origin.set(t,u,d).addScaledVector(f,p),o.direction.copy(f).negate();let m=p*p*4,h=!1;for(let f of e){if(p<.01&&f!==l||t<f.x0-p||t>f.x1+p||u<f.y0-p||u>f.y1+p||d<f.z0-p||d>f.z1+p)continue;let{xyz:e,end:g}=f;for(let t=f.start;t<g;t+=9){if(n.fromArray(e,t),r.fromArray(e,t+3),i.fromArray(e,t+6),!o.intersectTriangle(n,r,i,!0,a))continue;let u=a.distanceToSquared(o.origin);if(!(u>=m)){if(p<.01)return!0;h=!0,l=f,m=u,c.copy(a),s.crossVectors(r.sub(n),i.sub(n)).normalize()}}}return h}function g(n,r=!1){let{x:i,y:a,z:o,nx:m,ny:g,nz:_}=n,v=e.get(t(i)*256+t(o));if(!v||!Number.isFinite(m+g+_)||a<-.1)return null;let y=u.set(m,g,_);if(Math.abs(y.lengthSq()-1)>.01||!h(v,i,a,o,y,.115))return null;u.crossVectors(s,Math.abs(s.y)>.9?p:f).normalize().multiplyScalar(uo*1.1),d.crossVectors(s,u);for(let[e,t]of fo)if(!h(v,c.x+e*u.x+t*d.x,c.y+e*u.y+t*d.y,c.z+e*u.z+t*d.z,s,.0016))return r?{point:c,normal:s,material:l.id,edge:!0}:null;return{point:c,normal:s,material:l.id}}return{record:m,locate:g}}function mo(){return qt(512,256,e=>{let t=9451,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296;function r(t,r,i,a=29){e.beginPath();for(let i=0;i<a;i++){let o=2*Math.PI*i/a,s=t*(1+r*(n()-.5));e.lineTo(Math.cos(o)*s,Math.sin(o)*s)}e.closePath(),e.fillStyle=i,e.fill()}for(let t=0;t<2;t++)for(let i=0;i<4;i++){e.save(),e.translate(64+i*128,64+t*128),e.beginPath(),e.arc(0,0,61,0,Math.PI*2),e.clip();let a=i===0,o=i===1,s=i===3,c=[`#efc693`,`#d9dbd6`,`#c4bca9`,`#daedff`][i],l=[`#482615`,`#323335`,`#5f574e`,`#788f9f`][i],u=e.createRadialGradient(0,0,4,0,0,58);u.addColorStop(0,`#17100cdd`),u.addColorStop(.53,`#1c140f75`),u.addColorStop(1,`#160f0600`),e.fillStyle=u,e.fillRect(-64,-64,128,128);for(let t=0;t<34;t++){e.save(),e.rotate(a?t%2*Math.PI+(n()-.5)*.69:n()*Math.PI*2);let r=18+n()*40;e.fillStyle=t%3?c:l,e.globalAlpha=n()*.67+.28,e.beginPath();let i=n()*25-12;e.moveTo(6,i),e.lineTo(r,i+n()*6-3),e.lineTo(11,i+n()*(a?6:2.7)),e.fill(),e.restore()}a&&e.scale(1.38,.9),r(o?25:33,o?.26:.64,l),e.translate(0,2.5),r(o?23:28,o?.2:.52,c),r(o?19:23,.32,l),e.translate(0,-4),r(16,.29,s?`#586c80`:`#15120f`),r(12,.13,s?`#394e65`:`#06070a`),e.restore()}})}function ho(e,t,n){return e===`timber`||e===`pineBark`||e===`palmBark`||e===`backlot`&&(n===`logs`||n===`pallet`)?0:e===`steel`||e===`iron`||n===`drums`?1:t&&e===`road`?3:2}function go(e,n=mo()){let r=new B,i=(e,n)=>{let i=new tt(new Float32Array(288*n),n);return i.setUsage(t),r.setAttribute(e,i),i},a=i(`position`,3),o=i(`uv`,2),s=i(`normal`,3),c=[];for(let e=0;e<288;e+=4)c.push(e,e+1,e+2,e,e+2,e+3);r.setIndex(c);let l=new De(r,new _({map:n,transparent:!0,depthWrite:!1,roughness:.88,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));l.frustumCulled=!1,l.receiveShadow=!0,e.add(l);let u=Jt(),d=Jt(),f=Jt(0,1,0),p=Jt(0,0,-1),m=[[-1,-1],[1,-1],[1,1],[-1,1]],h=0;function g(){h=0,l.visible=!1,r.setDrawRange(0,0)}g();function v(e,t){let{point:n,normal:i}=e,c=h%72*4,g=Math.sin(91*n.x+13*n.y+72*n.z)*(t===0?.075:3.14);u.crossVectors(Math.abs(i.y)>.91?p:f,i).normalize().applyAxisAngle(i,g),d.crossVectors(i,u);let _=uo*(.93+.07*Math.sin(113*n.y+29*n.x));for(let e=0;e<4;e++){let[r,l]=m[e],f=r*_,p=l*_;a.setXYZ(c+e,n.x+i.x*55e-5+f*u.x+p*d.x,n.y+i.y*55e-5+f*u.y+p*d.y,n.z+i.z*55e-5+f*u.z+p*d.z),s.setXYZ(c+e,i.x,i.y,i.z),o.setXY(c+e,(t+.5+.49*r)/4,(h%2+.5+.49*l)/2)}a.needsUpdate=s.needsUpdate=o.needsUpdate=!0,r.setDrawRange(0,Math.min(++h,72)*6),l.visible=!0}return{mesh:l,place:v,clear:g,stats:()=>({count:r.drawRange.count/6,batches:Number(l.visible)})}}function _o(e,t,n,r){let i=e.trace(t,n+.003,r,0,-Math.max(32,n+24),0);return i?.ny===1?i.y:null}function vo(e,t,n,r,i){let a=Math.cos(i),o=Math.sin(i),s;for(let i=-1;i<4;i++){let c=i<0?0:i&1?.073:-.073,l=i<0?0:i&2?.15:-.15,u=e.trace(t+a*c+o*l,n+.065,r-o*c+a*l,0,-.123,0);if(!u||u.ny!==1||Math.abs(u.y-n)>.045)return null;if(i<0)s=u;else if(s.b!==u.b||Math.abs(s.y-u.y)>.003)return null}return s.y}function yo(e,t){if(t.y<.001)return{y:.025,scale:1};let n=_o(e,t.x,t.y+.01,t.z);if(n===null||n<-.01||n>t.y+.012||t.y-n>1.38)return null;if(n>.02)for(let[r,i]of[[-.22,0],[.22,0],[0,-.22],[0,.22]]){let a=_o(e,t.x+r,n+.02,t.z+i);if(a===null||Math.abs(a-n)>.005)return null}return{y:n+(n>.02?.002:.025),scale:(n>.02?.25:1)/(1+Math.max(0,t.y-n)*1.65)}}function bo(e,t,n){let r=11.7,i=e.trace(t.x,t.y,t.z,n.x*r,n.y*r,n.z*r,.009),a=i?r*i.t-.012:r,o=Math.min(1.51,a-.86);return o<.08?null:{length:o,start:.86+o*.5,end:a-o*.5}}function xo(e=36){let t=Array.from({length:e},()=>({life:0})),n=0,r=0;function i(){for(let e of t)e.life=0;n=r=0}function a(r,i,a,o){if(a===12||a===13)return;let s=[1,3,6,7].includes(a),c=a===4,l=a===10||a===11,u=t[n++%e];return Object.assign(u,{x:r.x,y:r.y,z:r.z,vx:i.x,vy:i.y,vz:i.z,radius:c?.0105:l?.0066:s?.0052:.0058,length:c?.059:l?.052:s?.021:.038,turn:o*6.283185307,tilt:o*1.87,omega:24+13*o,hull:c,life:11+o*3,asleep:!1,impacts:0,floor:null}),u}function o(e,n,i=!1){for(r+=Math.min(.25,e);r>=xt-1e-9;){r-=xt;for(let e of t){if(e.life<=0||(e.life-=xt,e.asleep))continue;let t=e.vx*xt,r=e.vz*xt,a=e.vy*xt-4.905*xt*xt,o=n.trace(e.x,e.y,e.z,t,a,r,e.radius);if(e.vy-=9.81*xt,e.tilt+=e.omega*xt,e.turn+=e.omega*xt*.37,!o){e.x+=t,e.y+=a,e.z+=r,e.y<-1&&(e.life=0);continue}if(o.y<-1){e.life=0;continue}let s=e.vx*o.nx+e.vy*o.ny+e.vz*o.nz,c=i&&o.ny===1,l=c?.41:.74,u=c?.11:e.hull?.27:.36;e.x=o.x+o.nx*3e-4,e.y=o.y+o.ny*3e-4,e.z=o.z+o.nz*3e-4;let d=s*(l+u);e.vx=l*e.vx-d*o.nx,e.vy=l*e.vy-d*o.ny,e.vz=l*e.vz-d*o.nz,e.omega*=c?.21:.56,s<-.5&&e.impacts++,o.ny===1&&e.vy<.22&&Math.hypot(e.vx,e.vz)<.41&&(e.asleep=!0,e.floor=o.y-e.radius,e.vx=e.vy=e.vz=e.omega=0,e.tilt=Math.PI/2)}}}return{tick:o,eject:a,reset:i,slots:t}}function So(){let e=new Uint8ClampedArray(262144),t=8401,n=Float32Array.from({length:4096},()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296-.5),r=(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=r+64*i,o=e-r,s=t-i;return((1-o)*n[a]+o*n[a+1])*(1-s)+((1-o)*n[a+64]+o*n[a+65])*s};function i(t,n,r,i,a){e[t]=255*n,e[t+1]=255*r,e[t+2]=255*i,e[t+3]=255*a}for(let e=0;e<128;e++)for(let t=0;t<128;t++){let n=4*(t+256*e),a=(t+.5)/128,o=(e+.5)/128,s=a*2-1,c=o*2-1,l=Math.hypot(s,c),u=r(a*6,o*6)+r(a*12,o*12)*.6+r(a*24,o*24)*.33+r(a*53,o*53)*.19,d=Math.max(0,1-l);i(n,1,1,1,d**3);let f=.16+.44*Math.sin(3.14159*a),p=Math.abs(c+u*.23*Math.sqrt(a)),m=Math.max(0,1-p/f),h=Math.max(0,m*(1-a*.8)+u*(.18+.65*a));i(n+512,1,.17+.75*h,.022+.53*h**3,Math.min(1,h**1.48*1.88)*(1-a*a)*Math.min(1,a*22));let g=Math.max(0,.59+u+r(a*3+18,o*4+4)*.54),_=Math.max(0,1-l*l+.45*u)*Math.min(1,d*5);i(n+131072,1,1,1,_*g*.86),i(n+131584,1,1,1,Math.max(0,1-c*c)**4*Math.sin(a*Math.PI)**.6*(.38+.62*a))}let a=new de(new Uint8Array(e.buffer),256,256);return a.magFilter=Qe,a.minFilter=ke,a.generateMipmaps=!0,a.needsUpdate=!0,a}var Co=`
  attribute vec4 tint;
  varying vec4 paint;
  varying vec2 coords;
  varying vec3 sight;
  void main(){
    paint=tint;
    coords=uv;
    sight=(viewMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*vec4(sight,1.);
  }`,wo=`
  uniform sampler2D sheet;
  uniform bool firstPerson;
  varying vec4 paint;
  varying vec2 coords;
  varying vec3 sight;
  void main(){
    vec4 texel=texture2D(sheet,coords);
    float amount=texel.a*abs(paint.a);
    if(firstPerson)amount*=.44+.56*smoothstep(.008,.064,length(sight.xy)/max(.01,-sight.z));
    // Positive energy adds light. Negative weight covers the backdrop with smoke.
    gl_FragColor=vec4(paint.rgb*texel.rgb,paint.a<0.?amount:0.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb*=amount;
  }`;function To(e,n,r,i=!1){let a=new B;function o(e,n){let i=new tt(new Float32Array(r*4*n),n);return a.setAttribute(e,i),i.setUsage(t),i}let s=o(`position`,3),c=o(`tint`,4),l=o(`uv`,2),u=[];for(let e=0;e<r*4;e+=4)u.push(e,e+1,e+2,e,e+2,e+3);a.setIndex(u);let d=new S({uniforms:{sheet:{value:n},firstPerson:{value:i}},vertexShader:Co,fragmentShader:wo,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205});d.forceSinglePass=!0;let f=new De(a,d);f.name=`Discharge and debris`,f.frustumCulled=!1,f.renderOrder=2,e.add(f);let p=new V,m=new V,h=new V,g=new V,_=new V,v=new V,y=0,b=!0;function x(e){y=0,p.set(1,0,0).applyQuaternion(e.quaternion),m.set(0,1,0).applyQuaternion(e.quaternion),h.set(0,0,1).applyQuaternion(e.quaternion)}function C(e,t,n,i){if(y>=r||Math.abs(i)<.002)return;let a=t%2*.5+.25,o=t>=2?.75:.25;for(let t=0;t<4;t++){let r=y*4+t,u=t===0||t===3?-1:1,d=t<2?-1:1;s.setXYZ(r,e.x+u*g.x+d*_.x,e.y+u*g.y+d*_.y,e.z+u*g.z+d*_.z),l.setXY(r,a+u*.243,o+d*.243),c.setXYZW(r,n[0],n[1],n[2],i)}y++}function w(e,t,n,r,i,a){let o=Math.cos(r)*n*.5,s=Math.sin(r)*n*.5;g.copy(p).multiplyScalar(o).addScaledVector(m,s),_.copy(m).multiplyScalar(o).addScaledVector(p,-s),C(e,t,i,a)}function T(e,t,n,r,i,a){g.copy(t).multiplyScalar(.5),_.crossVectors(h,g),_.lengthSq()<1e-10||(_.setLength(.5*r),C(v.copy(e).add(g),n,i,a))}function E(){if(f.visible=b||y>0,a.setDrawRange(0,6*(y||Number(b))),b=!1,y)for(let e of[s,l,c])e.clearUpdateRanges(),e.addUpdateRange(0,y*4*e.itemSize),e.needsUpdate=!0}return{begin:x,puff:w,beam:T,end:E,count:()=>y}}var Eo={scar:`Base_076`,p9:`Barrel_920`,sp:`Base_77`,p43:`Barrel_052`};function Do(e,t){let n=Eo[t]&&e.root.getObjectByName(Eo[t]);if(!n)return;e.root.updateMatrixWorld(!0);let r=n;for(;r.parent!==e.root;)r=r.parent;let i=new ee;i.matrix.copy(n.matrixWorld).invert().multiply(new ft().makeRotationFromQuaternion(r.quaternion)).multiply(e.muzzle.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale),n.add(i),e.muzzle=i}var Oo=[[.31,.15,1],[.21,.1,.77],[.395,.17,1.11],[.16,.082,.74],[.37,.189,1.09],[.155,.068,.55],[.207,.105,.88],[.17,.084,.65],[.34,.159,1.05],[.255,.13,.9],[.47,.21,1.22],[.42,.19,1.16],[.38,.22,.86]];function ko(e){let t=Math.min(1,Math.max(0,e-.005)/.04);return(1-t)**2*(1+t)}var Ao=()=>new V,jo=[3.7,1.74,.54],Mo=[1.54,.37,.064],No=[1.81,.48,.117],Po=[3.92,1.52,.21],Fo=[.422,.465,.49],Io=[.74,.49,.27],Lo=[[.4,.253,.132],[.24,.235,.21],[.48,.41,.32],[.72,.8,.89]],Ro=e=>{let t=Math.sin(e*128.38)*2385.85;return t-Math.floor(t)};function zo(e,t,n,r=!1){let i=Math.tan(t.fov*Math.PI/360)/Math.tan(n.fov*Math.PI/360);return e.x*=i,e.y*=i,r?e.normalize().applyQuaternion(t.quaternion):e.applyMatrix4(t.matrixWorld)}function Bo(e){return Array.from({length:e},()=>({age:1,origin:Ao(),forward:Ao(),path:Ao()}))}function Vo(e,t,n,r,i=So()){let a=To(e,i,288),o=To(t,i,24,!0),s=Bo(40),c=Bo(32),l=Ao(),u=Ao(),d=Ao(),f=Ao(),p=Ao(),m=Ao(),h=Ao(),g=Ao(),_=0,v=0,y=0,b=0,x,S,C=()=>{for(let e of s)e.age=1,e.actor=e.socket=null;for(let e of c)e.age=1;_=v=0,n.intensity=r.intensity=0,x=S=void 0};function w(e,t,n){if(!Oo[e.id])return;let r=s[_++%s.length];r.actor=e.actor,r.local=t,r.socket=n,r.id=e.id,r.age=-1,r.seed=Ro(_+e.actor.id*117),r.path.copy(e.d),r.tracer=null}function T(e,t,n){let r=c[v++%c.length];r.age=-1,r.type=S=n,r.seed=Ro(v),r.origin.copy(t?.point||e),t?r.forward.copy(t.normal):r.forward.set(e.nx,e.ny,e.nz).normalize(),r.origin.addScaledVector(r.forward,.003)}function E(e,t,n,r,i){let[a,o]=Oo[t.id],s=(.81+.33*t.seed)*(.55+.45*n)*(1-.51*i),c=o*s,h=t.seed*6.283+t.age*9;m.copy(l).addScaledVector(u,a*.092),e.puff(m,0,c*3.39,0,Mo,.41*n),e.puff(m,0,c*1.14,0,jo,1.32*n),e.beam(l,p.copy(u).multiplyScalar(a*s),1,c*1.34,jo,1.39*n);let g=r?6:3;for(let r=0;r<g;r++){let i=Ro(r+t.seed),o=h+r*2.4,m=a*s*(.08+.62*Ro(r+2*t.seed)),g=c*(.44+.82*i);p.copy(u).multiplyScalar(m).addScaledVector(f,g*Math.cos(o)).addScaledVector(d,g*Math.sin(o)),e.beam(l,p,1,c*(.31+.52*i),No,n*(1.19-.49*i))}}function D(e,t,r,i,s,c){let _=e.local,v=Math.max(0,e.age),x=e.actor,S=_?s?.muzzle:e.socket,[C,w,T]=Oo[e.id],D=S&&x.hp>0&&!x.swapping&&!x.reloading&&x.kit[x.slot].id===e.id;if(e.age<0&&!D){e.age=1;return}let O=_?x.ads:0,k=ko(v)*T*(1-.74*O)*(t.reducedMotion?.55:1);if((k>0||e.age<0)&&D){S.updateWorldMatrix(!0,!1);let p=S.matrixWorld;if(l.setFromMatrixPosition(p),u.set(0,0,-1).transformDirection(p),f.set(1,0,0).transformDirection(p),d.set(0,1,0).transformDirection(p),_&&!s.label&&(e.id===6&&l.addScaledVector(u,.036),e.id===12&&l.addScaledVector(u,-.05)),e.age<0){e.origin.copy(l),e.forward.copy(u),_&&(zo(e.origin,r,i),zo(e.forward,r,i,!0));let n=Ft(x);h.subVectors(e.origin,n);let a=t.yard.trace(n.x,n.y,n.z,h.x,h.y,h.z);if(a){if(!_){e.age=1;return}e.origin.copy(n).addScaledVector(h,Math.max(0,a.t-.08))}let o=r.position;h.subVectors(e.origin,o),e.light=_||!t.yard.trace(o.x,o.y,o.z,h.x,h.y,h.z),e.visibility=_?1:Math.exp(-((t.weather?.density||0)**2)*h.lengthSq()),!_&&x.shots%3==1&&e.id!==12&&(e.path.multiplyScalar(11.7).add(n).sub(e.origin).normalize(),e.tracer=bo(t.yard,e.origin,e.path)),e.age=0}if(k>0){E(_?o:a,e,k*(_?.88:e.visibility),c,O),_&&(n.position.copy(l).addScaledVector(d,.054).addScaledVector(u,.041),n.intensity=.107*k);let t=k*(_?1.25:2.65),i=t/(1+e.origin.distanceToSquared(r.position)*.22);e.light&&i>y&&(y=i,b=t,g.copy(e.origin))}}let A=e.tracer;if(A){let t=v*123;t+A.length<=A.end+A.length*.5&&(m.copy(e.origin).addScaledVector(e.path,t),a.beam(m,p.copy(e.path).multiplyScalar(A.length*.46),3,.009,Po,.69*e.visibility))}let j=e.id===12?.55:.327;if(v>j)return;let ee=(1-v/j)**2*(1-.86*O)*Math.min(1,v*43+.23)*e.visibility,te=(e.id===12?.47:.174*T)*(t.weather?.id===`rain`?.72:1),M=1-Math.exp(-13*v);for(let t=0;t<(c?3:1);t++){let n=Ro(e.seed+t*71);m.copy(e.origin).addScaledVector(e.forward,C*(.058+.37*t+M*(.68+n))),m.y+=v*(.21+n*.46),m.x+=v*(n-.41)*.51,m.z+=v*(.43-n)*.36;let r=(w+v*.99)*(.88+.31*t+M);a.puff(m,2,r,n*6.28+v*(n-.5)*7,v<.026?Io:Fo,-ee*te)}}function O(e,t){let n=e.age,r=e.forward,i=e.type===1,o=1-n/.284,s=1-Math.exp(-18*n);if(m.copy(e.origin).addScaledVector(r,.018+.14*s),m.y+=n*.29,a.puff(m,2,.12+n*1.42,e.seed*6.28+n*2,Lo[e.type],-o*o*(i?.32:.82)),i&&a.puff(m,0,.34,0,Po,.94*ko(n)),!(n>.163))for(let o=0;o<(t?6:3);o++){let t=Ro(e.seed+o),s=Ro(e.seed+o+43);p.set(t-.5,s-.5,Ro(o*35+e.seed)-.5),p.addScaledVector(r,.15+s*.36-p.dot(r)).multiplyScalar(i?7:3),m.copy(e.origin).addScaledVector(p,n),m.y=Math.max(.004,m.y-4.905*n*n),p.y-=9.81*n;let c=Math.max(0,1-n/(.083+.08*t));a.beam(m,p.multiplyScalar(i?.023:.005),3,i?.008:.013,i?Po:Lo[e.type],c*(i?1.28:-1))}}function k(e,t,i,l,u,d){x!==void 0&&x!==t.recovery?.leg&&C(),x=t.recovery?.leg,y=n.intensity=0,a.begin(i),o.begin(l);for(let n of s)n.age>=.55||(n.age>=0&&(n.age+=e),D(n,t,i,l,u,d));for(let t of c)t.age>=.284||(t.age=t.age<0?0:t.age+e,t.age<.284&&O(t,d));y&&r.intensity<b&&(r.intensity=b,r.position.copy(g)),a.end(),o.end()}return{reset:C,shot:w,impact:T,frame:k,stats:()=>({world:a.count(),view:o.count(),lit:n.intensity,lastImpact:S,origin:s[(_+s.length-1)%s.length].origin.toArray()})}}var Z=1582384,Ho=1532024,Q=594714,Uo=0xddd2ac,Wo=0xf2a241,Go=8249845,Ko=8228249,qo=[-1,1];function Jo(e,t){let n=t*23.8;for(let r=0;r<4;r++){let i=-24+r*16;e.box(n,1.92,i,3.6,3.88,15.88,t>0?2642275:9650475,`steel`,.34),e.box(n,3.84,i,3.34,.47,15.77,Ko,`iron`,.21),e.box(n-t*1.8,2.11,i,.055,1.76,15.36,Q,`glass`);for(let r of[.35,.51,1.04,3.18])e.box(n-t*1.805,r,i,.028,.069,15.64,r>1?Wo:Uo,`steel`);for(let t of[-1,1]){e.box(n,4.12,i+t*3.86,2.48,.34,4.76,Z,`steel`,.12);for(let r=-6;r<=6;r++)e.box(n,4.3,i+t*3.86+r*.28,2.17,.04,.13,Ko)}for(let n=-3;n<=3;n++){let a=i+n*2.12;if(n===2||n===-2){e.box(t*21.94,1.63,a,.11,3.15,1.88,7504009,`iron`,.045),e.box(t*21.87,1.48,a,.04,2.96,.048,Z);for(let n of[-1,1])e.box(t*21.873,2.08,a+.47*n,.05,1.32,.62,Z,`plain`,.024),e.box(t*21.84,2.08,a+.47*n,.035,1.23,.55,2705743,`glass`),e.cyl(t*21.82,1.16,a+.36*n,.055,.086,0xfc9944,`light`,`x`),e.box(t*21.839,.25,a+.47*n,.05,.14,.73,0xcca753);e.box(t*21.87,3.39,a,.056,.19,1.6,Q),e.label(`NOT IN SERVICE`,t*21.837,3.39,a,1.37,.118,Wo,-t*q)}else{e.box(t*21.945,2.09,a,.09,1.36,1.92,Ko,`iron`,.042),e.box(t*21.886,2.09,a,.05,1.275,1.82,(r*5+n+3)%3?2570562:9334866,`glass`),e.box(t*21.85,2.62,a,.03,.048,1.62,(r+n)%3?4092027:0xc58450,`light`),e.box(t*21.84,2.08,a,.04,1.26,.044,Q);for(let n of[-1,1])e.box(t*21.85,1.73,a+.48*n,.04,.51,.51,Z,`plain`,.017)}}e.label(`LIN 04`,t*21.96,.776,i,2.61,.36,Uo,-t*q)}}function Yo(e,t,n,r,i,a,o,s=Uo,c=0){let l=c?-1:1;e.box(t,n,r,i,a,.12,Z,`iron`,.035),e.box(t,n+a*.415,r+.067*l,i*.96,.038,.015,s,`light`),e.label(o,t,n-.027,r+.072*l,i*.83,a*.58,s,c)}function Xo(e,t){let{x:n,w:r,h:i,d:a,z:o,kind:s}=t,c=i/2;if(e.plane(n,.018,o,r*2.35,a*2.84,Q,`shade`,0,!0),s===`bench`){for(let t=0;t<4;t++){let r=n-1.41+t*.94;e.box(r,.49,o,.87,.12,.73,8998969,`steel`,.055),e.box(r,.79,o-.36,.85,.45,.091,7488304,`steel`,.042,[-.12,0,0]),e.box(r,.775,o-.35,.775,.027,.15,Z),e.box(r+.423,.623,o,.039,.25,.59,Ko,`iron`,.018)}e.box(n,.382,o,r,.13,.14,Z,`iron`);for(let t of qo)e.box(n+t*1.22,.19,o,.086,.38,.68,Z,`iron`)}else if(s===`clock`){e.box(n,1.51,o,.49,3.02,.49,Z,`iron`,.056),e.box(n,.31,o,.72,.62,.72,Ko,`iron`,.04),e.cyl(n,3.68,o,.88,.44,Q,`iron`,`z`,56);for(let t of qo){e.cyl(n,3.68,o+t*.226,.782,.027,0xf7d7a1,`light`,`z`,60);for(let n=0;n<60;n++){let r=n*Math.PI/30;e.box(.7*Math.sin(r),3.68+.7*Math.cos(r),o+t*.251,n%5?.012:.045,n%5?.047:.111,.015,Q,`plain`,0,[0,0,-r])}for(let[n,r]of[[17/60,.65],[17/720,.42]]){let i=n*2*Math.PI*t;e.rod([0,3.68,o+t*.28],[Math.sin(i)*r,3.68+Math.cos(i)*r,o+t*.28],.031,Q)}e.cyl(n,3.68,o+t*.3,.06,.025,0xb94c22,`plain`,`z`),Yo(e,n,2.48,o+t*.28,1.62,.48,`00:17`,Wo,t===1?0:Math.PI)}Yo(e,0,1.48,o+.253,.68,.83,`04`,Go)}else if(s===`advert`||s===`info`){e.box(n,c,o,r,i,a,Z,`iron`,.078);for(let t of qo){let l=o+t*(a*.5+.018),u=t>0?0:Math.PI;e.box(n,c,l,r-.18,i-.35,.034,1127239),e.label(s===`advert`?`PLATFORM`:`ARRIVALS`,n,2.16,l+.023*t,r*.75,.214,Uo,u),e.label(s===`advert`?`04`:`00:17`,n,1.49,l+.023*t,r*.66,.81,Go,u),e.label(s===`advert`?`MONT VALE`:`LAST TRAIN`,n,.79,l+.023*t,r*.73,.22,Uo,u);for(let i of[.48,1.96,2.36])e.box(n,i,l+.021*t,r-.28,.019,.022,Go,`light`);e.plane(n,1.76,l+.05*t,3.9,3.8,1661817,`aura`,u)}}else if(s===`gate`)e.box(n,c,o,r,i,a,7767433,`steel`,.09),e.box(n,1,o,r+.012,.18,a+.03,Z,`glass`,.055),e.box(n,1.09,o+.43,.24,.058,.35,Q,`glass`,.022),e.box(n,1.122,o+.43,.164,.012,.18,Go,`light`),e.box(n,.9,o+.839,.15,.056,.015,6356932,`light`);else if(s===`lockers`){let t=n>0?8:6;e.box(n,c,o,r,i,a,Z,`steel`,.056);for(let i=0;i<t;i++)for(let a=0;a<3;a++){let s=n-r/2+(i+.5)*r/t,c=.455+.73*a;if(!(n>0&&i===4&&a===1)){e.box(s,c,o+.676,r/t-.035,.699,.052,6518145,`steel`,.015),e.box(s+.235,c,o+.721,.123,.213,.046,Q),e.cyl(s+.235,c,o+.758,.036,.042,Ko,`light`,`z`,12);for(let t=0;t<3;t++)e.box(s,c+.196+.036*t,o+.709,.322,.012,.018,Q)}}Yo(e,n,2.692,o+.32,3.16,.606,`LOCKERS`,Wo);for(let t of qo)e.box(n+t,2.48,o+.264,.044,.29,.04,Z)}else if(s===`punch`){e.box(n,.401,o,1.02,.802,.754,Z,`steel`,.05),e.box(n,1.067,o,r,.62,a,0xa45724,`steel`,.072),e.box(n,1.095,o+.446,1.018,.373,.039,Z,`iron`,.019),e.box(n,1.104,o+.473,.783,.139,.03,Q),e.box(n,1.058,o+.478,.55,.022,.049,Z),e.box(n,1.224,o+.48,.66,.018,.019,Wo,`light`),Yo(e,n,.536,o+.39,.86,.31,`TICKETS`,Wo);for(let t of qo)e.cyl(t*.543,.882,o+.451,.041,.044,Ko,`iron`,`z`,8)}else if(s===`column`){e.box(n,c,o,r,i,a,4340791,`steel`),e.box(n,.507,o,.68,1.014,.68,Ko,`iron`,.05);for(let t of[1.1,1.29,3.11,4.66])e.box(n,t,o,.592,.123,.592,Wo,`steel`);for(let t of qo)e.box(n+.25*t,c,o,.073,i,.74,Z,`iron`),e.rod([n,3.71,o],[n+t*2.02,5.39,o],.098,Z,`iron`),e.box(n,4.27,o+.392*t,.313,.47,.09,0xffc574,`light`),e.plane(n,4.27,o+.49*t,4.64,4.64,0xa64a10,`aura`,t>0?0:Math.PI),e.label(`04`,n,2.54,o+t*.281,.344,.463,Uo,t>0?0:Math.PI)}else if(s===`door`){e.box(n,c,o,r,i,a,Z,`iron`);for(let t of qo)e.box(n+.736*t,1.44,o+.21,1.437,2.88,.09,Ho,`steel`),e.box(n+.736*t,1.92,o+.28,1.12,1.044,.091,1259331,`glass`),e.box(n+.736*t,1.1,o+.32,1.15,.11,.12,Ko,`iron`);Yo(e,n,3.35,o+.28,2.23,.631,`EXIT`,8387523),e.box(n,2.982,o+.33,2.96,.084,.15,4784058,`light`),e.plane(n,3,o+.46,6,3,955480,`aura`)}else if(s===`bin`)e.cyl(n,c,o,.363,i,3625828,`steel`,`y`,20),e.cyl(n,i,o,.365,.103,Q,`iron`,`y`,20),e.cyl(n,i-.16,o,.366,.075,Wo,`steel`,`y`,20);else if(s===`kiosk`){e.box(n,c,o,r,i,a,Z,`steel`,.114),e.box(n,1.788,o,r+.066,1.468,a+.068,3162956,`glass`,.03);for(let t of qo)for(let r=-2;r<3;r++)e.box(n+1.976*t,1.8,o+1.47*r,.12,1.554,.071,Ko);e.box(n,2.814,o,r+.133,.047,a+.11,Wo,`light`),Yo(e,n,2.736,o+a/2+.087,3.47,.7,`TICKETS`,Uo),Yo(e,n,2.736,o-a/2-.087,3.47,.7,`TICKETS`,Uo,Math.PI)}else if(s===`facade`){let t=Math.sign(o);e.box(0,c,o,r,i,a,4543587,`wall`);for(let n=-8;n<9;n++){e.box(n*2.47,3.6,o-t*1.12,2.324,6.84,.16,1516337,`glass`);for(let r=0;r<8;r++)e.box(n*2.47,.654+r*.816,o-t*1.224,2.37,.073,.066,Ko);e.box(n*2.47,6.6,o-t*1.32,1.745,.146,.154,(n+t)%3?0xa18153:4351618,`light`)}Yo(e,0,5.01,o-t*1.45,11.758,1.39,`NORTH STATION`,Uo,t>0?Math.PI:0)}}function Zo(e,t,n){e.environment=t.sky,e.fog=new I(3691888,.021);let r=new _e(9682403,7824470,1.39),i=new W(8957662,1.62);i.position.set(-25,43,-4),i.castShadow=!0,Object.assign(i.shadow.camera,{left:-40,right:40,bottom:-40,top:40,near:.1,far:120}),i.shadow.mapSize.set(2048,2048),i.shadow.bias=-3e-4,i.shadow.normalBias=.025,i.shadow.autoUpdate=!1,i.shadow.needsUpdate=!0,e.add(r,i);let a=new Zt(t);a.box(0,-.19,0,58,.38,69,8491419,`road`);for(let e=-11;e<=11;e++)a.box(e*2,.003,0,.019,.005,64,Z,`steel`);for(let e=-16;e<=16;e++)a.box(0,.003,e*2,44,.006,.018,Z,`steel`);for(let e of qo){Jo(a,e);for(let t=-15;t<=15;t++){a.box(e*20.55,.011,t*2,.257,.012,1.99,0xd8aa51,`stripe`);for(let n=-4;n<=4;n++)a.box(e*20.55,.023,t*2+n*.211,.211,.015,.047,9594147,`steel`);a.box(e*20.98,.01,t*2,.097,.015,1.24,Uo,`stripe`),a.box(e*6.35,.009,t*2,.16,.014,1.965,Z,`iron`);for(let n=-5;n<=5;n++)a.box(e*6.35,.018,t*2+n*.172,.144,.01,.033,Ko);t%3==0&&a.plane(e*2,.012,t*2,.407,.235,0xb8ad8a,`plain`,.874*t,!0)}a.box(e*Nt.x,Nt.y,0,Nt.w,Nt.h,Nt.d,4477008,`steel`);for(let t of[3.46,6.65,10.88,13.44,14.64,18.4,21.44])a.box(e*t,5.48,0,.138,.417,64,Z,`iron`);for(let t=-5;t<=5;t++){a.box(e*12.45,5.441,t*6,18.1,.32,.211,Z,`steel`),a.box(e*16.79,5.16,t*6,5.62,.162,.54,Q,`iron`),a.box(e*16.79,5.047,t*6,5.38,.083,.44,t%3?9684445:0xf0af71,`light`),a.box(e*8.84,5.16,t*6,5.6,.162,.544,Q,`iron`),a.box(e*8.84,5.047,t*6,5.38,.083,.44,t%3?0xb9e5ee:0xffca77,`light`);for(let n of qo)a.rod([e*8.4,5.23,t*6],[e*(8.4+n*4.7),5.69,t*6],.041,Ko),a.box(e*3.44,5.24,t*6,.14,.061,5.8,0xffb661,`light`)}for(let t of[-18,15.8]){for(let n of[-1,1])a.rod([e*5.7+n,3.72,t],[e*5.7+n,5.74,t],.037,Ko);Yo(a,e*5.7,3.87,t,3.526,.875,`PLATFORM`,Uo),Yo(a,e*5.7,3.87,t-.16,3.526,.875,`04`,Go,Math.PI)}for(let t=-5;t<6;t++){let n=12+5*Math.sin(t*4.91+e)+.6*Math.abs(t);a.box(e*37,n/2,t*9,12,n,8.89,2701379,`wall`);for(let r=0;r<4;r++)for(let i=1;i<4;i++)a.box(e*30.814,n-i*2.5,t*9+r*2.018-3.028,.31,1.29,1.44,(t+2*r+i)%4?2701377:0xd79867,`light`)}}for(let e of n.blocks)e.kind!==`train`&&!Qt(a,e,5)&&Xo(a,e);a.build(e);for(let[t,n,r,i,a]of[[-.4,3.2,18.9,0xffa049,16],[0,3.53,10.5,0xffdeb6,43],[2,4.1,-.6,0xffa148,21],[-5.2,4,-14,6345471,17],[4.6,3.8,-21.74,0xff9937,20],[-8.2,3.8,-27.8,5240017,12]]){let o=new L(i,a,9,1.87);o.position.set(t,n,r),e.add(o)}a.box(0,0,0,.48,.009,.204,Uo),a.box(0,.006,.04,.48,.006,.026,0xb45125),a.label(`17 / 04`,0,.007,-.017,.31,.047,Z,0,!0);let o=a.build(e,!1);a.box(4.975,1.185,-23.31,.731,.708,.05,Q,`rubber`),a.box(4.975,1.04,-23.25,.624,.031,.147,Ko,`iron`),a.build(e,!1),a.box(.35,0,0,.717,.697,.05,0xc9602e,`steel`,.012),a.label(`17`,.299,0,.029,.352,.277,0xf4deb2),a.box(.61,0,.029,.102,.213,.041,Q),a.cyl(.61,0,.064,.036,.042,Wo,`light`,`z`,12);for(let e=0;e<3;e++)a.box(.35,.195+e*.039,.026,.313,.013,.008,Q);let s=a.build(e,!1);s.position.set(4.621,1.185,-23.181),a.box(0,0,0,.256,.172,.037,2566433,`iron`,.009),a.box(0,.008,.02,.231,.119,.013,Uo,`plain`,.005),a.box(0,.042,.028,.226,.039,.004,0xb64827),a.label(`04`,-.084,.044,.033,.037,.033,Uo);for(let e of qo)a.cyl(.055*e,-.013,.032,.031,.014,Q,`plain`,`z`,22),a.cyl(.055*e,-.013,.043,.016,.012,Ko,`iron`,`z`,10),a.cyl(.055*e,-.013,.051,.009,.006,Q,`plain`,`z`,7);let c=a.build(e,!1),l=Yt(e,new O(2,1),new lt({transparent:!0,map:t.glow,depthWrite:!1,blending:2,color:0xfd8534}),0,1.27,18.622);return{sky:r,sun:i,update(e,t){let n=e.reducedMotion?e.stage===3&&e.story.hold>.13?.63:0:e.story.hold;o.visible=e.stage===0,o.position.set(0,1.085,18.566+.22*n);let r=e.stage>=4?1:e.stage===3?Math.min(1,n*2):0;s.rotation.y=-r*1.74,c.visible=e.stage===3&&r>.21,c.position.set(4.975,1.15,-23.244+Math.max(0,n-.5)*.52),l.visible=e.stage===0||e.stage>=3,e.stage===3?l.position.set(4.98,1.2,-23.18):e.stage===4?l.position.set(-8.2,2.98,-29.45):l.position.set(0,1.22,18.63),l.material.opacity=e.reducedMotion?.6:.52+.23*Math.sin(t*2.4)}}}function Qo(e,t){let n=0xc28764,r=3678491,i=K(t,0,.133,0),a=K(i);e.put(new be(1,28,24).scale(.115,.153,.133),0,.128,-.028,n,`rubber`),e.ball(0,.119,-.149,.014,.046,.02,n,`rubber`);for(let t of qo)e.ball(t*.059,.113,-.122,.042,.048,.027,n,`rubber`),e.ball(t*.112,.132,-.02,.021,.038,.024,0xb47d5d),e.ball(t*.097,.134,-.078,.017,.064,.031,2628380,`fabric`),e.ball(t*.048,.159,-.15,.035,.0048,.006,r,`plain`,[0,-t*.24,t*.028]),e.ball(t*.078,.158,-.135,.014,.004,.005,r,`plain`,[0,-t*.5,-t*.29]),e.ball(t*.044,.137,-.15,.031,.014,.006,0xb67755,`plain`,[0,-t*.23,t*.06]),e.ball(t*.044,.12,-.151,.029,.005,.004,n,`plain`,[0,-t*.23,t*.15]);let o=new be(1,36,24),s=o.attributes.position;for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getY(e),r=s.getZ(e),i=Math.max(0,-r)**3*Math.exp(-15*t*t),a=.0046*Math.sin(25*n-1.8*Math.abs(t))*Math.max(0,-r);s.setXYZ(e,t*.129,.048+n*.075+i*.054,-.045+r*.151-.015*i+a)}o.computeVertexNormals(),e.put(o,0,0,0,2307136,`fabric`);for(let t of qo)e.rod([.107*t,.074,-.113],[.116*t,.133,-.038],.0034,Z,`fabric`),e.rod([.12*t,.026,-.073],[.116*t,.103,-.024],.0045,Z,`fabric`);e.cyl(0,.001,-.018,.157,.099,8862753,`fabric`,`y`,24,.168),e.build(t,!1);for(let t of qo){let n=t*.043;e.ball(n,0,-.154,.025,.009,.006,0xe7d6c7,`plain`,[0,-t*.26,t*.069]),e.ball(n,.008,-.157,.025,.0027,.0035,r,`plain`,[0,-t*.245,t*.051]),e.rod([n+t*.013,.007,-.156],[n+t*.031,.01,-.145],.0023,r)}e.build(i,!1);for(let t of qo){let n=t*.0445;e.ball(n,.001,-.159,.0097,.0095,.0032,5781290,`rubber`),e.ball(n,.002,-.162,.0053,.006,.0021,1183503,`rubber`),e.ball(n-.003,.005,-.164,.0017,.0015,.001,Uo,`light`)}return e.build(a,!1),{eyes:i,irises:a}}function $o(e,t,n,r=null){let i=new x,a=K(i),o=K(a,0,1.49,-.018),s=new Zt(e),c=r?3764329:t===1?4544359:6510407,l=t===1?5649956:2367518,u=r?.319:.446,d=new R(.208,.227,u,24,6),f=d.attributes.position;for(let e=0;e<f.count;e++){let t=f.getX(e),n=f.getY(e),r=f.getZ(e);f.setXYZ(e,t,n+.004*Math.cos(37*t),r*.828+.005*Math.sin(t*71+2*n))}d.computeVertexNormals(),s.put(d,0,1.096-u*.5,0,c,`fabric`);for(let e of[.02,.041])s.put(new R(.227,.228,.011,24).scale(1,1,.83),0,1.096-u+e,0,e===.02?Z:c,`fabric`);s.box(0,1.21,0,.452,.596,.324,c,`fabric`,.111),s.box(0,1.108,-.17,.034,.67,.035,Z,`fabric`,.008);for(let e=0;e<24;e++)s.box(0,.801+e*.024,-.19,.012,.009,.005,Ko,`iron`);for(let e=0;e<5;e++)s.cyl(0,.85+.115*e,-.19,.014,.021,Ko,`plain`,`z`,9);for(let e of qo)s.rod([e*.171,1.469,-.102],[e*.044,1.217,-.171],.043,Z,`fabric`),s.box(e*.146,.97,-.155,.114,.032,.037,Q,`plain`,.008,[0,0,.43*e]),s.ball(e*.22,1.381,0,.1,.118,.121,c,`fabric`),s.rod([e*.213,1.399,0],[e*.285,1.1,-.064],.082,c,`fabric`,13,.095);let p=r?K(a,.284,1.1,-.064):null,m=r?null:K(a,.245,.775,-.094);if(r){s.rod([-.281,1.1,-.064],[-.158,1.314,-.232],.068,c,`fabric`,16,.081),s.box(-.164,1.333,-.233,.084,.162,.063,Z,`rubber`,.016,[0,0,.17]),s.rod([-.192,1.394,-.217],[-.216,1.552,-.209],.006,Q),s.ball(-.145,1.302,-.265,.063,.072,.038,Z,`fabric`);for(let e=0;e<4;e++)s.box(-.14,1.264+.024*e,-.29,.101,.023,.03,1648174,`rubber`,.01,[0,0,-.05]);s.box(-.154,1.386,-.268,.042,.009,.006,Go,`light`),s.rod([-.207,1.276,-.267],[-.194,1.348,-.262],.017,Z,`fabric`),s.cyl(-.145,1.419,-.228,.012,.023,Q,`rubber`);for(let e=0;e<5;e++)s.box(-.153,1.357+e*.004,-.266,.042,.002,.006,Ko,`iron`);for(let e=0;e<3;e++)s.cyl(-.267,1.13+e*.009,-.083,.084,.004,1653568,`fabric`,`y`,16);s.box(-.22,1.211,-.161,.114,.055,.116,2306363,`fabric`,.016,[.18,.07,-.34]),s.build(a,!1),s.rod([0,0,0],[-.026,-.296,-.061],.068,c,`fabric`,16,.079),s.ball(0,.006,.001,.082,.083,.087,c,`fabric`),s.rod([-.022,-.253,-.053],[-.026,-.293,-.061],.068,Z,`fabric`,16),s.ball(-.029,-.336,-.068,.052,.086,.059,Z,`fabric`);for(let e=0;e<4;e++)s.rod([-.03,-.354,-.101+e*.022],[-.04,-.428,-.103+e*.023],.014,Q);s.build(p,!1)}else{s.rod([-.282,1.1,-.064],[.043,1.223,-.293],.067,c,`fabric`,14,.08),s.ball(.077,1.239,-.305,.078,.058,.051,Q),s.rod([.286,1.1,-.064],[.246,.813,-.145],.066,c,`fabric`,12,.084),s.ball(.24,.796,-.146,.066,.077,.068,Q),s.rod([-.057,1.188,-.225],[-.012,1.201,-.262],.074,l),s.cyl(-.03,1.22,-.308,.045,.029,0xc39c63,`iron`,`z`,22),s.cyl(-.03,1.22,-.324,.036,.008,0xefe1c2,`light`,`z`,24);for(let e=0;e<12;e++){let t=e*Math.PI/6;s.cyl(-.03-.031*Math.sin(t),1.22+.031*Math.cos(t),-.329,.0018,.003,Q,`plain`,`z`,6)}for(let e of[60,720]){let t=(n?8:17)*2*Math.PI/e,r=e===60?.029:.02;s.rod([-.03,1.22,-.332],[-.03-r*Math.sin(t),1.22+r*Math.cos(t),-.332],.0023,Q)}}for(let e of qo){s.rod([e*.113,1.369,-.164],[e*.035,1.248,-.179],.007,Ko);for(let t=0;t<4;t++)s.box(e*(.11+.016*t),.996-.007*t,-.173,.011,.005,.005,Ko);s.cyl(.14*e,1.376,-.166,.009,.014,0xb6996a,`iron`,`z`,10)}if(!r){s.build(a,!1),s.box(.266,.509,-.086,.144,.373,.52,l,`fabric`,.032);for(let e of qo)s.box(.266,.687,-.085+.111*e,.053,.164,.031,Q),s.box(.266,.514,-.085+.157*e,.153,.384,.031,Z);s.box(.266,.76,-.086,.045,.03,.239,Q);for(let e of qo)s.box(.269,.677,-.086+e*.167,.151,.041,.059,9852468,`iron`,.005),s.box(.265,.327,-.086+e*.231,.157,.062,.058,Q,`rubber`,.012),s.box(.339,.56,-.086+e*.17,.007,.105,.04,0xa78148,`iron`,.003);s.box(.266,.627,-.352,.11,.068,.027,Uo,`fabric`,.008),s.label(`17`,.266,.625,-.369,.052,.044,Q,Math.PI),s.build(m,!1).position.copy(m.position).multiplyScalar(-1)}if(r){s.ball(0,1.442,.062,.247,.132,.19,1849409,`fabric`);for(let e of qo){s.rod([e*.194,1.44,-.12],[e*.135,1.358,-.207],.018,Uo,`fabric`),s.rod([e*.2,1.4,-.099],[e*.102,1.293,-.186],.008,Wo);for(let t=0;t<4;t++)s.box(e*.111,.964+t*.067,-.156,.182,.058,.048,3234132,`fabric`,.021);let t=t=>[e*(.213+.072*t),1.399-.299*t,-.064*t];for(let[e,n,r,i]of[[.27,.097,.014,Z],[.38,.094,.15,Wo],[.48,.093,.018,Uo],[.67,.09,.023,2967881]])s.rod(t(e),t(e+r),n,i,`fabric`,24,n+.001)}s.rod([.041,1.471,-.137],[.041,1.417,-.19],.009,3555660,`fabric`),s.box(.041,1.416,-.197,.035,.036,.019,Ko,`iron`,.004),s.box(.049,1.37,-.18,.157,.121,.015,0xaa3c26,`rubber`,.006),s.box(.041,1.366,-.188,.149,.118,.039,Uo,`rubber`,.006);for(let e=0;e<15;e++)s.box(.001+e*.006,1.317,-.209,e%3==2?.004:.0018,.009,.001,Z,`rubber`);s.label(r,.041,1.362,-.209,.095,.068,Q,Math.PI),s.box(.041,1.406,-.211,.131,.013,.006,0xc64528),s.box(0,1.216,.153,.366,.437,.221,2505797,`fabric`,.038),s.box(0,1.21,.255,.299,.304,.076,1978426,`fabric`,.03),s.label(`NING`,0,1.299,.298,.204,.06,Uo),s.box(0,1.17,.301,.32,.064,.043,Wo,`fabric`,.01);for(let e of qo){s.box(.104*e,1.12,.333,.036,.135,.028,Z),s.box(.104*e,1.113,.352,.048,.032,.017,Ko,`iron`,.004),s.box(.104*e,1.113,.362,.032,.019,.007,Q,`rubber`),s.box(.18*e,1.179,.213,.062,.237,.119,1649723,`fabric`,.02),s.rod([.138*e,1.316,.289],[.126*e,1.204,.329],.005,Q);for(let t=0;t<5;t++)s.box(.104*e,1.31+t*.015,.283,.068,.004,.006,4149331,`fabric`)}}s.build(a,!1);let h=r?Qo(s,o):null;if(!r){s.ball(0,.127,-.028,.128,.17,.137,9525305),s.ball(0,.042,-.054,.137,.099,.157,Z,`fabric`),s.cyl(0,.007,-.016,.165,.124,t===1?7877928:2505545,`fabric`,`y`,20),s.ball(0,.117,-.161,.022,.034,.025,9854022);for(let e=0;e<4;e++)s.rod([-.103,.062+e*.011,-.161],[.096,.066+e*.011,-.174],.012,2503748,`fabric`,12);for(let e of qo)s.ball(.056*e,.149,-.152,.062,.042,.02,Q),s.ball(.056*e,.151,-.162,.052,.031,.023,3558232,`glass`),s.rod([e*.122,.153,-.132],[e*.128,.144,-.004],.009,Q),s.ball(.124*e,.129,-.01,.019,.037,.029,8606525);s.box(0,.16,-.184,.029,.008,.009,Q)}if(r){o.scale.set(.82,.873,.87);let e=0xab5426;for(let e of qo)s.ball(.115*e,.102,.032,.045,.131,.083,2233878,`fabric`),s.box(.142*e,.101,-.017,.021,.096,.034,Z,`plain`,.008);s.ball(0,.237,-.021,.154,.142,.164,e,`fabric`),s.cyl(0,.219,-.021,.16,.077,e,`fabric`,`y`,36);for(let e=0;e<54;e++){let t=2*Math.PI*e/54;s.cyl(.159*Math.sin(t),.217,-.021+.159*Math.cos(t),.006,.076,8929053,`plain`,`y`,6)}s.box(.025,.221,-.18,.055,.048,.015,2502444,`plain`,.003),s.label(`03`,.025,.221,-.19,.042,.03,Uo,Math.PI),s.ball(0,.124,.101,.119,.149,.088,2693401,`fabric`),s.ball(0,.119,.165,.065,.074,.065,2430999,`fabric`)}else s.ball(0,.239,-.009,.146,.116,.164,c,`fabric`),s.cyl(0,.236,-.018,.153,.078,Z,`fabric`,`y`,24,.147),s.ball(0,.203,-.127,.152,.018,.134,c,`fabric`,[-.139,0,0]);s.build(o,!1);let g=Jt(0,-1,0),_=Jt(),v=[];for(let e of qo){let t=K(i),n=K(i),r=K(i);s.rod([0,0,0],[0,-jt,0],.084,Z,`fabric`,14,.094),s.rod([.089*e,-.111,0],[.082*e,-.387,.013],.004,2504516,`fabric`),s.box(e*.077,-.238,0,.036,.148,.111,2372673,`fabric`,.014),s.box(e*.084,-.186,-.004,.035,.049,.118,1649204,`fabric`,.009),s.cyl(e*.102,-.191,-.006,.01,.007,Ko,`iron`,`x`,8),s.build(t,!1),s.rod([0,.047,0],[0,-_t,0],.07,Z,`fabric`,14,.088),s.ball(0,0,0,.084,.093,.086,Z);for(let t=0;t<3;t++)s.cyl(0,-.05-.029*t,0,.086-t*.001,.022,2175290,`fabric`,[.04*t,0,e*.052]);s.box(0,-.026,-.074,.12,.132,.044,1780534,`fabric`,.019),s.cyl(0,-.344,0,.084,.133,Q,`rubber`,`y`,14,.083);for(let e=0;e<4;e++)s.box(0,-.328-e*.025,-.078,.082,.008,.012,6710875,`fabric`,.003,[0,0,e%2?.12:-.12]);s.build(n,!1),s.box(0,-.014,-.044,.146,.157,.287,Q,`plain`,.051),s.box(0,-.077,-.044,.15,.031,.292,725014,`plain`,.012),s.box(0,-.027,-.151,.15,.068,.094,1516587,`rubber`,.025);for(let e=0;e<7;e++)s.box(0,-.082,-.166+.039*e,.152,.02,.019,1187107,`rubber`,.002);s.build(r,!1),v.push({hip:t,knee:n,foot:r,s:e})}let y=Yt(i,new O(1.64,1.32),e.shade,0,.033,0);return y.rotation.x=-q,{root:i,dispose(){i.traverse(e=>e.geometry?.dispose())},update(e,n){i.position.set(e.x,e.y,e.z),i.rotation.y=e.yaw;let r=e.walking,s=Math.sin(e.stride)*r,c=.004*Math.sin(n*2+t)-.046*r-.029*r*Math.cos(e.stride*2);if(a.position.set(s*.039,c,0),a.rotation.y=-e.twist*.41-s*.16,a.rotation.z=s*.027,o.rotation.y=-.09+.19*Math.sin(n*1.21+t)+e.twist*.86,o.rotation.x=-.21+.06*Math.sin(n*.73+t)+.14*r,m&&(m.rotation.x=s*.207+.07*r,m.rotation.z=r*.052),h){let{eyes:i,irises:c}=h;c.position.x=.0021*Math.tanh(4*Math.sin(n*1.21+t+.24))-.001*e.twist;let l=(n+.21)%3.87;i.scale.y=Math.min(1,.065+Math.abs(l-.077)*13.55),o.rotation.x*=.32,o.rotation.y*=.74,o.rotation.x+=.012*Math.sin(n*2.61+1),a.rotation.x=-.047*r,p.rotation.x=.11-s*.42+.029*Math.sin(n*1.73)}let l=Math.cos(e.yaw),u=Math.sin(e.yaw);for(let[t,{hip:n,knee:r,foot:i,s:a}]of v.entries()){let o=e.feet[t],d=o.x-e.x,f=o.z-e.z;i.position.set(l*d-u*f,o.y,u*d+l*f),i.rotation.set(o.roll,o.yaw-e.yaw,0,`YXZ`),n.position.set(a*.108+s*.039,.952+c,0),_.subVectors(i.position,n.position);let p=Ct(_.x,_.y,_.z,a);r.position.copy(n.position).add(_.set(p.x,p.y,p.z)),n.quaternion.setFromUnitVectors(g,_.normalize()),_.subVectors(i.position,r.position),r.scale.y=_.length()/_t,r.quaternion.setFromUnitVectors(g,_.normalize())}}}}function es(e,t){let n=K(e),r=K(n),i=1845294,a=8885915,o=0xffad36,s=923417,c=new Zt(t),l=3754322;c.box(0,0,0,.48,.21,.68,i,`gun`,.055),c.box(0,.093,0,.45,.088,.64,a,`gun`,.031),c.box(0,.144,0,.27,.045,.45,s,`rubber`,.016);for(let e=-3;e<=3;e++)c.box(0,.167,e*.053,.22,.007,.026,l,`iron`);c.box(0,-.126,0,.393,.094,.54,s,`rubber`,.022),c.box(0,-.196,0,.36,.107,.474,o,`gun`,.019),c.box(0,-.254,0,.37,.022,.47,i,`iron`,.006);let u=[];for(let e of[-1,1]){c.box(.232*e,.011,0,.04,.14,.42,o,`gun`,.014),c.box(.139*e,-.198,0,.039,.129,.497,s,`rubber`,.009),c.cyl(0,-.013,.345*e,.091,.059,s,`iron`,`z`,18),c.cyl(0,-.013,.379*e,.064,.018,2440785,`glass`,`z`,18),c.cyl(.019,-.002,.39*e,.018,.008,7795199,`light`,`z`,10),c.box(0,.084,.318*e,.25,.021,.039,0xffe5ac,`light`),c.cyl(.258*e,-.309,0,.017,.59,s,`rubber`,`z`);for(let n of[-1,1]){let d=.483*e,f=.384*n;c.rod([e*.18,0,n*.129],[d,.07,f],.043,l,`iron`,10),c.rod([e*.2,-.041,n*.271],[d,.072,f],.022,s,`iron`,8),c.rod([e*.175,-.052,n*.16],[.258*e,-.308,n*.184],.016,a,`iron`),c.box(.26*e,-.301,.184*n,.048,.039,.056,i,`rubber`,.006),c.cyl(d,.081,f,.083,.13,s,`rubber`),c.cyl(d,.12,f,.085,.027,o,`iron`),c.cyl(d,.173,f,.035,.069,a,`iron`),c.cyl(d,.202,f,.028,.028,s,`iron`);for(let e=0;e<24;e++){let t=e*Math.PI/12;c.box(d+.274*Math.sin(t),.127,f+.274*Math.cos(t),.075,.049,.017,e%12<2?o:l,`iron`,0,[0,t,0]),e%6==0&&c.rod([d,.054,f],[d+.27*Math.sin(t),.114,f+.27*Math.cos(t)],.009,i,`iron`,6)}let p=n<0?8972031:0xff593b;c.cyl(d+e*.274,.123,f,.023,.027,p,`light`,`x`,8);let m=K(r,d,.165,f),h=new Zt(t);for(let e=0;e<3;e++){let t=e*Math.PI*2/3;h.box(.143*Math.sin(t),0,.143*Math.cos(t),.04,.009,.208,1778471,`iron`,0,[0,t,0])}h.build(m,!1),u.push({spin:m,sign:e*n})}}c.build(r,!1);let d=[6417916,0xff7d42,0xffc357],f=d.map(e=>{for(let t of[-1,1])c.box(0,-.192,.247*t,.192,.038,.012,e,`light`),c.plane(0,-.18,.265*t,.45,.225,e,`aura`,t===1?0:Math.PI);return c.box(0,-.27,0,.203,.009,.136,e,`light`),c.build(r,!1)});for(let e=0;e<56;e++){let t=e*Math.PI/28;c.box(Math.sin(t)*vt,.047,Math.cos(t)*vt,e%7?.276:.41,.007,e%7?.043:.11,0xffffff,`light`,0,[0,t,0])}let p=c.build(n,!1),m=p.children[0];m.material=t.light.clone();let h=[0,1].map(e=>{for(let t=-5;t<=5;t++)c.box(t*.58,.052,0,.394,.012,.102,d[e],`light`),c.box(t*.58,.031,0,.56,.021,.235,i,`rubber`);for(let t of[-1,1])c.box(t*3.21,.45,0,.139,.9,.14,s,`iron`),c.box(t*3.21,.71,0,.146,.26,.15,d[e],`light`);return c.build(n,!1)});c.plane(0,0,0,1.91,1.81,0xffffff,`shade`,0,!0);let g=c.build(n,!1),_;return{reset(){n.visible=!1,_=void 0},update(e){n.visible=!0;let t=e.escort,i=e.elapsed,a=Gt(t),o=a<0?2:a;_===void 0&&h.forEach((t,n)=>t.position.z=bt(e,n)),m.material.color.setHex(d[o]),f.forEach((e,t)=>e.visible=t===o),r.position.set(0,At(i),t.z),r.rotation.set(-.045*t.v,.035*Math.sin(i*.66),.023*Math.sin(1.6*i),`YXZ`);for(let{spin:e,sign:t}of u)e.rotation.y=t*i*(106+t*2);if(p.position.z=t.z,t.z!==_){let n=_o(e.yard,0,r.position.y,t.z);g.visible=n!=null,n!=null&&g.position.set(0,n+.029,t.z),_=t.z}}}}function ts(e,t){let n=new Zt({plain:t}),r=0xffb445,i=0xffd985;return n.cyl(0,-.45,0,1,.09,r,`plain`,`y`,12),n.cyl(0,-.385,0,.79,.045,5649954,`plain`,`y`,12),n.cyl(0,-.29,0,.965,.16,i,`plain`,`y`,12),n.cyl(0,.088,0,.94,.603,e?0x9a2322:0xda9336,`plain`,`y`,12),n.cyl(0,.434,0,e?.89:.68,.096,e?0xc3352a:r,`plain`,`y`,12,.94),n.cyl(0,.486,0,e?.896:.69,.024,i,`plain`,`y`,12),n.cyl(0,.5,0,e?.81:.58,.004,2626825,`plain`,`y`,12),n.cyl(0,-.496,0,.33,.014,0xaf9a73,`plain`,`y`,8),n.build(new x,!1).children[0].geometry}function ns(e,t,n){let r=xo(36),i=new ee,a=new _({vertexColors:!0,metalness:.61,roughness:.31,envMapIntensity:1.6});function o(t,n){let r=new E(t,n,36);return r.count=0,r.frustumCulled=!1,r.visible=!1,e.add(r),r}let s=o(ts(!1,a),a),c=o(ts(!0,a),a),l=o(new O(1,1),t.shade),u=[s,c,l],d=!0,f=0,p,m=Jt(),h=Jt(),g=[];function v(e,t,n,i,a,o){let s=Math.random();if(h.set(1.72+s*.97,1.21+Math.random()*.7,.12+Math.random()*1.17),a?.id===t){let e=t===3||t===6;m.set(e?.024:.043,.012,e?-.065:-.043).applyMatrix4(a.root.matrixWorld),zo(m,n,i),h.applyQuaternion(a.root.quaternion)}else m.set(.159,-.131,-.34).applyQuaternion(n.quaternion).add(n.position);let c=n.position,l=o.trace(c.x,c.y,c.z,m.x-c.x,m.y-c.y,m.z-c.z,.015);l&&m.lerp(c,Math.min(1,1-l.t+.04)),h.applyQuaternion(n.quaternion),h.x+=e.vx*.81,h.z+=e.vz*.81,h.y+=e.vy*.74,r.eject(m,h,t,s)}function y(e){e===10?f=.34:e<12&&g.length<36&&g.push(e)}function b(){g.length=0,f=0,p=void 0,d=!0,r.reset();for(let e of u)e.visible=!1,e.count=0}function x(e,t,a,o,m){p&&p!==e.recovery?.leg&&b(),p=e.recovery?.leg;for(let n of g)v(e.player,n,t,o,m,e.yard);g.length=0,f>0&&(e.current.id!==10||e.player.hp<=0||e.recovery?.pause?f=0:(f-=a)<=0&&v(e.player,10,t,o,m,e.yard)),r.tick(a,e.yard,e.weather.id===`snow`);for(let e of u)e.count=0;for(let t of r.slots){if(t.life<=0)continue;let r=t.hull?c:s,a=Math.min(1,t.life*3),o=!e.contract&&t.floor===0?.021:0;i.position.set(t.x,t.y+o,t.z),i.rotation.set(t.tilt,t.turn,0,`YXZ`),i.scale.set(t.radius*a,t.length*a,t.radius*a),i.updateMatrix(),r.setMatrixAt(r.count++,i.matrix),t.asleep&&n.detail&&(i.position.y=t.floor+o+.001,i.rotation.set(-q,t.turn,0,`YXZ`),i.scale.set(t.radius*6*a,t.length*1.94*a,1),i.updateMatrix(),l.setMatrixAt(l.count++,i.matrix))}if(d){i.position.set(0,-500,0),i.updateMatrix();for(let e of u)e.count||=(e.setMatrixAt(0,i.matrix),1);d=!1}for(let e of u)e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0)}return{shot:y,render:x,reset:b,slots:r.slots}}var rs=(e,t=1)=>new lt({color:e,transparent:t<1,opacity:t,depthWrite:!1,toneMapped:!1});function is(e,t){let n=new Zt(t),r=1317404,i=7304554;n.rod([.24,-.27,.24],[.091,-.077,.046],.059,3621698,`fabric`,16,.105);for(let e=0;e<5;e++){let t=.021*e;n.rod([.104+t,-.096-t,.065+t],[.095+t,-.086-t,.055+t],.065+.005*e,e===1?i:r,`fabric`,15,.066+.005*e)}n.ball(.065,-.029,.021,.045,.067,.057,r,`fabric`,[.22,-.21,.3]);for(let e=0;e<3;e++){let t=.012*e;n.rod([.052+t,.006-t*.65,.066],[.064+t,-.009-t*.65,.07],.004,3752776,`rubber`,9)}n.box(.096,-.03,.01,.026,.072,.081,2699311,`rubber`,.011,[.2,-.11,.37]);for(let e=0;e<4;e++){let t=.024-.022*e,i=.011+e*.003;n.rod([.073,t,-.009],[i,t+.002,-.051],.014,r,`fabric`,11,.017),n.ball(.061,t,-.026,.022,.014,.021,4278860,`rubber`),n.rod([i,t+.002,-.051],[-.039+e*.004,t,-.038],.013,1975847,`fabric`,12,.014),n.ball(-.039+e*.004,t,-.038,.014,.013,.012,r,`rubber`),n.rod([-.04+e*.004,t,-.037],[-.049+e*.003,t-.002,-.013],.011,r,`fabric`,10,.012)}n.rod([.072,-.031,.051],[.026,-.03,.061],.02,2633520,`fabric`,12,.026),n.ball(.024,-.029,.062,.022,.022,.018,2435886,`rubber`),n.rod([.027,-.029,.06],[-.014,-.025,.056],.016,r,`fabric`,12,.019),n.ball(-.014,-.025,.056,.015,.016,.015,r,`fabric`),n.box(.019,-.029,.078,.029,.014,.004,1514268,`rubber`,.002,[0,.04,-.14]);for(let e=0;e<4;e++)n.box(.01+.006*e,-.029,.081,.0016,.011,.001,i,`fabric`,0,[0,.04,-.14]);n.build(e,!1)}function as(e){let t=K(e),n=K(t),r=rs(5893614),i=rs(0xffaf46),a=rs(0xfff6e6);for(let e of[wt,.29]){let t=Yt(n,new oe(e-.045,e,64),r);t.rotation.x=-q}Yt(n,new oe(.02,wt,48),rs(52976,.13)).rotation.x=-q;for(let e=0;e<4;e++){let t=e*q,r=Yt(n,new Ve(.065,.008,.31),a,Math.cos(t)*.93,.007,Math.sin(t)*.93);r.rotation.y=q-t}let o=K(t),s=new B,c=new tt(new Float32Array(1536),3);s.setAttribute(`position`,c);let l=new Je(s,new U({color:0xffd489,toneMapped:!1}));l.frustumCulled=!1,o.add(l);let u=K(o);Yt(u,new be(.095,14,9),i);let d=Yt(u,new oe(.174,.221,40),i),f=Array.from({length:8},()=>Yt(o,new be(.087,10,8),a)),p;return(e,t,r)=>{if(n.visible=!!e?.pin,n.visible&&n.position.set(e.pin.x,e.pin.y-.017,e.pin.z),o.visible=!!r,!r){p=null;return}d.quaternion.copy(t.quaternion);let a=r.damage||r.flash>.1;if(l.material.color.setHex(a?0xff8263:r.start.short?9042172:0xffd489),i.color.setHex(a?0xff5032:r.start.short?4910072:0xffaf46),p===r)return;p=r;let{points:m,contacts:h,end:g}=r;u.position.set(g.x,g.y,g.z);let _=0;for(let e=1;e<m.length;e++){let t=m[e-1],n=m[e];c.setXYZ(_++,t.x,t.y,t.z),c.setXYZ(_++,t.x+(n.x-t.x)*.74,t.y+(n.y-t.y)*.74,t.z+(n.z-t.z)*.74)}s.setDrawRange(0,_),c.needsUpdate=!0,f.forEach((e,t)=>{let n=h[t];e.visible=!!n,n&&(e.position.set(n.x,n.y,n.z),e.scale.setScalar(n.wall?1.35:.8))})}}function os(e,t,n){let r=K(t),i=K(e);r.visible=i.visible=!1;let a=[],o=[];function s(e){if(!a[e]){let t=new Zt(n);ba(t,e);let o=t.build(i,!1),s=o.clone();r.add(s),s.visible=!1,a[e]={root:o,held:s}}return a[e]}let c=0,l,u=!1,d,f;function p(e){if(!(e.contract||e.mode===8)){for(let e=0;e<Et.length;e++)s(e);e.practice&&!u&&(is(r,n),u=!0)}}let m=new Ve(.026,.014,.026),h=rs(5893614),g=[],_=(e,t)=>{e.position.set(t.x,t.y,t.z);let n=t.spin||0;e.rotation.set(n,n*.37,.38+Math.sin(n*.44)*.51),t.y<.12&&(e.position.y=Math.max(t.y,.055+Math.abs(Math.cos(n))*.051))},v=()=>{r.visible=!1,d&&(d.visible=!1),d=null,f=null,l?.(null,null,null)};function y(t,i){let a=t.player,u=t.elapsed;t.practice&&!l&&(l=as(e)),l&&l(t,i,Dt(t));let p=Et.indexOf(t.throwing);if(p>=0){let e=s(p).held;d&&d!==e&&(d.visible=!1),e.visible=!0,d=e,f=t.throwing}let v=f&&!t.throwing&&d&&a.swapping>.32&&t.grenades.some(e=>e.owner===a&&e.kind===f),y=p>=0?St((u-t.raisedAt)*6,0,1):0,b=v?St((a.swapping-.32)/.18,0,1):y*(2-y);if(c=0,r.visible=!!(b>0&&a.hp>0&&!t.drill&&t.practice),r.visible){v&&(d.visible=!1);let e=a.grounded&&!a.slide?St((1.54-a.eye)/.4,0,1):0,t=.003*Math.sin(a.stride*2)*a.walking;r.position.set(.176+.023*(1-b)-.025*e,-.101-.32*(1-b)+t-.03*e,-.482-(v?.16*(1-b):0)),r.rotation.set(-.09+(v?1-b:0),-.27,.21+.018*Math.cos(u*2)-.54*e),c=.51*b}else p<0&&(f=null);for(let n=0;n<Math.max(o.length,t.grenades.length);n++){let r=t.grenades[n],i=o[n];if(!r){i.root.visible=!1;continue}let a=Math.max(0,Et.indexOf(r.kind));i||=o[n]={root:K(e),models:[]},i.index!==a&&(i.active&&(i.active.visible=!1),i.active=i.models[a]||=s(a).root.clone(),i.active.visible=!0,i.root.add(i.active),i.index=a),i.root.visible=!0,_(i.root,r)}for(let r=0;r<Math.max(g.length,t.decoys.length);r++){let i=t.decoys[r];if(!g[r]){let t=K(e);t.add(s(3).root.clone());let r=Yt(t,m,h,0,.025,.047),i=new Zt(n);i.plane(0,-.051,0,.39,.36,0xffffff,`shade`,0,!0),i.build(t,!1),g.push({root:t,light:r})}let{root:a,light:o}=g[r];a.visible=!!i,i&&(a.position.set(i.x,i.y-.024,i.z),o.visible=u%.54<.25)}}return{frame:y,reset:v,prepare:p,lower:()=>c}}function ss(e,t,n){let r=new Zt(t);for(let e=0;e<48;e++){let t=e*Math.PI/24,i=Math.sin(t),a=Math.cos(t),o=e%12==0;r.box(i*Rt,.037,a*Rt,.292,.012,o?.18:.07,2503738,`iron`,0,[0,t,0]),r.box(i*Rt,.046,a*Rt,e%3?.18:.28,.004,o?.115:.026,n,`light`,0,[0,t,0]),e%6==0&&(r.plane(i*Rt,.053,a*Rt,1.14,.65,n,`aura`,-t,!0),r.plane(i*2.08,.039,a*2.08,.16,.061,0xe3d9be,`plain`,-t,!0))}for(let e of[-1,1])r.label(`DATA`,0,.041,e*1.43,.85,.25,0xc6cac2,e===1?0:Math.PI,!0),r.label(`▸▸▸`,0,.041,e*1.06,.52,.2,n,e*Math.PI/2,!0);return r.build(e,!1)}function cs(e,t){let n=K(e),r=[ss(n,t,4644325),ss(n,t,0xff7031)],i=new Zt(t),a=1317404,o=3818052;i.box(0,.092,0,.53,.174,.346,2568241,`gun`,.032),i.box(0,.143,0,.538,.046,.351,a,`rubber`,.012),i.box(0,.178,0,.53,.05,.34,0xf29724,`gun`,.018),i.box(0,.206,0,.272,.012,.206,o,`gun`,.007),i.label(`DATA`,0,.213,-.025,.178,.06,0xe9ece1,0,!0),i.label(`BPX · 210824`,0,.213,.045,.176,.033,0xe9ece1,0,!0);for(let e of[-1,1]){i.box(e*.206,.109,0,.035,.206,.356,o,`rubber`,.008),i.box(e*.16,.209,0,.017,.013,.25,0xfcd68a,`iron`);for(let t of[-1,1])i.box(e*.239,.109,t*.15,.065,.218,.067,a,`rubber`,.009),i.box(e*.235,-.009,t*.147,.064,.032,.067,1119257,`rubber`,.005),i.box(e*.235,.006,t*.15,.068,.006,.069,5330515,`iron`,.001),i.cyl(e*.238,.217,t*.15,.008,.004,0x9e9ea0,`iron`,`y`,8),i.box(e*.175,.12,t*.18,.05,.075,.015,9868686,`iron`,.004),i.box(e*.175,.119,t*.192,.027,.034,.008,a,`rubber`),i.cyl(e*.163,.078,t*.174,.015,.013,0xffbd58,`light`,`z`);i.box(e*.084,.089,.201,.024,.034,.067,a,`rubber`,.008)}i.box(0,.089,.234,.184,.029,.024,o,`rubber`,.009),i.box(0,.201,-.128,.151,.019,.019,0xffdf88,`light`,.003);for(let e=0;e<41;e++){let t=Math.sin(e*45.31),n=e%2?1:-1,r=Math.sin(e*9.7)*.221;i.box(r,.2033,n*(.14+.014*t),.003+.011*Math.abs(t),5e-4,.0019,e%3?7821624:0xc0b8a4,`iron`,0,[0,.53*t,0]),e%3==0&&i.box(r,.174+.009*t,n*.1702,.0029,.006+.007*Math.abs(t),7e-4,6905160,`iron`,0,[0,0,-.78*t])}let s=i.build(n,!1);i.plane(0,0,0,1.17,.8,0xffffff,`shade`,0,!0);for(let e of[-1,1])i.plane(.188*e,0,0,.49,.68,0xffffff,`shade`,0,!0);let c=i.build(n,!1),l=c.children[0];l.material=t.shade.clone(),l.renderOrder=2;let u=0,d,f,p;function m(){f=void 0,n.add(s),n.visible=s.visible=!1}function h(e,t){let i=e.recovery,a=yt(e);n.visible=!0,r.forEach((t,n)=>{let r=gt(e,n);t.position.set(r.x,0,r.z)});let o=a&&a!==e.player?t[a.id-1].top:null,m=o||n;if(s.parent!==m&&m.add(s),s.visible=a!==e.player,c.visible=!a,o)s.position.set(0,.182,.217),s.rotation.set(Math.PI/2,0,0),s.scale.setScalar(.79);else if(!a){s.scale.setScalar(1),s.position.set(i.x,i.y+.025,i.z),s.rotation.set(0,-.27,0),(d!==i.x||f!==i.y||p!==i.z)&&(d=i.x,f=i.y,p=i.z,u=_o(e.yard,i.x,i.y,i.z)??0);let t=Math.max(0,i.y-u);c.position.set(i.x,u+(u<.001?.036:.003),i.z),c.rotation.y=s.rotation.y,l.material.opacity=.76/(1+t*3),c.scale.setScalar(1+Math.min(.36,t*.45))}}return{reset:m,update:h}}function ls(e){let t={value:0},n={value:0},r={value:Array.from({length:10},()=>new Ce)},i={value:0},a;function o(a){let o=a?6950:3450,s=new B,c=[],l=[],u=1389564,d=()=>(u=Math.imul(u,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<o;e++){let e=[d()*44,d()*18,d()*44];c.push(...e),l.push(0),a||(c.push(...e),l.push(1))}s.setAttribute(`position`,new w(c,3)),s.setAttribute(`tip`,new w(l,1));let f=new S({transparent:!0,depthWrite:!1,uniforms:{time:t,platform:n,roofs:r,roofCount:i},defines:a?{FLAKE:1}:{},vertexShader:`
      uniform float time, platform;
      uniform vec4 roofs[10];
      uniform int roofCount;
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
        } else if(platform>.5 && p.y<${Nt.y+Nt.h/2} && abs(p.x)>${Nt.x-Nt.w/2}
          && abs(p.x)<${Nt.x+Nt.w/2} && abs(p.z)<${(Nt.d/2).toFixed(3)})fade=0.;
        if(p.y<6.5){
          for(int i=0;i<10;i++){
            if(i>=roofCount)break;
            vec4 area=roofs[i];
            if(all(lessThan(abs(p.xz-area.xy),area.zw)))fade=0.;
          }
        }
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
        }`}),p=a?new ht(s,f):new Je(s,f);return p.frustumCulled=!1,p.renderOrder=5,e.add(p),p}let s=o(!1),c=o(!0);return(e,o,l,u)=>{if(u!==a){a=u;let e=0;for(let t of u.blocks)[`span`,`loft`,`bay`].includes(t.kind)&&e!==r.value.length&&r.value[e++].set(t.x,t.z,t.w/2+.08,t.d/2+.08);i.value=e}t.value=e,n.value=o.archive?2:+!!o.platform,s.visible=o.id===`rain`,c.visible=o.id===`snow`;let d=l===0?.47:1;for(let e of[s,c])e.geometry.setDrawRange(0,Math.floor(e.geometry.attributes.position.count*d*.5)*2)}}function us(e,t,n,r){let{sun:i,sky:a}=t;i.color.setHex(r.sun),a.color.setHex(r.sky),a.intensity=r.fill,i.intensity=r.key,i.position.set(24,r.id===`sun`?13:r.id===`snow`?30:18,-37),i.shadow.needsUpdate=!0,e.environmentIntensity=r.env,e.backgroundIntensity=r.exposure,e.background=r.id===`haze`?new z(r.fog):n.storm,e.backgroundRotation.y=r.id===`snow`?3.01:1.49,e.backgroundRotation.x=r.id===`snow`?.27:.315,e.fog.color.setHex(r.fog),e.fog.density=r.density,n.water.value=+!!r.wet,n.rainfall&&(n.rainfall.value=+(r.id===`rain`)),n.snow.value=+(r.id===`snow`),n.tread&&(n.tread.opacity=r.id===`snow`?.58:.79),n.road.roughness=r.wet?.76:1,n.road.normalScale.setScalar(r.id===`snow`?.42:.84)}var ds=8;function fs(e,t=new Uint8Array(2359296)){t.fill(0);function n(e,n,r,i,a,o,s=1){let c=e=>Math.max(0,Math.floor(ds*e+384)),l=e=>Math.min(768,Math.ceil(ds*e+384)),u=c(e-r/2-o),d=l(e+r/2+o),f=c(n-i/2-o),p=l(n+i/2+o);for(let c=f;c<p;c++){let l=Math.max(0,Math.abs((c+.5)/ds-48-n)-i/2);for(let n=u;n<d;n++){let i=Math.max(0,Math.abs((n+.5)/ds-48-e)-r/2),u=Math.max(0,1-Math.sqrt(i*i+l*l)/o),d=(c*768+n)*4+a,f=a===0?u*u:u*u*(3-2*u);t[d]=Math.max(t[d],Math.round(f*255*s))}}}for(let t of e.blocks)t.bottom===0&&t.kind!==`stairs`&&t.kind!==`tree`&&t.h>.22&&n(t.x,t.z,t.w,t.d,0,Math.min(2.36,.57+t.h*.32),Math.min(1,t.h*.44)),[`span`,`loft`,`bay`].includes(t.kind)&&n(t.x,t.z,t.w-.26,t.d-.26,1,.42);if(e.id===5)for(let e of[-1,1])n(Nt.x*e,0,Nt.w-.24,Nt.d-.24,1,.39);if(e.id===6&&n(0,0,28.32,28.32,1,.3),e.id<3){function e(e,n,r){let i=Math.floor(e*ds+384),a=Math.floor(n*ds+384);if(i<0||i>=768||a<0||a>=768)return;let o=4*(a*768+i)+2;t[o]=Math.max(t[o],Math.round(255*r))}function r(t,n){for(let r=0;r<t.length-1;r++){let[i,a]=t[r],[o,s]=t[r+1],c=o-i,l=s-a,u=Math.hypot(c,l);for(let o=0;o<u;o+=.053){let s=Math.min(1,(r+o/u)*.74,(t.length-1-r-o/u)*.74);for(let t=-1.5;t<=1.5;t+=.052){let r=Math.abs(Math.abs(t)-.885),d=.088+.19*Math.max(0,1-r/.61)+.71*Math.max(0,1-r/.236);e(i+(c*o-l*t)/u,a+(l*o+c*t)/u,n*s*d)}}}}for(let e of[-1,1]){r([[-37,37],[-30,37.2],[-23,40.1],[-12,40.3],[1,39.4],[7,39.6],[16,40.6],[20,40.26]].map(([t,n])=>[e*t,e*n]),1),r([[30,28],[30.5,22],[29.8,13],[30,7],[30,1],[29.4,-6],[30.4,-12],[30.2,-19]].map(([t,n])=>[e*t,e*n]),.75),r([[3,40],[6,38],[6.5,34],[6.2,28],[2.2,25],[0,21],[.3,17],[-.13,11],[0,6]].map(([t,n])=>[e*t,e*n]),.84);for(let[t,r,i,a]of[[-7.6,39.1,4.17,1.92],[1,37.72,2.92,3.91],[29,16,3.34,5.3],[12.5,26.44,6.2,3.3],[-5.67,7.2,1.77,4.54],[-34.13,18.45,2.4,6.91],[-2.57,19.2,3.65,1.98]])n(t*e,r*e,i,a,3,.18)}}return t}function ps(){let e=new Uint8Array(2359296),t=new de(e,768,768,xe);t.magFilter=Qe,t.minFilter=ke,t.generateMipmaps=!0;let n;return{value:t,select(r){r!==n&&(n=r,fs(r,e),t.needsUpdate=!0)}}}var ms=class e extends De{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new z(8355711):new z(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new T,d=new V,f=new V,p=new V,m=new ft,h=new V(0,0,-1),g=new Ce,_=new V,v=new V,y=new Ce,b=new ft,x=new Ee(a,o,{samples:l,type:me}),C=new S({name:c.name===void 0?`unspecified`:c.name,uniforms:qe.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=x.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=b,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),_.subVectors(f,p),_.dot(d)>0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),v.subVectors(f,h),v.reflect(d).negate(),v.add(f),i.position.copy(_),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(v),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(i.projectionMatrix),b.multiply(i.matrixWorldInverse),b.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-1,y.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(y)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(x),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let S=n.viewport;S!==void 0&&e.state.viewport(S),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};ms.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function hs(){let e=7061,t=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296,n=qt(768,768,(e,n,r)=>{e.fillStyle=`#39271f`,e.fillRect(0,0,n,r);let i=[`#be9467`,`#ceaa7e`,`#c6a175`,`#dab683`,`#b89268`,`#cfa976`,`#bf9162`,`#cea477`,`#b99972`];for(let a=0;a<9;a++){let o=Math.floor(r*a/9),s=Math.floor(r*(a+1)/9);e.save(),e.beginPath(),e.rect(0,o+1,n,s-o-2),e.clip(),e.fillStyle=i[a],e.fillRect(0,o,n,s-o);let c=t()*n,l=o+t()*42+18;for(let r=0;r<148;r++){let r=o+t()*110-12,i=t()*1.4+1,s=t()*n+90;e.strokeStyle=t()<.68?`#4d2f1a`:`#fff4d0`,e.globalAlpha=.04+t()*.2,e.lineWidth=t()*1.5+.3,e.beginPath();for(let n=Math.max(0,s-80-t()*720);n<=s;n+=4){let o=(n-c)/59,s=15*Math.exp(-o*o-Math.abs(r-l)/30)*Math.sign(r-l);e.lineTo(n,r+s+i*Math.sin(.022*n+.9*a)+1.3*Math.sin(.065*n+a)+t())}e.stroke()}e.globalAlpha=.48;for(let n=0;n<4;n++)e.beginPath(),e.ellipse(c,l,6+5*n,2+1.9*n,.04,0,2*Math.PI),e.lineWidth=.6+t()*1.5,e.fillStyle=e.strokeStyle=`#63472e`,n?e.stroke():e.fill();e.fillStyle=`#ffebbb`,e.fillRect(0,o+1,n,1),e.fillStyle=`#3a291b`,e.fillRect(0,s-3,n,2),e.restore()}e.save(),e.translate(n/2,r/2),e.globalAlpha=.77,e.fillStyle=`#b24d23`,e.fillRect(-389,-17,778,34),e.fillStyle=`#e8dfc2`;for(let t of[-1,1])e.fillRect(-389,t*22-2,778,4);e.strokeStyle=`#643f27`,e.lineWidth=4,e.beginPath(),e.arc(0,0,363,0,Math.PI*2),e.stroke(),e.fillStyle=`#362e25`,e.textAlign=`center`,e.font=`bold 19px monospace`,e.fillText(`BP   /   07`,0,309),e.fillRect(-64,318,128,3),e.restore();let a=e.getImageData(0,0,n,r),o=a.data;for(let e=0;e<o.length;e+=4){let i=e/4%n/n-.5,a=Math.floor(e/(4*n))/r-.5,s=Math.sqrt(i*i+a*a),c=(t()-.5)*28+Math.sin(a*650+i*19)*5,l=(s<.19?.67+Math.max(0,s-.16)*11:1)*(.8+.2*Math.min(1,(.5-s)*42));for(let t=0;t<3;t++)o[e+t]=o[e+t]*l+c}e.putImageData(a,0,0);for(let i=0;i<2400;i++)e.fillStyle=i%3?`#39221437`:`#ffe3bd66`,e.fillRect(t()*n,t()*r,t()*9+1,.4+t())});return new _({vertexColors:!0,map:n,bumpMap:n,bumpScale:.0025,roughness:.84,metalness:0})}function gs(){let e=qt(512,512,(e,t,n)=>{let r=e.createImageData(t,n),i=2037,a=()=>(i=Math.imul(1664525,i)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<r.data.length;e+=4){let t=165+a()*89;r.data.set([t,t,t,255],e)}e.putImageData(r,0,0);for(let r=0;r<3400;r++){let r=a()*t,i=a()*n;e.strokeStyle=a()<.5?`#fff9`:`#0305064b`,e.lineWidth=a()*1.16,e.beginPath(),e.moveTo(r,i),e.lineTo(r+a()*10,i-a()*3),e.stroke()}});return e.wrapS=e.wrapT=A,e.repeat.set(1.4,1.6),e}function _s(e){ua(e),e.timber=hs();let t=gs();e.lens=new pe({vertexColors:!0,metalness:.2,roughness:.17,opacity:.18,transparent:!0,depthWrite:!1,side:2,envMapIntensity:.82}),e.gun.onBeforeCompile=t=>{t.vertexShader=`varying vec3 pointOnGun;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
pointOnGun=position;`),t.fragmentShader=`varying vec3 pointOnGun; uniform sampler2D grit;
`+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
    vec2 st = vec2(pointOnGun.x+pointOnGun.z*.69,pointOnGun.y+pointOnGun.z*.56);
    float grain=texture2D(grit,st*3.17).r;
    float worn=smoothstep(.152,.21,grain);
    diffuseColor.rgb *= .72+grain*2.23;
    diffuseColor.rgb+=vec3(.049,.044,.041)*worn;
    `),t.uniforms.grit={value:e.road.map}},e.gun.map=t,e.gun.bumpMap=t,e.gun.bumpScale=13e-5,e.gun.normalScale.set(.42,.42),e.gun.roughness=.83;let n=qt(512,512,e=>{e.fillStyle=`#b3b6bb`,e.fillRect(0,0,512,512);for(let t=0;t<512;t+=4)for(let n=0;n<512;n+=4)e.fillStyle=(n+t)%8?`#d5d8db`:`#8a8d8e`,e.fillRect(n,t,3,3)});n.wrapS=n.wrapT=A;for(let r of[`rubber`,`iron`,`fabric`]){let i=e[r];i.map=r===`fabric`?n:t,i.bumpMap=i.map,i.bumpScale=23e-5}e.road.roughness=.76,e.location={value:0},e.skyTime={value:0};let r=`
  uniform float solarTime;
  float cloudAt(vec3 P){
    vec2 high=P.xz+P.y*vec2(-1.07,1.44);
    float layer=sin(dot(high,vec2(.151,.097))+solarTime*.17)
           +.56*sin(dot(high,vec2(.112,-.249))+solarTime*.065)
           +.27*sin(high.x*.48+solarTime*.23);
    return .68+.36*smoothstep(-.84,.79,layer);
  }`;e.siteGround=ps(),e.water={value:1},e.snow={value:0},e.road.onBeforeCompile=t=>{t.uniforms.solarTime=e.skyTime,t.uniforms.siteId=e.location,t.uniforms.wetness=e.water,t.uniforms.groundField=e.siteGround,t.uniforms.snowpack=e.snow,t.vertexShader=`varying vec3 street;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
street=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=r+`
varying vec3 street;
    uniform float siteId;
    uniform float wetness;
    uniform sampler2D groundField;
    uniform float snowpack;
    float glint(vec3 lamp,vec3 reflection){
      vec3 d=lamp-street;
      float fade=1.-smoothstep(13.,27.,length(d));
      float angle=max(0.,dot(normalize(d),reflection));
      return fade*(.127*pow(angle,34.)+1.72*pow(angle,242.));
    }
    `+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        vec2 pos = street.xz;
        vec2 warp=texture2D(normalMap,pos*.38).rg-.5;
        vec2 gUv=(pos+warp*.19)/${96 .toFixed(1)}+.5;
        vec4 site = texture2D(groundField,gUv);
        if(max(abs(gUv.x-.5),abs(gUv.y-.5))>.5)site=vec4(0.);
        float shelter=site.g;
        float tire=site.b;
        float grit=texture2D(map,pos*.43).r;
        float breakup=texture2D(roughnessMap,pos*.0401+warp*.032).g;
        float wear=clamp(.51+2.1*(breakup-.77)+1.6*(grit-.098),.0,1.);
        float repairMask=smoothstep(.26,.67,site.a+.39*(wear-.52));
        float edge=4.*repairMask*(1.-repairMask);
        float compacted=clamp(tire*(1.24-.44*wear),0.,1.);
        float dust=clamp(site.r*(.28+.95*wear),0.,1.);
        float release=(1.-shelter)*wetness;
        // Cold asphalt repairs keep an open aggregate centre and a dark tar seam.
        diffuseColor.rgb*=.76+.42*wear-.24*repairMask-.42*edge-.21*compacted;
        diffuseColor.rgb*=1.-.24*release;
        diffuseColor.rgb+=vec3(.053,.036,.022)*dust*(1.-.59*release);
        float snow=0.;
        if(snowpack>.5){
          float scour=texture2D(map,pos*.102+warp*.013).r;
          float drift=texture2D(roughnessMap,pos*vec2(.061,.28)+warp*.019).g;
          float chop=texture2D(normalMap,pos*vec2(.43,.31)).g;
          float lane=abs(pos.x+.22*sin(pos.y*.42));
          float road=1.-smoothstep(2.04,3.5,lane);
          float centerTrack=1.-smoothstep(.05,.32,abs(lane-.93));
          float wheel=max(compacted,centerTrack*step(siteId,2.5));
          float plough=max(road*.84,wheel);
          float crystals=clamp(.56+2.65*(drift-.76)+.77*(chop-.5)+.65*(wear-.5)+1.1*(scour-.12),.0,1.);
          float slush=smoothstep(.38,1.03,plough*.32+wheel*.52+.66*(1.-crystals));
          float depth=.73+.23*crystals-.52*slush-.11*wheel;
          if(siteId>5.5){
            float line=abs(abs(pos.x-8.)-1.855);
            depth*=mix(.53+.47*smoothstep(.06,.49,line),1.,smoothstep(-16.,-14.,pos.y));
          }
          snow=clamp(depth*(1.-.92*shelter),0.,.98);
          vec3 frost=mix(vec3(.19,.222,.238),vec3(.725,.809,.878),.48+.52*crystals);
          frost=mix(frost,vec3(.182,.158,.124),slush*.61+.32*wheel);
          diffuseColor.rgb=mix(diffuseColor.rgb,frost,snow);
        }
        diffuseColor.rgb*=1.-.46*site.r-.13*shelter;
      `).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
           roughnessFactor=clamp(roughnessFactor+.14*repairMask-.14*compacted-.17*release*(1.-dust)+.20*shelter+.24*snow,.24,1.);`).replace(`#include <opaque_fragment>`,`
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
       outgoingLight*=mix(cloudAt(street),.86,shelter);
       outgoingLight+=spec*scatter*release*(1.-.7*site.r);
       #include <opaque_fragment>`)},e.indoorA={value:new Ce},e.indoorB={value:new Ce};for(let t of[e.steel,e.wall,e.plain,e.timber])t.onBeforeCompile=t=>{t.uniforms.solarTime=e.skyTime,t.uniforms.shelterMap=e.siteGround,t.uniforms.indoorA=e.indoorA,t.uniforms.indoorB=e.indoorB,t.uniforms.snowpack=e.snow,t.uniforms.siteId=e.location,t.uniforms.rainSurface=e.water,t.vertexShader=`varying vec3 location; varying float faceUp;
`+t.vertexShader.replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
faceUp = (mat3(modelMatrix)*normal).y;location=(modelMatrix * vec4(transformed,1.)).xyz;`),t.fragmentShader=r+`
varying vec3 location; varying float faceUp; uniform float snowpack; uniform float rainSurface; uniform sampler2D shelterMap; uniform vec4 indoorA, indoorB; uniform float siteId; uniform sampler2D grit;
`+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
    bool dry=location.y<3.16&&(all(lessThan(abs(location.xz-indoorA.xy),indoorA.zw))||all(lessThan(abs(location.xz-indoorB.xy),indoorB.zw)));
    if(siteId<2.5&&location.y<3.3&&abs(location.z)>42.8)dry=dry||texture2D(shelterMap,location.xz/96.+.5).g>.5;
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
    diffuseColor.rgb*=1.-(dry?0.:rainSurface)*(.14*wash+.12*seam*wall);
    diffuseColor.rgb+=vec3(.052,.038,.021)*smoothstep(.145,.203,age.r)*wall*seam;
    if(!dry && snowpack>.5 && location.y>.2 && !(siteId>5.5 && location.y<5.68 && max(abs(location.x),abs(location.z))<14.1)){
      float settle=smoothstep(.59,.95,faceUp);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.79,.87),settle*(.53+min(.39,age.r)));
    }
    `),t.uniforms.grit={value:e.road.map}}}function vs(e,t){let n={...ms.ReflectorShader,vertexShader:`varying vec2 surface;
`+ms.ReflectorShader.vertexShader.replace(`void main() {`,`void main() {surface = position.xy;`),fragmentShader:`
   uniform sampler2D tDiffuse;
   uniform sampler2D groundField;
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
    vec2 siteUV=surface*vec2(1.,-1.)/${96 .toFixed(1)}+.5;
    vec4 site=texture2D(groundField,siteUV);
    vec2 uv=vUv.xy/vUv.w;
    vec2 walk=surface*vec2(.046,.096);
    vec2 grit=texture2D(norms,surface/6.).rg-.5;
    float w=texture2D(stone,walk).g*.7+texture2D(stone,walk*2.3).g*.3;
    float volume=smoothstep(.397,.481,w+grit.x*.075+.018*site.b-.044*site.a);
    volume*=1.-.48*site.r;
    vec2 d=grit*(.018+.139*(1.-volume));
    d.y+=sin(surface.x*57.+surface.y*181.)*.0018;
    float nearRoad=1.-smoothstep(4.,14.,distance(vec2(surface.x,-surface.y),cameraPosition.xz));
    vec3 ripple=vec3(0.);
    if(rainfall>.0){
      ripple=(rainRing(surface*1.57)+rainRing(surface.yx*2.19+86.35).yxz*.62)*nearRoad*volume;
      ripple*=1.-site.g;
      d+=ripple.xy*.024;
    }
    vec3 reflection=texture2D(tDiffuse,uv+d).rgb;
    vec3 soft=texture2D(tDiffuse,uv+d*.34).rgb;
    float grazing=1.-min(1.,abs(cameraPosition.y)/max(.05,length(vec3(surface.x,-surface.y,0.)-cameraPosition.xzy)));
    float alpha=(.042+(.269+.32*grazing)*volume)*(1.-.86*site.g);
    vec3 lamp=max(reflection,soft);
    float spec=pow(max(0.,lamp.r-.24),1.34);
    reflection+=vec3(1.0,.73,.41)*min(1.1,spec)*(.48+volume*.8);
    reflection+=vec3(.42,.53,.59)*ripple.z*(.48+min(1.2,spec));
    gl_FragColor=vec4(mix(soft,reflection,.68)*vec3(1.01,.99,1.04),alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`},r=new ms(new O(84,96),{textureWidth:640,textureHeight:384,clipBias:.002,multisample:0,shader:n});return r.material.uniforms.groundField=t.siteGround,r.material.uniforms.stone={value:t.steel.roughnessMap},r.material.uniforms.norms={value:t.road.normalMap},r.material.uniforms.dropTime=t.skyTime,r.material.uniforms.rainfall=t.rainfall={value:0},r.material.transparent=!0,r.material.depthWrite=!1,r.renderOrder=1,r.rotation.x=-q,r.position.y=.034,e.add(r),r}function ys(e,t,n){let r=new Zt(t);function i(n,r,i,a,o){let s=new Se(new ce({map:t.glow,transparent:!0,blending:2,depthWrite:!1,color:a,opacity:o>8?.078:.31,fog:!1}));s.position.set(n,r,i),s.scale.set(o,o,1),e.add(s)}if(n===2){for(let t of[-1,1]){for(let[n,r,a]of[[-7.21,2.59,20],[9.9,2.59,10]]){i(t*n,r,t*a,0xff9f41,4);let o=new L(0xffa247,53,12,2);o.position.set(t*(n-Math.sign(n)*.42),r,t*a),e.add(o)}i(-13.9*t,13.01,20*t,0xff2511,1.35)}return}if(n){for(let t of[-1,1]){let n=new L(8967423,112,15,2);n.position.set(0,4.54,t*16.2),e.add(n),i(0,4.91,t*16.3,8645119,5);let a=new L(0xff7233,91,14,2);a.position.set(t*8.8,4.9,t*5),e.add(a);for(let e of[-1,1]){let n=t===1?e<0?-13.2:15.6:e<0?-15.6:13.2;for(let e of[-1,1])i(n,3.92,(Math.abs(n)===13.2?19.1:10.4)*t+e*(Math.abs(n)===13.2?5.42:4.71),0xeb9b52,5.36);for(let n=0;n<4;n++){let a=40*t,o=e*(6+n*7),s=t*42.5;r.box(s,3.92,o,.57,.22,.55,4807015,`steel`),r.cyl(s,6.23,o,.124,4.68,3623251,`iron`),r.box((a+s)/2,8.54,o,2.81,.18,.185,3623251,`iron`),r.rod([s,7.32,o],[a+t*.34,8.5,o],.072,5793651,`iron`);for(let e of[4.28,7.3,8.38])r.cyl(s,e,o,.16,.1,7438480,`steel`);r.box(a,8.8,o,.266,.447,1.27,2238765),r.box(a-t*.13,8.81,o,.094,.31,1.09,0xe2faff,`light`),i(a-t*.21,8.83,o,9624831,4.5)}i(e*9,16.44,t*48.2,0xff5124,3)}i(3,9.1,t*30,7976657,21)}r.build(e,!1);return}for(let t of[-1,1]){for(let e of[-1,1]){let n=e*6.94,a=13.1*t;r.cyl(n,6.11,a,.16,.44,2765882),r.cyl(n,6.47,a,.119,.271,0xffeb9b,`light`),i(n,6.46,a+.16*t,0xff7717,2.9),i(n,6.46,a-.16*t,0xff7b24,1.3);for(let e=0;e<5;e++)r.box(n,4.7+e*.33,a,.37,.051,.38,5591889,`steel`);for(let i=0;i<4;i++)r.box(n+e*.21,4.7+i*.34,a+.255*t,.046,.046,.044,0x9d9b85);for(let t=0;t<2;t++)r.box(e*5.18,5.04+t*.305,a,4.4,.075,.42,4735547,`steel`),r.box(e*5.18,5.67+t*.195,a,4.4,.037,.057,7628371);for(let t=0;t<6;t++)r.box(e*(t+2),5.51,a,.054,.73,.044,6445391)}for(let e=0;e<3;e++){let n=-9.57*t,a=t*(14.7+3.25*e);r.box(n,5.45,a,.3,.17,1.34,4146503),r.box(n+.161*t,5.392,a,.038,.084,1.15,0xffe1b0,`light`),i(n+t*.22,5.38,a,0xff943e,2.4)}let n=new L(0xffa957,43,13,2);n.position.set(-8.55*t,5.2,t*17.6),e.add(n);let a=new L(0xff9c43,81,16,2);a.position.set(t*6.8,6.85,t*13.92),e.add(a);for(let e of[-1,1])r.box(-8.87*t,5.28,18*t+e*4.37,1.44,.115,.094,2304041),r.box(-8.22*t,5.17,18*t+e*4.37,.51,.195,.86,2368804,`plain`,0,[0,0,.29*t]),r.box(-8.22*t,5.05,18*t+e*4.37,.48,.077,.73,0xffebb3,`light`,0,[0,0,.29*t]),i(-8.14*t,5.04,18*t+e*4.37,0xff9d4a,2.3),i(-8*t,4.64,18*t+e*4.37,0xff9a3c,4.2);for(let e=0;e<5;e++){let n=e*9-18,a=-t*47.87;r.box(n,3.41,a,.47,.38,.25,2567473),r.box(n,3.41,a+t*.16,.29,.16,.088,0xffddad,`light`),i(n,3.41,a+t*.27,0xff7930,3.8)}}r.build(e,!1),i(18,10,-26,0xff8d32,20),i(19,11,-26,0xffc483,5.5),i(32,23,-46,0xff971d,29),i(-21,28.8,-61,0xff3411,3.1),i(9,7,-48,0xff8033,19),i(6,6,-19,0xff7630,14),i(-3,8,-30,0xff9c4d,13);let a=new ce({map:t.glow,color:7372946,opacity:.088,transparent:!0,depthWrite:!1});for(let t of[-1,1])for(let n=0;n<6;n++){let r=new Se(a);r.position.set((n-3)*8,3+n*.52,t*(30+n*3)),r.scale.set(43,10,1),e.add(r)}}function bs(e){let t={tint:{value:new z},range:{value:.4},base:{value:.07},key:{value:new V},wash:{value:0}},n=new S({uniforms:t,depthWrite:!1,side:1,transparent:!0,vertexShader:`
   varying vec3 ray;
   void main(){
     ray=position;
     vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
     gl_Position=clip.xyww;
   }`,fragmentShader:`
   varying vec3 ray;
   uniform vec3 tint,key;
   uniform float range,base,wash;
   void main(){
     vec3 v=normalize(ray);
     float angle=pow(max(0.,dot(key,v)),9.);
     float a=1.-smoothstep(base,range,v.y);
     vec3 mist=tint+vec3(.071,.049,.033)*angle;
     gl_FragColor=vec4(mist,mix(a,1.,wash));
     #include <colorspace_fragment>
   }`}),r=new De(new be(1,22,12),n);return r.frustumCulled=!1,r.renderOrder=-9,e.add(r),(e,n,i)=>{let a=n.id===`snow`,o=n.id===`haze`,s=[2,3,6,7,8].includes(i);r.visible=s,t.tint.value.copy(e.world.fog.color),t.key.value.copy(e.sun.position).normalize(),t.base.value=s?a?.224:.208:.06,t.range.value=o?.84:i===8?.568:.478,t.wash.value=o?.44:0,s&&o&&(e.world.background=e.world.environment,e.world.backgroundIntensity=.94)}}function xs(e,t,n,r=!1){let i=2752,a=()=>(i=Math.imul(i,1664525)+0x3c6ef35f>>>0)/4294967296;function o(t,n,r,i,a,o){e.lineWidth=a,e.strokeStyle=o,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()}e.lineCap=`round`;for(let e=0;e<4;e++){let i=(e+.5)*t/4,s=n-14,c=t=>i+7*Math.sin(t*3+e*4)+t*4;for(let e=0;e<90;e++)o(c(e/90),8+e*s/90,c((e+1)/90),8+(e+1)*s/90,2+e*.126,`#40332a`);for(let t=80;t>=0;t--){let n=(t+a()*.84)/91,i=12+n*s;for(let t of[-1,1]){let s=.8+.18*Math.sin(n*64+e*5)+.08*Math.sin(n*39+t*3),l=(7+n**.81*231)*(.38+.68*a())*s,u=.1+.31*a()+n*.063,d=a(),f=r?d<.34?`#202d1e`:d<.58?`#374932`:`#536642`:d<.34?`#142829`:d<.58?`#273f3e`:`#365353`,p=r?d<.34?`#627345`:d<.58?`#78884a`:`#93a662`:d<.34?`#435f69`:d<.58?`#748f9b`:`#a1bbc6`,m=c(n);o(m,i,m+l*t,i+l*u,1+2*n,f);for(let e=0;e<32;e++){let r=e/32,s=m+l*r*t,c=i+u*l*(r+.22*Math.sin(r*3)),d=(4+25*n)*(.28+a())*(1-.61*r);if(e%4==0)for(let e=0;e<4;e++){let n=s+t*(d*.83+a()*8),r=c+d*(1.12+a()*.72)-e*3;o(s,c,n,r,1.3+a(),f),o(n,r,n+6*t,r+2+a()*4,1.1,f)}o(s,c,s+d*.93*t,c+d*(.48+a()),1.7+3*a(),f),o(s,c,s+d*t,c-d*a(),1.4+2.8*a(),f),a()<.58&&o(s,c-1,s+d*t,c-d*(.08+a()*.52),.7+1.6*a(),p)}}}}}function Ss(e,t,n=0,r=0){t.spruce=new lt({map:qt(2048,1024,xs),vertexColors:!0,side:2,alphaTest:.36});let i=191,a=()=>(i=Math.imul(i,1664525)+0x3c6ef35f>>>0)/4294967296;for(let t=0;t<314;t++){let i=t%2?-1:1,o=t%4<2,s=o?(26+n+a()*22)*i:a()*87-43.5,c=o?a()*74-37:(34+r+a()*21)*i;if(c>5&&c<17&&Math.abs(s)<36)continue;let l=5.3+a()*12.7,u=l*(.37+.19*a()),d=a()*Math.PI;for(let n=0;n<2;n++){let r=new O(u,l),i=r.attributes.uv;for(let e=0;e<4;e++)i.setX(e,((t+n)%4+i.getX(e))/4);e.put(r,s,l/2-.38,c,t%2?0xe4ebf3:0xf8f7de,`spruce`,[0,d+n*Math.PI*.5,0])}}}function Cs(e){let t=new lt({vertexColors:!0,side:2});return t.onBeforeCompile=t=>{t.uniforms.rockMap={value:e.wall.map},t.uniforms.rockRelief={value:e.steel.roughnessMap},t.vertexShader=`varying vec3 terrain;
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
      `)},t}function ws(e,t){let n=7937,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,i=qt(512,768,(e,n,i)=>{e.fillStyle=t?`#533e2d`:`#645039`,e.fillRect(0,0,n,i);let a=t?[`#88715c`,`#997357`,`#684833`,`#7d685b`,`#51372a`,`#a28e71`]:[`#bca17d`,`#ac8052`,`#9b714d`,`#866247`,`#6d4328`,`#967863`],o=t?9:19,s=t?28:12;for(let c=0;c<(t?3:1);c++){let l=n/s/(c+1),u=i/o/(c+1);e.globalAlpha=c?.43:1;for(let n=-1;n<o*(1+c)+1;n++)for(let i=-1;i<s*(1+c)+1;i++){let o=i*l+l*(n%2*.51+r()*.16),s=n*u+u*(r()-.5)*(t?.72:.15),d=l*(.31+r()*.29),f=u*(.4+r()*.29);e.beginPath(),e.moveTo(o-d,s-f*.63),e.lineTo(o+d*.22,s-f),e.lineTo(o+d,s-f*.58),e.lineTo(o+d*.92,s+f*.73),e.lineTo(o-d*.54,s+f),e.lineTo(o-d*.75,s+f*.28),e.closePath(),e.lineWidth=2.7/(c+1),e.strokeStyle=`#2a1e12`,e.stroke(),e.fillStyle=a[Math.floor(r()*a.length)],e.fill(),e.lineWidth=1.5,e.strokeStyle=`#eed3a484`,e.beginPath(),e.moveTo(o-d,s-f*.63),e.lineTo(o+d*.22,s-f),e.lineTo(o+d,s-f*.58),e.stroke()}}e.globalAlpha=.39;for(let t=0;t<7600;t++){let a=r()*n,o=r()*i;e.strokeStyle=t%2?`#1a100c`:`#eac79b`,e.beginPath(),e.moveTo(a,o),e.lineTo(a+r()*3-1.5,o+3+r()*18),e.lineWidth=.4+r()*1.8,e.stroke()}});i.wrapT=i.wrapS=A;let a=new _({map:i,vertexColors:!0,roughness:1,normalMap:e.wall.normalMap,normalScale:new H(.81,.62)});return a.onBeforeCompile=t=>{t.uniforms.snow=e.snow,t.uniforms.damp=e.water,t.vertexShader=`varying vec3 treePosition;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      treePosition=position;
    `),t.fragmentShader=`varying vec3 treePosition; uniform float snow,damp;
`+t.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      float breaks=texture2D(map,vMapUv*vec2(2.92,1.37)).r;
      float footing=1.-smoothstep(.06,.91,treePosition.y+breaks*.73);
      diffuseColor.rgb*=.71+breaks*1.6-.15*damp;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.052,.052,.017),footing*.61);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.49,.56,.6),snow*footing*.7);
    `)},a}function Ts(e,t,n){let{x:r,z:i,w:a,h:o}=t,s=[o,o*.74,o*.46,3.1,1.62,.57,.2,-.04],c=new R(1,1,1,18,s.length-1,!0),{position:l,uv:u}=c.attributes;for(let e=0;e<s.length;e++)for(let t=0;t<=18;t++){let c=e*19+t,d=s[e],f=t*Math.PI*2/18,p=1-(n?.32:.06)*Math.max(0,(d-2)/o),m=Math.sin(f*7+r)+.5*Math.cos(f*3+i),h=Math.max(0,1-d*1.85),g=a/2*(p+m*.042+h*(.21+.13*m));l.setXYZ(c,g*Math.sin(f),d,g*Math.cos(f)),u.setXY(c,t/18,d/(n?3.65:3.01)+i*.17)}if(c.computeVertexNormals(),e.put(c,r,0,i,n?0xded3c1:0xffeacb,n?`pineBark`:`palmBark`),n)for(let t=0;t<6;t++){let n=t*2.4+r,o=a*(.86+.31*Math.sin(2*t+i));e.rod([r+a*.32*Math.sin(n),.26,i+a*.32*Math.cos(n)],[r+o*Math.sin(n),-.048,i+o*Math.cos(n)],.035,0xb7a999,`pineBark`,5,.128)}}function Es(e){let t=new ot({map:qt(2048,1024,(...e)=>xs(...e,!0)),side:2,vertexColors:!0,alphaTest:.37});return t.onBeforeCompile=t=>{t.uniforms.breeze=e.skyTime,t.uniforms.snowCover=e.snow,t.vertexShader=`uniform float breeze;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      float gust=sin(position.x*.76+position.z*.58+breeze*1.28);
      transformed.xz+=smoothstep(3.1,19.,position.y)*gust*vec2(.087,.042);
    `),t.fragmentShader=`uniform float snowCover;
`+t.fragmentShader.replace(`#include <normal_fragment_begin>`,`
        #include <normal_fragment_begin>
        normal=normalize(normal*.68+viewMatrix[1].xyz*.69);
      `).replace(`#include <color_fragment>`,`
        #include <color_fragment>
        float ice=smoothstep(.045,.196,diffuseColor.g);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.51,.61,.69),ice*snowCover*.82);
      `)},t}var Ds=[[0,35],[14,39],[20,46],[32,32],[55,24],[68,41],[72,39],[77,52],[89,37],[108,44],[126,27],[139,32],[146,45],[159,43],[169,32],[181,38],[185,46],[188,45],[191,48],[194,53],[198,57],[201,48],[204,46],[211,47],[220,29],[232,25],[245,31],[261,44],[269,41],[278,48],[287,39],[313,22],[326,26],[338,48],[349,43],[360,35]],Os=[[0,13],[26,22],[42,19],[57,10],[79,16],[102,23],[110,17],[131,14],[154,22],[176,13],[185,16],[201,10],[218,18],[237,19],[259,11],[285,17],[311,19],[339,8],[360,13]],ks=(e,t,n)=>e+(t-e)*n,As=e=>e*e*(3-2*e);function js(e,t){let n=(t-Math.floor(t))*360,r=1;for(;e[r][0]<n;)r++;let[i,a]=e[r-1],[o,s]=e[r],c=(n-i)/(o-i);return ks(a,s,ks(c,As(c),.23))}function Ms(e,t){let n=new Float32Array(e+1);for(let r=0;r<e;r++)t=Math.imul(t,1664525)+0x3c6ef35f>>>0,n[r]=t/0x80000000-1;return n[e]=n[0],t=>{let r=(t-Math.floor(t))*e,i=Math.floor(r);return ks(n[i],n[i+1],As(r-i))}}var Ns=Ms(13,527),Ps=Ms(19,9528),Fs=Ms(41,6627),Is=Ms(88,563),Ls=Ms(157,7816),Rs=Ms(317,247),zs=Ms(29,941),Bs=Ms(79,321),Vs=Ms(499,4211),Hs=Ms(122,4559),Us=1024,Ws=35,Gs=36;function Ks(e){let t=e>=65,n=t?78:22,r=new Float32Array(Us*Gs*3),i=new Uint16Array(Us*Ws*6),a=0;for(let o=0;o<Us;o++){let s=o/Us,c=Math.sin(2*Math.PI*s),l=Math.cos(2*Math.PI*s),u=.285+.08*Ns(s)+.048*zs(s),d=.457+.051*Ps(s+.23),f=.921+.041*Ps(s)+.022*Fs(s);for(let p=0;p<=Ws;p++){let m=p<=10?u*p/10:p<=14?ks(u,d,(p-10)/4):p<=33?ks(d,f,(p-14)/19):ks(f,1,(p-33)/2),h=e+n*m,g=p<=14,_=g?(10-p)/10:(33-p)/19,v=s+_*(.023*Ns(s+.32)+.009*zs(s))+.003*Ps(s+.05*m),y=Fs(v)*3.56+Is(v+.006*_)*2.07+Ls(v-.005*_)*1.25+Rs(v+.014*_)*.61,b=Bs(v+.053*m)*.96+Rs(v+.082*m)*.48,x=6+1.69*Ps(s+.1)+.94*zs(s),S;if(g){let e=js(Os,v)+y*.46+b*.27;S=p<=10?ks(-4,e,(p/10)**.83):ks(e,x,(p-10)/4),p===0&&(S=-18)}else{let e=v+.018*_*Ps(s+.45)+.0023*Bs(v+.11*_),t=2.56-2.3*Math.abs(Hs(e))-1.45*Math.abs(Ls(v+.027*_))-1.08*Math.abs(Rs(e-.012*_))+.46*Vs(v+.032*_),n=js(Ds,v)+y+b+t;S=p<=33?ks(x,n,((p-14)/19)**1.07):n-3.2*(p-33),S+=3.35*Math.sin(Math.PI*(p-14)/19)*Is(e+.042),S+=Math.sin(Math.PI*(p-14)/19)*(3.9*Ps(v+.022)+3.8*Fs(v+.07)+2.9*zs(s+.013*m))}let C=o*Gs+p;if(r[C*3]=c*h,r[C*3+1]=t?S:S*.652,r[C*3+2]=l*h,p===Ws)continue;let w=(o+1)%Us*Gs+p;i[a++]=C,i[a++]=C+1,i[a++]=w,i[a++]=w,i[a++]=C+1,i[a++]=w+1}}let o=new B;return o.setAttribute(`position`,new tt(r,3)),o.setIndex(new tt(i,1)),o.computeVertexNormals(),o}var qs;function Js(){if(qs)return qs;let e=new Uint8Array(65536),t=78985;for(let n=0;n<e.length;n++)t=Math.imul(t,1664525)+0x3c6ef35f>>>0,e[n]=t>>>24;return qs=new de(e,256,256,n),qs.wrapS=qs.wrapT=A,qs.generateMipmaps=!0,qs.minFilter=ke,qs.magFilter=Qe,qs.needsUpdate=!0,qs}function Ys(e){let t=new lt;return t.onBeforeCompile=t=>{t.uniforms.shaleMap={value:e.road.map},t.uniforms.strataMap={value:Js()},t.uniforms.snowfall=e.snow,t.uniforms.district=e.location,t.uniforms.wetDay=e.water,t.vertexShader=`varying vec3 land, landNormal;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      land = position;
      landNormal = normal;
    `),t.fragmentShader=`
      varying vec3 land, landNormal;
      uniform sampler2D shaleMap, strataMap;
      uniform float snowfall, district, wetDay;
      // Integer turns around the range. Use local angular derivatives even
      // at the phase wrap, where automatic mip selection would blur a seam.
      float grain(vec2 uv){
        vec2 dx=dFdx(uv),dy=dFdy(uv);
        dx.x-=round(dx.x);
        dy.x-=round(dy.x);
        return textureGrad(strataMap,uv,dx,dy).r-.5;
      }
    `+t.fragmentShader.replace(`#include <color_fragment>`,`
      bool resort = district<2.5;
      bool inlet = district>3.5;
      vec3 slope = normalize(landNormal * vec3(resort?1.:.355,1.,resort?1.:.355));
      float altitude = land.y*(resort?1.:1.534);
      vec3 sun = normalize(resort ? vec3(24.,15.+15.*snowfall,-37.) :
                 inlet ? vec3(44.,28.,32.) : vec3(-46.,49.,11.));
      float sunlit = max(0.,dot(slope,sun));
      float light = smoothstep(-.06,.71,dot(slope,sun))*(1.-.32*wetDay);
      float turn = atan(land.x,land.z)*.15915494309;
      float fracture = grain(vec2(turn*2.+altitude*.00067,altitude*.00064));
      float drift = grain(vec2(turn*4.-altitude*.0014,altitude*.00154)+fracture*.0023);
      float split = grain(vec2(turn*7.+altitude*.0011,altitude*.0068)+fracture*.004+drift*.003);
      vec2 face=land.xz+vec2(.78,-.39)*altitude;
      float scree = texture2D(shaleMap,face*vec2(.19,.17)+drift*.072).r-.105;
      float seam = fracture*.44+.4*split+.38*drift+.83*scree;
      float lip = .52*seam;
      float high = smoothstep(11.,39.,altitude + 5.*seam);
      float retained = slope.y + .145*high + .089*snowfall + lip + .025*slope.x;
      float ice = smoothstep(.733,.837,retained) * smoothstep(8.,24.,altitude+snowfall*9.);
      if(inlet) ice*=.16+.61*snowfall;
      float tree = (1.-smoothstep(6.,19.,altitude+8.*drift+6.*seam))*smoothstep(.35,.67,slope.y);
      vec3 cliff = mix(vec3(.048,.062,.094),vec3(.177,.161,.154),light);
      cliff *= clamp(.91+2.1*seam+.32*split,.32,1.75);
      cliff = mix(cliff,vec3(.031,.063,.071)*(.78+sunlit*.89+seam),tree);
      vec3 frost = mix(vec3(.207,.317,.43),vec3(1.14,1.05,.921),light);
      frost*=.82+.25*slope.y+.49*seam;
      // Keep the sunlit snow behind the antenna dishes below their white enamel.
      if(!resort) frost*=inlet?.46:.33;
      vec3 tone=mix(cliff,frost,ice);
      diffuseColor.rgb = tone*(.76+.26*high);
    `).replace(`#include <fog_fragment>`,`
      #ifdef USE_FOG
        float depth = fogDensity*vFogDepth;
        float air = 1.-exp(-depth*depth*mix(.251,resort?.036:.184,high));
        gl_FragColor.rgb = mix(gl_FragColor.rgb,fogColor,clamp(air+.059,.06,.95));
      #endif
    `)},t}function Xs(e,t){e.mats.spruce.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <fog_fragment>`,`
      #ifdef USE_FOG
        float depth=fogDensity*vFogDepth;
        gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-.401*depth*depth));
      #endif
    `)};let{position:n,normal:r}=t.attributes,i=new O(1,1),a=7288,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;for(let t=0;t<Us;t++){let a=t/Us,s=.43+.32*zs(a)+.31*Is(a),c=13.7+1.89*Ps(a)+2.6*Fs(a);for(let l=4;l<=10;l++){let u=t*Gs+l,d=n.getY(u);if(d<2||d>c||r.getY(u)<.55||o()>s*.53)continue;let f=(2.34+o()*3.13)*(1.21-d*.032),p=i.clone().scale(f*(.37+o()*.15),f,1),m=p.attributes.uv,h=Math.floor(o()*4);for(let e=0;e<4;e++)m.setX(e,(h+m.getX(e))*.25);e.put(p,n.getX(u),d+f*.44,n.getZ(u),o()>.45?0xb0bdbf:9016982,`spruce`,[0,a*2*Math.PI+o()*.53,0])}}}var $=2306106,Zs=6910841,Qs=0xe3dbc7,$s=0xffb65f,ec=0xe34223,tc=1252902,nc=[-1,1];function rc(e,t,n,r,i,a){for(let o of[!0,!1])e.box(t,n,r+i*.012,a*(o?.31:1),a*(o?1:.31),.018,0xffffff)}function ic(e,t){let{x:n,z:r,w:i,h:a,d:o,paint:s}=t,c=s<2;e.box(n,a/2,r,i,a,o,0xc2beb4,`wall`),e.box(n,a*.67,r,i+.06,a*.62,o+.06,7753785,`steel`);for(let t of[.27,2.78,a-.19])e.box(n,t,r,i+.19,.17,o+.17,$);for(let t of nc){let l=n+t*i/2,u=r+t*o/2,d=t<0?Math.PI:0;e.box(n-.8,.14+1.18,u+.055*t,4.55,2.6,.11,$),e.box(n-.8,1.23,u+.126*t,4.16,2.46,.06,8817033,`steel`);for(let r=1;r<=13;r++)e.box(n-.8,r*.18,u+.162*t,4.18,.021,.021,3818054);for(let r=0;r<4;r++)e.box(n-2.27+r*.98,1.66,u+.18*t,.8,.3,.035,tc,`glass`);e.box(n+2.44,1.24,u+.052*t,1.45,2.48,.15,ec,`steel`),e.box(n+2.44,1.74,u+.132*t,.87,.57,.028,tc,`glass`),e.box(n+2.1,.93,u+.178*t,.26,.036,.036,Qs);for(let r of nc){e.box(n+r*(i*.5-.2),a*.5,u+.06*t,.22,a,.19,$),e.cyl(n-.8+r*2.36,.55,u+.24*t,.068,1.09,0xffb228);for(let i=0;i<2;i++)e.cyl(n-.8+r*2.36,.72+i*.18,u+.24*t,.069,.09,$)}for(let[d,f,p]of[[!0,l,o],[!1,u,i]]){let i=(i,a,o,s,c,l,u=`plain`,p=.08)=>e.box(d?f+t*p:n+i,a,d?r+i:f+t*p,d?c:s,o,d?s:c,l,u),o=Math.ceil(p/.225);for(let e=0;e<o;e++)i((e+.5-o*.5)*p/o,(a+2.8)/2,a-2.84,p/o-.023,.083,[9462592,0xa07a56,0x9f7250,8409908,0xb8865c][(e*7+s)%5]);i(0,3.8,1.36,p-.82,.11,$,`plain`,.15);for(let e=0;e<8;e++){let t=p/8-.12,n=(e-3.5)*t,r=(e*7+s)%5<2;i(n,3.82,1.08,t-.09,.042,r?0xc9874c:3033430,r?`light`:`glass`,.23),i(n,4.07,.048,t,.046,$,`plain`,.262),r&&i(n,4.27,.08,t-.17,.05,0xffddad,`light`,.256)}i(0,3.06,.09,p,.36,Zs,`steel`,.21),d&&(i(0,1.6,1.25,p*.84,.12,1978943,`plain`,.075),e.label(c?`CABLE STATION`:`RIDGE 09`,l+t*.16,1.64,r,p*.61,.61,Qs,t*q),i(0,2.66,.16,2.5,.34,$,`plain`,.25),i(0,2.59,.065,2.26,.14,0xffcc73,`light`,.43))}c&&(e.box(n,5.42,u+t*.25,i*.81,1.41,.21,$),e.label(`S U M M I T`,n,5.43,u+t*.375,i*.63,.81,Qs,d));for(let r of nc){let a=n+r*i*.32;e.box(a,3.07,u+t*.155,1.15,.14,.29,$),e.box(a,3.01,u+t*.235,.98,.046,.128,0xffd49d,`light`)}for(let n=1;n<a;n+=1.27)e.cyl(l+.34*t,n,r-o*.43,.096,.067,$,`iron`),e.box(l+t*.16,n,r-o*.43,.33,.062,.05,$);e.rod([l+.34*t,a-.33,r-o*.43],[l+.68*t,a,r-o*.43],.076,Zs,`iron`);let f=.24,p=(i/2+.77)/Math.cos(f),m=a+.09+Math.sin(f)*p/2,h=[0,0,-t*f];e.box(n+t*(i/4+.385),m,r,p,.31,o+1.34,$,`steel`,0,h);for(let a=-5;a<=5;a++)e.box(n+t*(i/4+.385),m+.17,r+a*(o+1)/10,p,.083,.065,Zs,`steel`,0,h);e.box(l+t*.69,a+.08,r,.14,.27,o+1.49,$);for(let n=0;n<4;n++){let i=r+(n-1.5)*o*.29;e.rod([l,a-.8,i],[l+.68*t,a,i],.07,$)}e.box(l,a+.021,r,.155,.22,o+.08,6112815,`steel`);for(let t=0;t<5;t++)e.box(n,a+.16+t*.26,u,i*(1-t*.2),.28,.16,7819832,`steel`);e.cyl(l+.34*t,a/2,r-o*.43,.076,a,Zs,`iron`)}if(e.cyl(n+2.4,a+1.08,r-1.5,.24,2.46,$,`iron`),e.cyl(n+2.4,a+2.39,r-1.5,.355,.09,$),c){e.cyl(n-1,a+3.5,r,.085,5.26,Zs);for(let t=0;t<5;t++)e.cyl(n-1,a+4.25+t*.22,r,.033,1.94-t*.25,$,`plain`,`x`);e.cyl(n-1,a+6.21,r,.076,.14,0xff3b20,`light`)}}function ac(e,t){let{x:n,z:r,w:i,d:a,h:o,paint:s}=t,c=s?5794149:0xdbc4a2;e.box(n,o*.5,r,i,o,a,c,`steel`);for(let t of[.17,o-.13])e.box(n,t,r,i+.08,.22,a+.08,$);for(let t of nc){let l=r+t*a/2,u=n+t*i/2,d=t<0?Math.PI:0;e.box(n-i*.19,1.3,l+.04*t,i*.5,1.78,.075,tc);for(let r=0;r<12;r++)e.box(n-i*.19,.5+r*.14,l+.096*t,i*.47,.06,.13,Zs,`steel`,0,[t*.35,0,0]);e.box(n+i*.26,1.37,l+.039*t,i*.27,1.45,.095,$),e.box(n+i*.26,1.54,l+.104*t,i*.21,.32,.037,ec),e.label(`HIGH VOLTAGE`,n+i*.26,1.55,l+.129*t,i*.19,.16,Qs,d);for(let r=0;r<3;r++)e.cyl(n+i*.26+(r-1)*.145,1.17,l+.139*t,.041,.065,r?$s:4846288,`light`,`z`,8);for(let n of nc)e.box(u,1.32,r+n*(a/2-.09),.13,2.61,.15,$),e.box(u+t*.064,1.36,r+n*a*.37,.09,2.12,.088,Zs,`iron`);e.box(u+.04*t,1.46,r,.08,1.84,a*.64,c,`steel`),e.label(`09`,u+.094*t,1.45,r,1.01,1.09,s?Qs:$,t*q),e.cyl(n+t*i*.21,o+.073,r,.475,.17,$),e.cyl(n+t*i*.21,o+.16,r,.34,.04,Zs,`iron`);for(let a=0;a<7;a++)e.box(n+t*i*.21,o+.19,r+(a-3)*.096,.73,.033,.033,tc)}}function oc(e,t,n=43){let r=Ks(n);return Yt(e,r,Ys(t)),r}function sc(e,t,n){e.box(0,-2.66,0,2.37,.97,1.97,ec,`plain`,.15),e.box(0,-3.11,0,2.21,.21,1.79,$,`plain`,.08),e.box(0,-1.64,0,2.34,1.39,1.91,2374472,`glass`,.16),e.box(0,-.98,0,2.45,.2,2.02,$,`plain`,.077);for(let t of nc){e.box(0,-2.62,.997*t,.032,.82,.019,$),e.box(1.181*t,-2.61,0,.029,.89,.038,$),e.box(1.192*t,-2.35,0,.019,.077,1.79,Qs),e.box(.143*t,-2.69,t*1.029,.05,.253,.056,Zs,`iron`),e.cyl(.143*t,-2.791,t*1.038,.034,.045,$,`iron`,`z`,8),e.box(0,-3.211,.62*t,1.81,.054,.165,Zs,`steel`);for(let n=0;n<7;n++)e.box((n-3)*.17,-3.23,t*.43,.087,.052,.41,$);e.label(`RIDGE 09`,1.214*t,-2.75,.42,.57,.146,Qs,t*q),e.box(0,-2.34,t*.99,2.26,.078,.026,Qs),e.label(n,t*.71,-2.68,t*1.001,.46,.29,Qs,t>0?0:Math.PI),rc(e,-t*.76,-2.68,t*.997,t,.426);for(let n of[-1,0,1])e.box(n*1.02,-1.63,t*.95,.058,1.28,.049,$),e.box(t*1.17,-1.63,n*.76,.046,1.28,.054,$);for(let n of nc)e.box(.54*n,-1.96,t*.971,.91,.046,.042,Zs,`iron`),e.box(.45*n,-2.926,t*.985,.439,.047,.036,Qs),e.box(t*1.168,-1.96,.428*n,.042,.042,.716,Zs,`iron`);e.rod([t*.68,-.93,0],[.04,-.18,0],.063,Zs,`steel`),e.cyl(t*.23,0,0,.107,.144,$,`iron`,`z`),e.box(0,-.99,t*.99,.28,.072,.064,0xffca86,`light`)}return e.box(0,-.096,0,.79,.21,.21,$),e.build(t,!1)}function cc(e,t,n){let r=oc(t,n,70);Ss(e,n,18,16),Xs(e,r);let i=e=>10.8+.0011*e*e;for(let t of nc){let n=44*t;e.cyl(n,6.39,11,.57,12.78,5464688,`steel`,`y`,10,1),e.box(n,12.35,11,1.2,.55,8,$);for(let t of[8,14]){e.rod([n,9.36,11],[n,12.33,t],.14,Zs),e.box(n,12.55,t,4.6,.39,.35,Zs);for(let r=-3;r<=3;r++)e.cyl(n+r*.61,12.77,t,.245,.42,$,`iron`,`z`,9)}}for(let t of[8,14])for(let n=-52;n<52;n+=2)for(let r of[0,.42])e.rod([n,i(n)+r,t],[n+2,i(n+2)+r,t],r?.026:.039,$,`iron`,6);for(let t of nc){let n=t*19,r=-52*t;e.cyl(n,5,r,.93,10,Zs,`steel`,`y`,10,1.6),e.cyl(n,9,r,3,.45,$),e.ball(n,11,r,2.77,2.77,2.77,0xe5e6e1,`wall`),e.cyl(n-5,10,r,.106,20,$);for(let t=0;t<8;t++)e.cyl(n-5,6.63+t*1.63,r,.119,.83,ec);e.cyl(n-5,20.2,r,.12,.21,0xff351a,`light`)}e.build(t,!1);let a=[`09`,`04`,`02`,`07`].map(e=>sc(new Zt(n),t,e));return e=>a.forEach((t,n)=>{let r=(n%2?-1:1)*((e*2.68+(n%2?35:28)+Math.floor(n/2)*49)%98-49);t.position.set(r,i(r),n%2?8:14),t.rotation.x=Math.sin(e*.97+n*2)*.017})}var lc=2635328,uc=0xe09d31,dc=0xbabdb6,fc=3694698,pc=1055008,mc=0xc75329,hc=0xffbd63,gc=4587441,_c=8488840,vc=[-1,1];function yc(e,t){let n=new S({uniforms:{clockTime:t.skyTime,storm:t.water},vertexShader:`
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
      }`}),r=Yt(e,new O(280,214,86,88),n,0,-3.1,-45);r.rotation.x=-q}function bc(e,t,n){e.environment=t.sky,e.fog=new I(7837103,.006);let r=new _e(dc,7432024,1.65),i=new W(hc,2);i.target.position.set(0,0,-20),i.castShadow=!0,Object.assign(i.shadow.camera,{left:-58,right:58,bottom:-60,top:60,near:.2,far:195}),i.shadow.mapSize.set(2048,2048),i.shadow.normalBias=.024,i.shadow.bias=-18e-5,i.shadow.autoUpdate=!1,e.add(i,i.target,r);let a=K(e,0,-5,-55);oc(a,t),a.scale.set(3.24,.78,2.76),yc(e,t);let o=new Zt(t),s=(e,t,n,r,i,a,s=lc)=>o.box(e,t,n,r,i,a,s,`iron`),c=(e,t,n,r=hc,i=1.95)=>{o.ball(e,t,n,.125,.114,.125,r,`light`),o.plane(e,t,n+.16,i,i,r,`aura`)},l=(t,n,r,i,a,o)=>{let s=new L(i,a,o);return s.position.set(t,n,r),e.add(s),s};o.box(0,-2.5,-68,226,5,8,4541267,`wall`),o.box(0,-2.5,-56,116,5,32,7503749,`wall`),o.box(0,-.055,-56,116,.11,32,0x9b9f9c,`road`),s(0,-.13,-39.98,116,.22,.18,_c);for(let e=-17;e<=17;e++){let t=e*3.11;o.box(t,-1.64,-39.91,2.95,2.9,.14,e%3?8025968:9275265,`wall`),s(t,-1.76,-39.7,1.06,2.56,.37,pc);for(let e of vc){s(t+.32*e,-1.76,-39.47,.061,2.56,.105,lc);for(let n=0;n<3;n++)o.cyl(t+e*.396,-.74-.86*n,-39.386,.047,.07,_c,`iron`,`z`,8)}e%2==0&&(o.cyl(t,.224,-40.6,.22,.48,uc,`iron`),o.cyl(t,.47,-40.6,.28,.095,uc),s(t,.065,-40.6,.86,.122,.67)),s(t,.57,-40.4,.047,1.18,.047,_c),e%3==0&&(s(t,.178,-39.85,.29,.55,.34,lc),c(t,.28,-39.65,hc,1.02))}for(let e of[.53,1.1])s(0,e,-40.4,106,.044,.044,0xa7a999);for(let e of[-20.32,-7.86,7.86,20.32]){for(let t of vc)s(e+t*.39,-1,-39.02,.066,4.1,.066,uc);for(let t=0;t<11;t++)s(e,.31-t*.32,-39,.84,.052,.065,uc);o.put(new $e(.36,.079,8,30),e+1.4,1.08,-40.23,mc);for(let t of vc)s(e+1.4+t*.35,1.08,-40.14,.151,.12,.024,dc)}for(let e of n.blocks){if(Qt(o,e,4))continue;let{x:t,z:n,w:r,h:i,d:a,top:l,kind:u}=e,d=n+a*.5;if(u!==`receiver`&&u!==`reel`){if(o.box(t,l-i*.5,n,r,i,a,u===`gallery`?7504010:u===`radio`||u===`switch`?4805721:0xb1ada0,u===`deck`?`road`:[`switch`,`radio`,`pier`].includes(u)?`steel`:`wall`),u===`pier`){for(let e of vc)s(t+e*.69,.93,d,.098,i,.12);for(let e=0;e<4;e++)s(t,.39+e*.3,d+.028,1.28,.061,.04);s(t,i+.012,n,r+.045,.11,a+.045,lc),o.plane(t,.019,n,3.4,2.6,0,`shade`,0,!0)}if(u===`tower`){o.label(`05`,t,7.1,d+.036,3.55,4.35,mc),s(t,l,n,r+.21,.25,a+.16);for(let e of vc)s(t+e*2.76,5.92,d+.12,.16,12.16,.16,_c);for(let e of vc)s(t+e*.74,13.5,d-1,.13,3.2,.13);for(let e=0;e<9;e++)s(t,12.42+e*.275,d-1,1.58,.05,.06);s(t,15,d-1,2.23,.19,2.3),c(t,15.47,d-1,gc,3.8);for(let e=0;e<13;e++)s(t-2.04+Math.sin(e*8)*.13,11-e*.46,d+.028,.085,.97,.045,8480859);c(t,3.8,d+.26)}}}for(let e=-2;e<=2;e++){let t=e*8.48;s(t,3.11,-51.38,7.88,6.21,.41),o.box(t,2.87,-51.15,7.42,5.45,.18,8554891,`steel`);for(let e=0;e<28;e++)s(t,.24+e*.195,-51.032,7.45,.044,.048,4605768);for(let e of vc)s(t+e*3.93,3.71,-50.91,.23,7.46,.56),s(t+e*3.93,.51,-50.61,.26,.94,.077,uc);s(t,5.96,-50.86,2.35,.13,.84),o.box(t,5.87,-50.48,1.94,.11,.085,hc,`light`),o.plane(t,5.85,-50.23,5.9,3.45,hc,`aura`),e%2==0&&l(t,5.62,-49.91,hc,62,13)}s(0,6.48,-50.94,45,.24,1.52);for(let e=-14;e<=14;e++)s(e*1.56,7.11,-50.25,.052,1.25,.063,_c);for(let e of[6.97,7.68])s(0,e,-50.25,44,.063,.063,_c);s(0,8.93,-55,46,.49,11,fc);for(let e=0;e<65;e++)s(e*.701-22.48,9.22,-55,.088,.21,11,3163210);o.box(12.91,9.96,-52,17.6,4.8,6.55,dc,`wall`),o.box(12.91,10.59,-48.62,17.46,2.66,.23,2503223,`glass`);for(let e=0;e<16;e++){let t=4.94+1.05*e;o.box(t,10.63,-48.43,.98,2.44,.072,e%4?0xf5c780:9729888,e%4?`light`:`glass`),s(t,9.65+e%3*.22,-48.32,.99,.75,.18,e%2?4606534:lc),s(t+.5,10.56,-48.29,.074,2.9,.125)}s(12.9,12.39,-52,18.51,.34,7.99,fc);for(let e=0;e<4;e++){let t=6.82+e*3.91;s(t,14.04,-51,.088,4.6-e*.42,.08),s(t,14.65,-51,1.34,.055,.08)}for(let e of vc){let t=34*e;for(let e of vc)s(t+4.35*e,3.85,-46,.51,7.69,.89,uc),s(t+4.35*e,.58,-46,.73,1.16,1.34);s(t,7.73,-46,10.11,.9,1.29,uc),s(t,7.21,-46,1.56,.7,1.24);for(let e of vc)s(t+e*.25,5.93,-46,.039,2.55,.065);s(t,4.59,-46,.62,.7,.61,uc);for(let t=0;t<9;t++)o.rod([e*(30+t*.39),.71+t*.96,-42],[e*(30+(t+1)*.39),.71+(t+1)*.96,-42],.12,t%2?mc:dc);for(let t=0;t<13;t++){let n=e*(32+5.41*t),r=2.4+t*13%7;o.box(n,r*.5,-68,5.36,r,8,6647929,`wall`);for(let e=0;e<4;e++)o.box(n+e-1.4,r-1.2,-63.93,.66,.56,.1,(t+e)%3?6644833:hc,(t+e)%3?`glass`:`light`)}}o.cyl(-61,7,-61,3.31,19,dc,`wall`,`y`,14,2.03),o.cyl(-61,13.2,-61,2.55,2.62,mc),o.cyl(-61,16.73,-61,3.6,.47,lc),o.cyl(-61,18,-61,2.1,2.37,0xfabb6c,`light`),o.cyl(-61,19.32,-61,2.6,1.3,lc,`iron`,`y`,16,.2),c(-61,18,-58.8,hc,7),o.box(0,-2.2,27,32,4.5,10,6911349,`wall`);for(let e=-9;e<=9;e++)s(e*1.68,3.853,22.14,.042,.68,.043,_c);s(0,4.183,22.14,30.34,.046,.053,_c);for(let e of vc)s(e*6.55,4.94,23,.25,4.1,.24),s(e*6.55,5.8,23.26,.095,.27,.62),c(e*6.55,5.57,23.46,hc,1.42);let u=-1.35,d=22.83;o.box(u,4.044,d,1.07,.62,.64,pc,`iron`,.038),o.box(u,4.06,23.162999999999997,.684,.314,.064,1060153,`glass`);for(let e=0;e<36;e++)o.box(-1.6400000000000001+e*.0166,4.044,23.200999999999997,.008,.043+.165*Math.sin(e*2.61)**6,.014,5627900,`light`);for(let e of vc){o.cyl(u+e*.43,4.08,23.189999999999998,.066,.085,8622746,`iron`,`z`);for(let t=0;t<6;t++)s(u+e*.39,3.19+t*.058,23.319999999999997,.29,.026,.019)}o.plane(-1.76,3.012,23,3.8,1.94,0,`shade`,0,!0),o.label(`RELAY`,-1.2530000000000001,4.27,23.159999999999997,.315,.048,dc),o.label(`BP-01`,-1.3,4.363,22.781,.31,.118,9678004,0,!0);for(let e of vc){o.box(u+.47*e,4.344,d,.091,.05,.613,lc,`gun`,.012),s(u+.351*e,4.06,23.191999999999997,.016,.346,.03,_c),s(u,4.06+e*.169,23.191999999999997,.71,.018,.03,_c),o.cyl(u+.431*e,4.08,23.244,.051,.031,lc,`gun`,`z`,24),o.cyl(u+.431*e,4.08,23.262999999999998,.038,.008,pc,`rubber`,`z`,24);for(let t=0;t<15;t++){let n=t*.34-.81;o.box(u+.431*e+Math.cos(n)*.083,4.08+Math.sin(n)*.083,23.162999999999997,.004,t%5?.009:.016,.014,dc,`plain`,0,[0,0,n-q])}o.box(u+.432*e,4.106,23.269,.005,.024,.007,uc,`light`);for(let t=0;t<7;t++)s(u+.534*e,3.919+.047*t,d,.036,.014,.433,5400181);for(let t of vc)o.box(u+.468*e,4.046+.252*t,23.147,.093,.074,.031,lc,`gun`,.007),o.cyl(u+.468*e,4.046+.252*t,23.165999999999997,.017,.016,_c,`iron`,`z`,6),o.cyl(u+.47*e,4.367,d+.224*t,.02,.019,_c,`iron`,`y`,6);s(u+.443*e,3.902,23.198999999999998,.027,.179,.06,_c),o.rod([u+.443*e,3.974,23.217],[u+.443*e,3.949,23.273999999999997],.014,_c)}for(let e=0;e<11;e++)o.box(-1.639+.058*e,3.807,23.177999999999997,.042,.042,.052,[4,8].includes(e)?mc:5664889,`gun`,.01);for(let e=0;e<7;e++)o.box(-1.6420000000000001+e*.027,4.271,23.163999999999998,.014,.019,.022,e<4?gc:lc,e<4?`light`:`iron`);for(let e=0;e<9;e++)o.cyl(-1.7400000000000002,4.365+e*.013,d,.031,.011,_c,`gun`);let f=K(e,u,4.061,23.22),p=new Zt(t);p.box(0,0,0,.003,.281,.007,0xc4f8ff,`light`),p.build(f,!1),o.cyl(-1.7400000000000002,4.65,d,.014,1.11,lc),o.label(`05`,u,3.34,23.319999999999997,.32,.25,dc);for(let e=0;e<8;e++)o.put(new $e(.438,.051,6,32),-2.51,3.076+e*.1,22.88,pc,`iron`,[q,.014*e,.02]);for(let e of vc){let t=e*5.57;o.box(t,3.008,26.99,.442,.012,8.864,pc,`iron`);for(let e=0;e<78;e++)s(t,3.023,22.652+e*.113,.401,.023,.053,_c);for(let t=0;t<17;t++)o.box(e*5.932,3.011,23.05+t*.47,.115,.024,.316,uc,`plain`,0,[0,.43*e,0]);if(e===1)for(let e=0;e<4;e++){let t=3.43+e*.26;o.cyl(0,t,31.284,.091,13.67,e%2?_c:fc,`gun`,`x`);for(let e of[-6,-4,-2,0,2,4,6])o.cyl(e,t,31.284,.115,.126,lc,`iron`,`x`)}s(e*4.85,4.6,31.338,.141,3.03,.22,lc),s(e*4.85,5.93,31.055,1.82,.151,.511,_c),o.box(e*4.85,5.84,31.019,1.67,.079,.16,hc,`light`),o.plane(e*4.85,5.785,30.854,2.07,.67,hc,`aura`,Math.PI)}o.label(`PORT AUTHORITY`,0,5.262,31.38,4.57,.559,dc,Math.PI),o.label(`KEEP CLEAR`,4.564,3.027,26.254,1.635,.249,uc,Math.PI,!0);let m=4.5,h=27.45;o.plane(m,3.015,h,3.9,2.69,0,`shade`,0,!0),o.box(m,3.048,h,1.57,.085,1.147,lc,`iron`,.02),o.box(m,4.051,h,1.43,.081,1.057,fc,`iron`,.022),o.box(m,3.91,26.944,1.219,.284,.052,lc,`iron`,.011),o.label(`GATE`,4.719,3.918,26.909,.47,.141,dc,Math.PI),o.label(`05`,4.25,3.913,26.909,.252,.203,uc,Math.PI),o.label(`CONTROL`,4.69,3.51,26.949,.46,.073,dc,Math.PI);for(let e of vc){for(let t of vc)o.cyl(m+e*.714,3.098,h+t*.477,.033,.032,_c,`iron`,`y`,6),o.cyl(m+e*.54,3.91+.099*t,26.904,.015,.03,_c,`iron`,`z`,6);o.box(m+.647*e,3.577,26.942,.057,.9,.056,_c,`iron`,.011),o.box(3.795,3.58,h+.456*e,.054,.885,.069,_c,`iron`,.009)}for(let e=0;e<6;e++)s(4.279,3.249+e*.071,26.94,.414,.026,.07,lc);o.box(3.8,3.573,h,.088,.779,.79,lc,`iron`,.016),o.cyl(3.735,3.688,h,.193,.047,pc,`iron`,`x`,32),o.cyl(3.698,3.688,h,.175,.042,0xaeafa2,`plain`,`x`,32);for(let e=-7;e<=7;e++){let t=e*.305;o.rod([3.674,3.688+.13*Math.cos(t),h+.13*Math.sin(t)],[3.674,3.688+.159*Math.cos(t),h+.159*Math.sin(t)],.005,e<5?lc:mc)}o.cyl(3.654,3.688,h,.028,.049,_c,`iron`,`x`,9);let g=K(e,3.662,3.688,h),_=new Zt(t);_.box(0,.066,0,.009,.131,.013,mc),_.build(g,!1),s(3.742,3.322,h,.048,.126,.648,pc);for(let e=0;e<11;e++)o.box(3.708,3.323,27.195999999999998+e*.051,.019,.057,.032,e<7?9822658:3490886,e<7?`light`:`plain`);for(let e=0;e<3;e++)o.cyl(4.544+e*.145,3.326,26.924,.053,.064,pc,`iron`,`z`),o.cyl(4.544+e*.145,3.326,26.882,.042,.041,[mc,hc,gc][e],e===1?`light`:`iron`,`z`);let v=K(e,m,4.16,h);v.rotation.set(-.46,-2.16,0,`YXZ`),o.cyl(m,4.129,h,.236,.18,lc,`gun`,`y`,24),_.cyl(0,0,.088,.19,.339,fc,`gun`,`z`,18),_.cyl(0,0,.273,.205,.065,_c,`iron`,`z`,24),_.cyl(0,0,.357,.109,.113,pc,`gun`,`z`,18);for(let e=0;e<8;e++){let t=e*Math.PI/4;_.cyl(.162*Math.cos(t),.162*Math.sin(t),.318,.02,.041,lc,`iron`,`z`,6)}_.build(v,!1);let y=K(v,0,0,.506);_.put(new $e(.338,.032,12,48),0,0,0,mc,`gun`);for(let e=0;e<6;e++){let t=e*Math.PI/3;_.rod([0,0,-.043],[.338*Math.cos(t),.338*Math.sin(t),0],.017,mc,`gun`,8,.027),_.ball(.315*Math.cos(t),.315*Math.sin(t),.001,.041,.041,.033,mc,`gun`)}_.cyl(0,0,-.083,.053,.208,_c,`iron`,`z`),_.cyl(0,0,-.012,.088,.105,mc,`gun`,`z`,24),_.cyl(0,0,.05,.056,.039,lc,`iron`,`z`,6),_.cyl(0,0,.077,.031,.019,_c,`iron`,`z`,12),_.cyl(.336,0,.064,.018,.141,_c,`iron`,`z`),_.cyl(.336,0,.151,.031,.104,pc,`rubber`,`z`),_.cyl(.336,0,.211,.027,.02,uc,`iron`,`z`),_.build(y,!1),l(-2.55,5.12,23.4,hc,4.6,5.5);let b=l(3.27,4.55,26.428,0xffab60,0,3.44),x=l(u,4.34,23.319999999999997,4774655,3,2.2),S=po();o.build(e,!0,S);let C=K(e,0,0,-50.55),w=new Zt(t);for(let e=0;e<19;e++)w.box((e-9)*.4,3.34,0,.4,.35,.26,e%2?uc:pc);return w.build(C,!1),{sky:r,marks:S,sun:i,update(e,t){let n=e.stage===2?e.disarm/e.duration:0;y.rotation.z=-n*Math.PI*2,g.rotation.x=-1.71+n*3.021,C.position.y=-2.92*n,f.position.x=u+.314*(e.tuned?1:e.disarm?2*e.disarm/e.duration-1:Math.sin(t*2.8)),x.intensity=e.tuned?.35:2.66+1.41*Math.sin(t*4),b.intensity=e.stage===2?3.67+.67*Math.sin(t*5.1):1.74}}}var xc=2635067,Sc=0xa1b1ae,Cc=0xffab48,wc=1120543,Tc=0xcc5324,Ec=0xe2e3dd;function Dc(e,t,n,r,i,a){let o=K(e,n,r,i),s=K(o),c=new Zt(t);s.scale.setScalar(a);let l=new et(Array.from({length:11},(e,t)=>new H(t*.5,t*t*.016)),32),u=Yt(s,l,new _({color:0xedebe1,metalness:.19,roughness:.63,side:2}));u.receiveShadow=!0;for(let e=0;e<32;e++){let t=e*Math.PI*2/32,n=Math.cos(t),r=Math.sin(t);c.rod([n*.53,-.33,r*.53],[5*n,1.62,5*r],.048,Sc,`iron`),e%8==0&&c.rod([5*n,1.61,5*r],[0,4.7,0],.051,xc)}for(let[e,t,n]of[[5,1.62,Ec],[4.94,1.49,Tc],[3.02,.38,Sc]])c.put(new $e(e,.074,7,32),0,t,0,n,`gun`,[q,0,0]);return c.cyl(0,4.7,0,.36,.67,xc,`gun`),c.cyl(0,5.1,0,.34,.18,Tc),c.cyl(0,-.35,0,.86,.69,xc),c.build(s,!1),s.rotation.x=1.1,o}function Oc(e,t,n){e.environment=t.sky,e.fog=new I(0x9aafb3,.006);let r=new _e(Ec,9404021,1.55),i=new W(Cc,3);i.target.position.set(0,0,-21),i.castShadow=!0,Object.assign(i.shadow.camera,{left:-65,right:65,bottom:-58,top:58,near:.1,far:200}),i.shadow.mapSize.set(2048,2048),i.shadow.normalBias=.029,i.shadow.bias=-18e-5,i.shadow.autoUpdate=!1,e.add(r,i,i.target);let a=K(e,0,-1,-22);oc(a,t),a.scale.set(2.3,1.39,2.5);let o=new Zt(t);Ss(o,t);let s=o.build(e,!1);s.position.set(0,-4,-17),s.scale.set(1.4,1.3,1.75);let c=new Zt(t);kc(e,t,c),c.box(0,-13,-53,67,26,30,7895664,`wall`),c.box(0,-.081,-53,68,.16,30,0xc4c9c4,`road`),c.box(0,-12,31,36,24,24,9608856,`wall`),c.box(0,-21,0,268,1,282,3755094,`glass`);let l=[];function u(t,n,r,i,a=49){let o=new L(i,a,13);o.position.set(t,n,r),e.add(o),c.plane(t,n,r,4,3,i,`aura`)}for(let r of n.blocks){if(Qt(c,r,3))continue;let{x:n,z:i,w:a,d:o,h:s,top:d,bottom:f,kind:p}=r,m=p===`deck`,h=[`wing`,`hut`].includes(p);if(c.box(n,d-s/2,i,a,s,o,m?0x9a9d9b:p===`crate`?8483676:0xa5b1b4,m?`road`:p===`crate`?`steel`:`wall`),h){let r=i+o*.5;c.box(n,d+.05,i,a+.39,.27,o+.54,xc,`steel`),c.box(n,d-1.7,r+.036,a,2.09,.11,xc);for(let e=-a/2+1;e<a/2;e+=2){c.box(n+e,d-1.67,r+.13,1.86,1.77,.09,3426640,`glass`),c.box(n+e,d-1,r+.185,1.41,.036,.02,(e+1)%3?7572104:0xffc27b,`light`),c.box(n+e,d-1.58,r+.19,.033,1.91,.02,xc),c.box(n+e,1.39,r+.077,1.97,2.69,.16,e%5?5661808:9005642,`steel`),c.box(n+e,.36,r+.17,1.97,.19,.02,0xf49137);for(let t=0;t<5;t++)c.box(n+e,1.24+t*.131,r+.169,1.03,.053,.035,wc)}c.box(n,d-.42,r+.092,a,.36,.18,Tc,`steel`);for(let e of[-1,1]){let t=n+e*(a/2-.55);c.cyl(t,d*.5,r+.31,.154,d,xc,`iron`),c.box(t,d-.56,r+.47,1.17,.15,.23,0xffdb99,`light`),c.plane(t,d-.56,r+.62,3.5,2.9,Cc,`aura`)}if(p===`wing`)c.cyl(n,10,i,2.63,3,xc,`steel`),c.cyl(n,12,i,1.13,2.2,Sc,`iron`),l.push(Dc(e,t,n,14.04,i,1.35)),c.label(`16`,n,3.54,r+.26,3.4,2.2,Ec);else{c.box(0,3.56,r+.24,10.7,1.8,.22,xc),c.label(`ARRAY 16`,0,3.55,r+.37,8.9,1.49,Ec);for(let e=-3;e<=3;e++)c.box(e*4.7,6.23,i,2.46,1.19,1.74,7504003,`steel`),c.cyl(e*4.7,6.86,i,.77,.14,xc)}}if(p===`crate`){for(let e of[-1,1]){c.box(n+e*a*.38,s*.5,i,.136,s+.033,o+.092,xc,`steel`);for(let t=0;t<4;t++)c.box(n+e*a*.38,.26+t*.24,i+o/2+.056,.06,.11,.026,Cc)}c.label(`SECTOR 03`,n,s*.74,i+o/2+.014,a*.54,.23,Ec),c.plane(n,.035,i,a*2.1,o*2.3,0,`shade`,0,!0)}if(p===`lip`){c.box(n,d+.019,i,a+.02,.063,o+.04,xc,`steel`);for(let e=-a/2+.16;e<a/2;e+=.4)c.box(n+e,d-.082,i+o/2+.016,.21,.092,.015,Tc,`iron`,0,[0,0,.15]),c.cyl(n+e,d-.27,i+o/2+.017,.029,.041,xc,`iron`,`z`,6)}if(p===`post`&&(c.box(n,d,i,1.45,.44,.68,xc,`steel`),c.box(n,d,i+.36,1.28,.32,.07,0xffdf99,`light`),u(n,d-.31,i+.52,Cc,96)),p===`console`){c.box(n,d+.11,i,1.23,.218,.54,wc,`gun`,.05),c.box(n,d+.38,i+.12,1.06,.52,.09,xc,`iron`,.024),c.box(n,d+.38,i+.066,.91,.397,.04,535865,`glass`),c.label(`UPLINK`,n,d+.39,i+.032,.74,.164,7796731,Math.PI),c.box(n,d-.57,i-.421,1.34,.89,.053,5135452,`steel`);for(let e of[-1,1]){c.box(n+e*.72,d-.55,i,.084,1.07,.87,xc,`steel`),c.box(n+e*.72,d-.21,i-.45,.084,.156,.055,Tc),c.cyl(n+e*.59,d+.39,i+.203,.013,.65,xc,`iron`),c.cyl(n+e*.59,d+.79,i+.203,.007,.24,wc,`iron`);for(let t=0;t<3;t++)c.cyl(n+e*.59,d+.12+t*.056,i+.203,.021,.033,Sc,`iron`);for(let t=0;t<5;t++)c.box(n+e*.34,d-.35-t*.094,i-.456,.43,.048,.051,wc,`iron`);for(let t of[-1,1])for(let r of[-1,1])c.cyl(n+e*.338+t*.249,d-.56+.356*r,i-.455,.021,.023,Sc,`iron`,`z`,6)}for(let e=0;e<6;e++)c.box(n-.225+e*.09,d+.235,i-.069,.064,.022,.044,Sc,`gun`,.004),c.box(n-.225+e*.09,d+.249,i-.063,.029,.002,.008,wc);for(let e=0;e<2;e++){let t=t=>[n-.59-.42*(1-Math.cos(Math.PI*t/24)),d+.12-1.17*t/24,i+.018+e*.14-.28*Math.sin(t*Math.PI/24)];for(let n=0;n<24;n++)c.rod(t(n),t(n+1),.021,e?Tc:wc,`rubber`,8)}c.label(`BP-01`,n,d-.184,i-.458,.31,.071,0xe4dcc1,Math.PI),u(n,d+.63,i-.2,3131361,5);for(let e=0;e<10;e++)c.box(n-.54+e*.117,d+.224,i-.15,.083,.016,.085,e%4?Sc:Cc)}}for(let e of[-1,1]){let t=30*e;for(let e=0;e<3;e++){let n=2*Math.PI*e/3,r=n+2*Math.PI/3;for(let e=0;e<11;e++){let i=(e,n)=>[t+Math.cos(e)*(1.25-n*.029),n,-43+Math.sin(e)*(1.25-n*.029)],a=e*2.3,o=e%2?Ec:Tc;c.rod(i(n,a),i(n,a+2.3),.112,o),c.rod(i(n,a),i(r,a+2.3),.054,o),c.rod(i(n,a),i(r,a),.071,o)}}c.cyl(t,25.51,-43,.184,.66,0xff4121,`light`),c.plane(t,25.51,-43,5,5,0xff3110,`aura`);let n=e*9.93;c.box(n,6.86,32.6,.28,13.72,.28,xc,`steel`),c.box(n,13.51,32.6,3.09,.19,.24,xc,`steel`),c.box(e*30.93,17.72,-43,3.13,.18,.25,xc,`steel`);for(let e of[-1,1])c.rod([n,11.81,32.6],[n+e*1.24,13.44,32.6],.055,xc,`iron`),c.rod([n,7.43,32.6],[n+e*2.9,0,33.5],.034,Sc,`iron`);for(let t=0;t<4;t++)for(let[n,r,i]of[[e*(9+t*.62),13.8,32.6],[e*(30+t*.62),18,-43]]){c.cyl(n,r-.136,i,.046,.317,Sc,`iron`);for(let e=1;e<4;e++)c.cyl(n,r-.061*e,i,.084,.032,4744293,`glass`)}for(let t=0;t<4;t++){let n=n=>[e*(30-n*.5+t*.62),18-6.82*Math.sin(Math.PI*n/42)-n*.1,-43+n*1.8];for(let e=0;e<42;e++)c.rod(n(e),n(e+1),.025,wc,`iron`,5)}for(let t=-18;t<=18;t++)c.box(t*1.35,.016,-49+e*7.4,1,.022,.081,0xf5dbac);for(let t=0;t<4;t++){let n=e*(6.19-t*.139);c.cyl(n,6.092,26.58,.049,7.66,xc,`iron`,`z`);for(let e=0;e<6;e++)c.cyl(n,6.092,23+e*1.32,.057,.091,Sc,`iron`,`z`)}c.box(0,6.007,26+e*2.66,12.68,.012,.057,0xd7b57e),c.box(e*4.5,6.006,26,.046,.01,6.99,0xdaab60),c.box(e*5,8.63,31.32,1.57,.12,.15,0xffb94e,`light`)}for(let e=-16;e<=16;e++){let t=e*2;if(c.cyl(t,.51,-38.49,.037,1.01,Sc),e<16)for(let e of[.54,1.02])c.cyl(t+1,e,-38.49,.031,2,xc,`iron`,`x`);c.box(t,.042,-38.24,.98,.073,.21,e%2?wc:0xdfac45)}for(let e=0;e<63;e++)c.box(-15.52+e*.5,6.009,22.72,.22,.018,.31,0xc89f5e,`plain`,0,[0,-.58,0]),c.box(-15.52+e*.5,6.012,30.54,.39,.018,.29,xc,`steel`);for(let e=0;e<9;e++)c.box(0,6.004,23.24+e*.89,12.98,.008,.012,xc);let d=po();c.build(e,!0,d);let f=new L(0xff3917,0,16,2);f.position.set(0,3.8,-55),e.add(f);let p=Yt(e,new Ve(5.2,.12,.08),new lt({color:0xff4014}),0,2.55,-58.49),m=[];for(let n=0;n<14;n++){let r=new Se(new ce({map:t.glow,color:0xa3b5c4,transparent:!0,depthWrite:!1,opacity:.16}));r.position.set((n-7)*10,-8-n%4*1.86,-10+Math.sin(n)*13),r.scale.set(59,16,1),e.add(r),m.push(r)}return{marks:d,sun:i,sky:r,update(e,t){p.visible=!!(e.alertTime||e.stage===2),f.intensity=p.visible?119+65*Math.sin(t*4.5):0,l.forEach((e,n)=>e.rotation.y=(n?-.59:.61)+.32*Math.sin(t*.11+n*1.25)),m.forEach((e,n)=>e.position.x=(n-7)*10+Math.sin(.08*t+n)*9)}}}function kc(e,t,n){let r=Cs(t);function i(t,n,i,a,o,s,c,l=!1){let u=Math.ceil(a/.48),d=new O(a,1,u,38),f=d.attributes.position;for(let e=0;e<f.count;e++){let t=Math.floor(e/(u+1))/38,n=f.getX(e),r=n+c,i=Math.sin(.41*r+t*.9)+.64*Math.sin(.79*r+2.63*t)+.33*Math.cos(2.16*r+2*t),a=Math.sin(t*29+1.17*i+.22*r)+.57*Math.sin(t*52+.67*r+i)+.62*Math.sin(.21*r+t*8),d=Math.sin(51*r+14*t)*.12+Math.sin(9*r+79*t)*.067,p=(l?1.6:0)+t*(l?10:4.4)+.83*Math.min(1,t*8)*Math.sin(.6*r+t*5.4)+(1.29*i+.34*a+d)*Math.min(1,t*9)+Math.min(1,6*t)*2.45,m=o+(s-o)*t+(l?1.3*i+.6*Math.cos(.26*r):.72*i+.14*a+d)*Math.min(1,t*7);f.setXYZ(e,n+d,m,p)}d.computeVertexNormals();let p=d.attributes.normal,m=[];for(let e=0;e<p.count;e++){let t=Math.max(0,p.getY(e)),n=Math.max(0,1+f.getY(e)/23),r=(.049+.49*we.smoothstep(t+.19*Math.cos(f.getX(e)*4.7),.41,.88))*(.26+.74*n)*(.9-.25*p.getX(e));m.push(.79*r,.897*r,r)}d.setAttribute(`color`,new w(m,3));let h=Yt(e,d,r,t,0,n);h.rotation.y=i}i(0,-37.98,0,68,-.66,-22.5,1),i(0,18.99,Math.PI,37,-.44,-22,3),i(0,-67.5,0,157,-3.7,-24,11,!0),n.box(0,-.42,-37.57,68.2,.83,.55,4674912,`wall`);for(let e of[-1,1]){n.box(e*68,-13.92,-16,68,19.72,175,4608091,`wall`),n.box(0,-13.91,-91,148,19.74,49,3753555,`wall`),i(33.83*e,-14,-e*q,108,-3.57,-23,5+e,!0),i(33.6*e,-52,e*q,30,-.47,-22,13+e);for(let t=0;t<5;t++){let r=e*(4.28+t*6.65);n.box(r,-.96,-37.39,.48,1.91,.704,Sc,`wall`),n.box(r,-.39,-37.1,1.11,.22,.324,xc,`iron`),n.box(r,-.403,-36.925,.78,.107,.057,Cc,`light`)}}}function Ac(e){let t=[],n=[],r=[],i=[],a=896+e.id,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296,s=new Set([`district`,`goods`,`lodge`,`hall`,`plant`,`filter`,`warehouse`,`container`,`bank`,`wall`,`bay`,`cover`]);for(let a of e.blocks)if(!(a.bottom>0||!s.has(a.kind)))for(let e of[!0,!1])for(let s of[-1,1]){let c=e?a.w:a.d;if(c<1.95||a.kind===`wall`&&(e?s*a.z>0:s*a.x>0))continue;let l=o()*6.28,u=Math.ceil(c/.53),d=t.length/3;for(let f=0;f<=u;f++){let p=c*f/u,m=p-c*.5,h=Math.min(1,f*.53,(u-f)*.53),g=h*(.48+.32*o()+.21*Math.sin(p*1.26+l)+.13*Math.sin(p*3.22+l)),_=Math.max(.01,(s===1?.165:.125)*g),v=.13+.36*g;for(let c=0;c<4;c++){let l=[-.045,.098,v*.74,v+.066][c],u=[_*.84,_,_*.31,-.023][c]-.024*(1-h),p=a.x+(e?m:s*(a.w*.5+l)),g=a.z+(e?s*(a.d*.5+l):m);t.push(p,u,g);let y=[.42,.82,.68,.32][c]*(.84+.16*o());if(n.push(y*.83,y*.91,y),r.push(p*.52,g*.52),f===0||c===0)continue;let b=d+f*4+c;e===s>0?i.push(b-5,b-4,b-1,b-1,b-4,b):i.push(b-5,b-1,b-4,b-1,b,b-4)}}}let c=new B;return c.setAttribute(`position`,new w(t,3)),c.setAttribute(`uv`,new w(r,2)),c.setAttribute(`color`,new w(n,3)),c.setIndex(i),c.computeVertexNormals(),c}function jc(e,t,n){t.windrow??=new _({roughness:.92,vertexColors:!0,normalMap:t.road.normalMap,normalScale:new H(.4,.4)});let r=new De(Ac(n),t.windrow);return r.name=`Snow / roadside banks`,r.receiveShadow=!0,r.visible=!1,e.add(r),r}var Mc=[-1,1],Nc=e=>()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296;function Pc(e){let t=Nc(83815),n=qt(1024,1024,e=>{let n=(t,n,r,i,a,o)=>{e.beginPath(),e.moveTo(r,i),e.lineTo(a,o),e.strokeStyle=t,e.lineWidth=n,e.stroke()};e.fillStyle=`#533924`,e.fillRect(0,0,1024,512);for(let r=0;r<8;r++){e.save(),e.translate(128+r%4*256,128+256*Math.floor(r/4));let i=6.28*t(),a=t()*32-16,o=t()*24-12,s=(n,r)=>{e.beginPath();for(let s=0;s<=112;s++){let c=s*Math.PI/56,l=n*(1+.047*Math.sin(c*3+i)+.02*Math.cos(c*7-i)+.015*Math.sin(c*13+i))+t()*1.45;e.lineTo(a*r+l*Math.cos(c),o*r+l*Math.sin(c)*.97)}e.closePath()};s(113,0),e.fillStyle=`#eed09c`,e.fill(),s(96,.35),e.fillStyle=[`#d8a16e`,`#c99057`,`#dfb07a`,`#c88e5a`][r%4],e.fill();for(let n=4;n<108;n+=1.8+2.7*t())s(n,1-n/109),e.strokeStyle=t()<.35?`#7c411eaa`:`#8a4d2767`,e.lineWidth=t()*1.74+.57,e.stroke();for(let e=0;e<4;e++){let r=i+1.68*e+.64*t(),a=e===0?37+t()*31:68+44*t(),o=121*Math.cos(r),s=121*Math.sin(r);for(let e=0;e<9;e++){let i=121-(121-a)*(e+1)/9,c=i*Math.cos(r)+t()*4-2,l=i*Math.sin(r)+t()*4-2;n(`#482817`,3.3-e*.33,o,s,c,l),e===4&&n(`#5a331d`,1.5,c,l,c-17*Math.cos(r+.39),l-17*Math.sin(r+.39)),o=c,s=l}}e.restore()}for(let r=0;r<8;r++){let i=512+r*64;e.fillStyle=[`#c58e5b`,`#b88150`,`#cc9b66`,`#d0a671`,`#b78655`][r%5],e.fillRect(0,i,640,64);let a=130+t()*392;for(let n=0;n<83;n++){let r=t()*64;e.strokeStyle=t()<.58?`#5a301a40`:`#f7e4b146`,e.lineWidth=.4+t()*1.3,e.beginPath();for(let o=0;o<=640;o+=6){let s=r-32,c=s*Math.exp(-((o-a)**2/1600+s**2/147))*.98;e.lineTo(o,i+r+c+Math.sin(.042*o+n*.11)*1.08+t()*.78)}e.stroke()}for(let t=0;t<4;t++)e.beginPath(),e.ellipse(a,i+33,9+6*t,3+2.1*t,.035,0,2*Math.PI),e.fillStyle=e.strokeStyle=`#6d3e24a5`,t||e.fill(),e.stroke();e.fillStyle=`#4c301d`,e.fillRect(0,i,640,3),e.fillStyle=`#ffdaa4`,e.fillRect(0,i+3,640,2);for(let t of[14,625])for(let r of[14,49])e.beginPath(),e.arc(t,i+r,3.8,0,2*Math.PI),e.fillStyle=`#48382b`,e.fill(),n(`#dbc9ad`,1.7,t-2,i+r-2,t+2,i+r-2)}let r=Float32Array.from({length:65536},()=>t()-.5),i=(e,t,n)=>{let i=e/n,a=t/n,o=Math.floor(i),s=Math.floor(a),c=o+s*256,l=i-o,u=a-s;return(1-u)*((1-l)*r[c]+l*r[c+1])+u*((1-l)*r[c+256]+l*r[c+257])},a=e.getImageData(0,0,1024,1024),o=a.data;for(let e=0;e<1024;e++)for(let n=0;n<1024;n++){let r=4*(n+e*1024),a=n>=640&&e>=512,s=(t()-.5)*(a?49:29);if(a){let a=i(n,e,6)+.6*i(n,e,13)+.4*i(n,e,29),s=202+a*49+34*i(n,e,47)+(a<-.385?-31:0)-(t()<.07?66:0);o[r]=s+16,o[r+1]=s,o[r+2]=s-19,o[r+3]=255}for(let e=0;e<3;e++)o[r+e]+=s}e.putImageData(a,0,0);for(let e=0;e<1900;e++){let r=646+t()*372,i=515+t()*506;n(e%4?`#6d472f4c`:`#fff4c9aa`,t()*1.8,r,i,r+t()*5-2,i+t()*2)}}),r=new _({map:n,roughness:.96,vertexColors:!0,normalMap:e.road.normalMap,normalScale:new H(.17,.17)});return r.onBeforeCompile=t=>{t.uniforms.frostCover=e.snow,t.vertexShader=`varying vec2 exposureBand;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      exposureBand=vec2(position.y,normal.y);
    `),t.fragmentShader=`varying vec2 exposureBand; uniform float frostCover;
`+t.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      diffuseColor.rgb*=.67+.33*smoothstep(.0,.37,exposureBand.x);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.77,.81),.85*frostCover*smoothstep(.44,.92,exposureBand.y));
    `)},r}var Fc=new Ve;function Ic(e,t,n,r,i,a=!1){let o=e.attributes.uv;for(let e=0;e<o.count;e++){let s=o.getX(e),c=o.getY(e);o.setXY(e,(t+(a?c:s)*r)/1024,1-(n+(a?s:c)*i)/1024)}return e}function Lc(e,t,n){let{x:r,z:i,w:a,h:o,d:s}=t,c=Nc(Math.round(372*r+23*i)),l=(t,a,o,s,l,u,d=!1,f=null)=>{let p=d?0:Math.floor(c()*8),m=Ic(Fc.clone().scale(s,l,u),4,518+64*p,631,d?501:51,l>Math.max(s,u));e.put(m,r+t,a,i+o,d?0xe3cba9:n?0xdab589:0xffebc1,`backlot`,f)};l(0,o/2,0,a-.108,o-.028,s-.108,!0);for(let t of Mc){for(let e of Mc){let n=e<0?.068:o-.068;l(0,n,t*(s/2-.038),a,.136,.076),l(t*(a/2-.038),n,0,.076,.136,s-.152),l(t*(a/2-.069),o/2,e*(s/2-.069),.138,o-.272,.138)}let c=a-.341,u=o-.334;l(0,o/2,t*(s/2-.035),Math.hypot(c,u),.119,.047,!1,[0,0,t*Math.atan2(u,c)]);let d=r+a*.315*t;e.box(d,o-.017,i,.054,.023,s-.15,n?3887951:4482919,`steel`),e.box(r+t*(a/2-.029),o/2,i,.058,.074,s-.276,6311995,`steel`)}}function Rc(e,t,n){let{x:r,z:i,w:a,d:o,h:s}=t,c=a>o,l=Math.max(a,o),u=Math.min(a,o),d=Array.from({length:24},n),f=[0,.264,.525,.768,1];e.box(r,s*.46,i,a-.105,s*.918,o-.105,9328700,`wall`);for(let t=0;t<4;t++){let n=t%2?4:5,a=-l/2;for(let o=0;o<n;o++){let p=t*6+o,m=d[p],h=o===n-1?l/2:l*((o+1+(m-.5)*.24)/n-.5),g=(a+h)/2,_=(f[t]+f[t+1])*s/2,v=h-a-.014,y=(f[t+1]-f[t])*s-.013,b=u-.008-m*.026,x=Ic(t===3?new Ve(v,y,b,1,2,1):Fc.clone().scale(v,y,b),650+m*60,526+d[(p+3)%24]*290,297,147),S=x.attributes.position;for(let e=0;e<S.count;e++){let n=t===3&&S.getY(e)===0;n&&S.setY(e,y*.5-.05-.028*m);let r=Math.sign(S.getX(e)),i=Math.sign(S.getY(e)),a=Math.sign(S.getZ(e)),o=d[(p+6+r+2*i+3*a)%24],s=t===3&&i>0&&!n?.033+.047*o:0;S.setX(e,S.getX(e)-r*(o*.023+s)),S.setZ(e,S.getZ(e)-a*(o*.027+s)),S.setY(e,S.getY(e)+(t===0&&i<0?-.0065:(.5-o)*(t===3&&i>0?.023:.012)))}x.computeVertexNormals(),e.put(x,r+(c?g:0),_,i+(c?0:g),[0xd59976,0xd6ab8d,0xebba8c,0xcd906b][Math.floor(m*4)],`backlot`,c?null:[0,-q,0]),a=h}}}function zc(e,t){let n=[],r=[],i=[];for(let r=0;r<4;r++){let i=r===0||r===3?.63:-.63,a=r<2?t-e:e;for(let t=0;t<=5;t++){let o=(r+t/5)*q;n.push([i+.215*Math.cos(o),a+(e+.005)*Math.sin(o)])}}let a=0;for(let e=0;e<n.length;e++){let t=n[e],o=n[(e+1)%n.length],s=a+Math.hypot(t[0]-o[0],t[1]-o[1]);for(let[e,n]of[[t,-1],[o,-1],[o,1],[t,-1],[o,1],[t,1]])r.push(...e,n*.033),i.push(n*.08+.5,(e===t?a:s)*.7);a=s}let o=new B;return o.setAttribute(`position`,new w(r,3)),o.setAttribute(`uv`,new w(i,2)),o.computeVertexNormals(),o}function Bc(e,t){let{x:n,z:r,w:i,d:a,h:o}=t,s=Nc(Math.round((n*128+r*43)*17)),c=i>a,l=c?[0,q,0]:null,u=Math.max(i,a),d=o/6;for(let n of t.parts){let t=6.28*s(),r=u/2-.043*s(),i=u/2-.043*s(),a=(e,n,r)=>{let i=e.getX(n),a=e.getY(n),o=1-Math.abs(i*a)*.047*(1+Math.sin(5*Math.atan2(a,i)+t));e.setXYZ(n,i*.21*o,a*d*o,r)},o=new R(1,1,1,20,3,!0).rotateX(q),{position:c,uv:f}=o.attributes;for(let e=0;e<c.count;e++)a(c,e,(c.getZ(e)+.5)*(r+i)-i),f.setXY(e,f.getX(e)+t,f.getY(e)*(r+i)/2.6+t);o.computeVertexNormals(),e.put(o,n.x,n.y,n.z,0xfff1dc,`pineBark`,l);for(let t of Mc){let o=new Pe(1,20);t<0&&o.rotateY(Math.PI);let c=Math.floor(s()*8),u=s()*Math.PI*2,d=o.attributes.position;for(let e=0;e<d.count;e++){let n=d.getX(e),s=d.getY(e),l=n*Math.cos(u)-s*Math.sin(u),f=n*Math.sin(u)+s*Math.cos(u);o.attributes.uv.setXY(e,(128+c%4*256+122*l)/1024,1-(128+256*Math.floor(c/4)+122*f)/1024),a(d,e,t>0?r:-i)}e.put(o,n.x,n.y,n.z,new z(0xffefd6).multiplyScalar(.83+s()*.29),`backlot`,l)}}for(let t of Mc){let i=t*u*.342,a=n+(c?i:0),s=r+(c?0:i),f=(t,n,r,i,o,l,u)=>e.box(a+(c?0:t),n,s+(c?-t:0),c?o:r,i,c?r:o,l,u);e.put(zc(d,o),a,0,s,0xb57836,`fabric`,l);for(let e of Mc)f(e*.846,o*.58,.022,.154,.112,3421489,`steel`),f(e*.857,o*.58,.016,.04,.098,0x999d8e,`iron`),f(e*.779,.04,.118,.08,.26,0xaa7340,`wall`)}}function Vc(e,t,n,r,i){let a=t/4;for(let t=0;t<4;t++){e.save(),e.beginPath(),e.rect(t*a+4,0,a-8,n),e.clip(),e.translate((t+.5)*a,n);let o=(t,n,r,i,a,o,s)=>{let c=r-t,l=i-n,u=Math.hypot(c,l),d=(t+r)/2,f=(n+i)/2;e.fillStyle=s,e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(d+l*(a+o)/u,f-c*(a+o)/u,r,i),e.quadraticCurveTo(d+l*(a-o)/u,f-c*(a-o)/u,t,n),e.fill()};if(t<2)for(let a=0;a<78;a++){let s=i()-.5,c=s*92,l=s*(t===0?342:260)+i()*40-20,u=(.34+.63*i())*n*(1-1.77*s*s),d=e.createLinearGradient(0,0,0,-u);d.addColorStop(0,`#282011`),d.addColorStop(.4,r?a%3?`#57602b`:`#83834a`:`#957038`),d.addColorStop(1,r?a%5?`#b1bd5e`:`#dfbd7c`:`#f2d798`);let f=(l-c)*.53;o(c,8,l,-u,f,3+i()*6,d),t===1&&a%5==0&&o(l,-u+1,l+(l-c)*.15,-u-25,2,6,r?`#d3ba7d`:`#efd69d`)}else{let e=t===2?7:5;for(let a=0;a<e;a++){let s=(a-(e-1)*.5)/(e*.5),c=s*193+i()*22-11,l=(.65+.29*i())*n*(1-.75*s*s),u=e=>[c*e*(.6+.4*e),5-l*(e+.32*Math.sin(e*3.14))],d=r?17:9;for(let e=0;e<d;e++){let n=e/d,[a,s]=u(n),[c,l]=u(n+1/d),f=Math.hypot(c-a,l-s);if(o(a,s,c,l,0,5-n*3,r?`#8f9548`:`#c3a159`),!(e<3))for(let e of[-1,1]){let u=(.46+.69*i())*Math.sin(n*3.14)*(t===2?31:46),d=r?[`#526f37`,`#799443`,`#92a94d`,`#adb65a`]:[`#716432`,`#8b8d4b`,`#a7a85b`,`#c9b370`];o(a,s,c+u*((c-a)*.34+e*(l-s))/f,l+u*((l-s)*.34-e*(c-a))/f,e*4,(r?11:17)*(1-.6*n),d[Math.min(3,Math.floor(2.4*n+i()*1.6))])}}}}e.restore()}}function Hc(e,t,n){let r=new ot({map:qt(1536,256,(e,r,i)=>Vc(e,r,i,t,n)),side:2,vertexColors:!0,alphaTest:.32});return r.onBeforeCompile=t=>{t.uniforms.breeze=e.skyTime,t.uniforms.snowCover=e.snow,t.vertexShader=`uniform float breeze, snowCover;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      float wave = sin(dot(position.xz,vec2(1.19,.71))+breeze*2.32);
      transformed.y-=.047*snowCover;
      transformed.xz+=uv.y*max(position.y,0.)*wave*vec2(.068,.036);
    `),t.fragmentShader=`uniform float snowCover;
`+t.fragmentShader.replace(`#include <normal_fragment_begin>`,`
        #include <normal_fragment_begin>
        // Curve the diffuse light across both faces of the clump.
        normal=normalize(normal*.45+viewMatrix[1].xyz);
      `).replace(`#include <color_fragment>`,`
        #include <color_fragment>
        float frost=smoothstep(.11,.45,diffuseColor.g+.33*vMapUv.y);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.49,.56,.6),snowCover*frost*.89);
      `)},r}function Uc(e,t){let n=Math.sin(t*.196+Math.sin(t*.536))*1.1;return Math.min(Math.abs(e-n),Math.abs(Math.abs(e)-29.58+n*1.78),Math.abs(Math.abs(t)-37.83+2.13*Math.cos(e*.341)))}function Wc(e,t,n,r,i){let a=9919+n.id,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296,s=i?`understory`:`scrub`;t[s]=Hc(t,i,o);let c=n.blocks.filter(e=>!e.bottom),l=n.blocks.filter(e=>e.kind===`loft`||e.kind===`span`),{image:u}=t[r].map,d=u.getContext(`2d`);d.save(),d.translate(u.width/2,u.height/2),d.scale(u.width/85,u.height/97);let f=document.createElement(`canvas`);f.width=f.height=64;let p=f.getContext(`2d`),m=p.createRadialGradient(32,32,0,32,32,32);m.addColorStop(0,i?`#151705be`:`#4f2d18a1`),m.addColorStop(.49,i?`#2f310b58`:`#7747224d`),m.addColorStop(1,`#45210e00`),p.fillStyle=m,p.fillRect(0,0,64,64);let h=i?[0xc1be9d,0x9dad96,0xd7c997,8952962]:[0xf8e7c0,0xf8cd90,0xdfdc9b,0xdbc89e],g=h.map(()=>({xyz:[],uv:[]}));function _(e,t,r,i){if(Math.abs(e)>41.8||Math.abs(t)>47.8||Uc(e,t)<1.61+o()*.82||n.points.some(n=>(n.x-e)**2+(n.z-t)**2<23)||n.crates.some(n=>(n.x-e)**2+(n.z-t)**2<1)||c.some(n=>e>=n.x0-.04&&e<=n.x1+.04&&t>=n.z0-.04&&t<=n.z1+.04)||l.some(n=>e>=n.x0-.49&&e<=n.x1+.49&&t>=n.z0-.49&&t<=n.z1+.49))return;let{xyz:a,uv:s}=g[Math.floor(o()*g.length)],u=o()*Math.PI,p=i?3:2,m=r*(i?1.26:.96);d.drawImage(f,e-m,t-m,2*m,2*m);for(let n=0;n<p;n++){let c=u+n*Math.PI/p,l=Math.floor(o()*2)+(i?2:0),d=Math.cos(c)*m,f=Math.sin(c)*m,h=r*(.83+o()*.17);for(let n of[0,1,2,2,1,3]){let r=(n%2-.5)*1.82,i=n>>1;a.push(e+r*d-.17*i*f,i?h:-.018,t+r*f+.17*i*d),s.push((l+n%2)*.25,i)}}}for(let e of c)if(e.kind===`tree`){d.drawImage(f,e.x-2,e.z-2,4,4);for(let t=0;t<(i?23:14);t++){let n=o()*6.28,r=e.w/2+.07+o()**1.5*1.84;_(e.x+Math.sin(n)*r,e.z+Math.cos(n)*r,.19+o()*.21,t%3==0)}}else if(![`stairs`,`terrace`,`abutment`].includes(e.kind)){let t=e.w+e.d;for(let n=0;n<t*(i?1.45:.83);n++){let r=n%2?1:-1,a=o()*t<e.w,s=.12+o()**2*.58;_(e.x+(a?(o()-.5)*e.w:r*(e.w/2+s)),e.z+(a?r*(e.d/2+s):(o()-.5)*e.d),.13+o()*(i?.23:.15),o()<.18)}}for(let e=0;e<(i?990:290);e++){let e=o()*84-42,t=o()*96-48,n=(i?.12:.09)+o()*(i?.17:.1);for(let r=0;r<5;r++)_(e+o()*1.46,t+o()*.97,n*(.6+o()*.54),r===0&&o()<.45)}d.restore(),g.forEach(({xyz:t,uv:n},r)=>{let i=new B;i.setAttribute(`position`,new w(t,3)),i.setAttribute(`uv`,new w(n,2)),i.computeVertexNormals(),e.put(i,0,0,0,h[r],s)})}function Gc(e,t,n,r,i){let a=e.createImageData(t,n);for(let e=0;e<a.data.length;e+=4){let t=171+(i()-.5)*(r?100:62);a.data[e]=a.data[e+1]=a.data[e+2]=t,a.data[e+3]=255}e.putImageData(a,0,0);let o=r?[`#eec885`,`#725336`,`#e2be84`,`#463a24`,`#a29055`]:[`#e6c195`,`#74614a`,`#e7d6ba`,`#957057`,`#d2bd90`];for(let a=0;a<(r?5100:2700);a++){let s=i()*t,c=i()*n,l=i()*Math.PI;if(r&&a%3){let t=6+i()*18;e.beginPath(),e.moveTo(s,c),e.lineTo(s+Math.cos(l)*t,c+Math.sin(l)*t),e.strokeStyle=a%2?`#381e1396`:`#f3cca069`,e.lineWidth=.65+i(),e.stroke()}else{let t=.6+i()**3*(r?5.2:3.7);for(let n of[!0,!1])e.fillStyle=n?`#281d1590`:o[a%5]+`b0`,e.beginPath(),e.ellipse(s,c+(n?.37*t:0),t,.68*t,l,0,Math.PI*2),e.fill()}}}function Kc(e,t,n,r,i){e.save(),e.translate(t*.5,n*.5),e.scale(t/85,n/97);for(let t=-30.3;t<30.3;t+=.19){let n=Math.sin(t*.196+Math.sin(t*.536))*1.1,r=1.1*Math.cos(t*.196+Math.sin(t*.536))*(.196+.536*Math.cos(t*.536));for(let a of[-1,1]){e.save(),e.translate(n+.94*a,t),e.rotate(-Math.atan(r)),e.globalAlpha=(.1+i()*.2)*Math.min(1,(30.3-Math.abs(t))*.8);for(let t of[-1,1])e.fillStyle=`#342011`,e.rotate(t*.26),e.fillRect(t*.104-.092,-.065,.18,.089),e.fillStyle=`#ffe1af`,e.fillRect(t*.104-.092,.026,.18,.042),e.rotate(-t*.26);e.restore()}}for(let t=0;t<(r?1020:690);t++){let t=i()*85-42.5,n=i()*97-48.5,a=i()*2.1+.2;for(let o=0;o<11;o++){let o=t+(i()-.5)*a,s=n+.35*(i()-.5),c=.014+i()**2*.085;e.fillStyle=r?`#301a0f9d`:`#623b2069`,e.beginPath(),e.ellipse(o,s,c*1.3,c,.38,0,6.284),e.fill(),e.fillStyle=r?`#e4c48685`:`#ffdfadab`,e.fillRect(o-c*.78,s-c,c*1.36,c*.91)}}e.restore()}function qc(e,t,n){let r=qt(1536,2048,(e,r,i)=>{let a=e.createImageData(r,i);for(let e=0;e<i;e++){let o=(e/i-.5)*97;for(let i=0;i<r;i++){let s=(i/r-.5)*85,c=Uc(s,o),l=Math.sin(.44*s+Math.cos(.64*o))*Math.sin(.32*o-.11*s)+.55*Math.cos(1.14*s+.82*o)*Math.sin(1.28*o),u=Math.abs(c-.94),d=we.smoothstep(2.68-c+.46*l,0,1.63),f=(1-we.smoothstep(u,.14,.51))*(.74+.16*l),p=t?0:Math.sin(e*.21+Math.sin(i*.033+e*.003)*1.2+i*.042+Math.sin(i*.014)*3),m=(n()-.5)*(t?25:13)+l*(t?15:8)+p*(5-3*d),h=4*(e*r+i);t?(a.data[h]=89+d*43+f*29+m,a.data[h+1]=84+d*16+f*14+m,a.data[h+2]=52+d*13+f*11+m):(a.data[h]=201-d*10-f*23+m,a.data[h+1]=157-d*15-f*22+m,a.data[h+2]=109-d*17-f*18+m),a.data[h+3]=255}}e.putImageData(a,0,0),Kc(e,r,i,t,n)}),i=t?`loam`:`sand`,a=qt(512,512,(e,r,i)=>Gc(e,r,i,t,n));return a.wrapS=a.wrapT=A,a.colorSpace=``,e[i]=new _({map:r,vertexColors:!0,roughness:.97,normalMap:e.road.normalMap.clone(),normalScale:new H(t?.72:.48,t?.72:.48)}),e[i].normalMap.repeat.set(23,26),e[i].onBeforeCompile=t=>{t.uniforms.thaw=e.snow,t.uniforms.damp=e.water,t.uniforms.litterMap={value:a},t.fragmentShader=`uniform float thaw, damp; uniform sampler2D litterMap;
`+t.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        vec2 terrain=(vMapUv-.5)*vec2(85.,97.);
        vec3 fleck=texture2D(litterMap,terrain*.338).rgb;
        float grit=texture2D(litterMap,mat2(.139,.088,-.088,.139)*terrain).r;
        float churn=smoothstep(.04,.51,diffuseColor.r);
        float trough=smoothstep(.13,.48,abs(abs(terrain.x-1.1*sin(-terrain.y*.196-sin(terrain.y*.536)))-.94));
        float snowDepth=clamp(.53+.29*trough+.40*(grit-.67)+.14*churn,.39,.94);
        diffuseColor.rgb*=max(vec3(.26),1.+(fleck-.66)*1.53+(grit-.66)*.83);
        diffuseColor.rgb*=1.-damp*(.16+.24*(1.-trough));
        vec3 drift=vec3(.57,.64,.71)*(.67+.31*fleck.r+.12*grit)*(.69+.31*trough);
        diffuseColor.rgb=mix(diffuseColor.rgb,drift,snowDepth*thaw);
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        roughnessFactor-=damp*(.17+.31*(1.-trough)*smoothstep(.43,.86,grit));
      `)},i}function Jc(e,t){let{x:n,z:r,w:i,h:a,d:o,paint:s}=t;e.box(n,a/2,r,i,a,o,s?7492161:7488813,`wall`);for(let t of[-1,1]){let c=r+t*o/2;for(let t=0;t<i/.28;t++)e.box(n-i/2+.12+t*.28,a/2,c,.032,a,.034,4206370);e.box(n,1.42,c+t*.048,3.1,2.84,.093,3681828,`steel`);for(let r=1;r<18;r++)e.box(n,r*.155,c+t*.104,3.05,.019,.019,1382682);e.box(n,3.03,c+t*.12,3.4,.12,.46,3226692,`steel`),e.box(n,2.963,c+t*.18,2.2,.035,.08,0xffebc0,`light`);for(let r of[-1,1]){let o=n+i*.347*r;e.box(o,2,c+t*.033,1.03,1.39,.092,1910049);for(let n=0;n<2;n++)for(let r=0;r<3;r++)e.box(o+(n-.5)*.455,1.59+r*.42,c+t*.092,.416,.38,.023,r===2&&s?0xffb14c:4281178,r===2&&s?`light`:`glass`);e.box(n+r*(i/2-.08),a/2,c,.16,a,.21,3483677,`wall`)}e.box(n+t*i/2,.31,r,.09,.62,o,4933183,`wall`);for(let s=0;s<10;s++)e.box(n+t*i/2,a/2,r+(s-4.5)*o/10,.081,a,.061,3813414);e.box(n,a-.09,c,.01+i,.22,.21,2503221,`steel`)}e.box(n,a,r,i+.33,.18,o+.35,3753025,`steel`);for(let t=0;t<21;t++)e.box(n+(t-10)*i/21,a+.09,r,.05,.047,o+.32,6713707,`steel`)}function Yc(e,t){let{x:n,z:r,w:i,h:a,d:o,paint:s}=t,c=[0xe0ac7a,0xba7753,0xffce96,0xd59766][s],l=5848624,u=s===2?0xa84624:2188392;e.box(n,a/2,r,i,a,o,c,`wall`),e.box(n,.28,r,i+.06,.56,o+.06,0x9c593b,`wall`),e.box(n,a-.35,r,i+.12,.17,o+.12,0xa36d4f,`wall`);for(let t of[-1,1]){let s=r+t*o/2;e.box(n,1.2,s,1.73,2.4,.12,4203284);for(let r=0;r<10;r++)e.box(n+(r-4.5)*.151,1.14,s+t*.064,.143,2.28,.05,u,`wall`);for(let r of[.45,1.67,2.04])e.box(n,r,s+t*.1,1.6,.064,.055,l,`steel`);for(let r=0;r<2;r++)e.ball(n+(r-.5)*.29,1.26,s+t*.113,.048,.049,.049,0xf8ba62,`iron`);for(let t=0;t<i-.45;t+=.62)e.box(n-i/2+.36+t,a-.64,s,.128,.134,.59,l);for(let s of[-1,1]){let d=r+s*o*.241;for(let r=0;r<(a>=6?2:1);r++){let a=1.84+r*2.79;e.box(n+i/2*t,a,d,.095,1.36,1.11,3483422);for(let r of[-1,1])e.box(n+(i/2+.066)*t,a,d+r*.381,.076,1.29,.329,u,`wall`);for(let r=0;r<8;r++)e.box(n+(i/2+.12)*t,a-.56+.16*r,d,.04,.027,1.1,l);e.box(n+i/2*t,a-.72,d,.35,.081,1.32,c,`wall`)}}if(a>=6)for(let r=0;r<3;r++){let o=n+(r-1)*i*.285;e.box(o,a-1.9,s,1.12,1.41,.1,l);for(let n=0;n<5;n++)e.box(o+(n-2)*.19,a-1.9,s+t*.068,.127,1.34,.063,u,`steel`)}for(let r of[-1,1])e.rod([n+1.49*r,2.45,s],[n+1.49*r,2.62,s+1.02*t],.047,l);for(let r=0;r<13;r++){let i=n+(r-6)*.244,a=r%4<2?u:0xf5d6a1;e.box(i,2.74,s+t*.515,.246,.043,1.11,a,`fabric`,0,[t*.217,0,0]),e.box(i,2.52,s+t*1.05,.245,.227,.041,a,`fabric`)}}e.box(n,a-.064,r,i+.22,.15,o+.22,c,`wall`)}function Xc(e,t,n,r,i){for(let a=0;a<14;a++){let o=a*2.4+t,s=(a<4?1.32:2.49)+i()*1.48,c=[],l=[];for(let e=0;e<=16;e++){let t=e/16,n=(.03+.51*Math.sin(Math.PI*t))*(e%3==0?.69:1),i=r+1.41*Math.sin(t*2.98)+(.84-a*.227)*t;for(let e of[-1,1])c.push(t*s,i+.28*e*n*Math.sin(t*6+o),n*e+.21*t*t*Math.sin(o)),l.push(t,e*.5+.5)}let u=new O(1,1,1,16);u.setAttribute(`position`,new w(c,3)),u.setAttribute(`uv`,new w(l,2)),u.computeVertexNormals(),e.put(u,t,0,n,a>11?9466436:a%2?8557123:5730875,`fronds`,[0,o,0]),e.rod([t,r-.12,n],[t+Math.cos(o)*s*.37,r+1.47-a*.082,n-Math.sin(o)*s*.37],.05,8218152,`plain`,6,.075)}}function Zc(e,t,n){let r=n.id===7;t.backlot??=Pc(t);let i=n.id*903,a=()=>(i=Math.imul(i,1664525)+0x3c6ef35f>>>0)/4294967296;if(t[r?`pineBark`:`palmBark`]=ws(t,r),r)t.conifer=Es(t);else{let e=qt(768,256,(e,t,n)=>{e.fillStyle=`#beab76`,e.fillRect(0,n/2-3,t,6);for(let t=0;t<61;t++)for(let r of[-1,1]){let i=t*11.94+3.39*r,a=n/2+r*(69+46*Math.abs(Math.sin(t*2.46+r*3))),o=i+39+38*Math.sin(t*.054);e.fillStyle=[`#eedfbb`,`#b6c584`,`#bfc999`,`#f1ebc4`][t%4],e.beginPath(),e.moveTo(i,n/2),e.quadraticCurveTo(i+8,.56*a+57,o,a),e.quadraticCurveTo(i+32,.56*a+57,i+12,n/2),e.fill()}});t.fronds=new _({map:e,alphaTest:.38,vertexColors:!0,side:2,roughness:.85}),t.fronds.onBeforeCompile=e=>{e.uniforms.frost=t.snow,e.fragmentShader=`uniform float frost;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
          #include <color_fragment>
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.62,.67),frost*(.41+.46*vMapUv.x));
        `),e.uniforms.phase=t.skyTime,e.vertexShader=`uniform float phase;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
       #include <begin_vertex>
       float wind=sin(position.x*.6+position.z*.53+phase*1.94);
       transformed.xz+=uv.x*uv.x*wind*vec2(.105,.031);
       transformed.y+=uv.x*.12*sin(phase*1.63+position.y+wind*.48);
      `)}}let o=qc(t,r,a);e.plane(0,0,0,85,97,0xffffff,o,0,!0),e.box(0,-.15,0,210,.26,210,r?4933926:0xc68a51,`wall`);function s(t,n,r,i){let o=r*(.36+a()*.18),s=a()*Math.PI;for(let c=0;c<(i?3:2);c++){let l=i?new O(o,r,4,5):new O(o,r);if(i){let e=l.attributes.position;for(let i=0;i<e.count;i++){let a=e.getX(i)/o,s=e.getY(i)/r;e.setZ(i,a*o*.29*Math.sin(s*13+t+c)),e.setY(i,e.getY(i)+a*.59*Math.sin(s*17+n+c))}l.computeVertexNormals()}let u=l.attributes.uv,d=Math.floor(a()*4);for(let e=0;e<u.count;e++)u.setX(e,(d+u.getX(e))/4);e.put(l,t,r/2+(i?2.86+.43*Math.sin(t+n):-.18),n,i?[0xcad0ab,0xabbe9f,0xd9d6b2][c]:0x9dac92,`conifer`,[0,s+c*(i?Math.PI/3:q),0])}}for(let t of n.blocks){let{kind:i,x:o,z:c,w:l,h:u,d}=t;if(t.bottom||e.plane(o,.013,c,l*1.46+1.85,d*1.46+1.85,1708812,`shade`,0,!0),!Qt(e,t,n.id)){if(i===`wall`){let t=l>d,n=t?l:d;e.box(o,u/2,c,l,u,d,r?5588020:0xcc8759,`wall`);for(let i=1;i<n;i+=r?.31:1.89){let a=t?o+i-n/2:o,s=t?c:c+i-n/2;e.box(a,u*.5,s,t?.071:l+.08,u,t?d+.08:.071,r?3155228:0xb87d55,`wall`)}for(let t=0;t<3;t++)e.box(o,.42+t*1.31,c,l+.099,.13,d+.099,r?4601129:0xe1a267,`wall`)}else if(i===`tree`){if(Ts(e,t,r),r){s(o,c,u,!0);for(let t=0;t<8;t++){let n=t*2.4,r=2.85+a()*(u-4);e.rod([o,r,c],[o+Math.cos(n)*1.41,r+.61,c+Math.sin(n)*1.41],.018,4337953,`wall`,5,.09)}}else Xc(e,o,c,u,a)}else i===`logs`?Bc(e,t):i===`lumber`?Jc(e,t):i===`kasbah`?Yc(e,t):i===`stone`?Rc(e,t,a):i===`pallet`&&Lc(e,t,r)}}if(!r)for(let n=0;n<2;n++){let r=new R(99+n*29,75+n*21,30,160,9,!0),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=i.getX(e),r=i.getZ(e),o=Math.atan2(r,t),s=(i.getY(e)+15)/30,c=24+16*n+5*Math.sin(5*o)+3*Math.sin(11*o+n)+2*Math.cos(22*o)+Math.sin(66*o);i.setY(e,-2+s**1.24*c+a()*.71)}r.computeVertexNormals(),t.dune??=new _({vertexColors:!0,side:2,roughness:1,flatShading:!0}),e.put(r,0,0,0,n?0xcd8250:0xb36737,`dune`)}for(let t=0;t<(r?270:39);t++){let n=t%2?1:-1,i=t%4<2,o=i?n*((r?45:50)+a()*24):a()*144-72,l=i?a()*144-72:n*((r?51:56)+a()*21);if(r)s(o,l,8+a()*20,!1);else if(t%4!=1){let n=8+a()*20,r=5+a()*7,i=[0,.26,.39,.45,.68,.78,.88,.95,1],s=[0xae663d,0xaa6039,0xd79160,0xb77047,0xc57949,0xbc7145,0xa55d38,0xd18756],c=Math.sin(t*53)*.27;for(let a=0;a<i.length-1;a++){let u=new R(1,1,1,23,2),d=u.attributes.position;for(let e=0;e<d.count;e++){let o=d.getX(e),s=d.getZ(e),l=Math.atan2(s,o),u=d.getY(e)+.5,f=i[a]+(i[a+1]-i[a])*u,p=1+.16*Math.cos(l*3+t)+.095*Math.sin(l*7+t)+.055*Math.cos(l*11-t),m=1-.28*f-.27*Math.min(1,3*f)+.07*Math.sin(a*3.7+t)-.021*u,h=n*(f+.048*o-.038*s+.018*Math.sin(5*l+t)*Math.hypot(o,s));d.setXYZ(e,r*(o*p*m+c*f),h,r*s*p*m*(1.12+c))}u.computeVertexNormals(),e.put(u,o*1.62,0,l*1.48,s[a],`dune`)}}else c(o,l)}function c(t,n){let r=6+a()*10;e.cyl(t,r/2,n,.29,r,8937536,`wall`,`y`,8),Xc(e,t,n,r,a)}if(!r)for(let t of[-1,1])for(let n=-6;n<=6;n++){let r=t*(47.4+a()*2.3),i=n*7.75+.63*a(),o=3.74+a()*6,s=n%3==0?0xb9653d:0xcf9664;e.box(r,o*.5,i,6.6,o,7.36,s,`wall`),e.box(r,o,i,6.81,.264,7.55,0xe0ad79,`wall`),e.box(r-t*3.11,o+.286,i,.355,.508,7.43,s,`wall`);for(let n=-2;n<=2;n++)e.box(r-t*3.32,o-1.441,i+n*1.26,.13,1.27,.69,6374458,`wall`),e.box(r-t*3.38,o-1.411,i+n*1.26,.071,1.09,.53,2444369,`wall`),e.box(r-t*3.43,o-2.09,i+n*1.26,.361,.15,.836,0xe0b47d,`wall`);n%4==0&&(e.cyl(r,o+1.39,i,1.6,2.81,s,`wall`,`y`,18,1.74),e.ball(r,o+2.72,i,1.71,1.289,1.71,7377035,`wall`),e.cyl(r,o+4.4,i,.037,1.021,9005889,`iron`)),n%2&&c(44*t,i+3.6)}Wc(e,t,n,o,r);for(let t=0;t<(r?315:140);t++){let t=a()*83-41.5,n=a()*95-47.5;if(Math.abs(t)<2.65)continue;let i=.046+a()*.119;for(let o=0;o<3;o++){let s=i*(1-o*.3),c=new y(s).scale(1,.37+a()*.33,.54+a()*.41);e.put(c,t+o*(a()-.5)*.5,-.008,n+o*(a()-.5)*.5,r?9864812:0xc98e59,`wall`,[0,a()*6.28,0])}}}var Qc=3623251,$c=0xd35e31,el=0xeaeadd,tl=0xffb83e,nl=924449,rl=0x9eb6bc;function il(e,t,n,r,i){e.cyl(t,n,r,.081,.34,Qc,`iron`,`z`),e.put(new $e(i,.021,6,20),t,n,r+.148,$c,`plain`);for(let a=0;a<3;a++)e.box(t,n,r+.148,.03,i*2,.023,$c,`plain`,0,[0,0,a*1.047]);e.cyl(t,n,r+.174,.056,.044,rl,`iron`,`z`,6)}function al(e,t){let{x:n,z:r,w:i,h:a,d:o,paint:s}=t,c=Math.max(i,o),l=i<o;e.box(n,.23,r,i,.46,o,9608609,`wall`),e.box(n,a*.56,r,i-.21,a-.55,o-.21,5466481,`steel`),e.box(n,a-.1,r,i,.19,o,Qc);for(let t of[-1,1]){let c=r+t*(o/2-.12);e.box(n,a*.56,c,i-.37,a-.91,.18,2306619,`steel`);for(let r=0;r<12;r++)e.box(n,.64+r*(a-.97)/12,c+t*.075,i-.47,.068,.097,rl,`iron`);e.box(n,a*.7,c+t*.114,i*.74,.53,.12,Qc),e.label(String(1+Math.round(Math.abs(n+r))%9).padStart(2,`0`),n+i*.17,a*.7,c+t*.184,.39,.26,el,t===1?0:Math.PI),e.label(`▲`,n-i*.15,a*.7,c+t*.184,.26,.21,tl,t===1?0:Math.PI);for(let t of[-1,1]){let r=n+t*(i/2-.095);e.box(r,a*.5,c,.186,a,.25,s%2?0xe1e0cf:$c);for(let t=0;t<3;t++)e.box(r,.51+t*.287,c,.194,.12,.26,nl)}let l=n+t*(i/2-.12);e.box(l,a*.54,r,.187,a-.52,o-.48,8494498,`steel`),e.label(`12`,l+t*.12,a*.6,r,.92,.78,el,t*q);for(let n=0;n<4;n++)e.box(l+t*.082,.7+n*.109,r,.062,.062,o-.62,Qc);e.box(n,a-.21,c+t*.145,.92,.071,.07,0xffc075,`light`)}il(e,n-.24,1.07,r+o/2-.015,.22);for(let t of[-1,1]){let i=n+(l?0:t*c*.23),o=r+(l?t*c*.23:0);e.cyl(i,a+.06,o,.74,.165,nl,`plain`,`y`,32);for(let t=0;t<6;t++)e.box(i,a+.161,o,.044,.061,1.45,Qc,`plain`,0,[0,t*Math.PI/6,0])}}function ol(e,t){let{x:n,z:r,w:i,h:a,d:o}=t;e.box(n,a/2,r,i,a,o,0x9caca9,`wall`),e.box(n,1.01,r,i+.06,2,o+.06,4226432,`steel`),e.box(n,2.2,r,i+.09,.29,o+.09,$c),e.box(n,a-.76,r,i+.12,1.58,o+.12,Qc,`steel`);for(let t of[-1,1]){let s=t>0?0:Math.PI,c=r+t*o/2,l=n+t*i/2;e.box(n,.17,c,4,.34,.25,Qc),e.box(n,1.98,c,3.86,3.96,.11,nl);for(let r=0;r<22;r++)e.box(n,.12+r*.173,c+t*.061,3.67,.153,.089,8491418,`steel`);e.box(n,4.1,c+t*.46,4.86,.151,1.44,Qc),e.box(n,4,c+t*.987,3.62,.082,.174,0xffe0bf,`light`),e.label(`RESTRICTED`,n,2.25,c+t*.124,2.75,.373,el,s),e.label(`12`,n+t*2.69,3.23,c+t*.126,1.33,1.5,2635324,s),e.label(`LOCK  12`,l+t*.08,3.62,r,5.41,1.14,nl,t*q),e.label(`CONTROL`,l+t*.075,1.4,r,2.24,.37,el,t*q);for(let i=-3;i<=3;i++){e.box(n+i*.98,a-.79,c+t*.067,.88,1.23,.103,i%3?3626593:0xaf8251,`glass`),e.box(l+t*.092,a-.79,r+i*.94,.083,1.21,.84,i%3?4217189:9537392,`glass`);for(let o=0;o<2;o++)e.box(n+i*.98,a-.52-o*.47,c+t*.12,.93,.053,.075,Qc),e.box(l+t*.151,a-.52-o*.47,r+i*.94,.06,.044,.92,Qc)}for(let s of[-1,1]){let u=n+s*(i/2-.112);e.box(u,a/2,c,.245,a,.32,Qc),e.cyl(u-s*.213,a*.5,c+t*.104,.098,a+.3,$c),e.cyl(l+t*.117,a*.5,r+s*(o/2-.51),.11,a+.61,rl,`iron`),e.box(l,a+.68,r+s*(o/2-.09),.064,1.19,.064,tl)}for(let t of[a+.11,a+.66,a+1.21])e.box(n,t,c,i,.068,.068,t===a+.11?Qc:tl),e.box(l,t,r,.068,.068,o,t===a+.11?Qc:tl);for(let t=-2;t<=2;t++)e.box(n+t*1.36,a+.66,c,.044,1.18,.044,tl),e.box(l,a+.66,r+t*1.34,.044,1.18,.044,tl)}for(let t=0;t<3;t++)e.cyl(n-1.65+t*1.62,a+1.12,r,.61,2.36,0xa0b6b6,`steel`,`y`,24),e.cyl(n-1.65+t*1.62,a+2.23,r,.74,.17,$c),e.cyl(n-1.65+t*1.62,a+2.34,r,.63,.087,nl)}function sl(e){for(let t of[-1,1]){let n=t*16.3;for(let r of[-1,1]){for(let t=0;t<2;t++){let i=5.41+t*.63;e.cyl(0,i,n+r*.31,.275,36.8,t?$c:9874088,`steel`,`x`,18);for(let t=-8;t<=8;t++)e.cyl(t*2.15,i,n+r*.31,.315,.094,Qc,`iron`,`x`)}for(let t of[5,6.44,7.41])e.box(0,t,n+r*.69,37,.086,.091,t===7.41?tl:Qc);for(let t=-9;t<=9;t++)e.box(t*2,5.72,n+r*.7,.127,1.64,.127,Qc),e.box(t*2,6.91,n+r*.69,.063,1,.061,tl),e.rod([t*2,5.03,n+r*.7],[t*2+r,6.39,n+r*.7],.058,Qc,`plain`,6);for(let i of[-5.04,6.9])e.box(t*i,4.08,n+r*.55,.219,2.25,.218,Qc),e.rod([t*i,3.74,n+r*.55],[t*i+1.63,4.99,n+r*.55],.1,Qc),e.rod([t*i,3.74,n+r*.55],[t*i-1.63,4.99,n+r*.55],.1,Qc);e.box(0,5.72,n+r*.827,5.72,1.72,.184,nl),e.box(-2*r,5.72,n+r*.925,1.56,1.61,.044,$c),e.label(`12`,-2*r,5.72,n+r*.96,1.26,1.06,el,r>0?0:Math.PI),e.label(`PUMP`,.72*r,5.93,n+r*.96,2.98,.67,el,r>0?0:Math.PI),e.label(`▸▸▸`,.72*r,5.24,n+r*.96,1.78,.31,tl,r>0?0:Math.PI)}e.box(0,6.41,n,37,.088,1.44,Qc);for(let r of[-1,1]){e.box(0,4.93,n+r*.51,2.45,.095,.17,0xd8f9fa,`light`);let i=r*45.1;e.box(i,5,n,4.7,10,46,7898500,`wall`),e.box(i,10.43,n,5.2,1.09,46,Qc);for(let t=-4;t<5;t++){let a=n+t*5;e.box(i-r*2.34,5.5,a,.76,11,.87,9476242,`wall`),e.box(i-r*2.64,8.34,a,.21,.32,.76,0xffc78e,`light`)}for(let n=0;n<4;n++){let i=r*(7.8+4*n),a=13+n*3;e.cyl(i,a*.5,57*t,1.44,a,9343371,`wall`,`y`,24);for(let n=0;n<3;n++)e.cyl(i,a-1.3-n*2,57*t,1.48,.87,$c,`plain`,`y`,24);e.cyl(i,a+.11,57*t,.19,.24,0xff431b,`light`)}e.box(r*9,8,t*52,4.77,16,6,0xadb2a6,`wall`),e.box(r*9,15,t*52,5.92,2.5,6.6,Qc,`steel`);for(let n=-2;n<=2;n++)e.box(r*9+n,15,t*48.66,.89,1.39,.11,8675653,`glass`);e.box(r*9,12.45,t*48.97,4.4,2.4,.13,$c),e.label(`12`,r*9,12.43,t*48.87,2.71,1.89,el,t>0?Math.PI:0)}e.box(0,6,t*51,14.4,12,3,3761001,`steel`);for(let n=0;n<14;n++)e.box(0,n*.775+1,t*49.41,14.4,.28,.35,Qc);e.box(0,12.72,t*51,15.8,1.66,4,Qc),e.label(`LOCK  12`,0,12.69,t*48.97,6,1,el,t>0?Math.PI:0);for(let n=-30;n<=30;n+=5){e.box(-41.96*t,2.86,n,.14,1.1,.14,Qc),e.box(-41.7*t,2.34,n,.72,.1,.132,Qc),e.rod([-41.97*t,2.02,n],[-41.49*t,2.35,n],.043,Qc);for(let r=0;r<3;r++)e.cyl(-41.51*t,2.55+r*.32,n,.159,.086,Qc,`iron`,`z`,18)}for(let n=0;n<3;n++)e.cyl(-41.51*t,2.55+n*.32,0,.132,63,n===1?$c:rl,`steel`,`z`)}}var cl=1516072,ll=1316890,ul=0xdedccf,dl=9081999,fl=0xd54920,pl=0xffad32,ml=4871771,hl=[-1,1];function gl(e,{x:t,z:n,w:r,h:i,d:a}){let o=n+a*.5,s=n-a*.5;e.box(t,.42,n,r-.3,.37,a-.26,cl,`steel`,.06),e.box(t,.93,n,r-.05,.85,a-.17,fl,`plain`,.1),e.box(t,1.79,n+.69,r-.09,1.35,a-1.6,ul,`plain`,.082),e.box(t,1.55,n+.69,r-.062,.45,a-1.58,fl),e.box(t,2.47,n+.69,r-.06,.11,a-1.58,ul,`plain`,.043),e.box(t,1.72,n-1.36,r-.18,.93,1.38,cl,`glass`,.099),e.box(t,2.17,n-1.26,r-.14,.19,1.39,ul,`plain`,.078),e.box(t,1.81,n-2.04,r-.17,.93,.08,2766916,`glass`,0,[-.26,0,0]),e.box(t,1.37,n-2.05,r-.13,.134,.61,fl,`plain`,.048),e.box(t,.59,s+.09,r,.27,.17,ml,`steel`,.041),e.box(t,.48,o-.08,r,.23,.16,cl,`steel`,.03),e.box(t,1.06,s+.075,r*.5,.42,.094,ll);for(let n=0;n<5;n++)e.box(t,.896+n*.075,s+.019,r*.48,.024,.025,dl,`iron`);e.cyl(t,1.052,s,.104,.044,dl,`iron`,`z`),e.box(t,2.31,n-1.25,1.74,.088,.31,cl),e.box(t,2.393,n-1.25,.63,.105,.27,ul),e.box(t,.74,o-.024,.52,.122,.045,pl),e.label(`H · 09`,t,.74,o+.002,.42,.094,cl);for(let i of hl){let a=t+i*(r/2-.045);e.box(t+i*.589,2.405,n-1.25,.543,.128,.26,0xff7830,`light`,.046),e.box(t+i*.845,1.12,s+.098,.397,.248,.054,0xe9dbb0,`light`,.042),e.box(t+i*.577,1.526,o-.1,1.088,1.77,.066,4739160,`steel`,.026),e.box(t+i*.577,1.526,o-.055,1.03,1.701,.042,ul),e.box(t+i*.577,1.45,o-.026,1.033,.326,.021,fl),e.box(t+i*.577,1.976,o-.024,.81,.56,.031,2439236,`glass`,.067),e.box(t+i*.189,1.19,o-.025,.251,.044,.06,cl),e.box(t+i*1.125,1,o-.042,.116,.53,.089,5312009,`glass`);for(let n=0;n<3;n++)e.box(t+i*1.125,.841+n*.153,o+.005,.094,.082,.023,n===2?pl:0xe24531,`light`);e.box(a,1.604,n+.72,.028,1.2,2.93,ul),e.box(a+i*.021,1.45,n+.72,.029,.33,2.97,fl),e.box(a+i*.02,1.91,n+.72,.03,.613,2.95,ul);for(let t of[-1,0,1]){let r=n+.74+t*.88,o=a+i*.043;e.box(o,.996,r,.027,.606,.832,cl,`rubber`),e.box(o+i*.014,.996,r,.03,.555,.79,0xbc3723,`steel`),e.box(o+i*.033,1.16,r,.027,.107,.174,cl,`rubber`),e.box(o+i*.05,1.153,r,.014,.036,.132,dl,`iron`);for(let t of hl)e.box(o+i*.03,.738,r+t*.265,.018,.044,.139,dl,`iron`)}for(let t of hl)e.box(a+i*.045,1.954,n+.718+t*1.437,.025,.795,.034,ml),e.box(a+i*.046,1.952,n+.718+t*1.37,.04,.152,.055,dl,`iron`),e.box(a+i*.065,1.413,n+.718+t*1.244,.024,.081,.185,0xe8d8a3,`light`);e.box(a+i*.053,1.333,n+.73,.019,.033,2.84,ul,`iron`),e.box(a+i*.039,2.279,n+.73,.021,.037,2.85,dl,`iron`),e.box(a+i*.037,2.183,n+.73,.017,.034,2.7,fl),e.box(a+i*.046,1.728,n-1.227,.026,.725,.04,cl),e.box(a+i*.045,1.331,n-1.243,.026,.022,.86,ul),e.box(a+i*.05,2.418,n-.499,.041,.078,.21,0xffb454,`light`);for(let n=0;n<6;n++)e.box(t+i*.577,1.8+.066*n,o-.006,.706,.007,.009,ml,`iron`);for(let n of[.817,1.368,2.16])e.box(t+i*1.048,n,o-.007,.148,.093,.035,ml,`iron`),e.cyl(t+i*1.088,n,o+.018,.022,.139,dl,`iron`);e.box(t+i*.335,2.364,o-.014,.534,.067,.044,0x9a2617,`glass`),e.box(t+i*.335,2.36,o+.008,.449,.021,.009,0xf34423,`light`),e.rod([t+i*.85,1.47,n-2.181],[t+i*.211,1.555,n-2.163],.015,cl,`rubber`),e.label(`RESCUE`,a+i*.04,1.92,n+.78,1.76,.33,fl,i*q),e.box(a,1.41,n-1.23,.067,1.381,.96,fl),e.box(a+i*.041,1.735,n-1.23,.022,.734,.836,2438983,`glass`),e.box(a+i*.046,1.212,n-.89,.026,.047,.235,cl),e.box(a+i*.07,.457,n-.06,.115,.063,1.83,ml,`steel`),e.rod([a,1.38,n-1.71],[a+i*.131,1.62,n-1.78],.022,cl),e.box(a+i*.145,1.68,n-1.78,.137,.253,.158,ml,`plain`,.035),e.box(a,1.788,n-2.02,.076,.951,.08,ul,`plain`,0,[-.26,0,0]);for(let r of hl){e.box(a+i*.051,1.91,n+.73+r*1.17,.022,.39,.097,fl,`plain`,0,[i*.42,0,0]),e.box(a+i*.052,1.91,n+.73+r*1.17+i*.158,.024,.39,.097,fl,`plain`,0,[i*.42,0,0]),e.box(t+i*.59+r*.084,1.467,o-.007,.087,.26,.014,ul,`plain`,0,[0,0,-.38]);let s=n+r*1.446;for(let t=0;t<32;t++){let n=t*Math.PI/16;e.box(a+i*.048,.461+.436*Math.sin(n),s+.436*Math.cos(n),.057,.041,.041,2369066,`rubber`,0,[-n,0,0])}e.cyl(a-i*.075,.461,s,.445,.278,ll,`rubber`,`x`,28),e.cyl(a+i*.074,.461,s,.255,.044,ml,`steel`,`x`,20),e.cyl(a+i*.102,.461,s,.165,.056,dl,`iron`,`x`,18),e.cyl(a+i*.137,.461,s,.077,.033,cl,`iron`,`x`,8);for(let t=0;t<8;t++){let n=t*Math.PI/4;e.cyl(a+i*.134,.461+.117*Math.sin(n),s+.117*Math.cos(n),.021,.021,cl,`iron`,`x`,6)}for(let t=0;t<=10;t++){let n=t*Math.PI/10;e.box(a+i*.044,.471+.475*Math.sin(n),s+.475*Math.cos(n),.116,.081,.152,ll,`plain`,0,[q-n,0,0])}e.plane(a,.041,s,.84,1.28,cl,`shade`,0,!0)}for(let r=0;r<3;r++)e.box(t+i*.876,2.551,n+.13+r*.79,.056,.135,.087,cl);e.box(t+i*.876,2.633,n+.92,.059,.052,2.36,dl,`iron`)}e.label(`RESCUE`,t,1.456,n-2.116,1.18,.242,ul,0,!0)}function _l(e,{x:t,z:n,w:r,d:i,h:a}){let o=t*n>0?0xa1ada7:0xadb5af;e.box(t,.122,n,r,.238,i,cl,`steel`),e.box(t,a*.5+.084,n,r-.128,a-.28,i-.128,o,`plain`,.105),e.cyl(t,a-.035,n,.193,.086,fl,`rubber`,`y`,20);for(let o of hl){let s=t+o*(r/2-.027),c=n+o*(i/2-.027);for(let o=0;o<6;o++)e.box(s,.26+o*(a-.3)/5,n,.042,.033,i,dl,`iron`),e.box(t,.26+o*(a-.3)/5,c,r,.033,.042,dl,`iron`);for(let o=0;o<8;o++)e.box(s,a*.5+.1,n+(o/7-.5)*(i-.106),.026,a-.21,.032,ml,`iron`),e.box(t+(o/7-.5)*(r-.106),a*.5+.1,c,.032,a-.21,.026,ml,`iron`);e.box(t,a*.673,c+o*.03,r*.38,.36,.037,ul),e.box(t,a*.785,c+o*.053,r*.36,.061,.02,1337736),e.label(`SERVICE`,t,a*.68,c+o*.058,r*.32,.096,cl,o<0?Math.PI:0),e.box(t,.364,c,.4,.258,.094,cl),e.cyl(t,.37,c+o*.071,.088,.156,fl,`plain`,`z`,12),e.cyl(t,.37,c+o*.161,.061,.032,ml,`steel`,`z`,12);for(let n of hl)e.box(t+n*r*.251,.131,c,.232,.093,.071,ll)}}function vl(e,{x:t,z:n,w:r,d:i,h:a}){let{radius:o,rim:s,width:c,hub:l,cable:u}=Ut({w:r,d:i,h:a});e.box(t,.098,n,r,.185,i,ml,`steel`),e.cyl(t,a-o,n,u,i-.12,ll,`rubber`,`z`,32);let d=Math.max(12,Math.round((i-.27)/.067));for(let r=0;r<d;r++){let s=n+((r+.5)/d-.5)*(i-.262);e.put(new $e(u-.009,.034,6,32),t,a-o,s,r%3?2897208:2634035,`rubber`)}for(let u of hl){let d=n+u*s,f=a-o,p=new R(o,o,c,64),{position:m,normal:h,uv:g}=p.attributes;for(let e=0;e<m.count;e++)Math.abs(h.getY(e))>.5&&g.setXY(e,.5+u*m.getX(e)/(o*2),.5-m.getZ(e)/(o*2));e.put(p,t,f,d,0xfff4e6,`timber`,[q,0,0]),e.cyl(t,f,d+u*.061,l,.038,7108475,`iron`,`z`,32),e.cyl(t,f,d+u*.081,l*.84,.011,3687754,`steel`,`z`,32),e.cyl(t,f,d+u*.089,l*.64,.014,9937048,`iron`,`z`,32),e.cyl(t,f,d+u*.097,o*.175,.008,1184788,`rubber`,`z`,32);for(let n=0;n<6;n++){let r=n*Math.PI/3,i=Math.sin(r),a=Math.cos(r),s=t+i*o*.625,c=f+a*o*.625;e.cyl(s,c,d+u*.061,.052,.009,4798507,`rubber`,`z`,16),e.cyl(s,c,d+u*.068,.044,.008,0xb7ae99,`iron`,`z`,16),e.cyl(s,c,d+u*.081,.031,.022,6845816,`iron`,`z`,6),e.cyl(s,c,d+u*.094,.015,.008,0xc6c9bd,`steel`,`z`,10),e.cyl(t+i*l*.745,f+a*l*.745,d+u*.089,.012,.012,0xafb3a9,`iron`,`z`,6)}e.label(`FREIGHT`,t,a-o*.224,d+u*(c*.5+.002),Math.min(.532,o*.84),Math.min(.11,o*.168),cl,u<0?Math.PI:0),e.box(t+u*r*.34,.245,n,.185,.254,i-.14,0xc9aa8e,`timber`)}}var yl=6580592,bl=9672847,xl=1448735,Sl=()=>{let e=18743;return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296};function Cl(){let e=Sl();return qt(2048,2730,(t,n,r)=>{t.translate(n/2,r/2),t.scale(n/48,r/64);function i(e,n,r){t.strokeStyle=n,t.lineWidth=r,t.beginPath();for(let[n,r]of e)t.lineTo(n,r);t.stroke()}for(let[e,n,r]of[[-2.2,25,.75],[.53,22,.28],[3.14,19,.45],[-2.4,-9,1.2],[9,10,1.15],[-15,5,.51],[1,1,.73]]){let i=t.createRadialGradient(e,n,0,e,n,r);i.addColorStop(0,`#12141189`),i.addColorStop(.66,`#1315154a`),i.addColorStop(1,`#26221a00`),t.fillStyle=i,t.fillRect(e-r,n-r,2*r,2*r)}for(let t=0;t<68;t++){let t=e()*47-23.5,n=e()*64-32,r=e()*6.28,a=[[t,n]];for(let o=0;o<26;o++)t+=Math.sin(r)*.144+e()*.25-.125,n+=Math.cos(r)*.144+e()*.25-.125,a.push([t,n]),e()<.32&&i([[t,n],[t+.12,n-.05],[t+e()*.45,n+.19],[t+.38,n+.23]],`#0a111cb0`,.017);i(a,`#9a8e782f`,.069),i(a,`#080e14cb`,.028)}for(let[n,r,i,a]of[[0,18,.019,30],[.3,24,-.16,13],[.12,-18,-.05,28],[-16,1,1.45,13],[16,-2,1.36,15],[10,17,.14,24],[-16,-15,.02,22],[16,19,-.03,22],[0,26,1.54,46],[-9,-8,-.16,34]]){t.save(),t.translate(n,r),t.rotate(i);for(let n of[-1,1])for(let r=-a/2;r<a/2;r+=.118){let i=n*1.02+.53*Math.sin(r*.27);t.fillStyle=e()<.29?`#10121c37`:`#090c114a`,t.fillRect(i-.154,r,.308,.107),t.fillStyle=`#1110165b`;for(let e=0;e<4;e++)t.fillRect(i+e*.087-.15,r,.042,.127)}t.restore()}for(let n=0;n<18e3;n++)t.fillStyle=e()<.55?`#c5ba9179`:`#0911149a`,t.fillRect(e()*48-24,e()*64-32,.012+e()*.076,e()*.035+.011);for(let[n,r,i]of[[-2.1,26,.228],[2.4,-27,.04],[-18,13,.35],[12,-6,.71],[5.2,13,.44]]){t.save(),t.translate(n,r),t.rotate(i);for(let n=0;n<14;n++){t.save(),t.translate(.133*(-1)**n+e()*.06,-n*.635),t.rotate(e()*.26-.13),t.fillStyle=`rgba(17,15,12,`+(.17+e()*.36)+`)`;for(let e=0;e<5;e++)t.fillRect(-.061,e*.039,.122,.029);t.fillRect(-.045,.214,.09,.067),t.restore()}t.restore()}})}function wl(e,t,n,r){if(!t.tread){t.tread=new lt({map:Cl(),transparent:!0,depthWrite:!1,opacity:.83}),t.stripe=new _({vertexColors:!0,metalness:.05,roughness:.65});for(let e of[t.stripe,t.ink])e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 painted;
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
          }`),e.uniforms.snowpack=t.snow,e.uniforms.asphalt={value:t.road.map},e.uniforms.wear={value:t.iron.map}}}e.plane(0,.021,0,48,64,0xffffff,`tread`,0,!0);function i(t,n,r){e.box(t,.016,n,.386,.022,r+.12,yl,`iron`),e.box(t,.029,n,.32,.007,r,xl);for(let i=0;i<r;i+=.075)e.box(t,.035,n-r/2+i+.023,.32,.012,.029,bl,`iron`);for(let i of[-1,1]){e.box(t+i*.124,.041,n,.013,.01,r,yl,`iron`);for(let a of[-1,1])e.cyl(t+i*.163,.037,n+a*r*.46,.015,.02,xl,`plain`,`y`,6)}}function a(t,n){e.cyl(t,.012,n,.487,.03,xl,`plain`,`y`,40),e.cyl(t,.029,n,.462,.016,yl,`iron`,`y`,40),e.cyl(t,.038,n,.4,.011,xl,`plain`,`y`,40),e.cyl(t,.043,n,.38,.009,6317931,`steel`,`y`,40);for(let r=0;r<12;r++){let i=r*Math.PI/6;e.cyl(t+.431*Math.sin(i),.051,n+.431*Math.cos(i),.016,.011,xl,`plain`,`y`,6)}for(let r=-6;r<=6;r++)e.box(t,.048,n+r*.05,.69*Math.sqrt(1-r*r/50),.007,.017,yl,`iron`);e.box(t,.055,n,.365,.015,.108,xl),e.label(r?`RIDGE 09`:`PORT AUTHORITY`,t,.064,n,.334,.059,bl,0,!0)}for(let t of[-1,1]){for(let[e,n,r]of[[-3.23,23.52,2.1],[3.27,15.84,2.8],[9.28,7.8,3.6],[-20.85,18,4.62],[-14.72,2,2.8],[-9,26,1.8],[18,17,2.8],[-4,2.1,1.62]])i(e*t,n*t,r);for(let[e,n]of[[-1.86,22.47],[2.24,11.57],[-7.5,23.65],[19.3,26],[-17,4.5],[1.54,3.2],[11.23,3.25]])a(e*t,n*t);for(let n=-10;n<=10;n++)e.box(n*2,.019,t*28.4,1.9,.009,.018,xl),e.box(n*2,.019,t*28.34,1.9,.009,.019,yl,`iron`);for(let r=0;r<8;r++){let i=(6.7+3.06*r)*t;for(let t of[-1,1]){let r=t*(n?4.52:3.93);e.box(r,.022,i,.12,.022,.21,xl),e.box(r,.034,i,.09,.02,.164,yl,`iron`),e.box(r,.045,i,.076,.009,.079,0xe8b873,`light`)}}for(let i of[-1,1])e.label(`LANE`,i*5.46,.022,t*24.51,1.05,.31,0xc0bdad,t<0?Math.PI:0,!0),e.label(r?`09`:n?`12`:`07`,i*5.46,.022,t*25.08,.79,.6,0xebc976,t<0?Math.PI:0,!0)}let o=Sl();for(let t=0;t<480;t++){let n=(o()<.5?-1:1)*(2.55+o()*19),r=o()*62-31;e.box(n,.019,r,.016+o()*.083,.02+o()*.04,.045,t%3?4869189:0x998c71,`plain`,0,[.32,o()*6,.1])}}var Tl=3357762,El=7436673,Dl=0xdde3de,Ol=0xff5724,kl=0xffbb38,Al=1581610,jl=[0xb34127,3562866,4620408,0xc4974d,5398901];function Ml(e,t,n){let{x:r,z:i,w:a,h:o,d:s,bottom:c}=t,l=c+o/2,u=a<s,d=Math.max(a,s),f=Math.min(a,s),p=jl[t.paint%jl.length],m=new z(p).multiplyScalar(.62);function h(t,n,a,o,s,l,d,f=`plain`){e.box(r+(u?a:t),c+n,i+(u?-t:a),u?l:o,s,u?o:l,d,f)}function g(t,n,a,o,s,l,d,f=0){e.label(t,r+(u?o:n),c+a,i+(u?-n:o),s,l,d,f+(u?q:0))}e.box(r,l,i,a-.13,o-.11,s-.13,p,`steel`);for(let e of[-1,1]){let t=f/2*e,r=d/2*e,i=Math.round(d/.29);for(let n=0;n<i;n++)h(-d/2+(n+.5)*d/i,o/2,t-e*.058,.125,o-.18,.095,m,`steel`);for(let n of[.065,o-.065])h(0,n,t-e*.06,d,.13,.12,p),h(r-e*.06,n,0,.12,.13,f,p);for(let t of[-1,1]){h(r-e*.071,o/2,(f/2-.069)*t,.143,o,.14,p),h(r-e*.058,o/2,t*.56,.06,o-.29,1.08,m,`steel`);for(let n of[.25,.86]){h(r+e*.015,o/2,n*t,.053,o-.2,.045,El,`iron`);for(let i of[.32,1.04,2.23])h(r+e*.025,i,n*t,.065,.058,.105,Dl,`iron`)}h(r+e*.024,1.1,t*.53,.047,.069,.7,Al),h(r+e*.061,1.096,t*.554,.034,.04,.427,0xa5a39a,`iron`);for(let n of[.18,.91,1.54,2.41])h(r+e*.013,n,t*1.095,.064,.08,.222,El,`iron`),h(r+e*.026,n,t*1.119,.063,.152,.056,4736836);h(r+e*.093,1.08,t*.443,.056,.142,.075,El,`iron`),h(r+e*.132,1.075,t*.443,.033,.062,.031,Al);for(let n of[.139,2.475])h(r+e*.041,n,t*.855,.08,.15,.081,El,`iron`),h(r+e*.045,n,t*.25,.073,.157,.08,El,`iron`);for(let n of[.12,o-.12])h(r-e*.085,n,(f/2-.06)*t,.2,.17,.17,Tl)}g(`NORTHLINE`,0,1.52,t+.015*e,Math.min(4.4,d-.72),.72,0xe4e4d7,e===1?0:Math.PI),g(`BPX · 210824`,0,.88,t+.018*e,1.71,.19,Dl,e===1?0:Math.PI),g(String(n%9+1).padStart(2,`0`),r+e*.077,1.87,-e*.56,.5,.37,Dl,e*q);for(let n of[-1,1]){h(n*(d*.5-.45),.191,t+.002*e,.54,.063,.024,0xf2db89),h(n*(d*.5-.44),o-.27,t+.002*e,.413,.183,.025,Al);for(let r=0;r<3;r++)h(n*(d*.5-.44),o-.322+r*.053,t+.019*e,.354,.02,.01,El,`iron`)}g(`CAUTION`,r+e*.078,.47,e*.54,.53,.109,kl,e*q),g(`BPX · 210824`,r+e*.08,1.98,e*.54,.54,.125,Dl,e*q),g(`9  6  0  4`,r+e*.08,1.805,e*.54,.52,.126,Dl,e*q),g(`▲`,r+e*.08,1.365,e*.54,.236,.207,kl,e*q),g(`FREIGHT`,r+e*.08,.765,-e*.54,.44,.125,Dl,e*q),g(`0 2 1`,r+e*.08,.61,-e*.54,.38,.122,Dl,e*q)}for(let e=-1;e<=1;e++)h(0,o-.026,e*.74,d,.04,.08,m)}function Nl(e,{x:t,z:n,w:r,h:i,d:a,paint:o}){let s=o?9867125:9270867;e.box(t,i/2,n,r-.06,i-.05,a-.06,s,`steel`);for(let o of[.09,i-.09,i*.47])e.box(t,o,n,r,.105,a,Tl);for(let o of[-1,1]){for(let s of[-1,1]){e.box(t+o*(r/2-.08),i/2,n+s*(a/2-.08),.155,i,.16,Tl),e.box(t+o*r*.31,i/2,n+s*a*.487,.05,i,.055,2371375);for(let c of[.09,i-.09])e.box(t+o*(r/2-.08),c,n+s*(a/2-.08),.19,.14,.19,El)}let s=n+o*(a/2+.014);e.box(t,i*.731,s,r*.54,.2,.026,2239026);for(let c of[-1,1]){let l=t+c*r*.31;e.box(l,i*.5,s,.05,i-.05,.017,5003086),e.box(l,i+.013,n,.052,.025,a,5660755),e.box(l,i*.5,s+o*.025,.089,.157,.053,9145467,`iron`),e.box(l,i*.5,s+o*.054,.053,.087,.01,Al),e.box(l,i*.88,s,.094,.052,.057,0xeac769);for(let n of[.098,i-.098])e.cyl(t+c*(r/2-.08),n,s,.028,.04,Dl,`iron`,`z`,6),e.box(t+c*r*.2,n,s,.125,.075,.036,El,`iron`);e.box(t+o*(r/2+.007),i/2,n+c*a*.303,.036,i,.06,4608327)}e.label(`LIFT`,t,i*.27,s+o*.012,.33,.099,0xcfb475,o>0?0:Math.PI),e.label(`BPX · 210824`,t,i*.73,n+o*(a/2+.033),r*.46,.12,Dl,o===1?0:Math.PI),e.label(`▲`,t+o*(r/2+.005),i*.69,n,.27,.27,kl,o*q),e.box(t+o*r*.395,i/2,n,.06,i,a,Tl)}}function Pl(e,t){let{x:n,z:r,w:i,h:a,d:o}=t;e.box(n,a/2,r,i,a,o,0xb0bac5,`wall`),e.box(n,a*.738,r,i+.09,a*.48,o+.09,7308685,`steel`);for(let t=0;t<3;t++)e.box(n,a+t*.12,r,i+.48-t*.1,.12,o+.48-t*.1,t===1?El:Tl);for(let t of[-1,1]){let s=r+o*.5*t,c=t===1?0:Math.PI;e.box(n,1.92,s,5.5,3.84,.14,Tl);for(let t=0;t<25;t++)e.box(n,.1+t*.15,s,5.3,.119,.19,6844793,`steel`);e.box(n,4,s+t*.48,6,.16,1.2,Tl),e.box(n,3.905,s+t*.92,2.8,.055,.07,0xfff6d0,`light`),e.label(`DOCK  07`,n,6.11,s+t*.08,5.4,1.35,Dl,c),e.label(`RESTRICTED`,n,2.2,s+t*.107,2.65,.34,kl,c);let l=n+i/2*t;e.box(l,a*.69,r,.22,1.8,o-.35,Al);for(let n=0;n<4;n++)e.box(l+t*.15,a*.55+.62*n,r,.044,.05,o,Tl);for(let t=-5;t<=5;t++)e.box(l,5.23,r+t*.75,.26,1.5,.68,t%5==0?0x997d5e:2439241,`glass`),e.box(l,5.4,r+t*.75,.27,.05,.7,Tl);for(let n of[-1,1]){let i=r+n*(o/2-1.13);e.box(l+t*.086,1.53,i,.18,1.17,.781,4610400,`steel`),e.box(l+t*.181,1.53,i,.033,1.02,.72,8753298,`steel`),e.box(l+t*.219,1.61,i,.044,.09,.117,Al),e.label(`CAUTION`,l+t*.205,1.84,i,.455,.113,kl,t*q);for(let n of[-1,1])e.cyl(l+t*.099,3.07,i+n*.22,.036,2.03,El,`iron`);for(let n=0;n<5;n++)e.box(l+t*.21,1.21+n*.043,i,.024,.022,.52,Al)}e.label(`17`,l+t*.085,2.6,r,2.4,1.95,3554109,t*q);for(let i of[-1,1]){e.box(l,3.9,r+i*(o/2-.1),.25,7.9,.3,Tl),e.cyl(l+t*.18,3.94,r+i*(o/2-.44),.085,7.9,El,`iron`),e.cyl(n+i*2.95,1,s+t*.32,.095,2,kl);for(let r=0;r<3;r++)e.cyl(n+i*2.95,1.85-r*.36,s+t*.32,.1,.17,Al)}}e.box(n-2,8.7,r,3.4,1.35,3.4,0x9d9b8f,`steel`);for(let t=0;t<7;t++)e.box(n-2,8.23+t*.15,r,3.54,.06,3.54,Tl);e.cyl(n+3,10.3,r,.066,5,Tl);for(let t=0;t<5;t++)e.cyl(n+3,11.6+t*.28,r,.027,1.3-t*.14,Tl,`plain`,`z`)}function Fl(e,t){let{x:n,z:r,w:i,h:a,d:o}=t;e.box(n,.14,r,i,.28,o,0xcfcbbb,`wall`),e.box(n,a/2+.086,r,i>o?i:.43,a-.17,i>o?.43:o,0xd8d8d8,`wall`);let s=i>o,c=Math.max(i,o);for(let t of[-1,1]){e.box(n+(s?0:t*.217),a-.244,r+(s?t*.217:0),s?c:.022,.451,s?.022:c,Al);let l=Math.floor(c/.63);for(let i=0;i<l;i++){let o=(i+.5)*c/l-c*.5,u=new O(.31,.43),d=u.attributes.position;for(let e=0;e<4;e++)d.setX(e,d.getX(e)+d.getY(e)*.63);e.put(u,n+(s?o:t*.231),a-.245,r+(s?t*.231:o),kl,`stripe`,[0,(s?0:q)+(t===1?0:Math.PI),0])}for(let l of[-1,1]){let u=l*(c/2-.23);e.box(n+(s?u:t*.237),a-.1,r+(s?t*.237:u),s?.138:.019,.057,s?.019:.138,0xffd9ae,`light`),e.box(n+(s?u:t*i*.492),.109,r+(s?t*o*.492:u),s?.287:.021,.136,s?.021:.287,Al)}}}function Il(e,t,n){let{x:r,z:i,w:a,h:o,d:s}=t,c=a<s,l=Math.max(a,s);e.box(r,o/2,i,a,o,s,0xcacaca,`wall`),e.box(r,o,i,a+.12,.16,s+.12,Tl),e.box(r,.6,i,a+.06,1.2,s+.06,6386041,`wall`);for(let t=-l/2+1;t<l/2;t+=4){let n=r+(c?0:t),a=i+(c?t:0);e.box(n,o/2,a,c?1.23:.19,o+.4,c?.19:1.23,0xb9b4ac,`wall`),e.cyl(n,o+.52,a,.035,1.18,Tl)}for(let t=0;t<4;t++)e.box(r,o+.36+t*.22,i,c?.019:l,.019,c?l:.019,Tl);if(c)for(let t of[-1,1])e.label(n===2?`ALPINE`:`PORT AUTHORITY`,r-Math.sign(r)*.68,2.25,t*9,5.6,.69,2503483,-Math.sign(r)*q);else{e.label(n===2?`FROST LINE`:n===1?`LOCK  12`:`B R E A K W A T E R`,0,2.42,i-Math.sign(i)*.68,8.75,.8,Dl,i<0?0:Math.PI);for(let t of[-1,1])e.label([`07`,`12`,`09`][n],t*11,2.31,i-Math.sign(i)*.68,1.9,1.7,Ol,i<0?0:Math.PI)}}function Ll(e,t,n,r){let i=0xb6502c,a=7944231;for(let o of[-1,1]){for(let r of[-1,1])e.rod([t+6*r,0,n+4*o],[t+r*2,19,n+o*1.35],.58,i,`plain`,4),e.rod([t+4*r,6,n+3*o],[t-2*r,18,n+o*1.4],.15,a);e.box(t+r*7,20.45,n+o*1.86,44,1.05,.74,i),e.box(t+r*7,18.5,n+o*1.86,44,.65,.66,i);for(let a=-14;a<29;a+=2)e.rod([t+r*a,18.6,n+o*1.86],[t+r*(a+1),20.4,n+o*1.86],.11,i);e.rod([t,20,n+o*1.86],[t,28,n+o*1.86],.34,i);for(let i of[-12,14,27])e.rod([t,28,n+o*1.86],[t+r*i,20.7,n+o*1.86],.06,Tl);for(let i=0;i<2;i++)e.rod([t+r*(16+i*2),18.9,n+o],[t+r*(16+i*2),11.7,n+o],.042,Al)}for(let i of[-1,1]){let o=t+(17+i)*r;e.box(o,18.81,n,.63,.444,4.11,a,`steel`);for(let a of[-1,1])e.cyl(o,18.713,n+a,.348,.23,El,`iron`,`z`,10),e.box(t+7*r+i*1.37,17.45,n+a*1.78,.115,1.36,.132,Tl);e.box(t+7*r,17.45,n+i*1.78,.099,1.38,.105,Tl)}e.box(t+17*r,11.55,n,3.9,.57,3.3,kl),e.box(t,28,n,.86,.9,4.3,i),e.cyl(t,28.68,n,.17,.44,Ol,`light`),e.box(t+7*r,17.05,n,3,2.5,3.4,0xd8c5a4),e.box(t+7*r,17.45,n,3.1,1.18,3.57,Al,`glass`),e.box(t-8*r,22.03,n,7,2.7,4.1,9210492,`steel`);for(let i of[-1,1])e.label(`NORTHLINE`,t-8*r,22,n+2.1*i,5.3,1,Dl,i===1?0:Math.PI)}function Rl(e){Ll(e,-21,-61,1),Ll(e,31,58,-1),Ll(e,56,-24,-1),e.box(0,5.87,-51.5,696,.64,4.3,6842209,`wall`);for(let t of[-52.38,-50.62])e.box(0,6.27,t,696,.16,.18,El,`iron`);for(let t=-28;t<=28;t++)e.box(t*12,2.8,-51.5,1.25,5.6,2.48,6646122,`wall`),e.box(t*12,5.28,-51.5,2.64,.62,3.65,Tl);for(let t of[-1,1]){for(let n=0;n<6;n++){let r=t*(49+n%2*9),i=t*(4-n*8),a=9+n%3*2;e.cyl(r,a/2,i,4,a,0xe7e5d2,`wall`,`y`,32),e.cyl(r,a,i,4.18,.24,Tl,`plain`,`y`,32),e.cyl(r,a+.6,i,2.45,1.13,0xb9bab1,`plain`,`y`,32,4.1),e.cyl(r,a*.74,i,4.03,.87,0xc45d35,`plain`,`y`,32);for(let t=0;t<3;t++)e.cyl(r,t*2.4+1,i,4.02,.09,El,`plain`,`y`,32);e.cyl(r-t*4,a/2,i,.14,a+1,Tl),e.label(`FUEL`,r-t*4.07,a*.55,i,2.4,1,Tl,-t*q)}for(let n=0;n<4;n++){let r=13+n*4.3,i=t*(8+n*5),a=t*58;e.cyl(i,r/2,a,1.28,r,0xe7d6be,`wall`,`y`,16,1.78);for(let t=0;t<3;t++)e.cyl(i,r-1.47-t*3,a,1.33+t*.07,1.5,0xa94c39);e.cyl(i,r+.22,a,.16,.32,Ol,`light`)}for(let n=0;n<16;n++){let r=n*7-54,i=5+n*13%9;e.box(r,i/2,t*(61+n%4*2),6.8,i,10,jl[n%5],`steel`),e.box(r,i,t*(61+n%4*2),7.2,.36,10.3,Tl)}for(let n of[-29,-9,14,31]){let r=43.4*t;e.cyl(r,6,n,.114,12,Tl),e.box(r,12,n,.3,1.45,3.1,Tl);for(let i=0;i<4;i++)for(let a of[11.7,12.32]){let o=n-1.11+i*.74;e.box(r-t*.16,a,o,.12,.44,.57,0xfaffff,`light`),e.plane(r-t*.25,a,o,3,2,9674144,`aura`,-t*q)}}for(let n=0;n<3;n++){let r;for(let i=0;i<=24;i++){let a=[-43+i*86/24,10.5-Math.sin(Math.PI*i/24)*(2.1+n*.7),t*(22-i*.47+n*.31)];r&&e.rod(r,a,.023,1647140,`plain`,5),r=a}for(let r of[-1,1]){let i=r*43,a=t*(22-(r===1?11.28:0)+n*.31);e.cyl(i,10.41,a,.061,.279,0xb7bbaf,`iron`),n===1&&(e.box(i,10.286,a,.2,.132,1.34,Tl),e.cyl(i,5.15,a,.111,10.3,Tl))}}}}function zl(e,t,n){let{points:r,blocks:i,id:a}=n,o=a===1,s=a===2;e.background=t.storm,e.backgroundRotation.y=o?3.09:1.49,e.backgroundRotation.x=.315,e.backgroundIntensity=o?1.17:1.45,e.environment=t.sky,e.environmentIntensity=o?.54:.57,e.fog=new I(o?6324105:6650254,o?.023:.0178);let c=new _e(0xadc9e2,9536642,o?1.69:1.58),l=new W(o?0xcceded:0xffbc78,o?1.48:2.52);l.position.set(24,18,-37),l.castShadow=!0,Object.assign(l.shadow.camera,{left:-65,right:65,bottom:-57,top:58,near:.1,far:168}),l.shadow.mapSize.set(2048,2048),l.shadow.bias=-3e-4,l.shadow.normalBias=.024,l.shadow.autoUpdate=!1,l.shadow.needsUpdate=!0,e.add(l,c);let u=new Zt(t),d=a>=7;if(d)Zc(u,t,n);else{wl(u,t,o,s),u.box(0,-.16,0,98,.32,110,0xa3aebd,`road`);for(let e=-42;e<43;e+=4)for(let t=-46;t<48;t+=4)(t+30)%12==0&&u.box(e,.008,t,3.87,.008,.045,3160892,`steel`);for(let e of[-1,1]){for(let t of[-1,1]){for(let n of[3.6,9.5,21.76])u.box(t*n,.005,e*18.6,.106,.008,25.5,n===3.6?0xe6b34a:0xb9bbb0,`stripe`);for(let n=0;n<9;n++)u.box(15*t,.007,e*(27.5-n*.36),3.1,.01,.15,0xd9b243,`stripe`);for(let n=0;n<12;n++)u.box(2.88*t,.006,e*(9.9+n*2),.15,.007,.79,0xdee1d8,`stripe`);for(let n=0;n<5;n++)u.box(9*t,.009,e*(7+4*n),5.3,.012,.112,0xe0c263,`stripe`)}u.label(s?`SLOW`:o?`RESTRICTED`:`KEEP CLEAR`,0,.018,23.82*e,4.28,.87,0xe3c480,e<0?Math.PI:0,!0);for(let t=0;t<6;t++)u.box(0,.008,e*(22.4-t*.43),2.4+t*.49,.01,.16,0xe8cb82,`stripe`);for(let t=0;t<2;t++)u.box(0,.012,e*(29+t*.28),47.5,.007,.11,0xead79b,`stripe`),u.box(e*(22.15+t*.24),.019,0,.07,.009,64,2435114);u.box(0,.006,17*e,46,.006,.12,0xdbd8be,`stripe`)}i.forEach((e,t)=>{if(e.bottom===0){if(u.plane(e.x,.024,e.z,e.w*1.65+2,e.d*1.65+2,1118481,`shade`,0,!0),e.kind!==`wall`)for(let t of[-1,1])u.plane(e.x+t*e.w*.49,.042,e.z,.79,e.d*1.36,1118481,`shade`,0,!0),u.plane(e.x,.042,e.z+t*e.d*.49,e.w*1.36,.79,1118481,`shade`,0,!0);[`wall`,`van`].includes(e.kind)||u.box(e.x,.028,e.z,e.w+.24,.014,e.d+.24,4475210,`steel`)}if(!Qt(u,e,a)&&(e.kind===`lodge`&&ic(u,e),e.kind===`plant`&&ac(u,e),e.kind===`hall`&&ol(u,e),e.kind===`filter`&&al(u,e),e.kind===`warehouse`&&Pl(u,e),e.kind===`container`&&Ml(u,e,t),e.kind===`van`&&gl(u,e),e.kind===`cargo`&&(e.shape===`tote`?_l(u,e):e.shape===`spool`?vl(u,e):Nl(u,e)),e.kind===`cover`&&Fl(u,e),e.kind===`wall`&&Il(u,e,a),e.kind===`drums`))for(let t of[-.34,.34])for(let n of[-.34,.34]){let{x:r,z:i}=e;u.cyl(r+t,.52,i+n,.324,1.04,n>0?0xbc462f:4155502,`steel`);for(let e of[.05,.31,.72,1.03])u.cyl(r+t,e,i+n,.34,.039,Tl);u.cyl(r+t,1.045,i+n,.31,.034,El,`iron`),u.cyl(r+t+.14,1.067,i+n,.045,.029,Al,`iron`),u.cyl(r+t,.52,i+n,.327,.18,0xcec9af),u.cyl(r+t,1.065,i+n,.27,.006,n>0?9516573:3426636,`steel`),u.cyl(r+t-.15,1.073,i+n,.039,.024,El,`iron`,`y`,6),u.cyl(r+t+.14,1.079,i+n,.029,.011,9016211,`iron`,`y`,6),u.box(r+t,.827,i+n+Math.sign(n)*.323,.15,.142,.016,0xa46929),u.label(`▲`,r+t,.827,i+n+Math.sign(n)*.335,.1,.089,0xeac470,n>0?0:Math.PI);for(let e of[.404,.629])u.cyl(r+t,e,i+n,.329,.013,4535854)}})}for(let{x:e,z:t,label:n}of r){u.label(n,e,.026,t,2.6,3.1,0xe8bf6c,0,!0);for(let n=0;n<36;n++){let r=n*Math.PI/18;u.box(e+Math.sin(r)*Tt,.022,t+Math.cos(r)*Tt,.57,.01,.13,0xdfd1ab,`steel`,0,[0,r,0])}}if(!d){for(let e of[-1,1])if(!(o||s)){u.box(0,5.2,e*13.1,14.9,.42,.45,Tl);for(let t of[-1,1]){let n=t*6.94,r=e*13.1;u.box(n,3.877,r,.32,2.588,.31,Tl),u.box(n-.08*t,2.661,r,.426,.143,.748,El,`steel`),u.rod([n,4.132,r],[n-t*1.129,5.105,r],.089,El,`steel`,6),u.box(n,4.927,r,.449,.203,.405,El,`steel`),u.box(n-t*2.064,5.433,r,4.126,.099,.55,El,`steel`),u.box(t*6.94,5.84,e*13.1,.15,1.13,.15,kl),u.cyl(t*6.94,6.46,e*13.1,.095,.18,Ol,`light`)}u.box(0,5.4,e*13.1,6.038,1.702,.43,El,`steel`),u.box(0,5.4,e*13.1,5.96,1.61,.465,1388089);for(let t of[-1,1])u.box(-2.17*t,5.4,e*13.1+t*.24,1.42,1.6,.057,0xe45322),u.label(`A`,-2.17*t,5.4,e*13.1+t*.281,.87,1.23,Dl,t<0?Math.PI:0),u.label(`TRANSIT`,.74*t,5.76,e*13.1+t*.248,3.17,.54,Dl,t<0?Math.PI:0),u.label(`▸▸▸`,.64*t,4.92,e*13.1+t*.248,2.2,.33,kl,t<0?Math.PI:0)}}for(let t of i)if(t.kind===`loft`){let n=new L(0xffdcb7,13,6.3,2);n.position.set(t.x,2.56,t.z+.13),e.add(n)}let f=po();u.build(e,!0,f);let p=d?null:jc(e,t,n),m=s?cc(u,e,t):null;o?sl(u):!s&&!d&&Rl(u),u.build(e,!1);let h=Yt(e,new R(Tt,Tt,.53,72,1,!0),new lt({transparent:!0,opacity:.105,side:2,depthWrite:!1}),0,.28,0),g=Yt(e,new oe(Tt-.085,Tt+.03,96),new lt({side:2}),0,.052,0);return g.rotation.x=-q,{marks:f,sun:l,sky:c,update(e,n){if(p&&(p.visible=t.snow.value>.5),m?.(n),g.visible=h.visible=!e.mode||e.defense,h.visible){let t=[6092287,0xff5639,0xffb638][e.owner]||0xfdf1d8;h.material.color.setHex(t),g.material.color.setHex(t),g.position.set(e.point.x,.052,e.point.z),h.position.set(e.point.x,.28,e.point.z),h.material.opacity=.12+.055*Math.sin(e.elapsed*5)}}}}var Bl=new Map,Vl=[`m17`,`kac-pdw`,`haenel-rs9`,null,`bulldog`,`sr1`,null,`kac-pdw`,`mk47`,`kac-pdw`,`haenel-rs9`,`haenel-rs9`];function Hl(e){return Bl.has(e)||Bl.set(e,Bt(()=>import(`./shoulderModel-djSq83s9.js`).then(t=>t.shoulderModel(e)),__vite__mapDeps([0,1,2]),import.meta.url).catch(t=>(Bl.delete(e),console.warn(`Field weapon`,e,t),null))),Bl.get(e)}function Ul(e,t,n,r){let i,a=null,o=!1,s,c;return{show(l,u,d,f){let p=d?Vl[l]:null;a!==p&&(a=p,i?.removeFromParent(),i=s=c=null,p&&Hl(p).then(t=>{!t||o||a!==p||i||(i=t.clone(),i.visible=!1,s=i.getObjectByName(`Magazine`),c=i.getObjectByName(`Bolt`),e.add(i),r?.())}));let m=!!i;if(t.visible=!!Vl[l]&&!m,u&&(u.visible=!m),m&&(i.visible=!0,i.position.copy(n.position),i.scale.setScalar(-n.position.z-.007),c&&(c.position.z=c.userData.baseZ+Math.min(1,(f.flash||0)/.048)*.042),s)){let e=f.reloading?1-f.reloading/Lt[l].reload:0,t=Math.max(0,Math.min(1,(e-.18)/.24,(.77-e)/.22));s.position.y=s.userData.baseY-.205*t*t*(3-2*t),s.visible=t<.986}},dispose(){o=!0,i?.removeFromParent()}}}var Wl=1120025,Gl=0xa08352,Kl=5857896,ql=[{cloth:3361107,shell:2636097,vest:2371377,lens:0xbc743a},{cloth:4085610,shell:2900301,vest:1781047,lens:0xe79132},{cloth:5724493,shell:4936265,vest:3291441,lens:9291462},{cloth:5592929,shell:5068384,vest:2436405,lens:0xd9b269}],Jl=e=>ql[e]||ql[0];function Yl(e,t,n,r){for(let t of[-1,1]){e.box(t*.106,.788,-.168,.055,.024,.029,Kl,`plain`,.005,[.21,-t*.5,0]),e.rod([t*.078,.844,-.07],[t*.099,.806,-.142],.008,r,`plain`),e.cyl(t*.18,.655,-.03,.041,.022,Wl,`plain`,`x`,14),e.cyl(t*.192,.655,-.03,.028,.009,Kl,`plain`,`x`,14),e.box(t*.196,.657,-.03,.003,.014,.033,r,`plain`),e.rod([t*.16,.615,-.078],[t*.079,.54,-.175],.008,4739158);for(let n=0;n<3;n++)e.cyl(t*.171,.745,-.082+n*.066,.006,.012,8358275,`plain`,`x`,7)}if(t===1||t===2){e.box(0,.802,-.225,.107,.066,.038,r,`plain`,.013),e.box(0,.806,-.247,.067,.046,.012,Wl,`plain`,.005),e.cyl(0,.806,-.258,.019,.017,Kl,`plain`,`z`,16),e.cyl(0,.806,-.269,.015,.01,t===1?4749447:1581087,`glass`,`z`,16);for(let t of[-1,1])e.cyl(t*.042,.803,-.245,.005,.006,Gl,`plain`,`z`,7)}if(e.cyl(0,.782,-.24,.012,.015,Wl,`plain`,`z`,10),e.cyl(0,.782,-.249,.006,.005,Gl,`plain`,`z`,8),t===1){e.box(.18,.71,.021,.048,.061,.091,Wl,`plain`,.012),e.rod([.182,.736,.044],[.167,.913,.145],.006,Wl),e.cyl(.202,.722,.002,.008,.008,0xff9931,`plain`,`x`);for(let t=0;t<3;t++)e.box(.204,.711,.009+t*.014,.004,.023,.006,Gl)}else if(t===2)for(let t of[-1,1]){let n=[-1.72,0,-.58*t];e.cyl(t*.092,.548,-.194,.051,.069,Wl,`plain`,n,16),e.cyl(t*.109,.543,-.218,.052,.025,7700597,`plain`,n,16),e.cyl(t*.119,.54,-.232,.043,.014,1251609,`plain`,n,16),e.cyl(t*.125,.54,-.242,.025,.012,3620409,`plain`,n,16),e.cyl(t*.13,.54,-.247,.01,.012,Kl,`plain`,n,10)}else if(t===3){for(let t of[-1,1]){e.rod([0,.8,-.213],[t*.066,.838,-.225],.021,Wl);let n=[t*.063,.793,-.179],i=[t*.063,.881,-.3];e.rod(n,i,.042,r,`plain`,20),e.rod([t*.063,.865,-.278],i,.045,Wl,`plain`,20),e.rod(i,[t*.063,.885,-.306],.035,Kl,`plain`,20),e.rod(i,[t*.063,.887,-.308],.03,5014414,`glass`,20),e.rod(n,[t*.063,.817,-.212],.046,Wl,`plain`,20)}e.rod([-.13,.81,-.083],[.13,.81,-.083],.013,n)}}function Xl(e,t,n,r,i){for(let t of[-1,1]){e.rod([t*.166,.42,-.19],[t*.182,.268,-.221],.015,Wl),e.box(t*.17,.343,-.203,.06,.042,.028,Kl,`plain`,.005),e.box(t*.17,.343,-.22,.037,.021,.007,Wl),e.box(t*.132,.217,.316,.04,.12,.024,1515813),e.box(t*.132,.217,.332,.024,.053,.012,Kl);for(let n=0;n<3;n++)e.box(t*.136,.204+.013*n,.341,.022,.006,.005,Wl)}let a=t?`0`+t:`OPS`;if(e.box(0,.367,-.211,.168,.071,.019,1713708,`plain`,.007),e.label(a,0,.37,-.223,.111,.051,0xdedaca,Math.PI),t&&(e.box(0,.242,.312,.15,.066,.009,n),e.label(a,0,.241,.319,.088,.048,0xdededa)),t===1){e.box(-.159,.248,.301,.135,.21,.089,2573397,`plain`,.014),e.box(-.157,.256,.349,.117,.061,.008,859686),e.box(-.157,.25,.355,.078,.014,.006,r);for(let t=0;t<2;t++)e.cyl(-.2+.068*t,.358,.299,.013,.031,Wl);e.rod([-.212,.336,.308],[-.239,.762,.315],.006,Wl),e.rod([-.239,.76,.315],[-.24,.787,.314],.008,Gl)}else if(t===2){e.box(.016,.11,.334,.256,.151,.101,5855047,`plain`,.024),e.box(.016,.11,.391,.082,.088,.012,0xd2d0bb),e.label(`+`,.016,.11,.399,.078,.078,0xbd3932);for(let t of[-.075,.105])e.box(t,.11,.383,.022,.146,.01,Wl)}else if(t===3){e.cyl(0,.072,.331,.081,.328,5396061,`plain`,`x`,16);for(let t of[-1,1])e.cyl(t*.089,.072,.331,.083,.028,Wl,`plain`,`x`,16)}if(i){for(let t=0;t<23;t++){let n=(t-11)*.014;e.box(n,.449,-.2,.009,.0025,.003,0x9aaab0),e.box(n,.307,.303,.009,.0025,.003,8686727)}for(let t=0;t<11;t++){let n=t/10;e.rod([.152+.059*Math.sin(n*Math.PI),.301+n*.015,-.21+n*.35],[.152+.059*Math.sin((n+.1)*Math.PI),.301+(n+.1)*.015,-.21+(n+.1)*.35],.007,Wl)}}}var Zl=1515041,Ql=3291710,$l=6844782;function eu(e,t,n,r,i,a=`plain`,o=null){let s=[],c=[],l=[];for(let e=0;e<=n;e++)for(let i=0;i<=t;i++){let a=i/t,o=e/n;if(s.push(...r(a*2-1,o)),c.push(a,o),e&&i){let n=(e-1)*(t+1)+i-1,r=n+t+1;l.push(n,r,n+1,n+1,r,r+1)}}let u=new B;u.setAttribute(`position`,new w(s,3)),u.setAttribute(`uv`,new w(c,2)),u.setIndex(l),u.computeVertexNormals();let d=u.toNonIndexed();if(e.put(d,0,0,0,i,a),o){let{color:e,uv:t}=d.attributes,n=new z;for(let r=0;r<e.count;r++)o(n,t.getX(r)*2-1,t.getY(r)),e.setXYZ(r,n.r,n.g,n.b)}}function tu(e,t,n,r){let i=r?38:22;function a(e,t,n,r){let i=e*(1.23+n*.85),a=.61+.028*Math.exp(-e*e*28)+.015*e**6-n*.114,o=.679+.005*(1-e*e)-.006*e**6+n*.086,s=.167+r+.009*(1-(2*t-1)**2);return[Math.sin(i)*s*.855,a+(o-a)*t,-.075-Math.cos(i)*s]}eu(e,i,4,(e,t)=>a(e,t,.132,-.003-.022*(e**10+(2*t-1)**6)),Zl),eu(e,i,4,(e,t)=>a(e,t,.062,.001),Ql);let o=new z(8690080).lerp(new z(t),.21),s=new z(1647141);eu(e,i,8,(e,t)=>a(e,t,0,.004),0xffffff,`glass`,(e,t,n)=>{let r=1-.44*t**4;e.copy(s).lerp(o,(.07+.77*n*n+.31*n-.77*n**6)*r)});for(let t of[0,1])eu(e,i,2,(e,n)=>a(e,t+.048*(n-.5),.02,.006+.001*Math.sin(n*Math.PI)),Zl);for(let t of[-1,1]){e.box(t*.149,.646,-.109,.023,.054,.094,n,`fabric`,.008,[.08,-t*.22,0]),e.box(t*.148,.647,-.138,.025,.063,.019,Ql,`plain`,.004,[0,-t*.24,0]),e.cyl(t*.16,.649,-.137,.008,.006,$l,`plain`,`x`,8);for(let n of[.627,.666])e.rod([t*.155,n,-.132],[t*.162,n-.004,-.083],.0025,$l,`plain`,5)}}function nu(e,t,n){function r(e,t){let n=e*1.39,r=.102+.029*Math.sin(t*2.12),i=Math.exp(-e*e*16),a=.486+.033*e*e+t*(.133-.04*e*e+.023*i),o=-.066-(.106+.043*Math.sin(t*1.82)+.028*i*t)*Math.cos(n);return[Math.sin(n)*r,a,o]}eu(e,18,6,r,5266528,`fabric`),eu(e,18,2,(e,t)=>{let n=r(e,0),i=1-t;return[n[0]*(1-.12*i),n[1]-.012*Math.sin(i*Math.PI),n[2]+.074*i]},3752260,`fabric`);for(let n of[-1,1]){for(let t=0;t<4;t++){let i=n*(.36-.06*t),a=i-.06*n;e.rod(r(i,t/4),r(a,(t+1)/4),.0045,Ql,`plain`,5)}e.rod(r(n*.9,.58),r(n*.56,.22),.0065,t,`fabric`,6),e.rod(r(n*.56,.22),r(n*.31,.18),.0055,t,`fabric`,6)}for(let t=0;t<3;t++){let n=.37+t*.083,i=.19-t*.028;eu(e,8,1,(e,t)=>{let a=r(e*i,n+.036*t);return a[2]-=.0025,a},Zl)}function i(e,t){let n=e*Math.PI,r=.005*Math.cos(t*4*Math.PI+n*2)+.012*(1-t);return[(.122+r)*Math.sin(n),.447+.103*t+.009*Math.sin(n),-.014-(.124+r)*Math.cos(n)]}if(eu(e,20,8,i,t,`fabric`),eu(e,20,1,(e,t)=>{let n=i(e,.49+t*.042);return[n[0]*1.023,n[1],n[2]*1.023]},Ql),n)for(let t=-5;t<=5;t++){let n=r(t*.029,.275),i=r((t+.51)*.029,.275);e.rod(n,i,.0016,$l,`plain`,5)}}function ru(e,t,n,r,i,a,o){tu(e,i,r,a),nu(e,n,a);function s(e,t){let n=e*Math.PI,r=Math.max(0,Math.cos(n)),i=.006*Math.sin(t*Math.PI);return[(.164+i)*Math.sin(n),.698+.025*t+.027*Math.sin(n)**2-.026*Math.max(0,-Math.cos(n)),-.025-(.191+i+.021*r*r)*Math.cos(n)]}let c=a?40:24;eu(e,c,3,s,t);function l(e,t){let[n,r,i]=s(e,1),a=t*Math.PI/2,o=Math.cos(a)+.055*Math.sin(4*a)*(1-t);return[n*o,r+(.875-r)*Math.sin(a),-.025+(i+.025)*o]}if(eu(e,c,9,l,t,`fabric`),o===2||o===1){let t=o===2;eu(e,4,t?12:4,(e,n)=>{let r=t?(n*2-1)*6/9:n*3/9+1/9,[,i,a]=l(r<0?0:1,1-Math.abs(r)),o=t?.014:.024,s=.002-.006*e**6;return[e*o,i+s,a+s*r]},t?0xcccdbf:0xc58437,`fabric`)}for(let t of[-1,1]){let n=(e,n)=>{let[r,i,a]=l(t*.25+e*.009,1/9+n*5/9);return[r*1.012,i+.0012,a*1.012]};if(eu(e,2,5,n,r,`fabric`),a)for(let t=0;t<10;t++){let r=t*.1;e.rod(n(0,r),n(0,r+.045),.0015,$l,`plain`,4)}}eu(e,c,2,(e,t)=>{let[n,r,i]=s(e,0),a=.61+t*.39;return[n*a,r-.007*Math.sin(Math.PI*t),-.025+(i+.025)*a]},Zl),eu(e,c,1,(e,t)=>{let[n,r,i]=s(e,.035+.2*t);return[1.01*n,r,1.01*i]},Zl);for(let t of[-1,1]){let n=t*.76;e.rod([t*.069,.846,-.088],[t*.12,.793,-.132],.007,r,`fabric`,7),e.cyl(t*.147,.657,-.028,.06,.041,Zl,`plain`,`x`,14),e.rod([t*.147,.74,-.107],[t*.178,.687,-.056],.009,Ql,`plain`,6),e.rod([t*.16,.741,.024],[t*.178,.687,.007],.009,Ql,`plain`,6),e.cyl(t*.179,.691,-.055,.012,.011,$l,`plain`,`x`,9),e.box(t*.113,.752,-.166,.048,.027,.015,r,`fabric`,.005,[0,-n,0]),e.cyl(t*.118,.753,-.172,.006,.008,$l,`plain`,[Math.PI*.5,-n,0],8)}}var iu={bicep:[565,592,511,576,484,617,474,627,472,604,451,564,401,530,394,501,409,464],forearm:[409,464,395,454,363,428,335,401,303,374,270,352,247,343,228,344,216,360],thigh:[836,984,815,889,758,863,696,817,621,747,558,675,519,602,475,576,396,581],shin:[396,581,451,572,501,576,493,561,437,518,360,463,322,428,298,426,332,469]},au={bicep:.034,forearm:.028,thigh:.035,shin:.036};function ou(e,t,n){let r=iu[e],i=[],a=[],o=[],s=au[e];for(let e=0;e<=16;e++){let c=e/16,l=e-e%2,u=(r[l]+r[e+e%2])*5e-5+s,d=(r[l+1]+r[e+e%2+1])*5e-5+s;for(let r=0;r<12;r++){let s=r*Math.PI*2/12,l=Math.cos(s),f=Math.sin(s),p=.006*Math.sin(2.36*e+n*f*1.53+.75*l)*(.3+.85*c),m=.008*Math.sin(2*s+c*5)*Math.sin(Math.PI*c);if(i.push((u+p)*l,-t*c+m,(d+p)*f),a.push(r/12,c),e>0){let t=e*12+r,n=e*12+(r+1)%12;o.push(t-12,n-12,t,n-12,n,t)}}}let c=new B;c.setAttribute(`position`,new w(i,3)),c.setAttribute(`uv`,new w(a,2)),c.setIndex(o),c.computeVertexNormals();let l=c.toNonIndexed(),u=l.attributes.uv;for(let e=0;e<16;e++){let t=(e*12+12-1)*6;for(let e of[1,3,4])u.setX(t+e,1)}return l}function su(e,t,n,r,i,a=`plain`){let o=ou(t,r,n);e.put(o,0,0,0,i,a);let{position:s,color:c,uv:l}=o.attributes;for(let e=0;e<s.count;e++){let t=l.getY(e),r=l.getX(e)*Math.PI*2,i=.86+.12*Math.sin(37.76*t+n*Math.sin(r)*1.53+.75*Math.cos(r))-.25*Math.abs(2*t-1)**5;c.setXYZ(e,c.getX(e)*i,c.getY(e)*i,c.getZ(e)*i)}}var cu=new V(0,-1,0),lu=.309,uu=.339,du=1646112,fu=5264979;function pu(e,t,n,r,i,a,o){let s=new Zt({plain:e.fabric}),c=K(t,.226*r,.403,-.024),l=K(t),u=K(n),d=r<0;c.name=`Shoulder `+r,l.name=`Elbow `+r,u.name=`Grip `+r,su(s,`bicep`,r,lu,i),s.ball(0,0,0,.102,.103,.111,i),s.cyl(0,-.113,0,.105,.111,a,`plain`,`y`,14,.103),s.cyl(0,-.109,0,.106,.042,o,`plain`,`y`,14,.106),s.box(r*.094,-.127,0,.027,.145,.11,a,`plain`,.013),s.box(r*.109,-.107,0,.008,.046,.095,o);for(let e of[-.033,.033])s.box(r*.11,-.157,e,.007,.011,.015,fu);s.cyl(0,-.254,0,.086,.023,a,`plain`,`y`,12),s.build(c,!1),su(s,`forearm`,r,uu,i),s.ball(0,0,0,.084,.088,.086,i),s.box(r*.055,.003,.032,.053,.106,.081,a,`plain`,.02),s.box(r*.081,.003,.032,.018,.073,.058,du,`plain`,.007),s.cyl(0,-.246,0,.073,.052,a,`plain`,`y`,14,.071),s.box(r*.068,-.248,0,.022,.031,.055,du,`plain`,.004),s.cyl(0,-.273,0,.072,.019,du,`plain`,`y`,14),s.cyl(0,-.309,0,.069,.082,du,`plain`,`y`,12),s.build(l,!1),s.mats=e,s.ball(0,0,0,.058,.056,.062,du);for(let e=0;e<4;e++){let t=(e-1.5)*.022;d?s.box(.03,-.012,t,.087,.036,.021,fu,`plain`,.009):s.box(-.024,t,-.029,.079,.021,.045,fu,`plain`,.009)}s.rod([r*.025,.016,.023],[r*.048,.048,-.017],.021,du),s.build(u,!1);let f=new V,p=new V,m=new V;function h(e,t,n){e.scale.y=t.length()/n,e.quaternion.setFromUnitVectors(cu,t.normalize())}return(e,t,i,a,o)=>{let s=e===3||e===6||e===13;d?e===13?u.position.set(-.164,-.061,-.249):s?u.position.set(.057,-.084,-.296):u.position.set(.066+a*.01,-.023-a*.128,(t?-.435:-.491)+a*.156):u.position.set(.125,-.066,s?-.271:-.245),c.position.z=-.015-(d?.047:.011)*i+r*o,c.position.y=.402+.018*i-r*o*.63,m.copy(u.position).applyQuaternion(n.quaternion).add(n.position),f.subVectors(m,c.position);let g=Math.max(.001,f.length());f.multiplyScalar(1/g);let _=Math.min(.647,Math.max(g,.034)),v=(lu*lu-uu*uu+_*_)/(2*_),y=Math.sqrt(Math.max(0,lu*lu-v*v));p.set(r*(d?.48:.73),-1,.28),p.addScaledVector(f,-p.dot(f)),p.lengthSq()<.001&&p.set(1,0,0).cross(f),l.position.copy(c.position).addScaledVector(f,v).addScaledVector(p.normalize(),y),h(c,f.subVectors(l.position,c.position),lu),h(l,f.subVectors(m,l.position),uu)}}function mu(){let e=[],t=[],n=[];function r(r,i,a,o,s,c){e.push(r,i,a),t.push(o,s),n.push(c,c*(.23+.43*c),c*(.05+.24*c))}function i(e,t){let n=e*Math.PI*2/t,i=(e%2?.052:.122)*(1+.16*Math.sin(3*n)),a=Math.cos(n),o=Math.sin(n);r(i*a,i*o,-.044-.018*Math.sin(n*5),.5+a*.46,.5+o*.46,.34)}for(let e=0;e<14;e++)r(0,0,-.008,.5,.5,1.2),i(e,14),i(e+1,14);for(let e=0;e<5;e++){let t=e*Math.PI*2/5,n=Math.cos(t),i=Math.sin(t),a=.14+.051*Math.cos(2*t);for(let e of[-1,1])r(0,0,-.004,.5,.5,1.12),r(n*.041-e*i*.035,i*.041+e*n*.035,-.066,.5+e*.38,.49,.51),r(n*.057,i*.057,-a,.5,.95,.38)}let a=new B;return a.setAttribute(`position`,new w(e,3)),a.setAttribute(`uv`,new w(t,2)),a.setAttribute(`color`,new w(n,3)),a}var hu=2896950,gu=1317148,_u=7764081;function vu(e,t=!1,n=!1,r=!1,i=!1,a=0,o=!1,s){!n&&e.rubber&&(e={...e,plain:e.rubber});let c=new x,l=K(c,0,1,0),u=Jl(a),d=new z(r?2306103:t?7431251:u.cloth).multiplyScalar(1.55),f=new z(t?4276023:u.vest).multiplyScalar(1.54),p=new z(r?0xd7d6bd:t?6708556:u.shell).multiplyScalar(r?1:1.8),m=r?0xffc531:t?0xe34c23:2605783,h=t?5721665:u.cloth,g=new Zt(e),_,v,y,b,S,C,w=!1,T=!1,E=[],D,k,A=-1,j,ee,te=!1,M=!1,ne=[],re=[],N=K(l,0,.495,0),P=K(l,0,.392,0);if(n){g.box(0,.197,0,.49,.58,.172,6778993,`iron`,.048),g.cyl(0,.22,-.098,.192,.023,0xf6efdb,`plain`,`z`,28),g.cyl(0,.22,-.121,.116,.024,0xef4720,`plain`,`z`,28),g.cyl(0,.22,-.136,.06,.015,2368034,`plain`,`z`),g.box(0,.62,0,.274,.314,.17,0xd7542c,`iron`,.043),g.box(0,.62,-.087,.165,.063,.014,0xfdf6ce,`light`),g.box(0,-.426,0,.088,.766,.088,_u,`iron`);for(let e of[-1,1]){g.box(.182*e,.19,.064,.034,.52,.095,4739413,`iron`);for(let t of[-.04,.43])g.cyl(.19*e,t,-.087,.017,.019,_u,`iron`,`z`,8)}let t=new Zt(e);t.box(0,.063,0,.74,.125,.6,hu,`iron`,.03),t.box(0,.117,0,.56,.082,.32,5792106,`iron`,.02),t.cyl(0,.208,0,.097,.38,2897207,`iron`,`x`);for(let e of[-1,1]){t.cyl(e*.195,.208,0,.074,.031,8884368,`iron`,`x`);for(let n of[-.228,.228])t.cyl(.298*e,.133,n,.026,.03,9936027,`iron`,`y`,6);t.box(.255*e,.081,-.302,.137,.035,.01,0xf2ac42,`plain`)}t.build(c,!1),_=K(c,0,.208,0),_.add(l),l.position.y=.792;let n=new Zt(e);n.box(0,.196,-.158,.51,.605,.038,1455171,`plain`,.018),n.box(0,.615,-.125,.28,.33,.034,1455171,`plain`);for(let e of[-1,1])n.box(0,.208,-.184,.47,.084,.013,6942463,`light`,0,[0,0,e*.7854]);n.box(0,.62,-.15,.19,.059,.022,0xa0edff,`light`),v=n.build(l,!1);for(let e of[-1,1])n.box(.229*e,.205,-.09,.034,.45,.019,0xff8e31,`light`);y=n.build(l,!1)}else{if(P.name=`Weapon pivot`,l.name=`Torso`,N.name=`Neck`,l.scale.set(.94,1,.97),N.scale.set(.89,.95,.88),g.ball(0,.226,.01,.189,.294,.135,d,`fabric`),g.ball(0,.39,0,.254,.112,.129,d,`fabric`),g.ball(0,-.023,.005,.212,.154,.157,h),g.box(0,.235,.21,.335,.453,.113,f,`fabric`,.047),g.box(0,.253,.265,.312,.34,.056,h,`plain`,.024),g.box(0,.345,.295,.245,.086,.014,gu),i){g.build(l,!1),g.box(-.096,.326,.207,.122,.226,.111,2305329,`plain`,.015),g.box(-.096,.316,.261,.109,.172,.014,4016460,`plain`,.006),g.box(-.096,.362,.27,.079,.033,.008,1120026),g.box(-.096,.362,.275,.061,.014,.004,6543077,`light`);for(let e=0;e<5;e++)g.box(-.096,.272+e*.011,.271,.069,.005,.007,gu);for(let e of[-1,1])g.box(-.096+e*.05,.298,.225,.015,.169,.109,4211002,`plain`,.007),g.cyl(-.096+e*.034,.447,.221,.013,.037,gu,`plain`,`y`,10);g.rod([-.13,.456,.221],[-.144,.54,.222],.011,hu),g.rod([-.144,.54,.222],[-.198,.829,.224],.005,hu),g.cyl(-.198,.829,.224,.011,.028,gu,`plain`,`y`,10),g.cyl(-.198,.829,.224,.012,.014,0xf07a30,`light`),C=g.build(l,!1)}if(r)for(let e of[-1,1]){g.box(e*.153,.384,0,.083,.186,.424,0xffbd13,`light`,.012);for(let t of[-1,1])g.box(e*.153,.38,t*.215,.084,.038,.012,2169875)}g.label(t?`D 7`:`OPS`,0,.346,.304,.154,.065,0xf7e9c8),g.box(0,-.003,0,.431,.09,.338,gu,`plain`,.027),g.box(0,-.008,-.173,.082,.073,.025,_u);for(let e=0;e<4;e++)g.box((e-1.5)*.081,.15,.297,.045,.117,.014,f);for(let e of[-1,1]){for(let t=0;t<4;t++)g.box(e*.105,.073+t*.048,.305,.09,.014,.014,gu);g.box(e*.168,.262,.251,.023,.28,.032,d),g.box(e*.167,.133,.257,.033,.043,.035,_u),g.box(e*.175,.08,.173,.071,.185,.092,f,`plain`,.015),g.box(e*.17,.12,.216,.063,.036,.015,d),g.box(e*.188,-.041,.154,.035,.048,.066,gu)}for(let e of[-1,1]){g.box(e*.19,.012,-.107,.11,.159,.105,h,`plain`,.021),g.box(e*.194,.022,-.155,.09,.034,.044,f),g.box(e*.194,.021,-.181,.025,.026,.012,_u),g.box(e*.09,-.051,.168,.124,.096,.065,gu,`plain`,.014);for(let t=0;t<5;t++)g.box(e*.177,.09+t*.051,.259,.021,.012,.062,hu);g.box(e*.126,.383,.299,.021,.172,.018,hu)}g.box(-.194,.256,.176,.105,.234,.093,gu,`plain`,.013);for(let e=0;e<4;e++)g.box(-.247,.296-e*.021,.158,.009,.013,.041,h);if(i||g.rod([-.14,.308,.175],[-.203,.885,.21],.008,hu),!t){Xl(g,a,f,m,o),g.box(0,.36,-.181,.177,.085,.049,f,`fabric`,.008);for(let e of[-1,1])g.rod([e*.102,.46,-.108],[e*.165,.343,-.185],.025,f,`fabric`,8),g.rod([e*.165,.343,-.185],[e*.134,.256,-.154],.024,f,`fabric`,8);o&&g.box(0,.443,-.16,.32,.024,.084,f,`fabric`,.01)}g.build(l,!1),g.box(0,.278,0,.435,.45,.335,f,`fabric`,.068),g.box(0,.271,-.161,.322,.358,.081,h,`plain`,.041);for(let e=0;e<4;e++){let t=(e-1.5)*.081;g.box(t,.185,-.205,.072,.167,.095,f,`fabric`,.013),g.box(t,.24,-.251,.065,.058,.022,d),g.box(t,.201,-.254,.025,.032,.024,gu)}for(let e of[-1,1]){g.rod([.17*e,.448,.203],[.2*e,.513,-.087],.035,h,`plain`,7),g.rod([.2*e,.513,-.087],[.125*e,.361,-.193],.033,f,`plain`,7);for(let t=0;t<5;t++)g.box(e*.21,.087+t*.044,0,.038,.017,.303,gu)}if(ee=g.build(l,!1),ee.name=`Carrier proxy`,g.cyl(0,.504,-.015,.108,.139,3554622),g.ball(0,.638,-.045,.139,.169,.149,3752518,`fabric`),ru(g,p,h,f,t?9527611:u.lens,o,t?-1:a),g.box(0,.735,.144,.139,.05,.045,f,`plain`,.012),g.box(0,.735,.17,.103,.022,.009,_u),g.box(0,.777,-.202,.083,.094,.042,gu,`plain`,.012),g.box(0,.792,-.226,.064,.036,.023,_u),!t&&(a===0||a===4))for(let e of[-1,1])g.cyl(e*.036,.818,-.239,.031,.094,hu,`plain`,[.51,0,0],9);for(let e of[-1,1]){g.box(e*.152,.659,-.023,.058,.132,.101,f,`plain`,.021),g.box(e*.172,.667,-.023,.031,.091,.072,h,`plain`,.014),g.box(e*.148,.75,-.021,.037,.039,.189,gu,`plain`,.009);for(let t=0;t<4;t++)g.box(e*.17,.75,-.088+t*.04,.013,.018,.023,_u);g.rod([e*.163,.704,-.06],[e*.085,.843,-.014],.008,h),g.rod([e*.127,.738,.064],[e*.11,.545,-.129],.012,gu),t||a!==0&&a!==4||(g.rod([e*.078,.842,-.17],[e*.044,.813,-.222],.015,gu),g.cyl(e*.049,.833,-.266,.028,.023,1119765,`plain`,[.51,0,0]),g.cyl(e*.049,.83,-.27,.021,.027,2569780,`glass`,[.51,0,0]))}g.rod([-.182,.632,-.046],[-.114,.551,-.244],.009,gu),g.ball(-.113,.551,-.244,.024,.016,.018,gu),t||Yl(g,a,p,f),g.build(N,!1).position.y=-.495;let n=.106;for(let t of[-1,1])re.push(pu(e,l,P,t,d,f,m));g.box(n,.411,-.308,.079,.106,.536,3751747,`plain`,.017),g.box(n,.335,-.24,.053,.105,.052,gu,`plain`,.009,[-.21,0,0]),g.box(n,.483,-.304,.058,.069,.111,hu,`plain`,.009),g.box(n,.298,-.319,.063,.17,.1,hu,`plain`,.01,[.19,0,0]),g.cyl(n,.417,-.633,.023,.238,hu,`plain`,`z`,10),g.cyl(n,.417,-.784,.019,.006,592652,`plain`,`z`,12),g.cyl(n,.417,-.738,.035,.089,4409674,`plain`,`z`,14),g.cyl(n,.417,-.775,.037,.011,6844015,`plain`,`z`,14);for(let e=0;e<3;e++)g.cyl(n,.417,-.71-e*.017,.036,.008,gu,`plain`,`z`,14);g.box(n,.437,-.53,.074,.084,.203,hu,`plain`,.009),g.box(n,.421,-.084,.077,.138,.126,f,`plain`,.015),g.box(n,.407,-.021,.086,.153,.031,gu,`plain`,.008),g.cyl(n,.504,-.317,.047,.112,4409419,`plain`,`z`),g.cyl(n,.504,-.366,.048,.012,6712169,`plain`,`z`),g.cyl(n,.552,-.323,.021,.019,hu,`plain`,`y`,12),g.cyl(n,.504,-.375,.031,.008,9202234,`glass`,`z`);for(let e of[-1,1]){for(let t=0;t<6;t++)g.box(n+e*.037,.41,-.442-t*.029,.011,.024,.017,h);g.box(n+e*.037,.422,-.269,.014,.034,.135,hu);for(let t=0;t<3;t++)g.box(n+e*.031,.302,-.283-t*.03,.009,.128,.017,f)}for(let e=0;e<12;e++)g.box(n,.467,-.527+e*.022,.054,.012,.016,hu);D=g.build(P,!1),D.name=`Rifle proxy`,D.position.y=-.392;for(let t of[-1,1]){let n=K(c,t*.116,.936,0),r=K(c),i=K(c);n.name=`Hip `+t,r.name=`Knee `+t,i.name=`Boot `+t;let a=new Zt({plain:e.fabric});su(a,`thigh`,t,jt,d),a.box(t*.08,-.232,.008,.084,.178,.162,h,`plain`,.021),a.cyl(0,-.296,0,.112,.036,f,`plain`,`y`,14,.109),a.box(t*.124,-.208,.008,.012,.061,.156,f),a.box(t*.13,-.236,.008,.012,.053,.031,_u),a.box(t*.129,-.167,.006,.018,.045,.15,f,`plain`,.007);for(let e of[-.048,.048])a.cyl(t*.141,-.175,e,.008,.006,_u,`plain`,`x`,8);a.cyl(0,-.373,0,.107,.029,f,`plain`,`y`,14),a.box(t*.1,-.371,0,.015,.037,.053,hu),a.build(n,!1),su(a,`shin`,t,_t,d),a.ball(0,.018,0,.099,.106,.101,d),a.box(0,-.013,-.076,.156,.162,.093,f,`plain`,.036),a.cyl(0,-.295,0,.091,.061,h,`plain`,`y`,14,.088),a.cyl(0,-.373,.001,.088,.098,gu),a.box(0,-.016,-.119,.124,.119,.026,h,`plain`,.02),a.box(0,-.018,-.131,.091,.056,.019,hu,`plain`,.009),a.cyl(0,-.105,0,.104,.031,f,`plain`,`y`,14);for(let e=0;e<4;e++){let t=-.313-e*.026;a.box(0,t,-.068,.114,.016,.026,f);for(let e of[-1,1])a.rod([e*.045,t+.012,-.09],[-e*.045,t-.012,-.09],.004,hu,`plain`,5)}a.build(r,!1),a.mats=e,a.box(0,.008,-.036,.162,.139,.28,gu,`plain`,.039),a.box(0,-.073,-.036,.17,.042,.296,1119251,`plain`,.011),a.box(0,.045,-.079,.117,.05,.1,h,`plain`,.017);for(let e=0;e<4;e++)a.box(0,.063,-.117+e*.022,.124,.018,.009,hu);for(let e=0;e<7;e++)a.box(0,-.072,-.153+e*.039,.179,.026,.024,hu);a.box(0,-.014,-.14,.167,.074,.089,2370089,`plain`,.022),a.box(0,.034,.058,.163,.113,.078,hu,`plain`,.014),a.build(i,!1),ne.push({hip:n,knee:r,foot:i,s:t})}}g.build(l,!1),n||c.traverse(e=>{e.isMesh&&e.parent!==D&&e.parent!==C&&E.push(e)});let ie=Yt(c,new O(1.84,1.48),e.shade,0,.041,0);ie.rotation.x=-q;let F=Yt(P,mu(),new lt({map:e.glow,vertexColors:!0,blending:2,transparent:!0,depthWrite:!1,side:2}),.106,.026,-.816);F.name=`Muzzle flash`;let ae=n?null:Ul(P,D,F,s),oe=Jt(0,-1,0),se=Jt();c.traverse(e=>{e.isMesh&&e.material?.isMeshStandardMaterial&&(e.receiveShadow=!0)});function ce(e){if(e===A)return;A=e,k&&=(k.removeFromParent(),k.traverse(e=>e.geometry?.dispose()),null);let t=.106,n=[1,7,9].includes(e),r=Lt[e].high,i=[3,6,13].includes(e);D.visible=!i&&e!==12,D.scale.z=n?.87:1;let a=r||e===2,o=e===4||e===8;if(F.position.set(t,e===12?.038:i?.012:a?.025:o?-.008:.025,i?-.494:e===12?-1.038:a?-1.012:o?-.83:-.793*D.scale.z),e===12){g.cyl(t,.038,-.348,.072,.846,7365444,`gun`,`z`),g.cyl(t,.038,-.823,.086,.169,6581833,`gun`,`z`),g.cyl(t,.038,-.97,.082,.13,6777930,`gun`,`z`,12,.014);for(let e of[-.691,-.779,-.311,.043])g.cyl(t,.038,e,.083,.03,gu,`gun`,`z`);g.box(t,.118,-.413,.054,.061,.096,gu)}else if(e===13)g.rod([t,-.084,-.235],[t,-.078,-.42],.016,0xc6cdcf,`iron`,5,.024),g.box(t,-.064,-.276,.024,.091,.012,hu);else if(i)g.box(t,-.047,-.281,.057,.123,.068,gu,`gun`,.007),g.box(t,.012,-.352,.052,.065,e===6?.261:.223,e===6?9602152:hu,`gun`,.006),g.cyl(t,.012,-.472,.012,.034,gu,`gun`,`z`);else if(r||e===2){g.cyl(t,.117,-.329,.046,.328,4541776,`gun`,`z`),g.cyl(t,.117,-.481,.059,.082,hu,`gun`,`z`),g.cyl(t,.117,-.525,.053,.009,3296864,`glass`,`z`),g.cyl(t,.025,-.859,.025,.289,hu,`gun`,`z`),g.cyl(t,.025,-1.005,.012,.004,658444,`gun`,`z`,10);for(let e of[-1,1])g.rod([t+e*.03,.011,-.52],[t+e*.05,-.061,-.735],.017,gu)}else if(e===4||e===8)g.cyl(t,-.008,-.642,.029,.37,e===4?gu:6509122,`gun`,`z`);else return;k=g.build(P,!1),k.name=`Special proxy`}function I(n,i,u){let d=i?(n.x-i.x)**2+(n.z-i.z)**2+(n.y-i.y)**2:o?0:1/0,f=u!==0&&!T;if(f&&!w&&d<1156&&typeof window<`u`&&(w=!0,Bt(()=>import(`./operatorTrooper-DXW9UOgl.js`).then(e=>e.trooperAsset()),__vite__mapDeps([3,1,4,5,6,2]),import.meta.url).then(n=>{if(M)return;let i=n(c,t,r,a,e);b=i.actor,S=i.kit,s?.(b)}).catch(e=>{T=!0,console.warn(`Unavailable field trooper`,e)})),b){let e=f&&d<(b.visible?729:576);if(e!==b.visible){b.visible=e,S&&(S.visible=e),C&&(C.position.z=e?0:.055);for(let t of E)t.visible=!e}}!f&&!te&&d<484&&typeof window<`u`&&(te=!0,Bt(()=>import(`./operatorGear-Csz25Itl.js`).then(e=>e.carrierMesh(t)),__vite__mapDeps([7,1,2]),import.meta.url).then(e=>{M||(j=e,j.visible=!1,l.add(j),s?.())}).catch(e=>console.warn(`Unavailable field carrier`,e))),j&&(j.visible=!b?.visible&&d<(j.visible?256:196),ee.visible=!b?.visible&&!j.visible)}function L(e,t,r,i,o=1){if(c.visible=e.hp>0||e.dead>2.17,!c.visible)return;if(c.position.set(e.x,e.y,e.z),n){_.rotation.x=(1-(e.plate??1))*q,v.visible=!!e.protectedPlate,y.visible=!!e.livePlate&&!e.protectedPlate,c.rotation.y=e.yaw,F.visible=!1;return}I(e,i,o),ce(e.kit[e.slot].id),ae.show(A,k,!!b?.visible,e);let s=e.hp>0?0:kt((3-e.dead)*1.83);c.rotation.set(-s*1.48,e.yaw+s*.36,.32*Math.sin(s*Math.PI),`YXZ`),c.position.y+=s*.173;let u=e.walking,d=Math.max(.78*Math.sin(s*Math.PI),(1.62-e.eye)/.47),f=e.shoulderAim??0,p=e.feet[1].y-e.feet[0].y,m=u*Math.sin(e.stride)*.012-p*.105,h=(e.feet[0].x-e.feet[1].x)*Math.sin(e.yaw)+(e.feet[0].z-e.feet[1].z)*Math.cos(e.yaw),g=.052*u*Math.max(-1,Math.min(1,h*1.7))*(1-.72*f),x=e.flash/.048,S=.005*Math.sin(t*2+e.id),C=e.reloading?Math.sin(Math.PI*e.reloading/Lt[A].reload):0,w=e.swapping?kt(Math.min(1,e.swapping/.32)):0,T=e.blind?kt(Math.min(1,e.blind*1.2)):0,E=e.relaxed?(.5+.5*Math.sin(t*1.2+a))**4:0,O=.949-.452*d-u*(.051+.021*Math.cos(e.stride*2))-.102*s-.082*Math.sin(e.landing*Math.PI),j=e.lean||0;l.position.set(m+.071*j,O+.072+S-.019*j*j,0),l.rotation.set(-.119-.119*d-.11*e.forward+x*.023,-g-e.twist*.42,-m*.85-.052*e.lateral-.453*j),P.rotation.x=yu(e.pitch)-l.rotation.x-.157*u*(1-f)-.51*C-.47*w+.048*x,P.rotation.z=-C*.34+w*.21,P.rotation.x+=.56*T,A===13?P.rotation.y=.87*Math.sin((e.slash||0)/.46*Math.PI):P.rotation.y=g*.83+e.twist*.37,P.position.x=.024*f,P.position.y=.424+.017*d-.052*u*(1-f)+.04*f,P.position.z=.025*x-.041-.014*(1-f);for(let e of re)e(A,D.scale.z<1,f,C,g*.36);if(N.position.y=.495-.023*f,N.position.x=e.relaxed?.006:.022+.013*f,N.position.z=-.043-.018*f,N.rotation.set(e.relaxed?.082+.025*Math.sin(t*1.4)+(a===2?-.13:.046)*E:.72*yu(e.pitch)-.51*l.rotation.x-.24*C-.25*T-.105*w,.69*e.twist+.023*Math.sin(t*1.15+e.id)+(e.relaxed?.127*Math.sin(t*.71+e.id):0),.044*e.lateral-.084*f-.17*T+(a===1?.105:-.043)*E),F.visible=!!e.flash&&A!==13,F.visible){let n=Math.min(1,Math.max(0,x)),r=(A===3||A===6?.68:1)*(.45+.55*n);F.scale.set(r,r,r*(1.1-.2*n)),F.material.opacity=.34+.59*n,F.rotation.z=1.75*e.id+49*t}let ee=r&&yo(r,e);ie.visible=!s&&(!r||!!ee),ee&&(ie.position.y=ee.y-e.y,ie.scale.setScalar(ee.scale));let te=Math.cos(e.yaw),M=Math.sin(e.yaw);for(let[t,{hip:n,knee:r,foot:i,s:a}]of ne.entries()){let o=e.feet[t],c=o.x-e.x,l=o.z-e.z;if(i.position.set(te*c-M*l,o.y,M*c+te*l),i.rotation.set(o.roll,o.yaw-e.yaw,0,`YXZ`),a>0&&e.grounded&&d>.5&&!s){let e=.84*kt((d-.5)*2)*(1-kt(u*2)),t=Math.cos(e),n=Math.sin(e),r=.184*(t-1)-Mt*n;i.position.x+=Math.sin(i.rotation.y)*r,i.position.z+=Math.cos(i.rotation.y)*r,i.position.y+=.184*n+Mt*(t-1),i.rotation.x-=e}n.position.set(m+a*.116,O-a*p*.052,a*g*.45),se.subVectors(i.position,n.position);let f=Ct(se.x,se.y,se.z,a);r.position.copy(n.position).add(se.set(f.x,f.y,f.z)),n.quaternion.setFromUnitVectors(oe,se.normalize()),se.subVectors(i.position,r.position),r.scale.y=se.length()/_t,r.quaternion.setFromUnitVectors(oe,se.normalize())}}return{root:c,top:l,update:L,dispose(){M=!0,j?.removeFromParent(),b?.removeFromParent(),b?.skeleton.dispose(),ae?.dispose(),c.traverse(e=>e.geometry?.dispose()),F.material.dispose()}}}var yu=e=>Math.max(-.54,Math.min(.54,e)),bu=Jt(0,0,1);function xu(e){let t=new ge,n=new v(29,1,.01,10);t.environment=e.sky,t.environmentIntensity=.96;let r=new W(0xffdfc0,1.95),i=new W(0xb1e5ff,4);r.position.set(-2,3,1),i.position.set(.2,2,-2);let a=new _e(0xdce7ff,0xf4d4be,.88);return t.add(r,i,a),{scene:t,camera:n,light:r,rim:i,fill:a}}var Su=(e,t={})=>new lt({color:e,...t});function Cu(e,t){let n=new Zt(t);n.box(0,.147,0,.86,.285,.57,2897977,`plain`,.036),n.box(0,.27,.27,.86,.03,.02,0xbdb697);for(let e of[-1,1])n.box(e*.29,.145,0,.056,.29,.58,1317661),n.box(e*.29,.148,.287,.05,.075,.02,0xb09d76);n.box(0,.141,.293,.095,.22,.015,0xe4e3cb),n.box(0,.141,.294,.218,.096,.015,0xe4e3cb),n.box(0,.303,0,.8,.016,.45,4350042),n.label(`SUPPLY`,0,.315,0,.48,.154,0xe5e6cd,0,!0);for(let e of[-1,1]){n.box(e*.394,.145,0,.081,.284,.599,2700336,`plain`,.017),n.box(e*.389,.223,0,.071,.039,.604,7569525,`iron`),n.box(e*.227,.267,0,.043,.084,.603,1449245),n.box(e*.287,.21,.297,.069,.089,.025,9734516,`iron`),n.box(e*.287,.21,.315,.035,.055,.012,2566955);for(let t=0;t<3;t++)n.box(e*(.167+t*.031),.113,.29,.014,.179,.022,1055004);n.box(e*.439,.151,0,.036,.071,.236,2895661,`plain`,.012),n.cyl(e*.29,.212,.326,.009,.008,0xe2cca6,`iron`,`z`,6)}n.plane(0,.026,0,1.89,1.3,1118481,`shade`,0,!0);let r=n.build(e,!1);n.box(0,.14,0,.93,.28,.6,2107173,`plain`,.037),n.box(0,.53,-.282,.93,.54,.062,3488570,`plain`,.024,[-.08,0,0]),n.box(0,.538,-.246,.821,.438,.042,1581090,`glass`,.021),n.label(`DANGER`,0,.652,-.21,.58,.12,0xf35a30);for(let e=0;e<14;e++)n.box(-.335+e*.05,.458,-.203,.034,.079,.014,e<10?0xe52d15:4739152,`light`);for(let e of[-1,1])n.box(e*.31,.164,0,.073,.328,.62,4146758),n.box(e*.31,.16,.317,.066,.073,.02,8619384);n.box(0,.28,.024,.497,.045,.31,0xb4af84),n.box(0,.31,.026,.401,.023,.21,2502450),n.label(`CAUTION`,0,.324,0,.34,.118,0xffb651,0,!0);let i=n.build(e,!1),a=Yt(i,new O(1.35,.94),Su(0xff2200,{map:t.glow,blending:2,transparent:!0,depthWrite:!1,side:2}),0,.52,-.17);n.box(0,.24,0,.66,.48,.5,2239795,`plain`,.049),n.box(0,.814,-.142,.64,.674,.117,4214353,`plain`,.03),n.box(0,.834,-.074,.567,.537,.042,859942,`glass`),n.label(`DATA`,0,.938,-.039,.418,.128,0xaefff4);for(let e=0;e<3;e++)n.box(-.046*e,.703+e*.064,-.041,.402-.091*e,.021,.015,6350841,`light`);for(let e of[-1,1])n.box(e*.302,.231,0,.043,.485,.525,0xfe7028);let o=n.build(e,!1);n.box(0,.176,0,.82,.326,.692,2438201,`plain`,.053),n.box(0,.39,0,.767,.17,.63,4609115,`steel`,.021),n.box(0,.527,0,.639,.123,.551,2372408,`plain`,.023),n.cyl(0,.622,0,.208,.095,6189432,`iron`),n.cyl(0,.746,0,.126,.165,2172456,`rubber`),n.cyl(0,.951,0,.048,.3,0xc1c7b7,`steel`),n.cyl(0,1.164,0,.052,.141,1778984,`iron`);for(let e of[-1,1]){n.box(.317*e,.238,0,.052,.445,.736,1383715),n.box(.317*e,.294,0,.063,.099,.739,0xff8a3b),n.label(`RELAY`,0,.184,.353*e,.347,.099,0xe8e8dc,e>0?0:Math.PI);for(let t=0;t<7;t++)n.box(.392*e,.391,(t-3)*.065,.029,.091,.033,1251611);n.cyl(.238*e,.905,-.193,.012,.773,2306360,`iron`,`y`,8),n.cyl(.238*e,.675,-.193,.031,.245,1186079),n.cyl(.238*e,1.293,-.193,.021,.057,0xff8931,`light`)}n.plane(0,.044,0,2.08,1.76,1118481,`shade`,0,!0);let s=n.build(e,!1),c=Yt(s,new R(.079,.079,.116,14),Su(6087663),0,1.056,0),l=new Se(new ce({map:t.glow,transparent:!0,depthWrite:!1,blending:2}));l.position.set(0,1.054,0),s.add(l);let u=Yt(e,new oe(2.09,2.2,64),Su(7792091,{side:2}));return u.rotation.x=-q,{kit:r,device:i,beacon:a,terminal:o,exit:u,radio:s,pulse:c,halo:l}}var wu=class{constructor(e,t){this.scene=e,this.m=t,this.items=[],this.waves=Array.from({length:18},()=>{let t=Yt(e,new oe(.92,1,30),Su(0xc1deef,{transparent:!0,opacity:0,depthWrite:!1}));return t.rotation.x=-q,t.visible=!1,{ring:t,age:1}}),this.waveIndex=0;let n=qt(64,128,e=>{e.fillStyle=`#fff`,e.beginPath(),e.ellipse(32,39,27,36,0,0,Math.PI*2),e.roundRect(10,79,44,41,14),e.fill(),e.globalCompositeOperation=`destination-out`,e.lineWidth=5;for(let t=0;t<9;t++)e.beginPath(),e.moveTo(0,t*14),e.lineTo(32,t*14+10),e.lineTo(64,t*14),e.stroke()}),r=new O(.151,.315);this.prints=Array.from({length:60},()=>{let t=Yt(e,r,Su(3361107,{transparent:!0,opacity:.5,map:n,depthWrite:!1}));return t.visible=!1,t.rotation.x=-q,t}),this.press=0,this.left=!1,this.pixel=new Ve(1,1,1),this.flare=new O(1,1),this.solid=[Su(0xff9540),Su(0xffda93),Su(0xcac2ad)],this.flash=Su(0xff9940,{map:t.glow,transparent:!0,blending:2,depthWrite:!1}),this.holes=go(e),this.smoke=[],this.tags=[],this.rockets=[],this.rings=[],this.light=new L(0xff9a42,0,5,2),e.add(this.light)}spawn(e,t,n,r,i){if(this.items.length>140)return;let a=Yt(this.scene,e,t,n.x,n.y,n.z);return this.items.push({o:a,v:r,life:i}),a}event(e,t,n,r,i){if(this.m.water.value&&(e===`step`||e===`land`||e===`impact`||e===`bounce`)&&(t.actor||t).y>=0&&(t.actor||t).y<.12&&i.id!==3&&i.id!==4){let n=t.actor||t,r=this.waves[this.waveIndex++%this.waves.length];r.ring.position.set(t.foot?.x??n.x,.036,t.foot?.z??n.z),r.age=0,r.base=e===`land`?.56:e===`step`?.28:.15}if(e===`step`&&t.actor.grounded&&this.m.snow.value&&!(this.m.location.value===6&&Ot(t.foot?.x??t.actor.x,t.foot?.z??t.actor.z))){let e=t.actor,n=t.foot;n||(this.left=!this.left);let r=this.left?-.137:.137,a=n?.x??e.x+Math.cos(e.yaw)*r,o=n?.z??e.z-Math.sin(e.yaw)*r,s=n?.yaw??e.yaw,c=vo(i,a,e.y,o,s);if(c===null)return;let l=this.prints[this.press++%this.prints.length];l.visible=!0,l.position.set(a,c+(c<.001?.022:.001),o),l.rotation.z=s,l.userData.age=0}if(e===`impact`){let e=r?.locate(t,!0),i=ho(e?.material,this.m.snow.value,t.b?.kind);e&&!e.edge&&this.holes.place(e,i),n.impact(t,e,i)}if(e===`blast`){for(let e=0;e<45;e++){let n=Jt(Math.random()-.5,Math.random()-.22,Math.random()-.5).multiplyScalar(11);this.spawn(this.pixel,this.solid[e%3],t,n,.1+Math.random()*.62)?.scale.set(.015,.015,.17)}this.spawn(this.flare,this.flash,t,null,.22)?.scale.setScalar(8),this.light.position.set(t.x,t.y+.3,t.z),this.light.intensity=90}e===`stun`&&(this.light.position.set(t.x,t.y,t.z),this.light.intensity=64,this.spawn(this.flare,this.flash,t,null,.09)?.scale.setScalar(2.5))}update(e,t,n){for(let t of this.prints)if(t.visible){let n=t.userData.age+=e;t.material.opacity=.54*Math.max(0,1-n/15),n>15&&(t.visible=!1)}for(let t of this.waves){if(t.age>=1)continue;let n=t.age=Math.min(1,t.age+e*2.35);t.ring.visible=n<1,t.ring.scale.setScalar((.17+.88*n)*t.base),t.ring.material.opacity=.205*(1-n)*(1-n)}this.light.intensity*=Math.exp(-26*e);for(let e=0;e<Math.max(this.smoke.length,t.clouds.length);e++){if(!this.smoke[e]){let e=K(this.scene);for(let t=0;t<27;t++){let n=new Se(new ce({map:this.m.glow,color:t%3?7570059:6583422,depthWrite:!1,transparent:!0,opacity:.69})),r=2.4*t,i=.72*Math.sqrt(t/27);n.position.set(Math.sin(r)*i,.78*Math.cos(t*1.27),Math.cos(r)*i),n.scale.setScalar(1.72+.23*Math.sin(r)),e.add(n)}this.smoke.push(e)}let n=t.clouds[e],r=this.smoke[e];r.visible=!!n,n&&(r.position.set(n.x,n.y,n.z),r.rotation.y=t.elapsed*.16,r.scale.set(n.r,n.r*.79,n.r))}let r=t.bullets.filter(e=>e.g.rocket);for(let e=0;e<Math.max(this.rockets.length,r.length);e++){let t=r[e];if(!this.rockets[e]){let e=K(this.scene),t=Yt(e,new R(.049,.066,.41,10),Su(3486507));t.rotation.x=q;let n=Yt(e,new R(.005,.043,.69,10),Su(0xffbd6f),0,0,.53);n.rotation.x=q;let r=new Se(new ce({map:this.m.glow,blending:2,color:0xff8b36,depthWrite:!1}));r.position.z=.39,r.scale.setScalar(1.35),e.add(r),this.rockets.push(e)}let n=this.rockets[e];n.visible=!!t,t&&(n.position.set(t.x,t.y,t.z),n.lookAt(t.x-t.vx,t.y-t.vy,t.z-t.vz))}for(let e=0;e<Math.max(this.tags.length,t.tags.length);e++){let n=t.tags[e];if(!this.tags[e]){let e=K(this.scene);Yt(e,new Ve(.21,.31,.043),Su(0xffffff)),Yt(e,new Ve(.136,.053,.048),Su(2372409));let t=Yt(e,new $e(.083,.013,7,18),Su(0xb7bebe),0,.167,0);t.rotation.y=1.39,this.tags.push(e)}let r=this.tags[e];r.visible=!!n,n&&(r.position.set(n.x,.54+Math.sin(n.life*3)*.061,n.z),r.rotation.y=n.life*1.55,r.children[0].material.color.setHex(n.team?0xff8021:5692649))}for(let e=0;e<Math.max(this.rings.length,t.sites.length);e++){let n=t.sites[e];if(!this.rings[e]){let e=Yt(this.scene,new oe(4.26,4.36,80),Su(0xffffff));e.rotation.x=-q,this.rings.push(e)}let r=this.rings[e];r.visible=!!n,n&&(r.position.set(n.x,.06,n.z),r.material.color.setHex([5692649,0xff8021][n.owner]||0xf2f2ec))}for(let t=this.items.length-1;t>=0;t--){let{o:r,v:i}=this.items[t];(this.items[t].life-=e)<0?(r.removeFromParent(),this.items.splice(t,1)):i?(r.position.addScaledVector(i,e),i.lengthSq()<250&&(i.y-=e*9.81,r.rotation.x+=e*13,r.rotation.z+=e*20,r.position.y<.02&&(r.position.y=.02,i.y=Math.abs(i.y)*.35))):r.quaternion.copy(n.quaternion)}}clear(){for(let e of this.prints)e.visible=!1;for(let e of this.waves)e.age=1,e.ring.visible=!1;this.holes.clear();for(let e of this.items)e.o.removeFromParent();this.items=[],this.light.intensity=0}};async function Tu(e,t){let n=new la({canvas:e,antialias:!0,alpha:!0,powerPreference:`high-performance`});n.setClearColor(0,0),n.autoClear=!1,n.shadowMap.enabled=!0,n.shadowMap.type=1,n.toneMapping=4,n.toneMappingExposure=1.08;let r=await Xt(),i=new x,a=K(i),o=new v(71,1,.035,290),s=io(n,a),c=lo(n,o,t);_s(r);let l=bs(i),u=vs(i,r),d=ls(i),f=[],p,m,h,g=xu(r),_=xu(r);_.light.position.set(-2,3,3.5),_.light.color.setHex(0xe4f2ff),_.light.intensity=3.1,_.rim.position.set(-1,1.35,-1.6),_.rim.intensity=5;let y=new W(0xffac75,2.4);y.position.set(3,-.7,-.9),_.scene.add(y);let b=ns(a,r,t),S=os(a,g.scene,r),w=new wu(a,r),{kit:T,device:E,beacon:D,terminal:O,exit:k,radio:A,pulse:j,halo:ee}=Cu(a,r),te=[T],M=[],ne=[],re=[],N=K(_.scene),P=new L(0xffa24b,0,.92),ie=Vo(a,g.scene,P,w.light),F=new W(0xffd9a5,0),ae=[],oe=new C;g.scene.add(P,F);let se,ce=0;function I(){let e=innerWidth,i=innerHeight,a=[.73,1,1.45][t.detail]||1,c=Math.min(devicePixelRatio,Math.sqrt(24e5/(e*i)),a);n.setSize(Math.round(e*c),Math.round(i*c),!1);for(let t of[g.camera,o,_.camera])t.aspect=e/i,t.updateProjectionMatrix();n.shadowMap.enabled=t.detail!==0,se&&s.prepare(r,t.detail!==0),u.visible=!(se?.yard?.id>=7)&&!se?.contract&&t.detail!==0&&!!r.water.value}let R=new Map,le=0;async function ue(e){let n=++le,i=e.player.kit.map(({id:e})=>zt(t,e)).filter(Boolean);for(let[e,t]of R)i.some(t=>t.id===e)||(t.dispose(),R.delete(e));await Promise.all(i.map(async e=>{if(!R.has(e.id))try{let[i,a]=await Promise.all([Bt(()=>import(`./fieldModel-DS6pcjEu.js`),__vite__mapDeps([8,1,9,5,6,2,4]),import.meta.url),Vt(e)]);if(le!==n)return;let o=await i.fieldModel(e,a,r,t);if(le!==n)return o.dispose();Do(o,e.id),R.set(e.id,o),g.scene.add(o.root)}catch(t){console.warn(`Stock view selected`,e.id,t)}}))}function de(e,n){c.reset(),se=e;let o=e.yard;if(!f[o.id]){let t=new ge;!e.contract&&!e.story&&o.id<7&&ys(t,r,o.id),f[o.id]={world:t,...(e.archive?n.valeScene:e.story?Zo:e.tidal?bc:e.contract?Oc:zl)(t,r,o)}}if(p=f[o.id],o.frontier&&!p.props){let e=p,t=Bt(()=>import(`./districtModels-aZFzVc9h.js`).then(t=>t.populate(e,o.id)),__vite__mapDeps([10,1,2]),import.meta.url),n=o.id===8?Bt(async()=>{let{market:e}=await import(`./marketSet-CsrtZ-K-.js`);return{market:e}},__vite__mapDeps([11,1,2,4,5,6]),import.meta.url).then(({market:t})=>t(e,r,o)):null;e.props=Promise.all([t,n]).catch(e=>console.warn(`District props`,e))}let d=o.blocks.filter(e=>e.kind===`loft`);for(let[e,t]of[`indoorA`,`indoorB`].entries()){let n=d[e];n?r[t].value.set(n.x,n.z,n.w/2,n.d/2):r[t].value.set(0,0,0,0)}if(r.location.value=o.id,r.siteGround.select(o),s.prepare(r,t.detail!==0),e.weather||=e.archive?{...Ht(2,3),archive:!0,sky:0xadc6df,sun:0x9fc9fb,fill:1.45,key:2.04,fog:5600915,density:.018,env:.47,exposure:.85}:e.story?{...Ht(0,1),platform:!0,sky:0xa6c9ec,sun:0xacc6f1,env:.43,fill:1.38,key:1.55,exposure:.47,fog:3491929,density:.021}:Ht(o.id,t.weather),us(p.world,p,r,e.weather),o.id>=7){let t=o.id===8;p.sky.groundColor.setHex(t?0xbb8254:5390635),p.sun.position.set(t?31:-23,t?22:32,-29),e.weather.id!==`snow`&&(p.world.fog.color.lerp(new z(t?0xd49a6c:9016961),.43),p.world.fog.density=t?.013:.027)}if(e.archive?p.sun.position.set(-23,29,24):e.story&&p.sun.position.set(-25,43,-4),e.contract&&(p.world.fog.density=e.weather.id===`haze`?.009:.0058,p.sun.position.set(-46,49,11),e.tidal&&(p.world.backgroundRotation.x=.115,p.sun.position.set(44,28,32),p.world.fog.color.setHex(7048609),p.world.fog.density=e.weather.id===`haze`?.011:.0066,e.weather.id===`rain`&&(p.world.backgroundIntensity=.87,p.world.environmentIntensity=.44,p.sky.intensity=1.13,p.sun.intensity=1.6)),p.world.fog.color.lerp(new z(7837103),.39),p.sun.shadow.needsUpdate=!0),o.frontier&&p.sun.position.setLength(92),l(p,e.weather,o.id),g.light.color.copy(p.sun.color),g.rim.color.copy(p.sky.color),g.scene.environment=p.world.environment||r.sky,g.scene.environmentIntensity=p.world.environmentIntensity*1.82,g.fill.color.copy(p.sky.color),g.fill.groundColor.copy(p.sky.groundColor),g.fill.intensity=.78*e.weather.fill,g.rim.intensity=1.22*e.weather.fill,ae=p.world.children.filter(e=>e.isPointLight),F.intensity=0,u.visible=o.id<7&&!e.contract&&t.detail!==0&&e.weather.wet,p.world.add(i),a.visible=!e.survey,!e.survey){w.clear(),e.story||c.warm(w.holes.mesh),ie.reset(),b.reset(),S.reset(),S.prepare(e),e.recovery&&!m&&(m=cs(a,r)),m?.reset(),e.escort&&!h&&(h=es(a,r)),h?.reset(),ce=0;for(let e of M)e.root.removeFromParent(),e.dispose();M.length=0;for(let t of e.actors.slice(1)){let n=t.team||t.dummy?0:t.role??(t.seat??t.id)%5,i=e.story?$o(r,t.id,e.story.contact===t.id,e.archive?e.story.code:null):vu(r,t.team===1,t.dummy,t.courier,e.tidal,n,!1,c.warm);i.muzzle=i.root.getObjectByName(`Muzzle flash`),s.rig.add(i.root),M.push(i)}if(!e.story)for(let t of e.player.kit.map(e=>e.id))ne[t]||(ne[t]=La(g.scene,r,t,!0));for(let t=0;t<e.supply.length;t++)te[t]||(te[t]=T.clone(),a.add(te[t])),te[t].position.set(e.supply[t].x,0,e.supply[t].z);E.visible=e.mode===1,E.position.set(e.device.x,0,e.device.z)}}function fe(e,t){if(e===`shot`){let e=t.actor===se.player;e&&b.shot(t.id),ie.shot(t,e,e?null:M[se.actors.indexOf(t.actor)-1]?.muzzle)}else e===`hit`&&t.victim===se.player?ce=.038:w.event(e,t,ie,p.marks,se.yard)}function pe(e,n){o.position.set(n.x,n.y,n.z),o.rotation.set(n.pitch,n.yaw,0,`YXZ`),o.fov=n.fov,o.updateProjectionMatrix(),o.updateMatrixWorld(),r.skyTime.value=e.time,p.update(e,e.time),p.passing?.(e.time,e.reducedMotion),d(e.time,e.weather,t.detail,e.yard),c.draw(p.world,e)}function me(e,i){let a=e.player,l=e.elapsed,u=a.swapping>.16?a.swapFrom:e.current.id,f=Lt[u],_=R.get(t.variants?.[u]),v=e.story?null:_||(ne[u]||=La(g.scene,r,u,!0)),y=e.reducedMotion?0:a.walking*(1-a.ads),x=Math.sin(a.landing*Math.PI)*a.landing,C=a.hp<=0?St((3-a.dead)*2,0,1):0,T=Ft(a);o.position.set(T.x,T.y+(.014*Math.sin(a.stride*2)+.0035*Math.sin(a.stride*4-.36))*y-(e.reducedMotion?.026:.076)*x-C*1.16,T.z),o.rotation.set(a.pitch+a.kick+a.swayY+ce-C*.15,a.yaw+a.swayX,-a.lean*(e.reducedMotion?.035:.117)+(.0046*Math.cos(a.stride-.21)+.0017*Math.cos(2*a.stride+.42))*y+.049*a.skid-.011*a.lateral*(1-a.ads)+C*.57,`YXZ`),ce*=Math.exp(-16*i);let E=t.fov+4*a.rush*(1-a.ads);o.fov=2*Math.atan(Math.tan(E*Math.PI/360)/(1+(e.story?1.65:Wt(a)-1)*a.ads))*180/Math.PI;let re=e.entry||0;if(re>0){let t=so(e.yard.id,re,{...o.position,pitch:o.rotation.x,yaw:o.rotation.y,roll:o.rotation.z,fov:o.fov});o.position.set(t.x,t.y,t.z),o.rotation.set(t.pitch,t.yaw,t.roll,`YXZ`),o.fov=t.fov}o.updateProjectionMatrix(),o.updateMatrixWorld(),M.forEach((n,r)=>{n.update(e.actors[r+1],l,e.yard,o.position,t.detail),n.muzzle&&(n.muzzle.visible=!1)}),e.recovery&&m.update(e,M),e.escort&&h.update(e);for(let t=0;t<te.length;t++)te[t].visible=!!e.supply[t]&&!e.supply[t].cool;D.visible=l%1<.36,O.visible=e.mode===3&&e.stage<2,e.contract&&(O.visible=!1,D.visible=!1),A.visible=e.defense,e.defense&&(j.material.color.setHex(e.owner===1?0xff381a:e.owner===2?0xffa344:6087663),ee.material.color.copy(j.material.color),ee.scale.setScalar(1.12+.49*Math.sin(l*(e.owner===1?11:4)))),k.visible=e.mode===3&&e.stage===2,e.mode===3&&(O.position.set(e.device.x,0,e.device.z),O.rotation.y=e.stage===0?1.1:-1.1,k.position.set(e.device.x,.074,e.device.z));let N=l+(e.shotTime||0);r.skyTime.value=N,p.update(e,N),p.passing?.(N,e.reducedMotion),d(N,e.weather,t.detail,e.yard),w.update(i,e,o),S.frame(e,o);let P=!e.story&&a.hp>0&&re<.23&&!(f.high&&a.ads>.84);if(P){for(let e of ne)e&&(e.root.visible=e===v);for(let e of R.values())e.root.visible=e===v;e.modelLabel=_?.label,Ga(v,r,t.coats?.[u],t.operator),za(v,a,l),_?.animate(a,l,t.coats?.[u],e.reducedMotion),v.root.position.y-=S.lower(),v.root.position.y-=a.lower*.38+.46*(re/.23)**2;let n=a.lean*(e.reducedMotion?.024:.072);n&&(v.root.position.applyAxisAngle(bu,n),v.root.rotateOnWorldAxis(bu,n)),v.root.updateMatrixWorld(),oe.copy(o.quaternion).invert(),g.scene.environmentRotation.setFromQuaternion(oe),g.rim.position.set(-.7,1.8,-1.5).applyQuaternion(oe),g.fill.position.set(0,1,0).applyQuaternion(oe),g.light.position.copy(p.sun.position).sub(p.sun.target.position).applyQuaternion(oe);let s=p.sun.position,c=!!e.yard.trace(T.x,T.y,T.z,s.x,s.y,s.z);g.light.intensity+=((c?.36:.83)*e.weather.key-g.light.intensity)*(1-Math.exp(-14*i));let d=0,f=null;for(let e of ae){let t=e.position.distanceTo(o.position),n=e.intensity/(t*t+1)*Math.max(0,1-t/e.distance);n>d&&(d=n,f=e)}f&&(F.color.copy(f.color),F.position.copy(f.position).sub(o.position).applyQuaternion(oe)),F.intensity+=(Math.min(2.5,d*.76)-F.intensity)*(1-Math.exp(-10*i)),g.camera.fov=(innerWidth<innerHeight?72:54)-5*a.ads,g.camera.updateProjectionMatrix()}b.render(e,o,i,g.camera,P?v:null),ie.frame(i,e,o,g.camera,P?v:null,t.detail!==0),s.draw(o.position,p,e,t.detail!==0),c.draw(p.world,e),P&&(n.clearDepth(),n.render(g.scene,g.camera))}let he=Jt(0,1,0);function _e(e,i,a,o=1,s=null,c=0,l=0,u=0){if(_.scene.environment===r.sky){let e=qt(512,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#79808b`),r.addColorStop(.43,`#424852`),r.addColorStop(.56,`#151c22`),r.addColorStop(1,`#44474a`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#edf9ff`,e.fillRect(322,61,140,53),e.fillRect(65,61,183,20),e.fillRect(284,84,10,75),e.fillStyle=`#ffc591`,e.fillRect(38,112,21,69),e.fillRect(352,161,124,6)});e.mapping=303,_.scene.environment=e,_.scene.environmentIntensity=2.8}if(r.snow.value=0,r.water.value=0,_.scene.environmentRotation.y=u,_.light.position.set(-2,3,3.5).applyAxisAngle(he,u),s&&s.root.parent!==N&&N.add(s.root),!s&&!re[e]){re[e]=La(N,r,e);let t=re[e].root;t.removeFromParent(),t.position.z=-new Oe().setFromObject(t).getCenter(Jt()).z,N.add(t)}s?.key&&It[s.key]&&Ka(s,t.coats?.[It[s.key][0]]),s||Ga(re[e],r,t.coats?.[e]);for(let t of re)t&&(t.root.visible=!s&&t.id===e);N.rotation.set(a,(s?0:e>=14?.2:q)+i,0,`XYZ`);let d=innerWidth<760||innerHeight>innerWidth,f=(s?1:[1,.77,1.16,.37,1.04,.92,.38,.68,1.05,.86,1.29,1.17,1.31,.41][e]||.36)*(d?2.48/_.camera.aspect:Math.max(1.59,3.9/_.camera.aspect));_.camera.zoom=o,_.camera.updateProjectionMatrix(),_.camera.position.z=f;let p=2*f*Math.tan(_.camera.fov*Math.PI/360)/o;N.position.x=((d?0:.126)+c)*p*_.camera.aspect,N.position.y=((d?-.052:0)+l)*p,n.clear(),n.render(_.scene,_.camera)}let ve=xu(r);ve.camera.far=20,ve.light.position.set(-2.5,2.3,2.1),ve.light.intensity=2.65,ve.rim.position.set(2.4,2,-2.3),ve.rim.intensity=5.25;let ye=new W(0xff7237,3.25);ye.position.set(-2,1,-1.8),ve.scene.add(ye);let be=[],xe;function Se(e){return xe??=e(r),(e,t,r,i)=>xe(n,e,t,r,i)}function Ce(e,t,i,a,o=1,s=0,c){r.snow.value=0,r.water.value=0;let l=be[e];if(!l){let t=[0,1,0,2][e],n={id:e,hp:150,slot:0,kit:[{id:t}],primary:t,x:0,y:0,z:0,eye:1.62,yaw:0,pitch:-.51,flash:0,relaxed:!0};Kt(n);let i=e===4?$o(r,1,!1,`ID`):vu(r,!1,!1,!1,!1,e,!0,()=>{l?.mount.visible&&l.invalidate?.()}),a=K(ve.scene);a.add(i.root),be[e]=l={mount:a,actor:n,rig:i}}l.invalidate=c;for(let e of be)e&&(e.mount.visible=e===l);let u=ve.camera,d=innerWidth/innerHeight;u.aspect=d,u.zoom=o,u.updateProjectionMatrix();let f=d<=1,p=[2.39,5.58,e===3?1.6:1.41][i]*(f?i===1?2.4:2.15:1+Math.max(0,1.6-d)*.47),m=[1.45,.83,e===3?1.69:1.655][i];l.mount.rotation.y=Math.PI+t,l.mount.rotation.x=s*.13,l.mount.position.set(f?0:p*d*(innerWidth<1001?.111:.097),f?p*(i===1?.134:.117):0,0),l.actor.pitch=-.515+.012*Math.sin(a*1.3+e),l.rig.update(l.actor,a),u.position.set(0,m,p),n.clear(),n.render(ve.scene,u)}function we(e,t,n){let r=Jt(e,t,n).project(o);return{x:(.5+r.x/2)*innerWidth,y:(.5-r.y/2)*innerHeight,ahead:r.z>0&&r.z<1,visible:r.z>0&&r.z<1&&Math.abs(r.x)<1&&Math.abs(r.y)<1}}return I(),{resize:I,districtReady:()=>p?.props,loadKit:ue,match:de,event:fe,frame:me,survey:pe,portrait:Ce,dutyRoom:Se,preview:_e,screen:we,canvas:e,cam:o}}export{Tu as makeRenderer,Ra as n,Ka as t};