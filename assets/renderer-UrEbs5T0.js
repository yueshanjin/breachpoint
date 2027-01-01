const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./shoulderModel-PuS0Av5-.js","./BufferGeometryUtils-DXqYklIo.js","./meshopt_decoder.module-DY9Fs3q-.js","./operatorTrooper-DHyy3y6D.js","./geometry-Cfm5965d.js","./index-BMqlfM4D.js","./index-Cl_7p8SU.css","./operatorGear-CbuvIw3O.js","./fieldModel-CcCf4eWr.js","./rackModel-oGguVsGl.js","./showcase-BZADGBuz.js","./districtModels-Dh-LyHoP.js","./marketSet-DiQYQQy1.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,o as r,r as i,s as a,t as o}from"./geometry-Cfm5965d.js";import{$n as s,A as c,An as l,Ar as u,At as d,B as f,Bn as p,Bt as m,C as h,Cr as g,Ct as _,D as v,Dn as y,Dr as b,Dt as x,E as S,Er as C,Et as w,Fn as T,Ft as E,G as D,Gn as O,H as k,Hn as A,I as j,It as M,J as ee,Kt as te,L as N,Lt as P,M as F,Mn as ne,Mr as re,N as ie,Nn as I,Nr as L,Nt as ae,O as R,On as oe,Or as z,Ot as se,P as ce,Pn as le,Pr as ue,Pt as de,Qn as fe,R as pe,Rt as B,S as me,Sr as he,St as ge,T as _e,Tr as ve,Tt as ye,U as be,Un as xe,Ut as Se,Vn as Ce,W as we,Wn as Te,Xn as Ee,Xt as V,Zt as De,_ as H,_r as U,_t as Oe,ar as ke,b as Ae,br as je,bt as W,cr as Me,ct as Ne,d as Pe,dt as G,er as K,fr as Fe,g as Ie,gr as Le,h as Re,hr as ze,ir as Be,it as Ve,j as He,jn as Ue,jr as We,jt as Ge,k as Ke,kn as qe,kr as Je,kt as Ye,l as Xe,lt as Ze,mr as Qe,nr as $e,nt as et,o as tt,ot as nt,pr as rt,sr as it,st as at,tt as ot,u as st,ur as ct,ut as lt,v as ut,vr as dt,vt as q,w as ft,wr as pt,wt as mt,x as ht,xr as gt,xt as _t,y as vt,yt,z as bt,zt as xt}from"./BufferGeometryUtils-DXqYklIo.js";import{$ as St,B as Ct,D as wt,E as Tt,G as Et,I as Dt,J as Ot,K as kt,L as At,N as jt,O as Mt,Q as Nt,U as Pt,V as Ft,W as It,X as Lt,Y as Rt,Z as zt,at as Bt,ct as Vt,dt as Ht,f as Ut,g as Wt,h as Gt,it as Kt,k as qt,lt as Jt,m as Yt,mt as Xt,n as Zt,nt as Qt,ot as $t,p as en,pt as tn,q as nn,r as rn,rt as an,t as on,tt as J,ut as sn,v as cn,x as ln,z as un}from"./index-BMqlfM4D.js";import{n as dn}from"./showcase-BZADGBuz.js";import{n as fn,t as pn}from"./districtScene-ChmEDJdq.js";function mn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},X={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},gn={basic:{uniforms:We([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:We([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:We([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:We([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:We([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new H(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:We([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:We([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:We([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:We([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:We([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:We([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:We([X.common,X.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:We([X.lights,X.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};gn.physical={uniforms:We([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var _n={r:0,b:0,g:0},vn=new yt,yn=new q;yn.set(-1,0,0,0,1,0,0,0,1);function bn(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new Xe(1,1,1),new xe({name:`BackgroundCubeMaterial`,uniforms:g(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yn),l.material.toneMapped=ut.getTransfer(i.colorSpace)!==Ce,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new B(2,2),new xe({name:`BackgroundMaterial`,uniforms:g(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ut.getTransfer(i.colorSpace)!==Ce,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function _(t,r){t.getRGB(_n,Je(e)),n.buffers.color.setClear(_n.r,_n.g,_n.b,r,a)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:m,addToRenderList:h,dispose:v}}function xn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Sn(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Cn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(L(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function wn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new P,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Tn=class extends gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ht(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xe(5,5,5),i=new xe({name:`CubemapFromEquirect`,uniforms:g(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=at),new vt(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},En=256,Dn=3,On=20,kn=256,An=16,jn=3,Mn=new U,Nn=new H,Pn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vt(1,10,null),this._boxMesh=new W(new Xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Mn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Nn));let h=new vt(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(En,b(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?En:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fn(e,!1,!1),n=Math.log2(e)-Dn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ln(),this._integrationMaterial=Rn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/An);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-jn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(kn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Fn(e,t,n){return new Tn(e,{minFilter:Ne,generateMipmaps:t,type:be,colorSpace:lt,depthBuffer:n})}function In(e,t,n){return new xe({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ln(){return In(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kn}u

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
	`)}function Rn(){return In(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:An}},`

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
	`)}function zn(){return In(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${On}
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
	`)}function Bn(){return In(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Vn(){return In(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Tn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Pn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Pn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Un(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ue(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Wn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ke:Be)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Gn(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Kn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:C(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function qn(e,t,n){let r=new WeakMap,i=new dt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ft(h,p,m,u);g.type=N,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Le(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Jn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Yn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Xn(e,t,n,r,i,a){let o=new gt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Pe;u.setAttribute(`position`,new j([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new j([0,2,0,0,2,0],2));let d=new qe({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new de(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new gt(t,n,{type:be,depthBuffer:!1,stencilBuffer:!1}),c=new gt(t,n,{type:be,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new R(t,n),a===!0&&(l.format=v,l.type=ct)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ut.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Yn[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Zn=new K,Qn=new R(1,1),$n=new Ae(1),er=new ft,tr=new h,nr=new ht,rr=[],ir=[],ar=new Float32Array(16),or=new Float32Array(9),sr=new Float32Array(4);function cr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=rr[i];if(a===void 0&&(a=new Float32Array(i),rr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function lr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ur(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function dr(e,t){let n=ir[t];n===void 0&&(n=new Int32Array(t),ir[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function fr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function pr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lr(n,t))return;e.uniform2fv(this.addr,t),ur(n,t)}}function mr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(lr(n,t))return;e.uniform3fv(this.addr,t),ur(n,t)}}function hr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lr(n,t))return;e.uniform4fv(this.addr,t),ur(n,t)}}function gr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ur(n,t)}else{if(lr(n,r))return;sr.set(r),e.uniformMatrix2fv(this.addr,!1,sr),ur(n,r)}}function _r(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ur(n,t)}else{if(lr(n,r))return;or.set(r),e.uniformMatrix3fv(this.addr,!1,or),ur(n,r)}}function vr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ur(n,t)}else{if(lr(n,r))return;ar.set(r),e.uniformMatrix4fv(this.addr,!1,ar),ur(n,r)}}function yr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function br(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lr(n,t))return;e.uniform2iv(this.addr,t),ur(n,t)}}function xr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lr(n,t))return;e.uniform3iv(this.addr,t),ur(n,t)}}function Sr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lr(n,t))return;e.uniform4iv(this.addr,t),ur(n,t)}}function Cr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function wr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lr(n,t))return;e.uniform2uiv(this.addr,t),ur(n,t)}}function Tr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lr(n,t))return;e.uniform3uiv(this.addr,t),ur(n,t)}}function Er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lr(n,t))return;e.uniform4uiv(this.addr,t),ur(n,t)}}function Dr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Or(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Dr(Qn):Zn,n.setTexture2D(t||a,i)}function kr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||tr,i)}function Ar(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Dr($n):nr,n.setTextureCube(t||a,i)}function jr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||er,i)}function Mr(e){switch(e){case 5126:return fr;case 35664:return pr;case 35665:return mr;case 35666:return hr;case 35674:return gr;case 35675:return _r;case 35676:return vr;case 5124:case 35670:return yr;case 35667:case 35671:return br;case 35668:case 35672:return xr;case 35669:case 35673:return Sr;case 5125:return Cr;case 36294:return wr;case 36295:return Tr;case 36296:return Er;case 35678:case 36198:case 36298:case 36306:case 35682:return Or;case 35679:case 36299:case 36307:return kr;case 35680:case 36300:case 36308:case 36293:return Ar;case 36289:case 36303:case 36311:case 36292:return jr}}function Nr(e,t){e.uniform1fv(this.addr,t)}function Pr(e,t){let n=cr(t,this.size,2);e.uniform2fv(this.addr,n)}function Fr(e,t){let n=cr(t,this.size,3);e.uniform3fv(this.addr,n)}function Ir(e,t){let n=cr(t,this.size,4);e.uniform4fv(this.addr,n)}function Lr(e,t){let n=cr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Rr(e,t){let n=cr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function zr(e,t){let n=cr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Br(e,t){e.uniform1iv(this.addr,t)}function Vr(e,t){e.uniform2iv(this.addr,t)}function Hr(e,t){e.uniform3iv(this.addr,t)}function Ur(e,t){e.uniform4iv(this.addr,t)}function Wr(e,t){e.uniform1uiv(this.addr,t)}function Gr(e,t){e.uniform2uiv(this.addr,t)}function Kr(e,t){e.uniform3uiv(this.addr,t)}function qr(e,t){e.uniform4uiv(this.addr,t)}function Jr(e,t,n){let r=this.cache,i=t.length,a=dr(n,i);lr(r,a)||(e.uniform1iv(this.addr,a),ur(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Dr(Qn):Zn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Yr(e,t,n){let r=this.cache,i=t.length,a=dr(n,i);lr(r,a)||(e.uniform1iv(this.addr,a),ur(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||tr,a[e])}function Xr(e,t,n){let r=this.cache,i=t.length,a=dr(n,i);lr(r,a)||(e.uniform1iv(this.addr,a),ur(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Dr($n):nr;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Zr(e,t,n){let r=this.cache,i=t.length,a=dr(n,i);lr(r,a)||(e.uniform1iv(this.addr,a),ur(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||er,a[e])}function Qr(e){switch(e){case 5126:return Nr;case 35664:return Pr;case 35665:return Fr;case 35666:return Ir;case 35674:return Lr;case 35675:return Rr;case 35676:return zr;case 5124:case 35670:return Br;case 35667:case 35671:return Vr;case 35668:case 35672:return Hr;case 35669:case 35673:return Ur;case 5125:return Wr;case 36294:return Gr;case 36295:return Kr;case 36296:return qr;case 35678:case 36198:case 36298:case 36306:case 35682:return Jr;case 35679:case 36299:case 36307:return Yr;case 35680:case 36300:case 36308:case 36293:return Xr;case 36289:case 36303:case 36311:case 36292:return Zr}}var $r=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mr(t.type)}},ei=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qr(t.type)}},ti=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ni=/(\w+)(\])?(\[|\.)?/g;function ri(e,t){e.seq.push(t),e.map[t.id]=t}function ii(e,t,n){let r=e.name,i=r.length;for(ni.lastIndex=0;;){let a=ni.exec(r),o=ni.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ri(n,l===void 0?new $r(s,e,t):new ei(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ti(s),ri(n,e)),n=e}}}var ai=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ii(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function oi(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var si=37297,ci=0;function li(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ui=new q;function di(e){ut._getMatrix(ui,ut.workingColorSpace,e);let t=`mat3( ${ui.elements.map(e=>e.toFixed(4))} )`;switch(ut.getTransfer(e)){case G:return[t,`LinearTransferOETF`];case Ce:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function fi(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+li(e.getShaderSource(t),r)}return i}function pi(e,t){let n=di(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var mi={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function hi(e,t){let n=mi[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var gi=new U;function _i(){return ut.getLuminanceCoefficients(gi),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${gi.x.toFixed(4)}, ${gi.y.toFixed(4)}, ${gi.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function vi(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(xi).join(`
`)}function yi(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function bi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function xi(e){return e!==``}function Si(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ci(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wi=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ti(e){return e.replace(wi,Ei)}function Ei(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ti(n)}var Di=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oi(e){return e.replace(Di,ki)}function ki(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ai(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ji={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Mi(e){return ji[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ni={302:`ENVMAP_MODE_REFRACTION`};function Pi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ni[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Fi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ii(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Fi[e.combine]||`ENVMAP_BLENDING_NONE`}function Li(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Mi(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Pi(n),d=Ii(n),f=vi(n),p=yi(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(xi).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(xi).join(`
`),g.length>0&&(g+=`
`)):(h=[Ai(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(xi).join(`
`),g=[Ai(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:hi(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,pi(`linearToOutputTexel`,n.outputColorSpace),_i(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(xi).join(`
`)),o=Ti(o),o=Si(o,n),o=Ci(o,n),s=Ti(s),s=Si(s,n),s=Ci(s,n),o=Oi(o),s=Oi(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=oi(i,i.VERTEX_SHADER,v),x=oi(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=fi(i,b,`vertex`),n=fi(i,x,`fragment`);C(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),w=new ai(i,m),T=bi(i,m)}let w;this.getUniforms=function(){return w===void 0&&S(this),w};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,si)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ci++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ri=0,zi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bi(e),t.set(e,n)),n}},Bi=class{constructor(e){this.id=Ri++,this.code=e,this.usedTimes=0}};function Vi(e){return e===1030||e===37490||e===36285}function Hi(e,t,n,r,i,a){let o=new et,s=new zi,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=gn[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,N=!!i.matcap,P=!!b,F=P&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,ae=!!i.displacementMap,R=!!i.emissiveMap,oe=!!i.metalnessMap,z=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,B=i.transmission>0,me=se&&!!i.anisotropyMap,he=ce&&!!i.clearcoatMap,ge=ce&&!!i.clearcoatNormalMap,_e=ce&&!!i.clearcoatRoughnessMap,ve=le&&!!i.diffuseRoughnessMap,ye=fe&&!!i.iridescenceMap,be=fe&&!!i.iridescenceThicknessMap,xe=pe&&!!i.sheenColorMap,Se=pe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=B&&!!i.transmissionMap,V=B&&!!i.thicknessMap,De=!!i.gradientMap,H=!!i.alphaMap,U=i.alphaTest>0,Oe=!!i.alphaHash,ke=!!i.extensions,Ae=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ae=e.toneMapping);let je=F?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,W={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:N,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:F,envMapMaxLod:F?je.length-1:null,envMapSize:F?je[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:I,displacementMap:ae,emissiveMap:R,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&Vi(i.normalMap.format),metalnessMap:oe,roughnessMap:z,anisotropy:se,anisotropyMap:me,clearcoat:ce,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:le,diffuseRoughnessMap:ve,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:pe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:B,transmissionMap:Ee,thicknessMap:V,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:H,alphaTest:U,alphaHash:Oe,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:R&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:z&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:V&&p(i.thicknessMap.channel),alphaMapUv:H&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(I||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||H),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&ut.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:R&&i.emissiveMap.isVideoTexture===!0&&ut.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ke&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ke&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return W.vertexUv1s=c.has(1),W.vertexUv2s=c.has(2),W.vertexUv3s=c.has(3),c.clear(),W}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=gn[t];n=it.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Li(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Ui(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Wi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Gi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ki(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Wi),r.length>1&&r.sort(t||Gi),i.length>1&&i.sort(t||Gi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function qi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ki,e.set(t,[i])):n>=r.length?(i=new Ki,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ji(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new H};break;case`SpotLight`:n={position:new U,direction:new U,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function Yi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Xi=0;function Zi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Qi(e){let t=new Ji,n=Yi(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new yt,o=new yt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Zi);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Xi++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function $i(e){let t=new Qi(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function ea(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new $i(e),t.set(n,[a])):r>=i.length?(a=new $i(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ta=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,na=`uniform sampler2D shadow_pass;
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
}`,ra=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ia=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],aa=new yt,oa=new U,sa=new U;function ca(e,t,n){let r=new bt,i=new Le,a=new Le,o=new dt,s=new ge,c=new _,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:ta,fragmentShader:na}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Pe;m.setAttribute(`position`,new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new W(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=v!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new gt(i.x,i.y,{format:y,type:be,minFilter:at,magFilter:at,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new R(i.x,i.y,N),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=S,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ye,d.map.depthTexture.magFilter=Ye}else l.isPointLight?(d.map=new Tn(i.x),d.map.depthTexture=new Ae(i.x,Fe)):(d.map=new gt(i.x,i.y),d.map.depthTexture=new R(i.x,i.y,Fe)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=S,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=at,d.map.depthTexture.magFilter=at):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ye,d.map.depthTexture.magFilter=Ye);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),oa.setFromMatrixPosition(l.matrixWorld),e.position.copy(oa),sa.copy(e.position),sa.add(ra[t]),e.up.copy(ia[t]),e.lookAt(sa),e.updateMatrixWorld(),n.makeTranslation(-oa.x,-oa.y,-oa.z),aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(aa,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),C(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}v=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new gt(i.x,i.y,{format:y,type:be}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)C(l[e],i,a,o,s,c)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function la(e,t){function n(){let t=!1,n=new dt,r=null,i=new dt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):z(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=le[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):z(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,w=null,T=new H(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),te=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),te=N>=1);let F=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),I=new dt().fromArray(re),L=new dt().fromArray(ie);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),oe(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),oe(e.CULL_FACE),pe(0);function oe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function z(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(z(e.BLEND),g=!1);else if(g===!1&&(oe(e.BLEND),g=!0),t!==5){if(t!==_||u!==D){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:C(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:C(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:C(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:C(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,w=null,T.set(0,0,0),E=0,_=t,D=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==w)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),_=t,D=!1}function B(t,n){t.side===2?z(e.CULL_FACE):oe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):z(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function he(t){t===0?z(e.CULL_FACE):(oe(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function ge(t){t!==A&&(te&&e.lineWidth(t),A=t)}function _e(t,n,r){t?(oe(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(j=n,M=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):z(e.POLYGON_OFFSET_FILL)}function ve(t){t?oe(e.SCISSOR_TEST):z(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+ee-1),F!==t&&(e.activeTexture(t),F=t)}function be(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+ee-1:F);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)}function xe(){let t=ne[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){C(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){C(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){C(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){C(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){C(`WebGLState:`,e)}}function V(){try{e.compressedTexSubImage3D(...arguments)}catch(e){C(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){C(`WebGLState:`,e)}}function U(){try{e.texStorage3D(...arguments)}catch(e){C(`WebGLState:`,e)}}function Oe(){try{e.texImage2D(...arguments)}catch(e){C(`WebGLState:`,e)}}function ke(){try{e.texImage3D(...arguments)}catch(e){C(`WebGLState:`,e)}}function Ae(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function W(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))}function Me(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Pe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function G(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,w=null,T=new H(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:oe,disable:z,bindFramebuffer:se,drawBuffers:ce,useProgram:ue,setBlending:pe,setMaterial:B,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:Oe,texImage3D:ke,pixelStorei:je,getParameter:Ae,updateUBOMapping:Ne,uniformBlockBinding:Pe,texStorage2D:De,texStorage3D:U,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:V,scissor:W,viewport:Me,reset:G}}function ua(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,u=new WeakMap,f=new Set,p,m=new WeakMap,h=new Set,g=new FinalizationRegistry(e=>h.delete(e)),_=!1;try{_=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return _?new OffscreenCanvas(e,t):ve(`canvas`)}function b(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=y(n,a));let o=t?y(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?G:ut.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,h.add(t),g.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(h.delete(t),g.unregister(t))}function A(e){M(e.target)}function j(e){ee(e.target)}function M(e){e.removeEventListener(`dispose`,A),k(e),te(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&f.delete(e)}function ee(e){e.removeEventListener(`dispose`,j),k(e),P(e)}function te(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}function P(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&M(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let F=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&xe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[I]:e.REPEAT,[Ie]:e.CLAMP_TO_EDGE,[se]:e.MIRRORED_REPEAT},R={[Ye]:e.NEAREST,[Ge]:e.NEAREST_MIPMAP_NEAREST,[d]:e.NEAREST_MIPMAP_LINEAR,[at]:e.LINEAR,[Ze]:e.LINEAR_MIPMAP_NEAREST,[Ne]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,R[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,R[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),O(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ut.getPrimaries(ut.workingColorSpace),r=o.colorSpace===``?null:ut.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=b(o.image,!1,i.maxTextureSize);t=Se(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=T(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,y=d.__version===void 0||l===!0,C=u.dataReady,w=D(o,t);if(o.isDepthTexture)m=E(o.format===v,o.type),y&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&y&&n.texStorage2D(e.TEXTURE_2D,w,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(y&&n.texStorage2D(e.TEXTURE_2D,w,m,t.width,t.height),C&&de(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(C){if(o.layerUpdates.size>0){let t=z(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?C&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&y&&n.texStorage2D(e.TEXTURE_2D,w,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?C&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,m,t.width,t.height,t.depth),C){if(o.layerUpdates.size>0){let i=z(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(y&&n.texStorage3D(e.TEXTURE_3D,w,m,t.width,t.height,t.depth),C&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(y){if(_)n.texStorage2D(e.TEXTURE_2D,w,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<w;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&y){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,w,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(y){let r=Ce(t);n.texStorage2D(e.TEXTURE_2D,w,m,r.width,r.height)}C&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);x(o)&&o.mipmapsAutoUpdate===!0&&S(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ut.getPrimaries(ut.workingColorSpace),r=o.colorSpace===``?null:ut.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),y=T(o.internalFormat,g,_,o.normalized,o.colorSpace),C=o.isVideoTexture!==!0,w=u.__version===void 0||c===!0,O=l.dataReady,k=D(o,h);ce(e.TEXTURE_CUBE_MAP,o);let A;if(o.isDepthTexture){if(y=E(o.format===v,o.type),w){if(C)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h.width,h.height,0,g,_,null)}}else if(f){C&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,h.width,h.height);for(let t=0;t<6;t++){A=m[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];o.format===1023?C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?O&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(A=o.mipmaps,C&&w){A.length>0&&k++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,g,_,i.data)}}else{C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g,_,m[t]);for(let r=0;r<A.length;r++){let i=A[r];C?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,g,_,i.image[t])}}}x(o)&&o.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function B(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=T(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=T(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ut.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):C(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=F;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&B(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=T(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)B(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else B(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)?S(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),B(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),x(a)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)B(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else B(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)?S(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=B,this.useMultisampledRTT=be,this.dispose=function(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ee(t):M(t))}h.clear(),f.clear()}}function da(e,t){function n(n,r=``){let i,a=ut.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var fa=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pa=`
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

}`,ma=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ie(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xe({vertexShader:fa,fragmentShader:pa,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new B(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ha=class extends F{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ma,g={},_=t.getContextAttributes(),y=null,b=null,x=[],C=[],w=new Le,T=null,E=null,D=new M;D.viewport=new dt;let O=new M;O.viewport=new dt;let k=[D,O],A=new tt,j=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new he,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new he,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new he,x[e]=t),t.getHandSpace()};function N(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,F);for(let e=0;e<x.length;e++){let t=C[e];t!==null&&(C[e]=null,x[e].disconnect(t))}j=null,ee=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,F),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?v:S,a=_.stencil?ct:Fe);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new gt(d.textureWidth,d.textureHeight,{format:V,type:Me,depthTexture:new R(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new gt(f.framebufferWidth,f.framebufferHeight,{format:V,type:Me,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function F(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(j!==A.near||ee!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,ee=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ne(A,i);for(let e=0;e<a.length;e++)ne(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),re(e,A,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=te*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let I=null;function ae(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=k[n];o===void 0&&(o=new M,o.layers.enable(n),o.viewport=new dt,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ie,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=C[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let oe=new mn;oe.setAnimationLoop(ae),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},ga=new yt,_a=new q;_a.set(-1,0,0,0,1,0,0,0,1);function va(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Je(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ga.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_a),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ya(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var ba=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xa=null;function Sa(){return xa===null&&(xa=new _e(ba,16,16,y,be),xa.name=`DFG_LUT`,xa.minFilter=at,xa.magFilter=at,xa.wrapS=Ie,xa.wrapT=Ie,xa.generateMipmaps=!1,xa.needsUpdate=!0),xa}var Ca=class{constructor(e={}){let{canvas:t=pt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1,outputBufferType:h=Me}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let _=h,v=new Set([De,oe,ne]),y=new Set([Me,Fe,ze,ct,rt,Qe]),b=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,T=null,E=[],D=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,A=!1,j=null,M=null,ee=null,te=null;this._outputColorSpace=p;let N=0,P=0,F=null,ie=-1,I=null,ae=new dt,R=new dt,z=null,se=new H(0),ce=0,le=t.width,ue=t.height,de=1,fe=null,pe=null,B=new dt(0,0,le,ue),me=new dt(0,0,le,ue),he=!1,ge=new bt,_e=new f,ve=!1,ye=!1,xe=new yt,Se=new U,Ce=new dt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return F===null?de:1}let V=n;function Oe(e,n){return t.getContext(e,n)}let ke,Ae,W,Pe,G,K,Ie,Le,Re,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,$e,et;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,it,!1),t.addEventListener(`webglcontextrestored`,at,!1),t.addEventListener(`webglcontextcreationerror`,ot,!1),V===null){let t=`webgl2`;if(V=Oe(t,e),V===null)throw Oe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}tt()}catch(e){throw t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),C(`WebGLRenderer: `+e.message),e}function tt(){ke=new Un(V),ke.init(),Ze=new da(V,ke),Ae=new Cn(V,ke,e,Ze),W=new la(V,ke),Ae.reversedDepthBuffer&&m&&W.buffers.depth.setReversed(!0),M=V.createFramebuffer(),ee=V.createFramebuffer(),te=V.createFramebuffer(),Pe=new Kn(V),G=new Ui,K=new ua(V,ke,W,G,Ae,Ze,Pe),Ie=new Hn(k),Le=new hn(V),$e=new xn(V,Le),Re=new Wn(V,Le,Pe,$e),Be=new Jn(V,Re,Le,$e,Pe),Je=new qn(V,Ae,K),Ge=new wn(G),Ve=new Hi(k,Ie,ke,Ae,$e,Ge),He=new va(k,G),Ue=new qi,We=new ea(ke),qe=new bn(k,Ie,W,Be,g,s),Ke=new ca(k,Be,Ae),et=new ya(V,Pe,Ae,W),Ye=new Sn(V,ke,Pe),Xe=new Gn(V,ke,Pe),Pe.programs=Ve.programs,k.capabilities=Ae,k.extensions=ke,k.properties=G,k.renderLists=Ue,k.shadowMap=Ke,k.state=W,k.info=Pe}_!==1009&&(O=new Xn(_,t.width,t.height,o,r,i));let nt=new ha(k,V);this.xr=nt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(e){e!==void 0&&(de=e,this.setSize(le,ue,!1))},this.getSize=function(e){return e.set(le,ue)},this.setSize=function(e,n,r=!0){nt.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(le=e,ue=n,t.width=Math.floor(e*de),t.height=Math.floor(n*de),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(le*de,ue*de).floor()},this.setDrawingBufferSize=function(e,n,r){le=e,ue=n,de=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(_===1009)C(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}O.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(B)},this.setViewport=function(e,t,n,r){e.isVector4?B.set(e.x,e.y,e.z,e.w):B.set(e,t,n,r),W.viewport(ae.copy(B).multiplyScalar(Ee()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),W.scissor(R.copy(me).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){W.setScissorTest(he=e)},this.setOpaqueSort=function(e){fe=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=v.has(t)}if(e){let e=F.texture.type,t=y.has(e),n=qe.getClearColor(),r=qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(b[0]=i,b[1]=a,b[2]=o,b[3]=r,V.clearBufferuiv(V.COLOR,0,b)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,V.clearBufferiv(V.COLOR,0,x))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),qe.dispose(),Ue.dispose(),We.dispose(),K.dispose(),G.dispose(),Ie.dispose(),Be.dispose(),Re.dispose(),$e.dispose(),et.dispose(),Ve.dispose(),nt.dispose(),nt.removeEventListener(`sessionstart`,_t),nt.removeEventListener(`sessionend`,vt),xt.stop()};function it(e){e.preventDefault(),u(`WebGLRenderer: Context Lost.`),A=!0}function at(){u(`WebGLRenderer: Context Restored.`),A=!1;let e=Pe.autoReset,t=Ke.enabled,n=Ke.autoUpdate,r=Ke.needsUpdate,i=Ke.type;tt(),Pe.autoReset=e,Ke.enabled=t,Ke.autoUpdate=n,Ke.needsUpdate=r,Ke.type=i}function ot(e){C(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function st(e){let t=e.target;t.removeEventListener(`dispose`,st),lt(t)}function lt(e){q(e),G.remove(e)}function q(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),e.isShaderMaterial&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=we);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Mt(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;$e.setup(i,r,s,n,c);let h,g=Ye;if(c!==null&&(h=Le.get(c),g=Xe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*Ee()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*Ee()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(ke.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),ve===!0&&Ge.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),T=We.get(n),T.init(t),D.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),j!==null&&j.updateLights(T.state.lightsArray),ye=this.localClippingEnabled,ve=Ge.init(this.clippingPlanes,ye),ve===!0&&Ge.setGlobalState(this.clippingPlanes,t),j!==null&&Ke.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ft(o,n,t,e),r.add(o)}else ft(i,n,t,e),r.add(i)}}),T=D.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ke.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function _t(){xt.stop()}function vt(){xt.start()}let xt=new mn;xt.setAnimationLoop(ht),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){mt=e,nt.setAnimationLoop(e),e===null?xt.stop():xt.start()},nt.addEventListener(`sessionstart`,_t),nt.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){C(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(A===!0)return;j!==null&&j.renderStart(e,t);let n=nt.enabled===!0&&nt.isPresenting===!0,r=O!==null&&(F===null||n)&&O.begin(k,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(t),t=nt.getCamera()),e.isScene===!0&&e.onBeforeRender(k,e,t,F),T=We.get(e,D.length),T.init(t),T.state.textureUnits=K.getTextureUnits(),D.push(T),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(xe,je,t.reversedDepth),ye=this.localClippingEnabled,ve=Ge.init(this.clippingPlanes,ye),w=Ue.get(e,E.length),w.init(),E.push(w),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let e=k.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,k.sortObjects)}St(e,t,0,k.sortObjects),w.finish(),j!==null&&j.updateLights(T.state.lightsArray),k.sortObjects===!0&&w.sort(fe,pe),Te=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Te&&qe.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&Ge.beginShadows();let i=T.state.shadowsArray;if(Ke.render(i,e,t),ve===!0&&Ge.endShadows(),(r&&O.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Te&&qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(w,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Te&&qe.render(e),Ct(w,e,t)}F!==null&&P===0&&(K.updateMultisampleRenderTarget(F),K.updateRenderTargetMipmap(F)),r&&O.end(k),e.isScene===!0&&e.onAfterRender(k,e,t),$e.resetDefaultState(),ie=-1,I=null,D.pop(),D.length>0?(T=D[D.length-1],K.setTextureUnits(T.state.textureUnits),ve===!0&&Ge.setGlobalState(k.clippingPlanes,T.state.camera)):T=null,E.pop(),w=E.length>0?E[E.length-1]:null,j!==null&&j.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let i=Be.update(e),a=e.material;a.visible&&w.push(e,i,a,n,Ce.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ce.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ce.copy(e.boundingSphere.center)),Ce.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,Ce.z,s,t)}}else a.visible&&w.push(e,i,a,n,Ce.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),ve===!0&&Ge.setGlobalState(k.clippingPlanes,n),r&&W.viewport(ae.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=ke.has(`EXT_color_buffer_half_float`)||ke.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new gt(1,1,{generateMipmaps:!0,type:e?be:Me,minFilter:Ne,samples:Math.max(4,Ae.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||ae;a.setSize(o.z*k.transmissionResolutionScale,o.w*k.transmissionResolutionScale);let s=k.getRenderTarget(),c=k.getActiveCubeFace(),l=k.getActiveMipmapLevel();k.setRenderTarget(a),k.getClearColor(se),ce=k.getClearAlpha(),ce<1&&k.setClearColor(0xffffff,.5),k.clear(),Te&&qe.render(n);let u=k.toneMapping;k.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),ve===!0&&Ge.setGlobalState(k.clippingPlanes,r),Tt(e,n,r),K.updateMultisampleRenderTarget(a),K.updateRenderTargetMipmap(a),ke.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(K.updateMultisampleRenderTarget(a),K.updateRenderTargetMipmap(a))}k.setRenderTarget(s,c,l),k.setClearColor(se,ce),d!==void 0&&(r.viewport=d),k.toneMapping=u}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(k,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(k,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=2):k.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(k,t,n,r,i,a)}function Dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=we);let r=G.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,st),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=Ve.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,k),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ge.uniform),jt(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Dt(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function kt(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function At(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ai.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Mt(e,t,n,r,i){t.isScene!==!0&&(t=we),K.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?k.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ut.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=k.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=G.get(r),y=T.state.lights;if(ve===!0&&(ye===!0||e!==I)){let t=e===I&&r.id===ie;Ge.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ge.numPlanes||v.numIntersection!==Ge.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Dt(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?kt(r,t,i,s,h):Ot(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,C,v));let w=!1,E=!1,D=!1,O=C.getUniforms(),A=v.uniforms;if(W.useProgram(C.program)&&(w=!0,E=!0,D=!0),r.id!==ie&&(ie=r.id,E=!0),w||I!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(V,`projectionMatrix`,e.projectionMatrix),O.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(V,Se.setFromMatrixPosition(e.matrixWorld)),Ae.logarithmicDepthBuffer&&O.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),I!==e&&(I=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(V,`sunShadowMap`,y.state.sunShadowMap,K),y.state.directionalShadowMap.length>0&&O.setValue(V,`directionalShadowMap`,y.state.directionalShadowMap,K),y.state.spotShadowMap.length>0&&O.setValue(V,`spotShadowMap`,y.state.spotShadowMap,K),y.state.pointShadowMap.length>0&&O.setValue(V,`pointShadowMap`,y.state.pointShadowMap,K)),i.isSkinnedMesh){O.setOptional(V,i,`bindMatrix`),O.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(V,`boneTexture`,e.boneTexture,K))}i.isBatchedMesh&&(O.setOptional(V,i,`batchingTexture`),O.setValue(V,`batchingTexture`,i._matricesTexture,K),O.setOptional(V,i,`batchingIdTexture`),O.setValue(V,`batchingIdTexture`,i._indirectTexture,K),O.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(V,`batchingColorTexture`,i._colorsTexture,K));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Je.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=Sa()),E){if(O.setValue(V,`toneMappingExposure`,k.toneMappingExposure),v.needsLights&&Nt(A,D),a&&r.fog===!0&&He.refreshFogUniforms(A,a),He.refreshMaterialUniforms(A,r,de,ue,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}ai.upload(V,At(v),A,K)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ai.upload(V,At(v),A,K),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(V,`center`,i.center),O.setValue(V,`modelViewMatrix`,i.modelViewMatrix),O.setValue(V,`normalMatrix`,i.normalMatrix),O.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];et.update(n,C),et.bind(n,C)}}return C}function Nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=G.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),G.get(e.texture).__webglTexture=t,G.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=G.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,N=t,P=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),R.copy(e.scissor),z=e.scissorTest,W.viewport(ae),W.scissor(R),W.setScissorTest(z),ie=-1;return}if(o.__webglFramebuffer===void 0)K.setupRenderTarget(e);else if(o.__hasExternalTextures)K.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);K.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&K.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),R.copy(e.scissor),z=e.scissorTest}else ae.copy(B).multiplyScalar(de).floor(),R.copy(me).multiplyScalar(de).floor(),z=he;if(n!==0&&(r=M),W.bindFramebuffer(V.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(ae),W.scissor(R),W.setScissorTest(z),i){let r=G.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=G.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=G.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}ie=-1};function Ft(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ae.textureFormatReadable(e.format),t.__typeReadable=Ae.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){C(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){W.bindFramebuffer(V.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=Ft(o);if(u.__formatReadable===!1){C(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){C(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,Ze.convert(c),Ze.convert(l),a)}finally{let e=F===null?null:G.get(F).__webglFramebuffer;W.bindFramebuffer(V.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){W.bindFramebuffer(V.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,Ze.convert(l),Ze.convert(u),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let p=F===null?null:G.get(F).__webglFramebuffer;W.bindFramebuffer(V.FRAMEBUFFER,p);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await re(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(f),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;K.setTexture2D(e,0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ze.convert(t.format),_=Ze.convert(t.type),v;t.isData3DTexture?(K.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(K.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(K.setTexture2D(t,0),v=V.TEXTURE_2D),W.activeTexture(V.TEXTURE0),W.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(V.UNPACK_ROW_LENGTH),b=W.getParameter(V.UNPACK_IMAGE_HEIGHT),x=W.getParameter(V.UNPACK_SKIP_PIXELS),S=W.getParameter(V.UNPACK_SKIP_ROWS),C=W.getParameter(V.UNPACK_SKIP_IMAGES);W.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(V.UNPACK_SKIP_PIXELS,l),W.pixelStorei(V.UNPACK_SKIP_ROWS,u),W.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=G.get(e),r=G.get(t),h=G.get(n.__renderTarget),g=G.get(r.__renderTarget);W.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,G.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,G.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);W.bindFramebuffer(V.READ_FRAMEBUFFER,null),W.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||G.has(e)){let n=G.get(e),r=G.get(t);W.bindFramebuffer(V.READ_FRAMEBUFFER,ee),W.bindFramebuffer(V.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);W.bindFramebuffer(V.READ_FRAMEBUFFER,null),W.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(V.UNPACK_ROW_LENGTH,y),W.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(V.UNPACK_SKIP_PIXELS,x),W.pixelStorei(V.UNPACK_SKIP_ROWS,S),W.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){G.get(e).__webglFramebuffer===void 0&&K.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?K.setTextureCube(e,0):e.isData3DTexture?K.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?K.setTexture2DArray(e,0):K.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){N=0,P=0,F=null,W.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}},wa=1383198,Ta=2238506,Ea=4278603,Da=7436921,Oa=3357503,ka=0xae905e;function Aa(e,t){for(let n=0;n<t.length;n+=2){let r=t[n]/1e3,i=t[n+1]/1e3;n?e.lineTo(r,i):e.moveTo(r,i)}return e.closePath(),e}function ja(e,t,n,i,{mat:a=`gun`,x:o=0,bevel:s=1,holes:c=[]}={}){let l=Aa(new Te,t);for(let e of c)l.holes.push(Aa(new E,e));let u=new ce(l,{depth:n/1e3,bevelEnabled:!!s,bevelThickness:s/1e3,bevelSize:s/1e3,bevelSegments:1,curveSegments:2});u.translate(0,0,-n/2e3),e.put(u,o/1e3,0,0,i,a,[0,-r,0])}function Ma(e,t,n,r,i=3.6,a=Da){e.cyl(t/1e3,n/1e3,r/1e3,i/1e3,.002,a,`iron`,`x`,12),e.cyl((t+Math.sign(t))/1e3,n/1e3,r/1e3,i*57e-5,.002,wa,`iron`,`x`,6)}function Na(e,t,n,i,a){let o=a?9798504:4345173;ja(e,[-153,-9,-152,-22,-144,-28,-76,-28,-59,-33,-13,-34,-10,-42,-15,-53,-14,-69,8,-144,12,-153,62,-153,54,-126,42,-66,34,-48,34,-36,41,-29,59,-26,64,-18,54,-9],36,a?3225144:2370352,{mat:`rubber`,bevel:2}),ja(e,[-80,-28,-74,-68,-66,-73,-8,-73,-6,-29],16,Oa,{holes:[[-72,-33,-68,-64,-63,-67,-12,-67,-10,-33]],bevel:.8}),ja(i,[-38,-31,-31,-31,-27,-39,-27,-48,-30,-55,-38,-61,-42,-60,-36,-54,-33,-46,-34,-38],9,Da,{mat:`iron`,bevel:.65}),ja(t,[-160,-7,-160,21,-154,29,-134,32,36,32,53,27,56,18,56,-7],38,o,{bevel:1.65}),t.box(0,.032,-.044,.026,.003,.18,Oa,`iron`,.001),t.box(0,.009,.057,.033,.029,.004,Ta,`iron`,.0015),t.cyl(0,.009,.059,.004,.002,Ea,`iron`,`z`,14),t.box(0,.036,.032,.039,.008,.019,wa,`iron`,.002);for(let n of[-1,1]){ja(e,[-8,-43,15,-37,27,-41,37,-63,54,-140,16,-144,-4,-72],3,Ta,{mat:`rubber`,x:n*20,bevel:1.3}),ja(e,[-3,-62,10,-52,26,-56,46,-134,21,-136],1.4,a?6050371:Oa,{mat:`rubber`,x:n*22.3,bevel:.5});for(let t=0;t<15;t++){let r=.012+t*.00133;for(let i of a?[-.3,.3]:[-.24])e.box(.02365*n,-.063-t*.00465,r,.0014,.00135,.021,Ta,`rubber`,0,[i,0,0])}Ma(e,24*n,-125,30,3.3),Ma(e,24*n,-76,15,5.4,Ea),e.box(n*.021,-.017,.001,.005,.006,.032,Da,`iron`,.0014);for(let t=0;t<4;t++)e.box(n*.024,-.017,.013-t*.003,.0016,.005,.001,wa,`iron`);Ma(e,21*n,-18,-55),e.cyl(n*.021,-.04,-.005,.006,.005,Ea,`iron`,`x`,12);for(let[e,r]of[[48,a?9:7],[-123,a?5:4]])for(let i=0;i<r;i++){let r=(e-i*5.6)/1e3,o=[a?-.35:-.19,0,0];t.box(.0207*n,.011,r,.0011,.026,.003,wa,`iron`,0,o),t.box(.021*n,.011,r+.00145,.00135,.026,7e-4,Da,`iron`,0,o)}t.box(.0208*n,.024,-.065,.0014,.003,.091,Ea,`iron`),t.label(a?`KITE 45`:`K-17`,.021*n,.011,-.089,.042,.009,0xc4c4ba,n*r),t.box(n*.013,.044,.032,.011,.013,.017,wa,`gun`,.002),t.cyl(n*.013,.046,.041,.002,.002,0xe2e6d3,`light`,`z`,12)}n.cyl(0,.011,-.11,.0125,.12,Ea,`iron`,`z`,24),n.cyl(0,.011,-.17,.0115,.003,Da,`iron`,`z`,24),n.cyl(0,.011,-.1718,.008,.001,wa,`iron`,`z`,24),n.box(0,.03,-.047,.028,.009,.052,Ea,`iron`,.0015),t.box(0,.04,-.145,.006,.016,.012,wa,`gun`,.001),t.cyl(0,.046,-.138,.002,.003,0xcb6941,`light`,`z`);for(let t=0;t<4;t++)e.box(0,-.03,-.14+t*.015,.039,.006,.01,Oa,`gun`,.001);if(a){e.box(0,.01,-.184,.047,.04,.04,Oa,`gun`,.005);for(let t=0;t<3;t++)e.box(0,.028,-.171-t*.011,.049,.009,.005,wa,`iron`,.001);e.cyl(0,.011,-.205,.012,.008,Da,`iron`,`z`,24),e.cyl(0,.011,-.21,.009,.003,wa,`iron`,`z`,24),e.box(0,-.036,-.125,.042,.024,.07,Ta,`gun`,.004),e.cyl(0,-.046,-.13,.016,.073,Ea,`gun`,`z`,24);for(let t=0;t<4;t++)e.cyl(0,-.046,-.151-t*.005,.018,.003,wa,`iron`,`z`,24);e.cyl(0,-.046,-.168,.012,.003,5006963,`glass`,`z`)}}function Pa(e,t,n,r){let i=r===4;ja(e,[-55,-56,-50,-89,-32,-94,22,-94,35,-57],16,Ta,{bevel:.9,holes:[[-45,-62,-43,-84,-31,-88,17,-88,27,-62]]}),ja(n,[-16,-58,-7,-58,-4,-66,-6,-75,-12,-82,-20,-85,-17,-81,-12,-76,-11,-68],9,Da,{mat:`iron`,bevel:.8});for(let n of i?[1]:[-1,1]){let a=i?.0475:.0355;e.box(n*a,.012,-.043,.004,.028,.119,wa,`gun`,.002),e.box(n*(a+.002),-.003,-.046,.007,.005,.124,Oa,`iron`,.001);let o=r===10?e:t;o.box(n*(a+.0021),.013,-.064,.0035,.019,.068,Ea,`iron`,.0016),o.box(n*(a+.004),.017,-.066,.001,.002,.054,Da,`iron`),o.cyl(n*(a+.005),.012,-.042,.006,.004,Ta,`iron`,`x`,12),r!==10&&n===1&&(t.cyl(a+.011,.011,-.042,.0045,.02,Da,`iron`,`x`,12),t.cyl(a+.023,.011,-.042,.007,.012,Oa,`iron`,`x`,12)),Ma(e,(a*1e3+2)*n,-36,-16,5),e.box(n*(a+.004),-.036,-.028,.007,.011,.021,Ta,`iron`,.002);for(let t=0;t<4;t++)e.box(n*(a+.008),-.036,-.021-t*.004,.001,.008,.0017,Ea,`iron`);e.box(.032*n,-.081,-.092,.004,.01,.095,Oa,`gun`,.002,[-.08,0,0])}}function Fa(e,t,n){let{body:r,guard:i}=n,a=Math.round(n.stock*1e3),o=t===1||t===7,s=t===10||t===11,c=t===2||t===4;if(o){if(t===1){for(let t of[-1,1])e.rod([t*.029,.01,.054],[t*.029,.01,.236],.007,Ea,`iron`,12),e.box(t*.028,.008,.096,.017,.03,.052,i,`gun`,.004),Ma(e,36*t,6,99);e.rod([0,.011,.163],[0,-.067,.232],.008,Ea,`iron`)}else ja(e,[88,24,a,23,a,-77,199,-77,103,-23,88,-23],34,i,{holes:[[113,-4,207,-4,207,-56,113,-13]],bevel:2}),e.cyl(0,0,.105,.022,.055,Ea,`iron`,`y`),e.box(0,.021,.176,.048,.016,.102,Ta,`rubber`,.006);e.box(0,-.023,n.stock,.051,.111,.029,Oa,`gun`,.007)}else{e.cyl(0,.003,(n.stock+.077)/2,.025,n.stock-.07,wa,`iron`,`z`,20);for(let t of[.106,.113,.12,.127])e.cyl(0,.003,t,.029,.004,Ea,`iron`,`z`,18);let o=c?86:s?127:t===5?119:148,l=t===9?-85:t===4?-98:-109,u=c?[]:[[o+36,-27,a-19,-27,a-19,l+26,a-38,l+26,o+36,-36]];if(s&&(u[0]=[171,-21,a-52,-21,a-52,-64,199,-64,171,-40]),ja(e,[o,21,o+20,30,a+7,30,a+13,l+2,a-14,l,s?196:o+25,s?-78:-55,o,-24],s?49:54,i,{holes:u,bevel:2.2}),s){for(let t of[.209,.274]){e.cyl(0,.039,t,.011,.028,Da,`iron`);for(let n of[-1,1])Ma(e,28*n,2,t*1e3,7)}e.box(0,.038,.236,.046,.019,.107,Ea,`gun`,.004)}else if(e.box(0,.029,(o+a+8)/2e3,.068,.025,(a-o-2)/1e3,Ta,`rubber`,.009),c)for(let n of[-1,1]){ja(e,[133,-12,167,11,a-16,11,a-18,-73,a-41,-71,163,-39],4,t===4?Oa:r,{x:n*29.5,mat:`rubber`,bevel:1.3});for(let t=0;t<6;t++)e.box(.033*n,-.019,.215+t*.01,.002,.047,.0035,Ta,`rubber`,0,[-.26,0,0])}else e.box(0,-.047,(o+24)/1e3,.043,.019,.062,Oa,`gun`,.004,[.18,0,0]),e.cyl(0,-.028,(o+27)/1e3,.008,.04,Da,`iron`);for(let t of[-1,1])e.box(t*.029,.003,(a-44)/1e3,.006,.021,.072,r,`gun`,.003),Ma(e,33*t,3,a-27,8,Ea),Ma(e,33*t,3,a-69,4)}let l=o?113:t===9?118:143,u=o?-23:32-l/2;e.box(0,u/1e3,n.stock+.02,o?.052:.065,l/1e3,.021,wa,`rubber`,.006,[-.064,0,0]);for(let t=-4;t<=4;t++)e.box(0,(u+t*(l-20)/8)/1e3,n.stock+.031-t*8e-4,o?.043:.051,.004,.004,Oa,`rubber`,0,[-.06,0,0])}function Ia(e,t,n,r){let i=Math.round(n*1e3)+4,a=-145,o=a-i,s=Math.floor((o-18)/(t===1?36:t===10?61:46)),c=(o-18)/s,l=[];for(let e=0;e<s;e++){let t=i+9+c*(.5+e),n=(c-11)/2;l.push([t-n-2,2,t-n,8,t+n,8,t+n+2,2,t+n,-8,t-n,-8]);for(let e of[-1,1]){let r=e*22,i=n*.77;l.push([t-i,r-3.6,t+i-3,r-3.6,t+i,r+3.6,t-i+3,r+3.6])}}for(let t of[-1,1]){ja(e,[i+4,34,i,27,i,-28,i+6,-34,a,-34,a,34],6,r,{x:t*29,holes:l,bevel:1.1});for(let n of[i+7,-152])Ma(e,33*t,0,n,3.3);for(let n of[-1,1])e.box(.024*t,.032*n,(a+i)/2e3,.016,.009,o/1e3,r,`gun`,.002)}e.cyl(0,0,(a+i)/2e3,.019,(o+80)/1e3,Oa,`iron`,`z`,20);for(let t of[i+5,i+10,-153])e.cyl(0,0,t/1e3,.029,.006,Ea,`iron`,`z`,16);for(let t of[-1,1])e.box(0,.037*t,(a+i)/2e3,.041,.015,o/1e3,t>0?Ea:wa,`gun`,.002)}function La(e,t,n,r){let i=n?t===10?70:91:r?t===1?173:153:t===9?121:144,a=r?24:n?43:37,o=[26,24,4,0,0,17,0,9,42,20,0,8][t],s=e=>-o*e*e+(r?13:-3)*e,c=(e,t,n,r)=>{let a=[];for(let r=0;r<=5;r++){let o=e+(t-e)*r/5;a.push(s(o)+n,-o*i)}for(let n=5;n>=0;n--){let o=e+(t-e)*n/5;a.push(s(o)+r,-o*i)}return a};ja(e,c(-.115,1,-a,a),r?35:44,t===8?5524544:Oa,{bevel:1.5});for(let t of[-1,1]){let n=t*(r?19:23.5);for(let t=-1;t<=1;t++){let r=t*.52*a;ja(e,c(.17,.88,r-a*.1,r+a*.1),1.8,Ta,{x:n,mat:`rubber`,bevel:.55})}for(let r=0;r<3;r++){let o=.36+r*.17;e.cyl((n+t)/1e3,-i*o/1e3,(s(o)+a*.52)/1e3,.0023,.002,r===0?ka:Ea,`iron`,`x`,8)}}for(let t of[.12,.9])ja(e,c(t,t+.032,-a-1,a+1),r?40:49,Ea,{mat:`gun`,bevel:.65});ja(e,c(.96,1.059,-a-3,a+3),r?43:53,wa,{mat:`rubber`,bevel:1.4})}function Ra(e){e.baffle=new x({vertexColors:!0,roughness:.88,metalness:.18,envMapIntensity:.11}),e.anodized=new x({vertexColors:!0,roughness:.48,metalness:.64,envMapIntensity:.75});let n=t(384,384,e=>{let t=e.createRadialGradient(187,183,12,192,192,193);for(let[e,n]of[[0,`#30677311`],[.69,`#1f596928`],[.83,`#28546151`],[.94,`#0b293d96`],[.982,`#192834d0`],[1,`#03090dec`]])t.addColorStop(e,n);e.fillStyle=t,e.fillRect(0,0,384,384);let n=e.createLinearGradient(105,0,288,377);for(let[e,t]of[[0,`#dc8464b0`],[.2,`#b34d6430`],[.39,`#9966af04`],[.7,`#196e8d00`],[1,`#8ae2ec58`]])n.addColorStop(e,t);e.fillStyle=n,e.fillRect(0,0,384,384),e.strokeStyle=`#baeff06c`,e.lineWidth=1.6,e.beginPath(),e.arc(191,191,183,.7,2.01),e.stroke();for(let t=0;t<85;t++){let n=t*3.817,r=146+40*Math.sin(81*t)**2;e.fillStyle=t%3==0?`#dfffff52`:`#06172a3a`,e.beginPath(),e.arc(192+r*Math.cos(n),192+r*Math.sin(n),.38+t%4*.18,0,7),e.fill()}});e.coating=new _t({map:n,transparent:!0,depthWrite:!1,side:2,toneMapped:!1})}function za(e,t,n){let i=2370612,a=5002842,o=1053721,s=7766667,c=n?.8:1,l=n?-.042:-.031,u=(n,i,a=`anodized`)=>{let o=new ot(n.map(([e,t])=>new Le(e*c*.001,t*c*.001)),80);e.put(o,0,t,l,i,a,[r,0,0])},d=(n,r,i,a,o=`anodized`)=>e.put(new $e(n*c*.001,i*c*.001,6,80),0,t,l+r*c*.001,a,o);u([[46,-53],[49,-53],[51,-50],[51,-40],[50,-37],[50,25],[53,29],[53,43],[51,46],[45,46],[44,44],[44,39],[42,37],[42,34]],i),u([[42,34],[40,33],[39,29],[43,-42],[44,-51],[46,-53]],856599,`baffle`);for(let e=0;e<7;e++)d(39.92+e*.56,27-e*9.8,.74,e%3?2238768:3291195,`baffle`);for(let[e,t,n,r]of[[51,45.7,.56,a],[49.7,46,.53,o],[46,46,.54,5199454],[43,38,.9,527377],[41.7,35,.47,s],[39.2,30,.45,2835533],[51,-43,.67,a],[50,-33,1.3,o],[50,22,1.4,o]])d(e,t,n,r);e.put(new Re(.0425*c,80),0,t,l-.024*c,0xffffff,`coating`),e.put(new Re(.043*c,80),0,t,l-.027*c,6588301,`lens`),e.box(0,.054,l,.073,.012,.111,i,`anodized`,.002),e.box(0,t-.049*c,l,.064*c,.014*c,.085*c,i,`anodized`,.004);for(let n of[-1,1]){e.box(n*.023*c,t-.049*c,l,.011*c,.026*c,.065*c,i,`anodized`,.002,[0,0,-n*.39]),e.cyl(n*.034,.056,l,.007,.012,a,`iron`,`x`,12);let r=n*.022*c,u=t-.049*c;e.cyl(r,u,l+.043*c,.0038*c,.002,s,`anodized`,`z`,18),e.cyl(r,u,l+.044*c,.002*c,.002,o,`baffle`,`z`,6),e.box(n*.049*c,t,l+.01,.009*c,.042*c,.046*c,i,`anodized`,.007)}for(let n of[!1,!0]){let r=+!n,u=+!!n,d=(i,a,o,s)=>e.cyl(r*i*c,t+u*i*c,l,.001*a*c,o*c,s,`anodized`,n?`y`:`x`,36);d(.051,19,.012,i),d(.057,16,.004,o),d(.06,17,.002,s),d(.067,18,.013,3160129),d(.074,15,.002,a),d(.075,12,.001,o);for(let n=0;n<36;n++){let o=n*Math.PI/18,s=.018*c*Math.cos(o);e.box(.067*c*r+u*s,t+.067*c*u+r*s,l+.018*c*Math.sin(o),c*(r?.012:.0016),c*(r?.0016:.012),.0018,n%4?i:a,`anodized`)}for(let n=-3;n<4;n++)e.box((r*.052+n*u*.003)*c,t+(u*.052+n*r*.003)*c,l+.0183*c,r?.0035:7e-4,u?.0035:7e-4,5e-4,n===0?0xf4a259:s,`iron`)}for(let n=0;n<36;n++){let r=n*Math.PI/18;(n%9==0||n%9==4)&&e.box(Math.sin(r)*.047*c,t+Math.cos(r)*.047*c,l+.0462*c,.003*c,.004*c,6e-4,o,`baffle`,0,[0,0,-r]),n%9==0&&e.box(Math.sin(r)*.051*c,t+Math.cos(r)*.051*c,l+.0464*c,.0012,.0028,6e-4,n===0?0xff9143:s,`iron`,0,[0,0,-r])}e.box(0,t-.049*c,l+.045*c,.022*c,.0068*c,.003,o,`baffle`,6e-4);for(let n=0;n<8;n++)e.box((n-3.5)*.002*c,t-.049*c,l+.0468*c,n%3?45e-5:.001,.0027*c,3e-4,s,`iron`)}var Ba=1382941,Va=3094589,Ha=9872555,Ua=0xefa446;function Wa(e,t,n,i){let a=t===10?5002838:7435618;for(let[t,r,i,o,s]of[[-.044,.33,.027,.027,Va],[-.202,.084,.027,.05,a],[-.274,.067,.05,.05,Ba],[.108,.079,.04,.04,a],[.143,.019,.044,.044,Ba]])e.cyl(0,n,t,i,r,s,`gun`,`z`,40,o);for(let t of[-1,1]){let i=t>0,a=i?.0345:.042,o=i?.153:-.309,s=new Ee(.0875,48,8,0,Math.PI*2,0,Math.asin(a/.0875));s.rotateX(t*r),s.translate(0,0,t*(-.0785+.002*Number(!i))),e.put(s,0,n,o,i?6715e3:8546631,`glass`);for(let[r,i,s]of[[.001,.002,593427],[.004,.0012,Va],[.006,52e-5,8095110]])e.put(new $e(a+r,i,6,48),0,n,o+t*.002,s,`iron`);e.put(new Re(a,48),0,n,o+t*.0115,0xffffff,`coating`,[t<0?Math.PI:0,0,0])}for(let t of[-.293,-.231,.093,.124,.141])for(let r=0;r<4;r++)e.cyl(0,n,t+r*.0034,t<0?.0506:.044,.0014,r===0&&t===.093?Ua:Va,`iron`,`z`,40);for(let t of[-.13,.033]){e.box(0,.071,t,.053,.045,.037,Ba,`gun`,.004),e.cyl(0,n,t,.034,.025,Ba,`gun`,`z`,32);for(let r of[-1,1])e.box(r*.031,n,t,.014,.015,.033,Va,`gun`,.004),e.cyl(r*.03,n+.008,t,.004,.003,Ha,`iron`,`y`,8)}for(let t=0;t<3;t++){let r=[0,-1,1][t],i=+!r;for(let[t,a,o,s]of[[.036,.023,.035,Va],[.049,.025,.013,Ba],[.058,.023,.002,Ha]])e.cyl(t*r,n+t*i,-.047,a,o,s,`gun`,r?`x`:`y`,26);for(let t=0;t<24;t++){let a=t*Math.PI/12,o=.025*Math.sin(a);e.box(r*.048+o*i,n+.048*i+o*Math.abs(r),-.047+.025*Math.cos(a),r?.014:.002,r?.002:.014,.002,t%6?5988962:Ua,`iron`)}}for(let t of[-1,1])e.cyl(t*.048,-.036,i+.16,.019,.026,Ha,`iron`,`x`),e.rod([t*.049,-.036,i+.16],[t*.062,-.064,i-.028],.013,Ba,`gun`),e.cyl(t*.062,-.064,i-.028,.019,.035,Va,`rubber`,`z`),e.box(t*.039,.036,.24,.009,.049,.112,Va,`gun`,.003);e.box(0,.059,.24,.083,.016,.115,Ba,`rubber`,.008)}function Ga(e){for(let[t,n,r,i,a]of[[.246,.102,.082,.053,Ba],[.073,.28,.057,.057,7693644],[-.245,.45,.051,.051,5331265],[-.455,.086,.057,.057,Va]])e.cyl(0,0,t,r,n,a,`gun`,`z`,32,i);for(let t=0;t<14;t++){let n=t*Math.PI/7;e.box(.056*Math.cos(n),.056*Math.sin(n),.077,.007,.023,.224,t%3?7298632:6443583,`gun`,.002,[0,0,n])}for(let t of[-.038,.164,.191])e.cyl(0,0,t,.062,.011,Ba,`iron`,`z`,32);for(let[t,n,r]of[[.296,.082,Va],[.298,.072,Ba],[.299,.059,461326]])e.cyl(0,0,t,n,.003,r,`iron`,`z`,36);for(let t of[-1,1]){for(let n of[-.407,-.235,-.089,.164])e.box(t*.06,0,n,.009,.035,.018,Va,`gun`,.002),e.cyl(t*.066,0,n,.005,.004,Ha,`iron`,`x`,8),e.cyl(t*.069,0,n,.003,.002,Ba,`iron`,`x`,6);e.rod([t*.039,.031,-.403],[t*.039,.031,-.235],.004,Ba,`rubber`,10)}for(let t of[-.457,-.407,-.235,-.089,.202,.286])e.cyl(0,0,t,t>.26?.085:.061,.016,Ba,`gun`,`z`,32);for(let t of[-1,1])e.box(t*.05,0,-.163,.005,.044,.109,Va,`iron`,.004),e.label(`RPG-6`,t*.053,0,-.163,.077,.018,0xe3d6bb,t*r);for(let t of[-.281,.061]){e.box(0,-.086,t,.047,.127,.046,Ba,`rubber`,.011);for(let n=0;n<6;n++)e.box(0,-.059-n*.014,t,.048,.006,.048,Va,`gun`,.002)}e.box(0,.062,-.094,.05,.028,.2,Va,`gun`,.004);for(let t=0;t<13;t++)e.box(0,.078,-.18+t*.014,.048,.009,.008,Ba,`iron`);e.box(0,-.056,.022,.05,.034,.149,Va,`gun`,.007),e.box(0,-.076,-.037,.017,.05,.012,Ba,`gun`,.003),e.box(0,-.1,0,.017,.009,.081,Ba,`gun`,.003),e.box(0,-.081,.007,.009,.022,.008,Ha,`iron`,.002,[-.34,0,0])}function Ka(e){for(let[t,n,r,i,a]of[[-.469,.129,.04,.04,4542266],[-.584,.126,.036,.074,5329718],[-.682,.07,.074,.074,6712134],[-.78,.14,.074,.018,7566158],[-.849,.029,.018,.013,Ha],[-.69,.019,.075,.075,Ua],[-.646,.012,.075,.075,Ba]])e.cyl(0,0,t,r,n,a,`gun`,`z`,32,i)}function qa(e){let t=new Te;t.moveTo(.004,.018);for(let[e,n]of[[.144,.018],[.218,.004],[.178,-.014],[.13,-.022],[.004,-.022]])t.lineTo(e,n);t.closePath(),e.put(new ce(t,{depth:.004,bevelSegments:2,bevelSize:.0014,bevelThickness:.001}),-.002,-.096,.015,8621969,`gun`,[0,r,0]);for(let t of[-1,1]){e.box(t*.003,-.094,-.066,.001,.008,.104,Va,`iron`,.001),e.label(`EDGE`,t*.0038,-.106,-.039,.043,.008,0xf7f7ec,t*r);for(let n=0;n<8;n++)e.box(.004*t,-.078,-.026-n*.006,.002,.004,.002,Ba,`gun`)}e.box(0,-.096,.014,.032,.087,.011,Va,`gun`,.005),e.box(0,-.096,.082,.035,.046,.136,Ba,`rubber`,.012);for(let t=0;t<10;t++)e.box(0,-.096,.03+t*.012,.036,.047,.006,t===0?Ua:3554879,`rubber`,.002);e.box(0,-.096,.151,.036,.048,.016,Va,`gun`,.004);for(let t of[-1,1]){for(let n of[.039,.099,.146])e.cyl(t*.018,-.096,n,.005,.003,Ha,`iron`,`x`,12),e.cyl(t*.02,-.096,n,.0029,.002,Ba,`iron`,`x`,6);let n=new Te;n.moveTo(t*.001,-.02),n.lineTo(t*.116,-.02),n.lineTo(t*.163,-.012),n.lineTo(t*.201,.003),n.lineTo(t*.132,-.012),n.lineTo(t*.001,-.012),n.closePath();let i=new O(n);e.put(i,t*.0031,-.096,0,0xc1c9cb,`iron`,[0,t*r,0])}e.put(new $e(.009,.0026,6,18),0,-.096,.164,Ha,`iron`,[0,r,0])}function Ja(e,t){let n=[5857345,7768717,4346717,6836023][t],r=[0xf0b334,0xe8ecde,7790574,0xf47e37][t],i=t===0?.049:.041;e.cyl(0,0,0,i,.127,n,`gun`,`y`,26);for(let n of[-1,1])e.cyl(0,n*.059,0,i+.003,.011,Ba,`gun`,`y`,26),e.cyl(0,n*.044,0,i+.001,.007,r,`iron`,`y`,26),e.box(0,.004,n*i,.059,.032,.006,Ba,`gun`,.002),e.label([`FRAG`,`STUN`,`SMOKE`,`DECOY`][t],0,.004,n*(i+.0034),.052,.014,0xdadacc,n<0?Math.PI:0);for(let n=0;n<14;n++){let r=n*Math.PI/7;for(let n of[-.027,.028])e.box(i*Math.sin(r),n,i*Math.cos(r),.012,.017,.004,t===1?Ba:Va,`gun`,.001,[0,r,0])}e.cyl(0,.075,0,.022,.024,Va,`gun`),e.box(0,.093,0,.083,.011,.02,Ha,`iron`,.002),e.box(.046,.054,0,.009,.082,.019,Ha,`iron`,.003,[0,0,.21]),e.put(new $e(.019,.002,7,24),-.043,.077,0,Ha,`iron`)}var Ya=[[.017,.038,.149,.031,.071],[.012,.022,.111,.025,.055],[.028,.068,.233,.039,.097],[.015,.101,.158,.032,.078],[.037,.108,.309,.043,.127],[.016,.032,.138,.031,.064],[.021,.146,.208,.038,.094],[.011,.019,.104,.023,.049],[.022,.051,.183,.035,.086],[.015,.029,.134,.029,.061],[.045,.128,.377,.098,1.18],[.035,.086,.295,.043,.119],[.026,.053,.339,0,0]],Xa=e=>e===10?.394:(Ya[e]?.[4]??0)*.29;function Za(e,t){return t.port?e.setFromMatrixPosition(t.port.matrixWorld):(t.id===3||t.id===6?e.set(.024,.012,-.065):e.set(.043,.012,-.043),e.applyMatrix4(t.root.matrixWorld))}var Qa=new WeakMap;function $a(e,t){let n=e.lastShot;if(!Number.isFinite(n))return;let r=Qa.get(e);r||(r={},Qa.set(e,r)),r.previous=r.id===t&&n>r.time?r.time:-1/0,r.previousTwist=r.twist||0,r.id=t,r.time=n,r.twist=Math.sin((e.shots||1)*4.827)}function eo(e){return e<=0||e>=1?0:e<.17?J(e/.17):e<.72?1-1.089*J((e-.17)/.55):-.089*J((1-e)/.28)}function to(e,t,n,r,i,a){let o=Ya[n],s=Qa.get(t),c=t.lastShot,l=s&&s.time===c,u=c>0||c===0&&t.shots&&(l||t.flash||t.kick),d=l?s.id===n:t.kit[t.slot].id===n&&!t.swapping,f=u&&d&&r>=c?r-c:1/0;if(e.age=f,e.back=e.rise=e.roll=e.slide=e.trigger=e.lock=e.grasp=0,!o)return e;let[p,m,h,g,_]=o;if(f<h){let n=l?r-s.previous:1/0,i=(a?.29:1)*(t.eye<1.35?.86:1),o=eo(f/(h*.77))+eo(n/(h*.77)),c=l?s.twist:Math.sin((t.shots||1)*4.827),u=l?s.previousTwist:0,d=eo(f/h)*(1+c*.065),g=eo(n/h)*(1+u*.065),_=m*i*(1-t.ads);e.back=p*o*i*(1-.6*t.ads),e.rise=_*(d+g),e.roll=a?0:_*(d*(.14+.12*c)+g*(.14+.12*u)),e.trigger=J(1-f/Math.min(.11,h*.58))}if(n===10)t.bolt>0&&f<_&&(e.grasp=J((f-.043)/.114)-J((f-.959)/.218),e.lock=J((f-.136)/.139)-J((f-.804)/.167),e.slide=g*(J((f-.275)/.184)-J((f-.568)/.231)));else if(g){let r=J(f/(.35*_)),a=(n===3||n===6)&&t.kit[t.slot].id===n&&!t.kit[t.slot].count?J((i-.78)/.062):J((f/_-.398)/.602);e.slide=g*Math.max(0,r-a)}return e}var no=2107436,ro=4279120,io=1053718,ao=6646891,oo=0xaa9775,so=0xcbd1c3,co=0xf45422,lo=2369833,uo=3752002,fo=1515297,po=[{end:-.485,body:4673104,guard:3357504,stock:.295,scope:.112,mark:`5.56   ×   45`},{end:-.344,body:5399132,guard:4411723,stock:.235,scope:.105,mark:`VOLT  /  9`},{end:-.631,body:9996912,guard:9536105,stock:.312,scope:.121,mark:`7.62   ×   51`},{end:-.163,body:4805206,guard:no,scope:.052,mark:`K-17`},{end:-.53,body:5528665,guard:2700088,stock:.29,scope:.109,mark:`12 GA`},{end:-.407,body:8227190,guard:5661261,stock:.249,scope:.117,mark:`BR-3`},{end:-.19,body:0xaf9b7c,guard:no,scope:.052,mark:`KITE 45`},{end:-.308,body:3489609,guard:7694422,stock:.219,scope:.105,mark:`WISP PDW`},{end:-.523,body:7173230,guard:5654588,stock:.31,scope:.112,mark:`FALCON 6`},{end:-.372,body:8753559,guard:3489348,stock:.24,scope:.112,mark:`LYNX C`},{end:-.708,body:4477781,guard:6317657,stock:.323,scope:.134,mark:`SABLE 98`},{end:-.591,body:9800309,guard:3357244,stock:.3,scope:.128,mark:`VIGIL 20`},{end:-.46,scope:.132},{end:-.2,scope:0}];function mo(e,t,n){let r=new Te,i=new E;function a(e,t,n,r){e.moveTo(-t+r,-n),e.lineTo(t-r,-n),e.quadraticCurveTo(t,-n,t,-n+r),e.lineTo(t,n-r),e.quadraticCurveTo(t,n,t-r,n),e.lineTo(-t+r,n),e.quadraticCurveTo(-t,n,-t,n-r),e.lineTo(-t,-n+r),e.quadraticCurveTo(-t,-n,-t+r,-n)}a(r,.045,.037,.016),a(i,.039,.0315,.014),r.holes.push(i);let o=e=>new ce(r,{depth:e,bevelSegments:2,curveSegments:6,bevelThickness:6e-4,bevelSize:45e-5});e.put(o(.019),0,n,t-.021,no,`gun`),e.put(o(.002),0,n,t-.022,ao,`iron`),e.put(o(.003),0,n,t-.002,io,`gun`);let s=new Te;a(s,.039,.0315,.014),e.put(new O(s,8),0,n,t-.013,8495037,`lens`);let c=new O(s,8),l=c.attributes.uv;for(let e=0;e<l.count;e++)l.setXY(e,.5+l.getX(e)/.092,.5+l.getY(e)/.079);e.put(c,0,n,t-.012,0xffffff,`coating`);for(let r of[-1,1]){e.cyl(r*.036,n-.036,t+.049,.0039,.004,ao,`iron`,`z`,18),e.cyl(r*.036,n-.036,t+.051,.0022,.004,io,`baffle`,`z`,6);for(let i=0;i<5;i++)e.box(r*(.025+i*.002),n+.034,t+.0035,68e-5,.0014,35e-5,ro,`iron`)}e.box(0,n-.036,t+.016,.091,.014,.067,io,`gun`,.004),e.box(0,n-.052,t+.004,.079,.017,.085,no,`gun`,.003),e.box(0,n-.036,t+.047,.036,.01,.011,ro,`gun`,.003),e.box(0,n-.035,t+.053,.019,.004,.002,io,`rubber`);for(let r of[-1,1]){e.cyl(r*.045,n-.041,t+.02,.008,.008,ro,`gun`,`x`,18),e.cyl(r*.049,n-.041,t+.02,.004,.002,io,`iron`,`x`,6),e.box(r*.036,n-.034,t+.029,.009,.008,.037,ro,`gun`,.002);for(let i of[n+.023,n-.021])e.cyl(r*.041,i,t+.001,.0026,.001,ao,`iron`,`z`,10),e.cyl(r*.041,i,t+.002,.0016,.001,io,`rubber`,`z`,6)}}function ho(e,t,n){if(t!==0&&t!==4)return za(e,n,t===1);let r=-.053;e.box(0,.058,r,.067,.021,.124,io,`gun`,.004),e.box(0,.073,r,.054,.019,.089,ro,`gun`,.003);for(let t of[-1,1])e.cyl(t*.035,.063,-.027999999999999997,.009,.007,ao,`iron`,`x`,8),e.cyl(t*.035,.063,-.077,.009,.007,ao,`iron`,`x`,8);mo(e,r,n)}function go(e,t,n,r){let i=[-.27,0,0];e.box(0,-n/2-.034,t,r,n,.056,io,`rubber`,.011,i),e.box(0,-n/2-.04,t,r+.002,n*.77,.048,no,`rubber`,.007,i);for(let n=0;n<8;n++)e.box(0,-.063-n*.01,t+(n-4)*.0027,r+.003,.004,.051,io,`rubber`,.001,i)}function _o(e,t,n,i){e.box(0,0,-.088,.095,.096,.214,4542799,`gun`,.014),e.cyl(0,.011,(t-.089)/2,.025,-t-.079,ro,`gun`,`z`,20),e.cyl(0,-.038,(t-.064)/2,.018,-t-.12,no,`iron`,`z`,16),e.cyl(0,-.038,t+.022,.022,.046,io,`gun`,`z`),e.box(0,-.022,-.269,.088,.071,.209,i,`rubber`,.021);for(let t=0;t<13;t++)e.box(0,-.022,-.366+t*.015,.092,.079,.008,t%4==0?ro:no,`gun`,.003),e.box(0,.05,.067-t*.014,.044,.012,.009,io,`gun`);for(let t of[-.384,-.462,-.505])e.box(0,-.017,t,.047,.062,.019,io,`iron`,.005),e.cyl(0,.011,t,.028,.018,io,`iron`,`z`);e.box(0,.05,t+.024,.009,.04,.027,no,`gun`),e.cyl(0,.074,t+.024,.003,.028,co,`light`,`z`),e.cyl(0,.011,n+.025,.029,.099,io,`gun`,`z`,24),e.cyl(0,.011,n-.025,.02,.001,395272,`rubber`,`z`);for(let t=0;t<5;t++)e.cyl(0,.011,n+t*.012,.03,.003,ro,`iron`,`z`);e.box(-.05,.002,-.084,.011,.08,.172,io,`rubber`,.004);for(let t=0;t<5;t++){let n=-.023-t*.032;e.cyl(-.058,.002,n,.012,.093,7875873,`gun`,`y`,12),e.cyl(-.058,.044,n,.013,.019,0xac8050,`iron`),e.cyl(-.058,.055,n,.006,.004,oo),e.cyl(-.058,-.016,n,.015,.018,io,`rubber`)}e.box(0,-.076,-.097,.084,.05,.129,i,`gun`,.008),e.label(`SG-8`,.0482,-.021,-.125,.048,.012,0xb9b6ab,r)}function vo(e,t){e.cyl(0,.001,t-.018,.035,.145,3489852,`gun`,`z`,24);for(let n=0;n<9;n++)e.cyl(0,.001,t+.038-n*.011,.036,.004,n===2?co:no,`rubber`,`z`);e.cyl(0,.001,t-.092,.016,.012,io,`gun`,`z`),e.cyl(0,.001,t-.099,.009,.002,329480,`rubber`,`z`),e.box(0,-.076,-.262,.058,.082,.089,4278594,`rubber`,.016,[-.31,0,0]),e.box(0,-.096,-.228,.052,.031,.071,ro,`gun`,.006,[-.55,0,0]);for(let t of[-1,1]){e.box(t*.037,.008,-.259,.012,.076,.205,6977112,`gun`,.006),e.box(t*.044,.009,-.256,.004,.022,.183,io,`rubber`);for(let n=0;n<9;n++)e.box(t*.044,.001,-.174-n*.021,.012,.078,.011,3488306,`gun`,.003,[-.38,0,0])}}function yo(t,n,a,s=!1){if(a>=14){let r=e(t),i=new o(n);return Ja(i,a-14),i.build(r,!1),{root:r,id:a}}let c=e(t),l=new o(n),u=new o(n),d=new o(n),f=new o(n),p=po[a],{body:m,guard:h,mark:g,end:_}=p,v=a===1||a===7,y=a===2||!!cn[a].high,b=a===3||a===6,x=a===4,S=a===5,C=_-(y?.106:v?.069:.064);if(a===13)qa(l);else if(a===12)Ga(l),ho(l,0,p.scope);else if(b)Na(l,u,d,f,a===6);else{l.box(0,0,-.022,.071,.084,.242,m,`gun`,.009),l.box(0,-.037,-.024,.062,.052,.235,h,`gun`,.005),l.box(0,-.066,-.092,.063,.052,.1,m,`gun`,.006,[-.08,0,0]),l.cyl(0,.018,-.046,.033,.26,no,`gun`,`z`,10),l.box(0,.024,-.03,.069,.034,.231,m,`gun`,.006),Pa(l,u,f,a),go(l,.065,.136,.043);for(let e of[-1,1]){l.cyl(e*.0345,-.027,.03,.01,.008,io,`gun`,`x`),l.box(e*.04,-.025,.042,.009,.011,.033,ro,`gun`,.003,[.28,0,0]),x||l.label(g,e*.0361,-.019,-.093,.069,.01,0xbcbcb4,e*r),l.label(S?`SAFE   •   BURST`:x||y?`SAFE   •   SEMI`:`SAFE   •   AUTO`,e*.0362,-.013,.037,.051,.008,so,e*r);for(let t of[.074,-.131])for(let n of[-.028,.025])l.cyl(e*.036,n,t,.0047,.005,io,`iron`,`x`,12),l.cyl(e*.039,n,t,.0029,.002,ao,`iron`,`x`,6)}l.box(0,.035,.097,.11,.015,.028,no,`gun`,.004),l.box(0,.035,.112,.087,.012,.006,ao,`iron`,.002);for(let e of[-1,1]){l.box(e*.036,.026,.055,.008,.016,.054,no,`gun`,.002);for(let t=0;t<7;t++)l.box(e*.041,.026,.077-t*.006,.003,.013,.002,ro,`iron`);l.cyl(e*.036,.038,.099,.005,.003,io,`iron`,`z`,10),l.cyl(e*.036,.038,.101,.003,.001,8488321,`iron`,`z`,6)}if(Fa(l,a,p),x)_o(l,_,C,h);else{Ia(l,a,_,h);for(let e=.079;e>_+.008;e-=.0125)l.box(0,.046,e,.04,.008,.008,no,`gun`,.001);l.box(0,.053,_+.047,.029,.018,.043,io,`iron`,.003),l.box(0,.071,_+.047,.008,.027,.009,ro),l.cyl(0,.08,_+.053,.0026,.005,6844016,`iron`,`z`),l.cyl(0,0,_,.029,.023,no,`gun`,`z`,12),l.cyl(0,0,(C+_)/2,.017,_-C,io,`iron`,`z`);let e=y?.123:.046;l.cyl(0,0,C,.024,e,no,`gun`,`z`,16);for(let t=-2;t<=2;t++)l.cyl(0,0,C+t*e*.16,.025,.003,io,`rubber`,`z`);let t=C-e/2;l.cyl(0,0,t,.018,.002,ro,`iron`,`z`,24),l.cyl(0,0,t-.001,.011,.003,io,`rubber`,`z`,24);for(let e of[-1,1])l.cyl(.029*e,0,_,.0045,.004,ao,`iron`,`x`,8),l.box(.011*e,.067,_+.047,.003,.023,.011,no,`gun`,.001,[0,0,-e*.15]);if(!v&&!S&&!cn[a].high){let e=_+.077;l.cyl(-.05,-.005,e,.017,.14,no,`gun`,`z`,20);for(let t of[-.055,-.049,-.043,.052,.059])l.cyl(-.05,-.005,e+t,.021,.004,ro,`iron`,`z`,24);l.cyl(-.05,-.005,e-.067,.023,.018,no,`gun`,`z`,24),l.cyl(-.05,-.005,e-.076,.019,.003,ao,`iron`,`z`,24),l.cyl(-.05,-.005,e-.078,.016,.002,5273225,`glass`,`z`,24),l.cyl(-.05,-.005,e+.07,.02,.014,ro,`iron`,`z`),l.cyl(-.05,-.005,e+.078,.013,.01,io,`rubber`,`z`),l.box(-.044,-.003,e+.013,.048,.043,.036,io,`gun`,.004),l.cyl(-.069,-.003,e+.013,.008,.004,ao,`iron`,`x`,12),l.cyl(-.071,-.003,e+.013,.004,.003,io,`iron`,`x`,6)}S&&vo(l,C)}if(a===7||a===9){for(let e of[-1,1]){l.box(.034*e,-.021,-.218,.009,.039,.13,h,`gun`,.004);for(let t=0;t<6;t++)l.box(.039*e,-.021,-.174-t*.017,.004,.029,.009,io,`rubber`,.001,[.37,0,0])}if(a===7){l.box(0,-.074,-.245,.039,.098,.051,no,`gun`,.01);for(let e=0;e<5;e++)l.box(0,-.06-e*.013,-.245,.041,.006,.053,io,`rubber`,.002)}}if(a===8)for(let e of[-1,1]){l.box(e*.035,-.024,-.272,.009,.029,.203,h,`gun`,.004);for(let t=0;t<7;t++)l.box(e*.04,-.024,-.188-t*.028,.004,.022,.015,no,`rubber`,.002,[-.33,0,0])}cn[a].high?Wa(l,a,p.scope,_):ho(l,a===7?1:a===9?0:a===8?5:a,p.scope)}l.build(c,!1);for(let[e,t]of Object.entries({slide:u,barrel:d,trigger:f}))t.buckets.size&&(c.userData[e]=t.build(c,!1));let w=e(c,0,b?-.16:-.08,b?.038:-.094);if(a===12)w.position.set(0,0,0),Ka(l);else if(a===13)w.position.set(0,0,0);else if(b)l.box(0,0,0,.048,.016,.057,no,`gun`,.004),l.box(0,.052,-.015,.034,.103,.038,ao,`iron`,.004,[-.26,0,0]);else if(x){l.box(0,-.082,0,.067,.187,.102,no,`gun`,.012,[.09,0,0]);for(let e=0;e<6;e++)l.box(0,-.041-e*.021,-e*.0019,.07,.006,.107,ro,`gun`,.002);l.box(0,-.172,-.015,.072,.019,.109,io,`rubber`,.005)}else La(l,a,y,v);l.build(w,!1);let T=e(c,0,b||x?.011:0,a===12?-.504:a===6?-.214:b?-.173:C-(S?.102:y?.065:.026)),E=e(c);if(a===0||x){let e=i(c,new Re(.0013,16),new _t({color:0xff3921,toneMapped:!1}),0,p.scope,-.057),t=i(c,new B(.012,.012),new _t({color:0xff3110,map:n.glow,blending:2,transparent:!0,depthWrite:!1}),0,p.scope,-.056);c.userData.reticle=[e,t];for(let e of c.userData.reticle)e.userData.hideInRack=!0}if(a===10){let t=e(c,0,.016,.037);l.cyl(0,0,-.039,.023,.142,ro,`iron`,`z`,20),l.cyl(0,0,.026,.024,.014,ao,`iron`,`z`,20),l.rod([.019,0,0],[.085,-.018,.036],.007,ao,`iron`),l.ball(.085,-.018,.036,.014,.014,.018,io,`rubber`),l.build(t,!1),c.userData.handle=t}return s&&xo(n,E,c,a),{root:c,mag:w,magY:w.position.y,muzzle:T,support:E,scope:p.scope,id:a}}function bo(e){e.ball(.044,-.103,.058,.04,.049,.042,uo,`fabric`),e.ball(.032,-.104,.083,.031,.039,.022,lo,`rubber`,[.21,-.2,-.4]);for(let t=0;t<4;t++){let n=(t===3?.006:0)+t*.002,r=-.082-t*.018,i=.0115-t*55e-5,a=[.039,r,.041+n],o=[-.012+n,r+.003,.012+n],s=[-.036+n,r,.024+n],c=[-.04+n,r-.004,.05+n];e.rod(a,o,i,uo,`fabric`,10,i*1.4),e.rod(o,s,i,lo,`fabric`,10,i),e.rod(s,c,i*.88,uo,`fabric`,10,i),e.ball(...o,i,i,i,uo,`fabric`),e.ball(...s,i,i,i,fo,`rubber`),e.ball(...c,i*.92,i,i,lo,`rubber`),e.ball(c[0],r-.004,c[2]+.005,.008,.008,.006,uo,`fabric`)}e.rod([.042,-.092,.079],[.007,-.07,.073],.014,uo,`fabric`,12,.023),e.ball(.007,-.07,.073,.015,.015,.015,uo,`fabric`),e.rod([.007,-.07,.073],[-.02,-.082,.064],.012,lo,`fabric`,12,.014),e.ball(-.02,-.082,.064,.013,.013,.012,lo,`fabric`);for(let t=0;t<3;t++)e.box(.013+t*.006,-.075-t*.004,.088+t*.003,.004,.019,.004,fo,`rubber`,.001,[0,-.44,-.59])}function xo(e,t,r,i,a){let s=new o(e),c=i===3||i===6,l=a?-a:c?-.011:i===1||i===7?-.22:-.294;function u(e,t,r){let i=n(...t).sub(n(...e)),a=t=>n(...e).addScaledVector(i,t).toArray();s.rod(e,t,.059,uo,`fabric`,13,r);for(let e=0;e<7;e++){let t=.22+e*.095;s.rod(a(t),a(t+.063),r*(1-t)+.061*t,e%2?4279114:3160121,`fabric`,13,r*(1-t)+.065*t)}s.rod(a(.82),a(1.02),.061,fo,`rubber`,14,.068),s.rod(a(.86),a(.89),.07,6645853,`fabric`,16)}u([-.265,-.295,.093],[-.093,-.096,l+.066],.091),s.ball(-.067,-.072,l+.032,.059,.056,.082,lo,`fabric`,[-.52,-.38,.17]),s.rod([-.12,-.105,l+.046],[-.072,-.057,l+.019],.032,2369834,`fabric`,13,.054);for(let e=0;e<3;e++){let t=e*.013;s.box(-.132+t,-.075-t*.23,l+.063+t*.29,.012,.017,.057,1119769,`rubber`,.003,[.37,-.3,.19])}s.box(-.112,-.083,l+.084,.074,.039,.081,fo,`rubber`,.012,[.62,-.44,.33]),s.box(-.112,-.067,l+.086,.055,.025,.058,5661274,`gun`,.008,[.62,-.44,.33]),s.box(-.11,-.059,l+.084,.041,.018,.042,1256756,`glass`,.005,[.62,-.44,.33]),s.ball(-.048,-.023,l+.022,.022,.028,.069,uo,`fabric`,[-.44,0,.15]),s.rod([-.09,-.102,l+.059],[-.044,-.018,l+.006],.026,fo,`fabric`,14,.036),s.rod([-.111,-.079,l+.064],[-.069,-.015,l+.013],.014,uo,`fabric`,14,.025);for(let e=0;e<9;e++){let t=e*.006;s.rod([-.072-t*.81,-.016-t,l+.025+t*.93],[-.075-t*.81,-.019-t,l+.028+t*.93],76e-5,0x9a9891,`plain`,5)}for(let e=0;e<3;e++)s.box(-.078-e*.009,-.022-e*.012,l+.042+e*.013,.028,.007,.013,fo,`rubber`,.003,[.72,-.56,.29]);for(let e=0;e<4;e++){let t=l-.038+e*.022,n=[a?.009:.024,-.052,t];if(s.rod([-.07,-.047,t],n,.013,lo,`rubber`,10,.016),a){let r=[.018,-.034,t+.002],i=[.009,-.017+(e-1)**2*.0025,t+.005];s.rod(n,r,.013,uo,`fabric`,10,.014),s.ball(...r,.013,.014,.011,fo,`rubber`),s.rod(r,i,.011,uo,`fabric`,10,.013),s.ball(...i,.011,.011,.01,uo,`fabric`)}else s.rod([.029,-.054,t],[.042,-.01,t],.011,uo,`fabric`,10,.014);s.ball(-.063,-.05,t,.024,.018,.016,fo,`rubber`)}if(s.build(t,!1),u([.179,-.31,.34],[.058,-.137,.093],.089),i===10)bo(s);else{s.ball(.047,-.096,.067,.053,.064,.057,fo,`rubber`);for(let e=0;e<3;e++)s.ball(.004,-.094-e*.02,c?-.009:.036,.043,.014,.019,uo,`fabric`),s.ball(-.024,-.09-e*.02,c?.006:.049,.013,.015,.031,lo,`rubber`);s.rod([.039,-.075,.051],[.01,-.067,-.019],.011,uo,`fabric`,10,.015)}r.userData.firingHand=s.build(r,!1)}var So=n(),Co=[.085,-.002,.073,.016],wo=Math.PI/3;function To(e,t,n){let r=e.root.userData.firingHand;if(!r)return;if(!n){r.position.set(0,0,0),r.rotation.set(0,0,0);return}let[i,a,o,s]=e.knob||Co,c=t.lock*(e.knob?1.06:wo),l=Math.cos(c),u=Math.sin(c);r.rotation.set(-.15*n,-.11*n,-.23*n,`YXZ`),So.set(.004,-.101,.036).applyQuaternion(r.quaternion),r.position.set(i*l-(a-s)*u+.027-So.x+.123*(1-n),s+i*u+(a-s)*l-.011-So.y,o+t.slide-So.z+.041*(1-n)).multiplyScalar(n)}function Eo(e,t,n,r=!1){let i=e.id,a=cn[i].high?Math.min(1,t.ads/.84):t.ads,o=1-a,s=i===3||i===6,c=t.rush*o,l=Math.sin(t.stride),u=t.walking*o,d=t.reloading?1-t.reloading/cn[i].reload:0,f=(e,t)=>J((d-e)/(t-e)),p=f(0,.24)-f(.73,1),m=f(.205,.444)-f(.53,.745),h=f(.035,.217)-f(.75,.94),g=f(.7,.747)-f(.75,.872),_=t.healing?Math.sin(Math.PI*t.healing/1.6):0,v=t.swapFrom===t.kit[t.slot].id?t.swapping?Math.sin(Math.PI*t.swapping/.5):0:J(1-Math.abs(t.swapping-.16)/.16),y=to(e.motion??={},t,i,n,d,r),{slide:b,barrel:x,trigger:S,handle:C}=e.root.userData;if(b&&(b.position.z=y.slide),x){let e=J(y.slide/.012);x.position.z=.004*e,x.position.y=-.002*e,x.rotation.x=.014*e}S&&(S.position.z=y.trigger*.0021),C&&(C.rotation.z=y.lock*wo,C.position.z=.037+y.slide);let w=y.rise*(e.liftScale??1),T=Math.sin(t.landing*Math.PI)*t.landing;for(let t of e.root.userData.reticle||[])t.visible=a<.5;let E=(s?.134:.164)*o+l*.011*u+.047*p+.021*m+.029*c-.074*t.twist*o+y.roll*.082,D=-e.scope*a+((s?-.134:-.18)-.04*c-.024*T+.014*t.skid)*o-.008*Math.cos(t.stride*2)*u+.022*p-.045*m+.015*g-.39*v-.36*_+Math.sin(n*2.5)*.0017*o-.083*t.tilt*o+w*(s?.036:.101),O=(s?-.392:-.334)+(s?.03:.008)*a+.023*p+.025*c;if(cn[i].high&&!r){let t=-(e.ocularZ??.1645)-(e.ocularRadius??.0345)*3.6;O+=(t-O)*J((a-.27)/.73)}O+=y.back*(e.authoredFire?.55:1),e.root.position.set(E,D-.104*t.lowReady,O+.095*t.lowReady),e.root.rotation.set(.02*o+w+.216*p-.13*c-.69*t.lowReady-.038*T*o-.48*t.tilt*o-.31*v,.137*o+.535*c+.027*l*u+.22*p-t.twist*.39*o,-.07*o-.47*c-.76*p-.27*_-.124*t.lateral*o+.046*l*u+.082*t.skid-.26*v+.25*Math.sin(Math.PI*a)*.15+y.roll,`YXZ`),e.mag.position.y=e.magY-m*(s?.184:.232),e.mag.position.z=(s?.038:-.094)+m*(s?.051:-.018),e.mag.position.x=-.026*m;let k=e.reach?-e.reach:s?-.011:i===1||i===7?-.22:-.294;if(e.support.position.set(.013*h-.026*m,-(s?.079:.103)*h+e.mag.position.y-e.magY,(s?.045:-.092-k)*h+m*(s?.051:-.018)),e.support.rotation.z=-.143*h,i===13){let n=Math.sin(t.slash/.46*Math.PI);e.support.visible=!1,e.root.rotation.x+=.55-.32*n,e.root.rotation.y+=.76+.87*n,e.root.rotation.z+=-.52+.86*n,e.root.position.x-=.27*n,e.root.position.y+=.103+.083*n,e.root.position.z-=.135*n}if(i===12&&(e.mag.visible=!!t.kit[t.slot].count||d>.43,e.mag.position.set(-m*.13,.16*m,-.46*m),e.support.position.z=-.163*m,e.root.position.z-=.038),i===10){let t=y.grasp*(1-p);To(e,y,t);let n=r?0:t*o;e.root.position.x-=.086*n,e.root.position.z-=.074*n,e.root.rotation.z+=(.05+y.lock*.07)*n}}var Do;function Oo(){if(Do)return Do;let e=new Uint8Array(1048576),t=70809,n=()=>(t=Math.imul(1664525,t)+0x3c6ef35f>>>0)/4294967296,r=(e,t,n)=>e+(t-e)*n,i=e=>e*e*(3-2*e),a=e=>Math.max(0,Math.min(255,Math.round(e))),o=new Float32Array(262144);for(let[e,t]of[[4,86],[8,57],[16,35],[32,24],[64,17],[128,12],[256,9]]){let a=Float32Array.from({length:e*e},()=>n()*2-1);for(let n=0;n<512;n++){let s=n*e/512,c=Math.floor(s),l=i(s-c),u=c*e,d=(c+1)%e*e;for(let s=0;s<512;s++){let c=s*e/512,f=Math.floor(c),p=i(c-f),m=(f+1)%e;o[n*512+s]+=t*r(r(a[u+f],a[u+m],p),r(a[d+f],a[d+m],p),l)}}}for(let t=0;t<512;t++){let r=(n()-.5)*110,i=0;for(let s=0;s<512;s++){let c=t*512+s;i=i*.92+8*(n()-.5),e[c*4]=a(128+(n()+n()-1)*142),e[c*4+1]=a(125+o[c]),e[c*4+3]=a(128+r+i*4+(n()-.5)*44)}}let s=(t,n,r)=>{let i=((n&511)*512+(t&511))*4+2;e[i]=Math.max(e[i],a(r))};for(let e=0;e<1e3;e++){let t=n()*512,r=n()*512,i=(n()-.5)*(e%3?3.14:.42),a=3+n()**4*75,o=42+n()*206;for(let e=0;e<a;e++){let c=t+Math.cos(i)*e,l=r+Math.sin(i)*e,u=Math.floor(c),d=Math.floor(l),f=c-u,p=l-d,m=o*Math.sin(Math.PI*e/a)*(.57+.57*n());s(u,d,m*(1-f)*(1-p)),s(u+1,d,m*f*(1-p)),s(u,d+1,m*(1-f)*p),s(u+1,d+1,m*f*p)}}return Do=new _e(e,512,512),Do.name=`BP • surface grain`,Do.wrapS=Do.wrapT=I,Do.minFilter=Ne,Do.magFilter=at,Do.generateMipmaps=!0,Do.anisotropy=4,Do.needsUpdate=!0,Do}var ko=`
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
`,Ao=`
// Brushed receiver and micro-pitting on vertex-colour assets, including
// factory finish. The rest-space coordinates follow the bolt and magazine.
#if defined(BP_MACHINED) || defined(BP_STOCK)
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
`,jo=`
float radius2=dot(lensPoint,lensPoint);
if(radius2<1.1) {
  float rim=smoothstep(.67,.84,radius2);
  float wash=smoothstep(.35,.91,dot(lensPoint,vec2(-.42,.91)));
  vec3 film=mix(vec3(.032,.11,.17),vec3(.13,.39,.44),.5-.5*lensPoint.y);
  film=mix(film,vec3(.72,.31,.17),wash*.78);
  diffuseColor.rgb=mix(film,vec3(.009,.015,.018),rim);
  roughnessFactor=.12+.32*rim;
  metalnessFactor=.75-.24*rim;
}
`;function Mo(e,t,n=!1){let r=e.onBeforeCompile,i={finishTile:{value:Oo()},finishId:{value:0},finishLight:{value:new H},finishDark:{value:new H},finishPbr:{value:new Le}};return e.customProgramCacheKey=()=>`bp-finish-v2-`+t+(n?`-glass`:``),e.onBeforeCompile=function(e,...a){r.call(this,e,...a),Object.assign(e.uniforms,i);let o=[`STOCK`,`LONG`,`SIDEARM`,`BLADE`,`RECEIVER`,`ENGRAVED`,`MACHINED`][t],s=t===4?`varying vec3 creaseDistance;
`:``,c=n?`varying vec2 lensPoint;
`:``;e.vertexShader=s+c+(n?`attribute vec2 scopeUV;
`:``)+(t===4?`attribute vec3 edgeDistance;
`:``)+(t?`attribute vec4 coatSpace;
`:``)+`varying vec4 finishPoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+(t?`finishPoint=coatSpace;`:`finishPoint=vec4(position,1.);`)+(n?`lensPoint=scopeUV;`:``)+(t===4?`creaseDistance=edgeDistance;`:``)),e.fragmentShader=`#define BP_`+o+`
`+s+c+ko+e.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+Ao+(n?jo:``))},e=>{let t=Ut[e]||Ut[0];i.finishId.value=Ut[e]?e:0,i.finishLight.value.set(t[2]),i.finishDark.value.set(t[3]),i.finishPbr.value.set(t[4],t[5])}}function No(){let e=new x({vertexColors:!0,roughness:.49,metalness:.58});return Mo(e,0)(0),e}function Po(e,t,n=0,r=0){if(e.coat!==n||e.role!==r){if(e.coat=n,e.role=r,t.coats??=[t.factory||t.gun],t.sleeves??=[t.fabric],!t.coats[n]){let e=t.coats[0].clone();Mo(e,0)(n),t.coats[n]=e}if(!t.sleeves[r]){let e=t.fabric.clone();e.color.set([0xffffff,9233919,0xffb881,0xb5da91][r]),t.sleeves[r]=e}e.root.traverse(i=>{i.material&&i.parent!==e.support&&(i.material===t.gun||t.coats.includes(i.material))&&(i.material=t.coats[n]),t.sleeves.includes(i.material)&&i.material&&(i.material=t.sleeves[r])})}}function Fo(e,t=0){if(e?.finishType&&e.style!==t){if(!e.tones){e.tones=[];let t=new Set;e.scene.traverse(n=>{n.isMesh&&n.geometry.hasAttribute(`coatSpace`)&&!t.has(n.material)&&(t.add(n.material),e.tones.push(Mo(n.material,e.finishType,n.geometry.hasAttribute(`scopeUV`))))})}e.style=t;for(let n of e.tones)n(t)}}var Io=7,Lo=new ye({transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:200,blendDst:201,blendSrcAlpha:201,blendDstAlpha:200});Lo.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
    float facing=clamp(normal.z,0.,1.);
    diffuseColor.a=.046+.124*facing+.033*(.5+.5*normal.y);`)};function Ro(e,t,n,r,i){let a=t.layers.mask,o=e=>{e.isMesh&&e.material.isMeshStandardMaterial&&!e.material.transparent&&e.layers.enable(Io)};try{if(t.layers.set(Io),!i.range){for(let e=0;e<n.children.length;e++){let t=n.children[e];if(!t.visible)continue;let r=i.actors[e+1]?.hp>0;t.traverseVisible(e=>{r?o(e):e.layers.disable(Io)})}n.overrideMaterial=Lo,e.render(n,t)}r&&(r.overrideMaterial=Lo,e.render(r,t))}finally{t.layers.mask=a,n.overrideMaterial=null,r&&(r.overrideMaterial=null)}}function zo(e,t){t?e.layers.enable(Io):e.layers.disable(Io)}var Bo=new yt;function Vo(e,t){let n=t.camera.projectionMatrix,r=n.elements;Bo.copy(n);try{for(let e=2;e<16;e+=4)r[e]=.05*r[e]-.95*r[e+1];e.render(t.scene,t.camera)}finally{n.copy(Bo)}}var Ho=`
  uniform float infrared, nightVision, darkness;
  vec3 sensorPrint(vec3 rgb,vec3 raw, vec3 bleed,float depth,float iz,vec2 p,float contrast){
    float light=luma(raw);
    float field=light/(light+.085);
    float radius=length(p*vec2(.91,1.));
    float darkEdge=smoothstep(.58,1.32,radius);
    float sky=smoothstep(.99954,.99999,depth);
    float range=depth<.051?1.2:1./max(iz,.0001);
    float detail=noise(gl_FragCoord.xy+vec2(seed*5.,seed))-.5;
    // Eyes adapt to the surroundings. Lamps and window reflections survive
    // the blackout, while the moonlit ground sits low in the exposure curve.
    if(darkness>0.){
      float lamps=smoothstep(.14,.94,light);
      vec3 night=mix(rgb*vec3(.058,.092,.15),rgb*vec3(.82,.81,.74),lamps);
      night+=vec3(.0015,.003,.006)*field;
      rgb=mix(rgb,night,darkness);
    }
    if(infrared+nightVision<.00001)return rgb;
    vec3 result=rgb*max(0.,1.-nightVision-infrared);
    if(infrared>0.){
      float a=texture2D(negative,st).a;
      float body=step(.034,a)*(1.-step(.22,a))*step(.051,depth);
      float profile=clamp((a-.046)*6.37,0.,1.);
      float cool=.018+.215*pow(field,1.38)+.043*min(contrast,1.)+.009*exp(-range*.045);
      cool=mix(cool,.019,sky);
      // Material-dependent highlights stay below the temperature of a body.
      float warm=.265+.405*profile+.245*pow(field,.5);
      float thermal=mix(cool,warm,body*(1.-.23*smoothstep(10.,72.,range)));
      thermal+=detail*.017+.0025*sin(gl_FragCoord.y*3.14159);
      result+=infrared*mix(vec3(.87,.93,1.),vec3(1.,.993,.96),thermal)*thermal*(1.-.59*darkEdge);
    }
    if(nightVision>0.){
      // Compress practical lights and let them spread into adjacent phosphor.
      // Local metering reduces gain in the illuminated part of the image.
      float halo=luma(max(bleed*.25-vec3(.16),vec3(0.)));
      float gain=mix(2.5,8.6,darkness)/(1.+.34*halo);
      float signal=1.-exp(-light*gain);
      float film=pow(max(.001,signal),.89);
      film+=min(.28,halo*.21);
      film+=detail*(.028+.085*film*(1.-film));
      float lens=smoothstep(.63,1.24,radius+.03*abs(p.x));
      vec3 phosphor=mix(vec3(.24,1.,.59),vec3(.94,1.,.93),smoothstep(.58,1.07,film));
      result+=nightVision*(phosphor*max(.006,film)+vec3(.001,.004,.003))*(1.-lens*.89);
    }
    return result;
  }`;function Uo(e,t){let n=new A;e.add(n);let r=new o(t);r.plane(0,.018,0,1.52,1.06,725267,`shade`,0,!0);for(let e of[-.29,0,.29])r.box(e,.032,0,.115,.064,.46,1448216,`rubber`,.008);r.box(0,.122,0,.81,.17,.47,5068871,`iron`,.026),r.box(0,.192,0,.824,.018,.48,660250,`rubber`,.006),r.box(0,.225,0,.829,.057,.48,3687480,`plain`,.012);for(let e of[-.33,.33]){r.box(e,.161,0,.065,.218,.5,2238757,`rubber`,.012);for(let t of[-.256,.256])r.box(e,.176,t,.078,.106,.022,8224624,`iron`,.006),r.cyl(e,.147,t*1.038,.023,.074,2368547,`iron`,`x`,10)}r.box(-.14,.255,0,.237,.01,.34,1317145,`iron`);for(let e=0;e<7;e++)r.box(-.14,.269,.14-e*.046,.207,.014,.014,7963259,`iron`);r.cyl(.159,.283,0,.117,.064,2435885,`iron`,`y`,20),r.cyl(.159,.318,0,.104,.016,0xa89c79,`iron`,`y`,20);for(let e of[-.094,.094])r.box(e,.124,.264,.027,.053,.074,2040865,`iron`,.007);r.cyl(0,.124,.3,.024,.215,923414,`rubber`,`x`);let a=r.build(n,!1),c=new _t({color:1580577}),l=i(a,new me(.088,.088,.067,20),c,.159,.357,0);l.name=`Receiver`;let u=new fe(new s({map:t.glow,transparent:!0,blending:2,depthWrite:!1}));u.name=`Beacon`,u.position.set(.159,.381,0),a.add(u);let d=[a,...Array.from({length:3},()=>a.clone())];for(let e of d){e!==a&&n.add(e);let t=e.getObjectByName(`Receiver`);t.material=c.clone(),e.getObjectByName(`Beacon`).material=u.material.clone()}return{root:n,update(e){let t=e.night.plan.sensor===`ir`;for(let n=0;n<d.length;n++){let r=d[n],i=e.night.plan.steps[n];if(r.visible=!!i.hold,!r.visible)continue;r.position.set(i.x,0,i.z);let a=e.stage===n,o=r.getObjectByName(`Beacon`),s=r.getObjectByName(`Receiver`),c=e.reducedMotion?.74:.2+.8*(.5+.5*Math.cos(e.elapsed*5.12+n*2.15))**4,l=a&&!t?(e.vision?.nv||0)*c:0;o.visible=l>.001,o.material.opacity=l*.52,o.scale.setScalar(.38+l*.45),s.material.color.setRGB(.012+l*1.6,.018+l*2.4,.02+l*1.8),r.traverse(e=>{e.isMesh&&(e===s||e.material.isMeshStandardMaterial)&&zo(e,a&&t)})}}}}var Wo=14,Go=768,Ko=6,qo=new U,Jo=new U,Yo=new U,Xo=new U,Zo=28/Go;function Qo(e,t,n){qo.copy(t.position).sub(t.target.position).normalize(),Yo.crossVectors(e.up,qo).normalize(),Xo.crossVectors(qo,Yo);let r=e=>Math.round(e.dot(n)/Zo)*Zo;Jo.copy(Yo).multiplyScalar(r(Yo)).addScaledVector(Xo,r(Xo)).addScaledVector(qo,n.dot(qo)),e.position.copy(Jo).addScaledVector(qo,24),e.lookAt(Jo),e.updateMatrixWorld()}var $o=`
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
      const vec2 offset=vec2(.63,.27)/${Go.toFixed(1)};
      float a=texture(castDepth,t+vec3(offset,0.));
      a+=texture(castDepth,t-vec3(offset,0.));
      a+=texture(castDepth,t+vec3(offset.y,-offset.x,0.));
      a+=texture(castDepth,t+vec3(-offset.y,offset.x,0.));
      return (1.-.25*a)*castStrength*(1.-smoothstep(.387,.489,limit));
    }
  #endif
`,es=Y.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight );
   #if defined(USE_SHADOWMAP) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
     if (receiveShadow) directLight.color *= 1.-.96*bodyShade();
   #endif`);function ts(e,t){let n=new A;n.name=`Moving silhouettes`,t.add(n);let r=new de(-14,Wo,Wo,-14,.1,48);r.layers.set(Ko);let i=new R(Go,Go,Fe);i.compareFunction=515,i.minFilter=i.magFilter=at;let a=new gt(Go,Go,{depthTexture:i,generateMipmaps:!1}),o=new _t({side:2,colorWrite:!1}),s={value:0},c={value:new yt},l={value:i},u=new WeakMap,d=!1;function f(){if(d)return;let t=e.getRenderTarget();e.setRenderTarget(a),e.clear(),e.setRenderTarget(t),d=!0}function p(e,t){if(s.value=0,t){f();for(let t of[`road`,`wall`,`steel`,`sand`,`loam`,`stripe`,`ink`,`windrow`,`backlot`]){let n=e[t];if(!n||u.get(n)===n.onBeforeCompile)continue;let r=n.onBeforeCompile,i=n.customProgramCacheKey();n.customProgramCacheKey=()=>i+`|moving-figures`,n.onBeforeCompile=function(e,t){r.call(this,e,t),Object.assign(e.uniforms,{castMatrix:c,castStrength:s,castDepth:l}),e.vertexShader=`uniform mat4 castMatrix; varying vec3 castCoord;
`+e.vertexShader.replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
           castCoord=(castMatrix*modelMatrix*vec4(transformed,1.)).xyz*.5+.5;`),e.fragmentShader=$o+e.fragmentShader.replace(`#include <lights_fragment_begin>`,es)},u.set(n,n.onBeforeCompile),n.needsUpdate=!0}}}let m=0;function h(t,i,l,u){if(s.value=0,m=0,!u||l.survey||!n.children.length)return;f();let d=i.sun;Qo(r,d,t),c.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let p=!1;for(let e of n.children){if(!e.visible)continue;let n=e.position.distanceToSquared(t)<361;e.traverseVisible(e=>{e.isMesh&&e.material.isMeshStandardMaterial&&!e.material.transparent&&(n?(e.layers.enable(Ko),p=!0):e.layers.disable(Ko))})}if(!p)return;let h=e.getRenderTarget();try{n.overrideMaterial=o,e.setRenderTarget(a),e.clear(!1,!0,!1),e.render(n,r),m=e.info.render.calls}finally{e.setRenderTarget(h),n.overrideMaterial=null}s.value=Math.min(1,.45+d.intensity*.155)}return{rig:n,prepare:p,draw:h,stats:()=>({drawn:m,strength:s.value})}}function ns(e,t,n){let r=1/Vt(t,2.6,95);return!e||n<=0||n>.2?r:e+(r-e)*(1-Math.exp(-n*7.2))}var rs={0:[10.9,10.5,3.3,.384,-.316,43,2.24],1:[-9.85,8.2,3.62,-.445,-.249,41,-1.6],2:[8.65,9.7,4.18,.294,-.254,44,1.63],3:[-9.32,3.09,2.94,-.252,-.162,36,-1.37],4:[-10.2,1.98,-17.4,-.18,-.09,43,1.1],5:[2.94,2.47,2.4,.205,-.15,40,.71],6:[-4.65,3.28,2.63,-.318,-.169,44,-.85],7:[-6.67,5.9,3.33,-.298,-.14,46,-1.43],8:[9.25,8.24,3.6,.35,-.248,39,1.76],9:[0,19.4,0,0,-.49,58,.65]};function is(e,t,n){let[r,i,a,o,s,c,l]=rs[e],u=J(t),d=4*u*(1-u),f=e===4?.76:e===5||e===6?.18:.54,p=u+d*.103;return{x:n.x+r*u+l*d,y:n.y+i*u+f*d,z:n.z+a*u,yaw:n.yaw+(e===9?-.23:o-n.yaw)*p,pitch:n.pitch+(s-n.pitch)*u-.037*d,roll:n.roll*(1-u)-Math.sign(l)*.014*d,fov:n.fov+(c-n.fov)*J(t*1.32)}}var as=`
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
  ${Ho}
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
    float guard=d<.051?0.:mix(1.,edge,action);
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
    if(darkness+infrared+nightVision>0.) printRGB=sensorPrint(printRGB,src,bleed,d,iz,uv,contrast);
    gl_FragColor.rgb=printRGB;
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(noise(gl_FragCoord.xy+seed)-.5)*.013;
  }`;function os(e,t,n,r){let i=e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`),a=new R(1,1,Fe),o=new gt(1,1,{type:i?be:Me,depthTexture:a}),s=new A,c=new de(-1,1,1,-1,0,1),l=new yt,u=new yt,d=new yt,f=new U,p=new Le,m={negative:{value:o.texture},distances:{value:a},pixel:{value:new Le},rangeZ:{value:new Le(1/t.near,1/t.far)},reprojection:{value:l},shutter:{value:0},focus:{value:0},aperture:{value:0},maxRadius:{value:0},action:{value:0},seed:{value:0},exposure:{value:1},infrared:{value:0},nightVision:{value:0},darkness:{value:0}},h=new xe({uniforms:m,fragmentShader:as,vertexShader:`varying vec2 st;void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }`,depthWrite:!1,depthTest:!1,blending:0}),g=new W(new B(2,2),h);g.frustumCulled=!1,s.add(g);let _=-1,v,y=!1,b=0;function x(){y=!1,_=-1,b=0}let S=new WeakSet,C=new Map;function w(e){e?.material&&!S.has(e.material)&&C.set(e.material,e)}function T(n){if(C.size){for(let[r,i]of C){S.add(r);for(let t of new Set([r.map,r.normalMap,r.metalnessMap,r.roughnessMap]))t&&e.initTexture(t);e.compileAsync(i,t,n).catch(()=>S.delete(r))}C.clear()}}function E(a,h,g=0,S=null,C=null){let w=h.vision?.ir||0,E=h.vision?.nv||0,D=!!(h.night||w||E),O=i&&n.detail!==0&&n.cinema!==0;if(!O&&!D){o.width>1&&o.setSize(1,1),x(),T(a),e.clear(),e.render(a,t);return}e.getDrawingBufferSize(p),(p.x!==o.width||p.y!==o.height)&&(o.setSize(p.x,p.y),m.pixel.value.set(1/p.x,1/p.y),x());let k=h.entry||0,A=!!h.survey,j=A?h.time:h.elapsed+(h.shotTime||0),M=j-_,ee=y&&M>0&&M<.105&&h.shot===v,te=!h.reducedMotion,N=A?1:Math.max(g,J(k*3.2)),P=A?0:h.player.ads,F=Math.min(1.63,p.y/870),ne=t.position;t.getWorldDirection(f).multiplyScalar(110);let re=h.yard.trace(ne.x,ne.y,ne.z,f.x,f.y,f.z),ie=re?110*re.t:85;b=ns(ee?b:0,ie,M);let I=te?A&&h.moving?1-J(h.drift/1.14):J((k-.66)/.34):0,L=b+(.17-b)*I*.68;m.infrared.value=w,m.nightVision.value=E,m.darkness.value=+!!h.night,m.focus.value=L+(.21-L)*g,m.aperture.value=(5.9+6.2*P+N*26)*F,m.maxRadius.value=O?(1.28+P*.83+3.81*N)*F:0,m.action.value=1-N,m.exposure.value=1.115-.17*g,m.seed.value=te?Math.floor(j*24)%47:0,u.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ee&&te&&O?(l.multiplyMatrices(d,t.matrixWorld).multiply(t.projectionMatrixInverse),m.shutter.value=Math.min(1,.01667/M)*(.16+.28*N)*(1-P)):(l.identity(),m.shutter.value=0),d.copy(u),y=!0,v=h.shot,_=j,e.setRenderTarget(o);try{T(a),e.clear(),e.render(a,t),w>0&&Ro(e,t,r,C,h),D&&S&&Vo(e,S)}finally{e.setRenderTarget(null)}return e.clear(),e.render(s,c),D}return{reset:x,draw:E,warm:w}}var ss=.026,cs=Array.from({length:8},(e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function ls(e){let t=e?e.x+2:47,n=e?e.z+2:51,r=e?-n:-73,i=new Map,a=e=>Math.floor(e/2),o=new U,s=new U,c=new U,u=new U,d=new l,f=new U,p=new U,m=null,h=new U,g=new U,_=new U(0,1,0),v=new U(1,0,0);function y(e,o,s){if([`ink`,`shade`,`aura`,`stripe`,`light`,`tread`,`water`,`glass`,`understory`,`scrub`,`conifer`,`fronds`].includes(e))return;let c=o.attributes.position.array,l=0;for(let o of s){let s=l+o.attributes.position.array.length,u=1/0,d=-1/0,f=1/0,p=-1/0,m=1/0,h=-1/0;for(let e=l;e<s;e+=3)u=Math.min(u,c[e]),d=Math.max(d,c[e]),f=Math.min(f,c[e+1]),p=Math.max(p,c[e+1]),m=Math.min(m,c[e+2]),h=Math.max(h,c[e+2]);if(f<=16&&p>=-.15&&u<t&&d>-t&&m<n&&h>r&&(d-u>=.02||p-f>=.02)){let o={id:e,xyz:c,start:l,end:s,x0:u,x1:d,y0:f,y1:p,z0:m,z1:h};for(let e=a(Math.max(u-.14,-t));e<=a(Math.min(d+.14,t));e++)for(let t=a(Math.max(m-.14,r));t<=a(Math.min(h+.14,n));t++){let n=e*256+t;i.has(n)||i.set(n,[]),i.get(n).push(o)}}l=s}}function b(e,t,n,r,i,a){d.origin.set(t,n,r).addScaledVector(i,a),d.direction.copy(i).negate();let l=a*a*4,h=!1;for(let i of e){if(a<.01&&i!==m||t<i.x0-a||t>i.x1+a||n<i.y0-a||n>i.y1+a||r<i.z0-a||r>i.z1+a)continue;let{xyz:e,end:g}=i;for(let t=i.start;t<g;t+=9){if(o.fromArray(e,t),s.fromArray(e,t+3),c.fromArray(e,t+6),!d.intersectTriangle(o,s,c,!0,u))continue;let n=u.distanceToSquared(d.origin);if(!(n>=l)){if(a<.01)return!0;h=!0,m=i,l=n,p.copy(u),f.crossVectors(s.sub(o),c.sub(o)).normalize()}}}return h}function x(e,t=!1){let{x:n,y:r,z:o,nx:s,ny:c,nz:l}=e,u=i.get(a(n)*256+a(o));if(!u||!Number.isFinite(s+c+l)||r<-.1)return null;let d=h.set(s,c,l);if(Math.abs(d.lengthSq()-1)>.01||!b(u,n,r,o,d,.115))return null;h.crossVectors(f,Math.abs(f.y)>.9?v:_).normalize().multiplyScalar(ss*1.1),g.crossVectors(f,h);for(let[e,n]of cs)if(!b(u,p.x+e*h.x+n*g.x,p.y+e*h.y+n*g.y,p.z+e*h.z+n*g.z,f,.0016))return t?{point:p,normal:f,material:m.id,edge:!0}:null;return{point:p,normal:f,material:m.id}}return{record:y,locate:x}}function us(){return t(512,256,e=>{let t=9451,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296;function r(t,r,i,a=29){e.beginPath();for(let i=0;i<a;i++){let o=2*Math.PI*i/a,s=t*(1+r*(n()-.5));e.lineTo(Math.cos(o)*s,Math.sin(o)*s)}e.closePath(),e.fillStyle=i,e.fill()}for(let t=0;t<2;t++)for(let i=0;i<4;i++){e.save(),e.translate(64+i*128,64+t*128),e.beginPath(),e.arc(0,0,61,0,Math.PI*2),e.clip();let a=i===0,o=i===1,s=i===3,c=[`#efc693`,`#d9dbd6`,`#c4bca9`,`#daedff`][i],l=[`#482615`,`#323335`,`#5f574e`,`#788f9f`][i],u=e.createRadialGradient(0,0,4,0,0,58);u.addColorStop(0,`#17100cdd`),u.addColorStop(.53,`#1c140f75`),u.addColorStop(1,`#160f0600`),e.fillStyle=u,e.fillRect(-64,-64,128,128);for(let t=0;t<34;t++){e.save(),e.rotate(a?t%2*Math.PI+(n()-.5)*.69:n()*Math.PI*2);let r=18+n()*40;e.fillStyle=t%3?c:l,e.globalAlpha=n()*.67+.28,e.beginPath();let i=n()*25-12;e.moveTo(6,i),e.lineTo(r,i+n()*6-3),e.lineTo(11,i+n()*(a?6:2.7)),e.fill(),e.restore()}a&&e.scale(1.38,.9),r(o?25:33,o?.26:.64,l),e.translate(0,2.5),r(o?23:28,o?.2:.52,c),r(o?19:23,.32,l),e.translate(0,-4),r(16,.29,s?`#586c80`:`#15120f`),r(12,.13,s?`#394e65`:`#06070a`),e.restore()}})}function ds(e,t,n){return e===`timber`||e===`pineBark`||e===`palmBark`||e===`backlot`&&(n===`logs`||n===`pallet`)?0:e===`steel`||e===`iron`||n===`drums`?1:t&&e===`road`?3:2}function fs(e,t=us()){let r=new Pe,i=(e,t)=>{let n=new st(new Float32Array(288*t),t);return n.setUsage(c),r.setAttribute(e,n),n},a=i(`position`,3),o=i(`uv`,2),s=i(`normal`,3),l=[];for(let e=0;e<288;e+=4)l.push(e,e+1,e+2,e,e+2,e+3);r.setIndex(l);let u=new W(r,new x({map:t,transparent:!0,depthWrite:!1,roughness:.88,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));u.frustumCulled=!1,u.receiveShadow=!0,e.add(u);let d=n(),f=n(),p=n(0,1,0),m=n(0,0,-1),h=[[-1,-1],[1,-1],[1,1],[-1,1]],g=0;function _(){g=0,u.visible=!1,r.setDrawRange(0,0)}_();function v(e,t){let{point:n,normal:i}=e,c=g%72*4,l=Math.sin(91*n.x+13*n.y+72*n.z)*(t===0?.075:3.14);d.crossVectors(Math.abs(i.y)>.91?m:p,i).normalize().applyAxisAngle(i,l),f.crossVectors(i,d);let _=ss*(.93+.07*Math.sin(113*n.y+29*n.x));for(let e=0;e<4;e++){let[r,l]=h[e],u=r*_,p=l*_;a.setXYZ(c+e,n.x+i.x*55e-5+u*d.x+p*f.x,n.y+i.y*55e-5+u*d.y+p*f.y,n.z+i.z*55e-5+u*d.z+p*f.z),s.setXYZ(c+e,i.x,i.y,i.z),o.setXY(c+e,(t+.5+.49*r)/4,(g%2+.5+.49*l)/2)}a.needsUpdate=s.needsUpdate=o.needsUpdate=!0,r.setDrawRange(0,Math.min(++g,72)*6),u.visible=!0}return{mesh:u,place:v,clear:_,stats:()=>({count:r.drawRange.count/6,batches:Number(u.visible)})}}function ps(e,t,n,r){let i=e.trace(t,n+.003,r,0,-Math.max(32,n+24),0);return i?.ny===1?i.y:null}function ms(e,t,n,r,i){let a=Math.cos(i),o=Math.sin(i),s;for(let i=-1;i<4;i++){let c=i<0?0:i&1?.073:-.073,l=i<0?0:i&2?.15:-.15,u=e.trace(t+a*c+o*l,n+.065,r-o*c+a*l,0,-.123,0);if(!u||u.ny!==1||Math.abs(u.y-n)>.045)return null;if(i<0)s=u;else if(s.b!==u.b||Math.abs(s.y-u.y)>.003)return null}return s.y}function hs(e,t){if(t.y<.001)return{y:.025,scale:1};let n=ps(e,t.x,t.y+.01,t.z);if(n===null||n<-.01||n>t.y+.012||t.y-n>1.38)return null;if(n>.02)for(let[r,i]of[[-.22,0],[.22,0],[0,-.22],[0,.22]]){let a=ps(e,t.x+r,n+.02,t.z+i);if(a===null||Math.abs(a-n)>.005)return null}return{y:n+(n>.02?.002:.025),scale:(n>.02?.25:1)/(1+Math.max(0,t.y-n)*1.65)}}function gs(e,t,n){let r=11.7,i=e.trace(t.x,t.y,t.z,n.x*r,n.y*r,n.z*r,.009),a=i?r*i.t-.012:r,o=Math.min(1.51,a-.86);return o<.08?null:{length:o,start:.86+o*.5,end:a-o*.5}}function _s(e=36){let t=Array.from({length:e},()=>({life:0})),n=0,r=0;function i(){for(let e of t)e.life=0;n=r=0}function a(r,i,a,o){if(a===12||a===13)return;let s=[1,3,6,7].includes(a),c=a===4,l=a===10||a===11,u=t[n++%e];return Object.assign(u,{x:r.x,y:r.y,z:r.z,vx:i.x,vy:i.y,vz:i.z,radius:c?.0105:l?.0066:s?.0052:.0058,length:c?.059:l?.052:s?.021:.038,turn:o*6.283185307,tilt:o*1.87,omega:24+13*o,hull:c,life:11+o*3,asleep:!1,impacts:0,floor:null}),u}function o(e,n,i=!1){for(r+=Math.min(.25,e);r>=kt-1e-9;){r-=kt;for(let e of t){if(e.life<=0||(e.life-=kt,e.asleep))continue;let t=e.vx*kt,r=e.vz*kt,a=e.vy*kt-4.905*kt*kt,o=n.trace(e.x,e.y,e.z,t,a,r,e.radius);if(e.vy-=9.81*kt,e.tilt+=e.omega*kt,e.turn+=e.omega*kt*.37,!o){e.x+=t,e.y+=a,e.z+=r,e.y<-1&&(e.life=0);continue}if(o.y<-1){e.life=0;continue}let s=e.vx*o.nx+e.vy*o.ny+e.vz*o.nz,c=i&&o.ny===1,l=c?.41:.74,u=c?.11:e.hull?.27:.36;e.x=o.x+o.nx*3e-4,e.y=o.y+o.ny*3e-4,e.z=o.z+o.nz*3e-4;let d=s*(l+u);e.vx=l*e.vx-d*o.nx,e.vy=l*e.vy-d*o.ny,e.vz=l*e.vz-d*o.nz,e.omega*=c?.21:.56,s<-.5&&e.impacts++,o.ny===1&&e.vy<.22&&Math.hypot(e.vx,e.vz)<.41&&(e.asleep=!0,e.floor=o.y-e.radius,e.vx=e.vy=e.vz=e.omega=0,e.tilt=Math.PI/2)}}}return{tick:o,eject:a,reset:i,slots:t}}function vs(){let e=new Uint8ClampedArray(262144),t=8401,n=Float32Array.from({length:4096},()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296-.5),r=(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=r+64*i,o=e-r,s=t-i;return((1-o)*n[a]+o*n[a+1])*(1-s)+((1-o)*n[a+64]+o*n[a+65])*s};function i(t,n,r,i,a){e[t]=255*n,e[t+1]=255*r,e[t+2]=255*i,e[t+3]=255*a}for(let e=0;e<128;e++)for(let t=0;t<128;t++){let n=4*(t+256*e),a=(t+.5)/128,o=(e+.5)/128,s=a*2-1,c=o*2-1,l=Math.hypot(s,c),u=r(a*6,o*6)+r(a*12,o*12)*.6+r(a*24,o*24)*.33+r(a*53,o*53)*.19,d=Math.max(0,1-l);i(n,1,1,1,d**3);let f=.16+.44*Math.sin(3.14159*a),p=Math.abs(c+u*.23*Math.sqrt(a)),m=Math.max(0,1-p/f),h=Math.max(0,m*(1-a*.8)+u*(.18+.65*a));i(n+512,1,.17+.75*h,.022+.53*h**3,Math.min(1,h**1.48*1.88)*(1-a*a)*Math.min(1,a*22));let g=Math.max(0,.59+u+r(a*3+18,o*4+4)*.54),_=Math.max(0,1-l*l+.45*u)*Math.min(1,d*5);i(n+131072,1,1,1,_*g*.86),i(n+131584,1,1,1,Math.max(0,1-c*c)**4*Math.sin(a*Math.PI)**.6*(.38+.62*a))}let a=new _e(new Uint8Array(e.buffer),256,256);return a.magFilter=at,a.minFilter=Ne,a.generateMipmaps=!0,a.needsUpdate=!0,a}var ys=`
  attribute vec4 tint;
  varying vec4 paint;
  varying vec2 coords;
  varying vec3 sight;
  void main(){
    paint=tint;
    coords=uv;
    sight=(viewMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*vec4(sight,1.);
  }`,bs=`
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
  }`;function xs(e,t,n,r=!1){let i=new Pe;function a(e,t){let r=new st(new Float32Array(n*4*t),t);return i.setAttribute(e,r),r.setUsage(c),r}let o=a(`position`,3),s=a(`tint`,4),l=a(`uv`,2),u=[];for(let e=0;e<n*4;e+=4)u.push(e,e+1,e+2,e,e+2,e+3);i.setIndex(u);let d=new xe({uniforms:{sheet:{value:t},firstPerson:{value:r}},vertexShader:ys,fragmentShader:bs,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205});d.forceSinglePass=!0;let f=new W(i,d);f.name=`Discharge and debris`,f.frustumCulled=!1,f.renderOrder=2,e.add(f);let p=new U,m=new U,h=new U,g=new U,_=new U,v=new U,y=0,b=!0;function x(e){y=0,p.set(1,0,0).applyQuaternion(e.quaternion),m.set(0,1,0).applyQuaternion(e.quaternion),h.set(0,0,1).applyQuaternion(e.quaternion)}function S(e,t,r,i){if(y>=n||Math.abs(i)<.002)return;let a=t%2*.5+.25,c=t>=2?.75:.25;for(let t=0;t<4;t++){let n=y*4+t,u=t===0||t===3?-1:1,d=t<2?-1:1;o.setXYZ(n,e.x+u*g.x+d*_.x,e.y+u*g.y+d*_.y,e.z+u*g.z+d*_.z),l.setXY(n,a+u*.243,c+d*.243),s.setXYZW(n,r[0],r[1],r[2],i)}y++}function C(e,t,n,r,i,a){let o=Math.cos(r)*n*.5,s=Math.sin(r)*n*.5;g.copy(p).multiplyScalar(o).addScaledVector(m,s),_.copy(m).multiplyScalar(o).addScaledVector(p,-s),S(e,t,i,a)}function w(e,t,n,r,i,a){g.copy(t).multiplyScalar(.5),_.crossVectors(h,g),_.lengthSq()<1e-10||(_.setLength(.5*r),S(v.copy(e).add(g),n,i,a))}function T(){if(f.visible=b||y>0,i.setDrawRange(0,6*(y||Number(b))),b=!1,y)for(let e of[o,l,s])e.clearUpdateRanges(),e.addUpdateRange(0,y*4*e.itemSize),e.needsUpdate=!0}return{begin:x,puff:C,beam:w,end:T,count:()=>y}}var Ss={scar:`Base_076`,p9:`Barrel_920`,sp:`Base_77`,p43:`Barrel_052`};function Cs(e,t){let n=Ss[t]&&e.root.getObjectByName(Ss[t]);if(!n)return;e.root.updateMatrixWorld(!0);let r=n;for(;r.parent!==e.root;)r=r.parent;let i=new ae;i.matrix.copy(n.matrixWorld).invert().multiply(new yt().makeRotationFromQuaternion(r.quaternion)).multiply(e.muzzle.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale),n.add(i),e.muzzle=i}var ws=[[.31,.15,1],[.21,.1,.77],[.395,.17,1.11],[.16,.082,.74],[.37,.189,1.09],[.155,.068,.55],[.207,.105,.88],[.17,.084,.65],[.34,.159,1.05],[.255,.13,.9],[.47,.21,1.22],[.42,.19,1.16],[.38,.22,.86]];function Ts(e){let t=Math.min(1,Math.max(0,e-.005)/.04);return(1-t)**2*(1+t)}var Es=()=>new U,Ds=[3.7,1.74,.54],Os=[1.54,.37,.064],ks=[1.81,.48,.117],As=[3.92,1.52,.21],js=[.422,.465,.49],Ms=[.74,.49,.27],Ns=[[.4,.253,.132],[.24,.235,.21],[.48,.41,.32],[.72,.8,.89]],Ps=e=>{let t=Math.sin(e*128.38)*2385.85;return t-Math.floor(t)};function Fs(e,t,n,r=!1){let i=Math.tan(t.fov*Math.PI/360)/Math.tan(n.fov*Math.PI/360);return e.x*=i,e.y*=i,r?e.normalize().applyQuaternion(t.quaternion):e.applyMatrix4(t.matrixWorld)}function Is(e,t,n,r,i){let a=n.position;t?Fs(Za(e,t),n,r):e.set(.159,-.131,-.34).applyQuaternion(n.quaternion).add(a);let o=i.trace(a.x,a.y,a.z,e.x-a.x,e.y-a.y,e.z-a.z,.015);return o&&e.lerp(a,Math.min(1,1-o.t+.04)),e}function Ls(e){return Array.from({length:e},()=>({age:1,origin:Es(),forward:Es(),path:Es(),port:Es()}))}function Rs(e,t,n,r,i=vs()){let a=xs(e,i,288),o=xs(t,i,24,!0),s=Ls(40),c=Ls(32),l=Es(),u=Es(),d=Es(),f=Es(),p=Es(),m=Es(),h=Es(),g=Es(),_=0,v=0,y=0,b=0,x,S,C=()=>{for(let e of s)e.age=1,e.actor=e.socket=null;for(let e of c)e.age=1;_=v=0,n.intensity=r.intensity=0,x=S=void 0};function w(e,t,n){if(!ws[e.id])return;t&&$a(e.actor,e.id);let r=s[_++%s.length];r.actor=e.actor,r.local=t,r.socket=n,r.id=e.id,r.age=-1,r.seed=Ps(_+e.actor.id*117),r.vented=!1,r.path.copy(e.d),r.tracer=null}function T(e,t,n){let r=c[v++%c.length];r.age=-1,r.type=S=n,r.seed=Ps(v),r.origin.copy(t?.point||e),t?r.forward.copy(t.normal):r.forward.set(e.nx,e.ny,e.nz).normalize(),r.origin.addScaledVector(r.forward,.003)}function E(e,t,n,r,i){let[a,o]=ws[t.id],s=(.81+.33*t.seed)*(.55+.45*n)*(1-.51*i),c=o*s,h=t.seed*6.283+t.age*9,g=t.id===5||t.id===7,_=t.id===2||t.id===6||t.id===10||t.id===11;m.copy(l).addScaledVector(u,a*.092),e.puff(m,0,c*3.18,0,Os,.37*n),e.puff(m,0,c*.98,0,Ds,1.21*n),e.beam(l,p.copy(u).multiplyScalar(a*s),1,c*1.12,Ds,1.19*n);let v=g?2:r?5:3;for(let o=0;o<v;o++){let v=Ps(o+t.seed),y=_&&o<2,b=y?o*Math.PI+.18*(v-.5):h+o*2.4,x=a*s*(y?.085:.11+.67*Ps(o+2*t.seed)),S=c*(.36+.62*v)*(g?.45:y?1.48:1);p.copy(u).multiplyScalar(x).addScaledVector(f,S*Math.cos(b)).addScaledVector(d,S*Math.sin(b)),e.beam(l,p,1,c*(.23+.39*v),ks,n*(.98-.46*v)),r&&o<2&&!g&&i<.6&&t.id!==12&&(m.copy(l).addScaledVector(p,.78+t.age*24),e.beam(m,p.multiplyScalar(.22+.24*v),3,.0028,As,n*.71))}}function D(e,t,n,r,i,o,s){let c=n-Xa(e.id);if(c<0||c>=.141||e.id>=12||!t||t.id!==e.id)return;if(!e.vented){if(e.actor.hp<=0||e.actor.swapping||e.actor.kit[e.actor.slot].id!==e.id)return;Is(e.port,t,i,o,s),e.path.set(1,0,0).transformDirection(t.root.matrixWorld).applyQuaternion(i.quaternion),e.vented=!0}let l=1-Math.exp(-15*c);m.copy(e.port).addScaledVector(e.path,.037*l),m.y+=c*.31,a.puff(m,2,.038+.122*l,6.28*e.seed+c*2.2,js,-.16*(1-r)*(1-c/.141)**2)}function O(e,t,r,i,s,c){let _=e.local,v=Math.max(0,e.age),x=e.actor,S=_?s?.muzzle:e.socket,[C,w,T]=ws[e.id],O=S&&x.hp>0&&!x.swapping&&!x.reloading&&x.kit[x.slot].id===e.id;if(e.age<0&&!O){e.age=1;return}let k=_?x.ads:0,A=Ts(v)*T*(1-.74*k)*(t.reducedMotion?.55:1);if((A>0||e.age<0)&&O){S.updateWorldMatrix(!0,!1);let s=S.matrixWorld;if(l.setFromMatrixPosition(s),u.set(0,0,-1).transformDirection(s),f.set(1,0,0).transformDirection(s),d.set(0,1,0).transformDirection(s),e.age<0){e.origin.copy(l),e.forward.copy(u),_&&(Fs(e.origin,r,i),Fs(e.forward,r,i,!0));let n=tn(x);h.subVectors(e.origin,n);let a=t.yard.trace(n.x,n.y,n.z,h.x,h.y,h.z);if(a){if(!_){e.age=1;return}e.origin.copy(n).addScaledVector(h,Math.max(0,a.t-.08))}let o=r.position;h.subVectors(e.origin,o),e.light=_||!t.yard.trace(o.x,o.y,o.z,h.x,h.y,h.z),e.visibility=_?1:Math.exp(-((t.weather?.density||0)**2)*h.lengthSq()),!_&&x.shots%3==1&&e.id!==12&&(e.path.multiplyScalar(11.7).add(n).sub(e.origin).normalize(),e.tracer=gs(t.yard,e.origin,e.path)),e.age=0}if(A>0){E(_?o:a,e,A*(_?.88:e.visibility),c&&!t.reducedMotion,k),_&&(n.position.copy(l).addScaledVector(d,.054).addScaledVector(u,.041),n.intensity=.107*A);let i=A*(_?1.25:2.65),s=i/(1+e.origin.distanceToSquared(r.position)*.22);e.light&&s>y&&(y=s,b=i,g.copy(e.origin))}}let j=e.tracer;if(j){let t=v*123;t+j.length<=j.end+j.length*.5&&(m.copy(e.origin).addScaledVector(e.path,t),a.beam(m,p.copy(e.path).multiplyScalar(j.length*.46),3,.009,As,.69*e.visibility))}_&&c&&!t.reducedMotion&&k<1&&D(e,s,v,k,r,i,t.yard);let M=e.id===12?.55:.327;if(v>M)return;let ee=(1-v/M)**2*(1-.86*k)*Math.min(1,v*43+.23)*e.visibility,te=(e.id===12?.44:.159*T)*(t.weather?.id===`rain`?.72:1)*(t.reducedMotion?.58:1),N=1-Math.exp(-13*v);for(let t=0;t<(c?3:1);t++){let n=Ps(e.seed+t*71);m.copy(e.origin).addScaledVector(e.forward,C*(.058+.37*t+N*(.68+n))),m.y+=v*(.21+n*.46),m.x+=v*(n-.41)*.51,m.z+=v*(.43-n)*.36;let r=(w+v*.99)*(.88+.31*t+N);a.puff(m,2,r,n*6.28+v*(n-.5)*7,v<.026?Ms:js,-ee*te)}}function k(e,t){let n=e.age,r=e.forward,i=e.type===1,o=1-n/.284,s=1-Math.exp(-18*n);if(m.copy(e.origin).addScaledVector(r,.018+.14*s),m.y+=n*.29,a.puff(m,2,.12+n*1.42,e.seed*6.28+n*2,Ns[e.type],-o*o*(i?.32:.82)),i&&a.puff(m,0,.34,0,As,.94*Ts(n)),!(n>.163))for(let o=0;o<(t?6:3);o++){let t=Ps(e.seed+o),s=Ps(e.seed+o+43);p.set(t-.5,s-.5,Ps(o*35+e.seed)-.5),p.addScaledVector(r,.15+s*.36-p.dot(r)).multiplyScalar(i?7:3),m.copy(e.origin).addScaledVector(p,n),m.y=Math.max(.004,m.y-4.905*n*n),p.y-=9.81*n;let c=Math.max(0,1-n/(.083+.08*t));a.beam(m,p.multiplyScalar(i?.023:.005),3,i?.008:.013,i?As:Ns[e.type],c*(i?1.28:-1))}}function A(e,t,i,l,u,d){x!==void 0&&x!==t.recovery?.leg&&C(),x=t.recovery?.leg,y=n.intensity=0,a.begin(i),o.begin(l);for(let n of s)n.age>=.55||(n.age>=0&&(n.age+=e),O(n,t,i,l,u,d));for(let t of c)t.age>=.284||(t.age=t.age<0?0:t.age+e,t.age<.284&&k(t,d));y&&r.intensity<b&&(r.intensity=b,r.position.copy(g)),a.end(),o.end()}return{reset:C,shot:w,impact:T,frame:A,stats:()=>({world:a.count(),view:o.count(),lit:n.intensity,lastImpact:S,origin:s[(_+s.length-1)%s.length].origin.toArray()})}}var Z=1582384,zs=1532024,Q=594714,Bs=0xddd2ac,Vs=0xf2a241,Hs=8249845,Us=8228249,Ws=[-1,1];function Gs(e,t){let n=t*23.8;for(let i=0;i<4;i++){let a=-24+i*16;e.box(n,1.92,a,3.6,3.88,15.88,t>0?2642275:9650475,`steel`,.34),e.box(n,3.84,a,3.34,.47,15.77,Us,`iron`,.21),e.box(n-t*1.8,2.11,a,.055,1.76,15.36,Q,`glass`);for(let r of[.35,.51,1.04,3.18])e.box(n-t*1.805,r,a,.028,.069,15.64,r>1?Vs:Bs,`steel`);for(let t of[-1,1]){e.box(n,4.12,a+t*3.86,2.48,.34,4.76,Z,`steel`,.12);for(let r=-6;r<=6;r++)e.box(n,4.3,a+t*3.86+r*.28,2.17,.04,.13,Us)}for(let n=-3;n<=3;n++){let o=a+n*2.12;if(n===2||n===-2){e.box(t*21.94,1.63,o,.11,3.15,1.88,7504009,`iron`,.045),e.box(t*21.87,1.48,o,.04,2.96,.048,Z);for(let n of[-1,1])e.box(t*21.873,2.08,o+.47*n,.05,1.32,.62,Z,`plain`,.024),e.box(t*21.84,2.08,o+.47*n,.035,1.23,.55,2705743,`glass`),e.cyl(t*21.82,1.16,o+.36*n,.055,.086,0xfc9944,`light`,`x`),e.box(t*21.839,.25,o+.47*n,.05,.14,.73,0xcca753);e.box(t*21.87,3.39,o,.056,.19,1.6,Q),e.label(`NOT IN SERVICE`,t*21.837,3.39,o,1.37,.118,Vs,-t*r)}else{e.box(t*21.945,2.09,o,.09,1.36,1.92,Us,`iron`,.042),e.box(t*21.886,2.09,o,.05,1.275,1.82,(i*5+n+3)%3?2570562:9334866,`glass`),e.box(t*21.85,2.62,o,.03,.048,1.62,(i+n)%3?4092027:0xc58450,`light`),e.box(t*21.84,2.08,o,.04,1.26,.044,Q);for(let n of[-1,1])e.box(t*21.85,1.73,o+.48*n,.04,.51,.51,Z,`plain`,.017)}}e.label(`LIN 04`,t*21.96,.776,a,2.61,.36,Bs,-t*r)}}function Ks(e,t,n,r,i,a,o,s=Bs,c=0){let l=c?-1:1;e.box(t,n,r,i,a,.12,Z,`iron`,.035),e.box(t,n+a*.415,r+.067*l,i*.96,.038,.015,s,`light`),e.label(o,t,n-.027,r+.072*l,i*.83,a*.58,s,c)}function qs(e,t){let{x:n,w:r,h:i,d:a,z:o,kind:s}=t,c=i/2;if(e.plane(n,.018,o,r*2.35,a*2.84,Q,`shade`,0,!0),s===`bench`){for(let t=0;t<4;t++){let r=n-1.41+t*.94;e.box(r,.49,o,.87,.12,.73,8998969,`steel`,.055),e.box(r,.79,o-.36,.85,.45,.091,7488304,`steel`,.042,[-.12,0,0]),e.box(r,.775,o-.35,.775,.027,.15,Z),e.box(r+.423,.623,o,.039,.25,.59,Us,`iron`,.018)}e.box(n,.382,o,r,.13,.14,Z,`iron`);for(let t of Ws)e.box(n+t*1.22,.19,o,.086,.38,.68,Z,`iron`)}else if(s===`clock`){e.box(n,1.51,o,.49,3.02,.49,Z,`iron`,.056),e.box(n,.31,o,.72,.62,.72,Us,`iron`,.04),e.cyl(n,3.68,o,.88,.44,Q,`iron`,`z`,56);for(let t of Ws){e.cyl(n,3.68,o+t*.226,.782,.027,0xf7d7a1,`light`,`z`,60);for(let n=0;n<60;n++){let r=n*Math.PI/30;e.box(.7*Math.sin(r),3.68+.7*Math.cos(r),o+t*.251,n%5?.012:.045,n%5?.047:.111,.015,Q,`plain`,0,[0,0,-r])}for(let[n,r]of[[17/60,.65],[17/720,.42]]){let i=n*2*Math.PI*t;e.rod([0,3.68,o+t*.28],[Math.sin(i)*r,3.68+Math.cos(i)*r,o+t*.28],.031,Q)}e.cyl(n,3.68,o+t*.3,.06,.025,0xb94c22,`plain`,`z`),Ks(e,n,2.48,o+t*.28,1.62,.48,`00:17`,Vs,t===1?0:Math.PI)}Ks(e,0,1.48,o+.253,.68,.83,`04`,Hs)}else if(s===`advert`||s===`info`){e.box(n,c,o,r,i,a,Z,`iron`,.078);for(let t of Ws){let l=o+t*(a*.5+.018),u=t>0?0:Math.PI;e.box(n,c,l,r-.18,i-.35,.034,1127239),e.label(s===`advert`?`PLATFORM`:`ARRIVALS`,n,2.16,l+.023*t,r*.75,.214,Bs,u),e.label(s===`advert`?`04`:`00:17`,n,1.49,l+.023*t,r*.66,.81,Hs,u),e.label(s===`advert`?`MONT VALE`:`LAST TRAIN`,n,.79,l+.023*t,r*.73,.22,Bs,u);for(let i of[.48,1.96,2.36])e.box(n,i,l+.021*t,r-.28,.019,.022,Hs,`light`);e.plane(n,1.76,l+.05*t,3.9,3.8,1661817,`aura`,u)}}else if(s===`gate`)e.box(n,c,o,r,i,a,7767433,`steel`,.09),e.box(n,1,o,r+.012,.18,a+.03,Z,`glass`,.055),e.box(n,1.09,o+.43,.24,.058,.35,Q,`glass`,.022),e.box(n,1.122,o+.43,.164,.012,.18,Hs,`light`),e.box(n,.9,o+.839,.15,.056,.015,6356932,`light`);else if(s===`lockers`){let t=n>0?8:6;e.box(n,c,o,r,i,a,Z,`steel`,.056);for(let i=0;i<t;i++)for(let a=0;a<3;a++){let s=n-r/2+(i+.5)*r/t,c=.455+.73*a;if(!(n>0&&i===4&&a===1)){e.box(s,c,o+.676,r/t-.035,.699,.052,6518145,`steel`,.015),e.box(s+.235,c,o+.721,.123,.213,.046,Q),e.cyl(s+.235,c,o+.758,.036,.042,Us,`light`,`z`,12);for(let t=0;t<3;t++)e.box(s,c+.196+.036*t,o+.709,.322,.012,.018,Q)}}Ks(e,n,2.692,o+.32,3.16,.606,`LOCKERS`,Vs);for(let t of Ws)e.box(n+t,2.48,o+.264,.044,.29,.04,Z)}else if(s===`punch`){e.box(n,.401,o,1.02,.802,.754,Z,`steel`,.05),e.box(n,1.067,o,r,.62,a,0xa45724,`steel`,.072),e.box(n,1.095,o+.446,1.018,.373,.039,Z,`iron`,.019),e.box(n,1.104,o+.473,.783,.139,.03,Q),e.box(n,1.058,o+.478,.55,.022,.049,Z),e.box(n,1.224,o+.48,.66,.018,.019,Vs,`light`),Ks(e,n,.536,o+.39,.86,.31,`TICKETS`,Vs);for(let t of Ws)e.cyl(t*.543,.882,o+.451,.041,.044,Us,`iron`,`z`,8)}else if(s===`column`){e.box(n,c,o,r,i,a,4340791,`steel`),e.box(n,.507,o,.68,1.014,.68,Us,`iron`,.05);for(let t of[1.1,1.29,3.11,4.66])e.box(n,t,o,.592,.123,.592,Vs,`steel`);for(let t of Ws)e.box(n+.25*t,c,o,.073,i,.74,Z,`iron`),e.rod([n,3.71,o],[n+t*2.02,5.39,o],.098,Z,`iron`),e.box(n,4.27,o+.392*t,.313,.47,.09,0xffc574,`light`),e.plane(n,4.27,o+.49*t,4.64,4.64,0xa64a10,`aura`,t>0?0:Math.PI),e.label(`04`,n,2.54,o+t*.281,.344,.463,Bs,t>0?0:Math.PI)}else if(s===`door`){e.box(n,c,o,r,i,a,Z,`iron`);for(let t of Ws)e.box(n+.736*t,1.44,o+.21,1.437,2.88,.09,zs,`steel`),e.box(n+.736*t,1.92,o+.28,1.12,1.044,.091,1259331,`glass`),e.box(n+.736*t,1.1,o+.32,1.15,.11,.12,Us,`iron`);Ks(e,n,3.35,o+.28,2.23,.631,`EXIT`,8387523),e.box(n,2.982,o+.33,2.96,.084,.15,4784058,`light`),e.plane(n,3,o+.46,6,3,955480,`aura`)}else if(s===`bin`)e.cyl(n,c,o,.363,i,3625828,`steel`,`y`,20),e.cyl(n,i,o,.365,.103,Q,`iron`,`y`,20),e.cyl(n,i-.16,o,.366,.075,Vs,`steel`,`y`,20);else if(s===`kiosk`){e.box(n,c,o,r,i,a,Z,`steel`,.114),e.box(n,1.788,o,r+.066,1.468,a+.068,3162956,`glass`,.03);for(let t of Ws)for(let r=-2;r<3;r++)e.box(n+1.976*t,1.8,o+1.47*r,.12,1.554,.071,Us);e.box(n,2.814,o,r+.133,.047,a+.11,Vs,`light`),Ks(e,n,2.736,o+a/2+.087,3.47,.7,`TICKETS`,Bs),Ks(e,n,2.736,o-a/2-.087,3.47,.7,`TICKETS`,Bs,Math.PI)}else if(s===`facade`){let t=Math.sign(o);e.box(0,c,o,r,i,a,4543587,`wall`);for(let n=-8;n<9;n++){e.box(n*2.47,3.6,o-t*1.12,2.324,6.84,.16,1516337,`glass`);for(let r=0;r<8;r++)e.box(n*2.47,.654+r*.816,o-t*1.224,2.37,.073,.066,Us);e.box(n*2.47,6.6,o-t*1.32,1.745,.146,.154,(n+t)%3?0xa18153:4351618,`light`)}Ks(e,0,5.01,o-t*1.45,11.758,1.39,`NORTH STATION`,Bs,t>0?Math.PI:0)}}function Js(e,t,n){e.environment=t.sky,e.fog=new pe(3691888,.021);let r=new we(9682403,7824470,1.39),a=new Ke(8957662,1.62);a.position.set(-25,43,-4),a.castShadow=!0,Object.assign(a.shadow.camera,{left:-40,right:40,bottom:-40,top:40,near:.1,far:120}),a.shadow.mapSize.set(2048,2048),a.shadow.bias=-3e-4,a.shadow.normalBias=.025,a.shadow.autoUpdate=!1,a.shadow.needsUpdate=!0,e.add(r,a);let s=new o(t);s.box(0,-.19,0,58,.38,69,8491419,`road`);for(let e=-11;e<=11;e++)s.box(e*2,.003,0,.019,.005,64,Z,`steel`);for(let e=-16;e<=16;e++)s.box(0,.003,e*2,44,.006,.018,Z,`steel`);for(let e of Ws){Gs(s,e);for(let t=-15;t<=15;t++){s.box(e*20.55,.011,t*2,.257,.012,1.99,0xd8aa51,`stripe`);for(let n=-4;n<=4;n++)s.box(e*20.55,.023,t*2+n*.211,.211,.015,.047,9594147,`steel`);s.box(e*20.98,.01,t*2,.097,.015,1.24,Bs,`stripe`),s.box(e*6.35,.009,t*2,.16,.014,1.965,Z,`iron`);for(let n=-5;n<=5;n++)s.box(e*6.35,.018,t*2+n*.172,.144,.01,.033,Us);t%3==0&&s.plane(e*2,.012,t*2,.407,.235,0xb8ad8a,`plain`,.874*t,!0)}s.box(e*sn.x,sn.y,0,sn.w,sn.h,sn.d,4477008,`steel`);for(let t of[3.46,6.65,10.88,13.44,14.64,18.4,21.44])s.box(e*t,5.48,0,.138,.417,64,Z,`iron`);for(let t=-5;t<=5;t++){s.box(e*12.45,5.441,t*6,18.1,.32,.211,Z,`steel`),s.box(e*16.79,5.16,t*6,5.62,.162,.54,Q,`iron`),s.box(e*16.79,5.047,t*6,5.38,.083,.44,t%3?9684445:0xf0af71,`light`),s.box(e*8.84,5.16,t*6,5.6,.162,.544,Q,`iron`),s.box(e*8.84,5.047,t*6,5.38,.083,.44,t%3?0xb9e5ee:0xffca77,`light`);for(let n of Ws)s.rod([e*8.4,5.23,t*6],[e*(8.4+n*4.7),5.69,t*6],.041,Us),s.box(e*3.44,5.24,t*6,.14,.061,5.8,0xffb661,`light`)}for(let t of[-18,15.8]){for(let n of[-1,1])s.rod([e*5.7+n,3.72,t],[e*5.7+n,5.74,t],.037,Us);Ks(s,e*5.7,3.87,t,3.526,.875,`PLATFORM`,Bs),Ks(s,e*5.7,3.87,t-.16,3.526,.875,`04`,Hs,Math.PI)}for(let t=-5;t<6;t++){let n=12+5*Math.sin(t*4.91+e)+.6*Math.abs(t);s.box(e*37,n/2,t*9,12,n,8.89,2701379,`wall`);for(let r=0;r<4;r++)for(let i=1;i<4;i++)s.box(e*30.814,n-i*2.5,t*9+r*2.018-3.028,.31,1.29,1.44,(t+2*r+i)%4?2701377:0xd79867,`light`)}}for(let e of n.blocks)e.kind!==`train`&&!pn(s,e,5)&&qs(s,e);s.build(e);for(let[t,n,r,i,a]of[[-.4,3.2,18.9,0xffa049,16],[0,3.53,10.5,0xffdeb6,43],[2,4.1,-.6,0xffa148,21],[-5.2,4,-14,6345471,17],[4.6,3.8,-21.74,0xff9937,20],[-8.2,3.8,-27.8,5240017,12]]){let o=new xt(i,a,9,1.87);o.position.set(t,n,r),e.add(o)}s.box(0,0,0,.48,.009,.204,Bs),s.box(0,.006,.04,.48,.006,.026,0xb45125),s.label(`17 / 04`,0,.007,-.017,.31,.047,Z,0,!0);let c=s.build(e,!1);s.box(4.975,1.185,-23.31,.731,.708,.05,Q,`rubber`),s.box(4.975,1.04,-23.25,.624,.031,.147,Us,`iron`),s.build(e,!1),s.box(.35,0,0,.717,.697,.05,0xc9602e,`steel`,.012),s.label(`17`,.299,0,.029,.352,.277,0xf4deb2),s.box(.61,0,.029,.102,.213,.041,Q),s.cyl(.61,0,.064,.036,.042,Vs,`light`,`z`,12);for(let e=0;e<3;e++)s.box(.35,.195+e*.039,.026,.313,.013,.008,Q);let l=s.build(e,!1);l.position.set(4.621,1.185,-23.181),s.box(0,0,0,.256,.172,.037,2566433,`iron`,.009),s.box(0,.008,.02,.231,.119,.013,Bs,`plain`,.005),s.box(0,.042,.028,.226,.039,.004,0xb64827),s.label(`04`,-.084,.044,.033,.037,.033,Bs);for(let e of Ws)s.cyl(.055*e,-.013,.032,.031,.014,Q,`plain`,`z`,22),s.cyl(.055*e,-.013,.043,.016,.012,Us,`iron`,`z`,10),s.cyl(.055*e,-.013,.051,.009,.006,Q,`plain`,`z`,7);let u=s.build(e,!1),d=i(e,new B(2,1),new _t({transparent:!0,map:t.glow,depthWrite:!1,blending:2,color:0xfd8534}),0,1.27,18.622);return{sky:r,sun:a,update(e,t){let n=e.reducedMotion?e.stage===3&&e.story.hold>.13?.63:0:e.story.hold;c.visible=e.stage===0,c.position.set(0,1.085,18.566+.22*n);let r=e.stage>=4?1:e.stage===3?Math.min(1,n*2):0;l.rotation.y=-r*1.74,u.visible=e.stage===3&&r>.21,u.position.set(4.975,1.15,-23.244+Math.max(0,n-.5)*.52),d.visible=e.stage===0||e.stage>=3,e.stage===3?d.position.set(4.98,1.2,-23.18):e.stage===4?d.position.set(-8.2,2.98,-29.45):d.position.set(0,1.22,18.63),d.material.opacity=e.reducedMotion?.6:.52+.23*Math.sin(t*2.4)}}}function Ys(t,n){let r=0xc28764,i=3678491,a=e(n,0,.133,0),o=e(a);t.put(new Ee(1,28,24).scale(.115,.153,.133),0,.128,-.028,r,`rubber`),t.ball(0,.119,-.149,.014,.046,.02,r,`rubber`);for(let e of Ws)t.ball(e*.059,.113,-.122,.042,.048,.027,r,`rubber`),t.ball(e*.112,.132,-.02,.021,.038,.024,0xb47d5d),t.ball(e*.097,.134,-.078,.017,.064,.031,2628380,`fabric`),t.ball(e*.048,.159,-.15,.035,.0048,.006,i,`plain`,[0,-e*.24,e*.028]),t.ball(e*.078,.158,-.135,.014,.004,.005,i,`plain`,[0,-e*.5,-e*.29]),t.ball(e*.044,.137,-.15,.031,.014,.006,0xb67755,`plain`,[0,-e*.23,e*.06]),t.ball(e*.044,.12,-.151,.029,.005,.004,r,`plain`,[0,-e*.23,e*.15]);let s=new Ee(1,36,24),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getY(e),r=c.getZ(e),i=Math.max(0,-r)**3*Math.exp(-15*t*t),a=.0046*Math.sin(25*n-1.8*Math.abs(t))*Math.max(0,-r);c.setXYZ(e,t*.129,.048+n*.075+i*.054,-.045+r*.151-.015*i+a)}s.computeVertexNormals(),t.put(s,0,0,0,2307136,`fabric`);for(let e of Ws)t.rod([.107*e,.074,-.113],[.116*e,.133,-.038],.0034,Z,`fabric`),t.rod([.12*e,.026,-.073],[.116*e,.103,-.024],.0045,Z,`fabric`);t.cyl(0,.001,-.018,.157,.099,8862753,`fabric`,`y`,24,.168),t.build(n,!1);for(let e of Ws){let n=e*.043;t.ball(n,0,-.154,.025,.009,.006,0xe7d6c7,`plain`,[0,-e*.26,e*.069]),t.ball(n,.008,-.157,.025,.0027,.0035,i,`plain`,[0,-e*.245,e*.051]),t.rod([n+e*.013,.007,-.156],[n+e*.031,.01,-.145],.0023,i)}t.build(a,!1);for(let e of Ws){let n=e*.0445;t.ball(n,.001,-.159,.0097,.0095,.0032,5781290,`rubber`),t.ball(n,.002,-.162,.0053,.006,.0021,1183503,`rubber`),t.ball(n-.003,.005,-.164,.0017,.0015,.001,Bs,`light`)}return t.build(o,!1),{eyes:a,irises:o}}function Xs(t,a,s,c=null){let l=new k,u=e(l),d=e(u,0,1.49,-.018),f=new o(t),p=c?3764329:a===1?4544359:6510407,m=a===1?5649956:2367518,h=c?.319:.446,g=new me(.208,.227,h,24,6),_=g.attributes.position;for(let e=0;e<_.count;e++){let t=_.getX(e),n=_.getY(e),r=_.getZ(e);_.setXYZ(e,t,n+.004*Math.cos(37*t),r*.828+.005*Math.sin(t*71+2*n))}g.computeVertexNormals(),f.put(g,0,1.096-h*.5,0,p,`fabric`);for(let e of[.02,.041])f.put(new me(.227,.228,.011,24).scale(1,1,.83),0,1.096-h+e,0,e===.02?Z:p,`fabric`);f.box(0,1.21,0,.452,.596,.324,p,`fabric`,.111),f.box(0,1.108,-.17,.034,.67,.035,Z,`fabric`,.008);for(let e=0;e<24;e++)f.box(0,.801+e*.024,-.19,.012,.009,.005,Us,`iron`);for(let e=0;e<5;e++)f.cyl(0,.85+.115*e,-.19,.014,.021,Us,`plain`,`z`,9);for(let e of Ws)f.rod([e*.171,1.469,-.102],[e*.044,1.217,-.171],.043,Z,`fabric`),f.box(e*.146,.97,-.155,.114,.032,.037,Q,`plain`,.008,[0,0,.43*e]),f.ball(e*.22,1.381,0,.1,.118,.121,p,`fabric`),f.rod([e*.213,1.399,0],[e*.285,1.1,-.064],.082,p,`fabric`,13,.095);let v=c?e(u,.284,1.1,-.064):null,y=c?null:e(u,.245,.775,-.094);if(c){f.rod([-.281,1.1,-.064],[-.158,1.314,-.232],.068,p,`fabric`,16,.081),f.box(-.164,1.333,-.233,.084,.162,.063,Z,`rubber`,.016,[0,0,.17]),f.rod([-.192,1.394,-.217],[-.216,1.552,-.209],.006,Q),f.ball(-.145,1.302,-.265,.063,.072,.038,Z,`fabric`);for(let e=0;e<4;e++)f.box(-.14,1.264+.024*e,-.29,.101,.023,.03,1648174,`rubber`,.01,[0,0,-.05]);f.box(-.154,1.386,-.268,.042,.009,.006,Hs,`light`),f.rod([-.207,1.276,-.267],[-.194,1.348,-.262],.017,Z,`fabric`),f.cyl(-.145,1.419,-.228,.012,.023,Q,`rubber`);for(let e=0;e<5;e++)f.box(-.153,1.357+e*.004,-.266,.042,.002,.006,Us,`iron`);for(let e=0;e<3;e++)f.cyl(-.267,1.13+e*.009,-.083,.084,.004,1653568,`fabric`,`y`,16);f.box(-.22,1.211,-.161,.114,.055,.116,2306363,`fabric`,.016,[.18,.07,-.34]),f.build(u,!1),f.rod([0,0,0],[-.026,-.296,-.061],.068,p,`fabric`,16,.079),f.ball(0,.006,.001,.082,.083,.087,p,`fabric`),f.rod([-.022,-.253,-.053],[-.026,-.293,-.061],.068,Z,`fabric`,16),f.ball(-.029,-.336,-.068,.052,.086,.059,Z,`fabric`);for(let e=0;e<4;e++)f.rod([-.03,-.354,-.101+e*.022],[-.04,-.428,-.103+e*.023],.014,Q);f.build(v,!1)}else{f.rod([-.282,1.1,-.064],[.043,1.223,-.293],.067,p,`fabric`,14,.08),f.ball(.077,1.239,-.305,.078,.058,.051,Q),f.rod([.286,1.1,-.064],[.246,.813,-.145],.066,p,`fabric`,12,.084),f.ball(.24,.796,-.146,.066,.077,.068,Q),f.rod([-.057,1.188,-.225],[-.012,1.201,-.262],.074,m),f.cyl(-.03,1.22,-.308,.045,.029,0xc39c63,`iron`,`z`,22),f.cyl(-.03,1.22,-.324,.036,.008,0xefe1c2,`light`,`z`,24);for(let e=0;e<12;e++){let t=e*Math.PI/6;f.cyl(-.03-.031*Math.sin(t),1.22+.031*Math.cos(t),-.329,.0018,.003,Q,`plain`,`z`,6)}for(let e of[60,720]){let t=(s?8:17)*2*Math.PI/e,n=e===60?.029:.02;f.rod([-.03,1.22,-.332],[-.03-n*Math.sin(t),1.22+n*Math.cos(t),-.332],.0023,Q)}}for(let e of Ws){f.rod([e*.113,1.369,-.164],[e*.035,1.248,-.179],.007,Us);for(let t=0;t<4;t++)f.box(e*(.11+.016*t),.996-.007*t,-.173,.011,.005,.005,Us);f.cyl(.14*e,1.376,-.166,.009,.014,0xb6996a,`iron`,`z`,10)}if(!c){f.build(u,!1),f.box(.266,.509,-.086,.144,.373,.52,m,`fabric`,.032);for(let e of Ws)f.box(.266,.687,-.085+.111*e,.053,.164,.031,Q),f.box(.266,.514,-.085+.157*e,.153,.384,.031,Z);f.box(.266,.76,-.086,.045,.03,.239,Q);for(let e of Ws)f.box(.269,.677,-.086+e*.167,.151,.041,.059,9852468,`iron`,.005),f.box(.265,.327,-.086+e*.231,.157,.062,.058,Q,`rubber`,.012),f.box(.339,.56,-.086+e*.17,.007,.105,.04,0xa78148,`iron`,.003);f.box(.266,.627,-.352,.11,.068,.027,Bs,`fabric`,.008),f.label(`17`,.266,.625,-.369,.052,.044,Q,Math.PI),f.build(y,!1).position.copy(y.position).multiplyScalar(-1)}if(c){f.ball(0,1.442,.062,.247,.132,.19,1849409,`fabric`);for(let e of Ws){f.rod([e*.194,1.44,-.12],[e*.135,1.358,-.207],.018,Bs,`fabric`),f.rod([e*.2,1.4,-.099],[e*.102,1.293,-.186],.008,Vs);for(let t=0;t<4;t++)f.box(e*.111,.964+t*.067,-.156,.182,.058,.048,3234132,`fabric`,.021);let t=t=>[e*(.213+.072*t),1.399-.299*t,-.064*t];for(let[e,n,r,i]of[[.27,.097,.014,Z],[.38,.094,.15,Vs],[.48,.093,.018,Bs],[.67,.09,.023,2967881]])f.rod(t(e),t(e+r),n,i,`fabric`,24,n+.001)}f.rod([.041,1.471,-.137],[.041,1.417,-.19],.009,3555660,`fabric`),f.box(.041,1.416,-.197,.035,.036,.019,Us,`iron`,.004),f.box(.049,1.37,-.18,.157,.121,.015,0xaa3c26,`rubber`,.006),f.box(.041,1.366,-.188,.149,.118,.039,Bs,`rubber`,.006);for(let e=0;e<15;e++)f.box(.001+e*.006,1.317,-.209,e%3==2?.004:.0018,.009,.001,Z,`rubber`);f.label(c,.041,1.362,-.209,.095,.068,Q,Math.PI),f.box(.041,1.406,-.211,.131,.013,.006,0xc64528),f.box(0,1.216,.153,.366,.437,.221,2505797,`fabric`,.038),f.box(0,1.21,.255,.299,.304,.076,1978426,`fabric`,.03),f.label(`NING`,0,1.299,.298,.204,.06,Bs),f.box(0,1.17,.301,.32,.064,.043,Vs,`fabric`,.01);for(let e of Ws){f.box(.104*e,1.12,.333,.036,.135,.028,Z),f.box(.104*e,1.113,.352,.048,.032,.017,Us,`iron`,.004),f.box(.104*e,1.113,.362,.032,.019,.007,Q,`rubber`),f.box(.18*e,1.179,.213,.062,.237,.119,1649723,`fabric`,.02),f.rod([.138*e,1.316,.289],[.126*e,1.204,.329],.005,Q);for(let t=0;t<5;t++)f.box(.104*e,1.31+t*.015,.283,.068,.004,.006,4149331,`fabric`)}}f.build(u,!1);let b=c?Ys(f,d):null;if(!c){f.ball(0,.127,-.028,.128,.17,.137,9525305),f.ball(0,.042,-.054,.137,.099,.157,Z,`fabric`),f.cyl(0,.007,-.016,.165,.124,a===1?7877928:2505545,`fabric`,`y`,20),f.ball(0,.117,-.161,.022,.034,.025,9854022);for(let e=0;e<4;e++)f.rod([-.103,.062+e*.011,-.161],[.096,.066+e*.011,-.174],.012,2503748,`fabric`,12);for(let e of Ws)f.ball(.056*e,.149,-.152,.062,.042,.02,Q),f.ball(.056*e,.151,-.162,.052,.031,.023,3558232,`glass`),f.rod([e*.122,.153,-.132],[e*.128,.144,-.004],.009,Q),f.ball(.124*e,.129,-.01,.019,.037,.029,8606525);f.box(0,.16,-.184,.029,.008,.009,Q)}if(c){d.scale.set(.82,.873,.87);let e=0xab5426;for(let e of Ws)f.ball(.115*e,.102,.032,.045,.131,.083,2233878,`fabric`),f.box(.142*e,.101,-.017,.021,.096,.034,Z,`plain`,.008);f.ball(0,.237,-.021,.154,.142,.164,e,`fabric`),f.cyl(0,.219,-.021,.16,.077,e,`fabric`,`y`,36);for(let e=0;e<54;e++){let t=2*Math.PI*e/54;f.cyl(.159*Math.sin(t),.217,-.021+.159*Math.cos(t),.006,.076,8929053,`plain`,`y`,6)}f.box(.025,.221,-.18,.055,.048,.015,2502444,`plain`,.003),f.label(`03`,.025,.221,-.19,.042,.03,Bs,Math.PI),f.ball(0,.124,.101,.119,.149,.088,2693401,`fabric`),f.ball(0,.119,.165,.065,.074,.065,2430999,`fabric`)}else f.ball(0,.239,-.009,.146,.116,.164,p,`fabric`),f.cyl(0,.236,-.018,.153,.078,Z,`fabric`,`y`,24,.147),f.ball(0,.203,-.127,.152,.018,.134,p,`fabric`,[-.139,0,0]);f.build(d,!1);let x=n(0,-1,0),S=n(),C=[];for(let t of Ws){let n=e(l),r=e(l),i=e(l);f.rod([0,0,0],[0,-$t,0],.084,Z,`fabric`,14,.094),f.rod([.089*t,-.111,0],[.082*t,-.387,.013],.004,2504516,`fabric`),f.box(t*.077,-.238,0,.036,.148,.111,2372673,`fabric`,.014),f.box(t*.084,-.186,-.004,.035,.049,.118,1649204,`fabric`,.009),f.cyl(t*.102,-.191,-.006,.01,.007,Us,`iron`,`x`,8),f.build(n,!1),f.rod([0,.047,0],[0,-an,0],.07,Z,`fabric`,14,.088),f.ball(0,0,0,.084,.093,.086,Z);for(let e=0;e<3;e++)f.cyl(0,-.05-.029*e,0,.086-e*.001,.022,2175290,`fabric`,[.04*e,0,t*.052]);f.box(0,-.026,-.074,.12,.132,.044,1780534,`fabric`,.019),f.cyl(0,-.344,0,.084,.133,Q,`rubber`,`y`,14,.083);for(let e=0;e<4;e++)f.box(0,-.328-e*.025,-.078,.082,.008,.012,6710875,`fabric`,.003,[0,0,e%2?.12:-.12]);f.build(r,!1),f.box(0,-.014,-.044,.146,.157,.287,Q,`plain`,.051),f.box(0,-.077,-.044,.15,.031,.292,725014,`plain`,.012),f.box(0,-.027,-.151,.15,.068,.094,1516587,`rubber`,.025);for(let e=0;e<7;e++)f.box(0,-.082,-.166+.039*e,.152,.02,.019,1187107,`rubber`,.002);f.build(i,!1),C.push({hip:n,knee:r,foot:i,s:t})}let w=i(l,new B(1.64,1.32),t.shade,0,.033,0);return w.rotation.x=-r,{root:l,dispose(){l.traverse(e=>e.geometry?.dispose())},update(e,t){l.position.set(e.x,e.y,e.z),l.rotation.y=e.yaw;let n=e.walking,r=Math.sin(e.stride)*n,i=.004*Math.sin(t*2+a)-.046*n-.029*n*Math.cos(e.stride*2);if(u.position.set(r*.039,i,0),u.rotation.y=-e.twist*.41-r*.16,u.rotation.z=r*.027,d.rotation.y=-.09+.19*Math.sin(t*1.21+a)+e.twist*.86,d.rotation.x=-.21+.06*Math.sin(t*.73+a)+.14*n,y&&(y.rotation.x=r*.207+.07*n,y.rotation.z=n*.052),b){let{eyes:i,irises:o}=b;o.position.x=.0021*Math.tanh(4*Math.sin(t*1.21+a+.24))-.001*e.twist;let s=(t+.21)%3.87;i.scale.y=Math.min(1,.065+Math.abs(s-.077)*13.55),d.rotation.x*=.32,d.rotation.y*=.74,d.rotation.x+=.012*Math.sin(t*2.61+1),u.rotation.x=-.047*n,v.rotation.x=.11-r*.42+.029*Math.sin(t*1.73)}let o=Math.cos(e.yaw),s=Math.sin(e.yaw);for(let[t,{hip:n,knee:a,foot:c,s:l}]of C.entries()){let u=e.feet[t],d=u.x-e.x,f=u.z-e.z;c.position.set(o*d-s*f,u.y,s*d+o*f),c.rotation.set(u.roll,u.yaw-e.yaw,0,`YXZ`),n.position.set(l*.108+r*.039,.952+i,0),S.subVectors(c.position,n.position);let p=Bt(S.x,S.y,S.z,l);a.position.copy(n.position).add(S.set(p.x,p.y,p.z)),n.quaternion.setFromUnitVectors(x,S.normalize()),S.subVectors(c.position,a.position),a.scale.y=S.length()/an,a.quaternion.setFromUnitVectors(x,S.normalize())}}}}function Zs(t,n){let r=e(t),i=e(r),a=1845294,s=8885915,c=0xffad36,l=923417,u=new o(n),d=3754322;u.box(0,0,0,.48,.21,.68,a,`gun`,.055),u.box(0,.093,0,.45,.088,.64,s,`gun`,.031),u.box(0,.144,0,.27,.045,.45,l,`rubber`,.016);for(let e=-3;e<=3;e++)u.box(0,.167,e*.053,.22,.007,.026,d,`iron`);u.box(0,-.126,0,.393,.094,.54,l,`rubber`,.022),u.box(0,-.196,0,.36,.107,.474,c,`gun`,.019),u.box(0,-.254,0,.37,.022,.47,a,`iron`,.006);let f=[];for(let t of[-1,1]){u.box(.232*t,.011,0,.04,.14,.42,c,`gun`,.014),u.box(.139*t,-.198,0,.039,.129,.497,l,`rubber`,.009),u.cyl(0,-.013,.345*t,.091,.059,l,`iron`,`z`,18),u.cyl(0,-.013,.379*t,.064,.018,2440785,`glass`,`z`,18),u.cyl(.019,-.002,.39*t,.018,.008,7795199,`light`,`z`,10),u.box(0,.084,.318*t,.25,.021,.039,0xffe5ac,`light`),u.cyl(.258*t,-.309,0,.017,.59,l,`rubber`,`z`);for(let r of[-1,1]){let p=.483*t,m=.384*r;u.rod([t*.18,0,r*.129],[p,.07,m],.043,d,`iron`,10),u.rod([t*.2,-.041,r*.271],[p,.072,m],.022,l,`iron`,8),u.rod([t*.175,-.052,r*.16],[.258*t,-.308,r*.184],.016,s,`iron`),u.box(.26*t,-.301,.184*r,.048,.039,.056,a,`rubber`,.006),u.cyl(p,.081,m,.083,.13,l,`rubber`),u.cyl(p,.12,m,.085,.027,c,`iron`),u.cyl(p,.173,m,.035,.069,s,`iron`),u.cyl(p,.202,m,.028,.028,l,`iron`);for(let e=0;e<24;e++){let t=e*Math.PI/12;u.box(p+.274*Math.sin(t),.127,m+.274*Math.cos(t),.075,.049,.017,e%12<2?c:d,`iron`,0,[0,t,0]),e%6==0&&u.rod([p,.054,m],[p+.27*Math.sin(t),.114,m+.27*Math.cos(t)],.009,a,`iron`,6)}let h=r<0?8972031:0xff593b;u.cyl(p+t*.274,.123,m,.023,.027,h,`light`,`x`,8);let g=e(i,p,.165,m),_=new o(n);for(let e=0;e<3;e++){let t=e*Math.PI*2/3;_.box(.143*Math.sin(t),0,.143*Math.cos(t),.04,.009,.208,1778471,`iron`,0,[0,t,0])}_.build(g,!1),f.push({spin:g,sign:t*r})}}u.build(i,!1);let p=[6417916,0xff7d42,0xffc357],m=p.map(e=>{for(let t of[-1,1])u.box(0,-.192,.247*t,.192,.038,.012,e,`light`),u.plane(0,-.18,.265*t,.45,.225,e,`aura`,t===1?0:Math.PI);return u.box(0,-.27,0,.203,.009,.136,e,`light`),u.build(i,!1)});for(let e=0;e<56;e++){let t=e*Math.PI/28;u.box(Math.sin(t)*Ct,.047,Math.cos(t)*Ct,e%7?.276:.41,.007,e%7?.043:.11,0xffffff,`light`,0,[0,t,0])}let h=u.build(r,!1),g=h.children[0];g.material=n.light.clone();let _=[0,1].map(e=>{for(let t=-5;t<=5;t++)u.box(t*.58,.052,0,.394,.012,.102,p[e],`light`),u.box(t*.58,.031,0,.56,.021,.235,a,`rubber`);for(let t of[-1,1])u.box(t*3.21,.45,0,.139,.9,.14,l,`iron`),u.box(t*3.21,.71,0,.146,.26,.15,p[e],`light`);return u.build(r,!1)});u.plane(0,0,0,1.91,1.81,0xffffff,`shade`,0,!0);let v=u.build(r,!1),y;return{reset(){r.visible=!1,y=void 0},update(e){r.visible=!0;let t=e.escort,n=e.elapsed,a=Ft(t),o=a<0?2:a;y===void 0&&_.forEach((t,n)=>t.position.z=Pt(e,n)),g.material.color.setHex(p[o]),m.forEach((e,t)=>e.visible=t===o),i.position.set(0,un(n),t.z),i.rotation.set(-.045*t.v,.035*Math.sin(n*.66),.023*Math.sin(1.6*n),`YXZ`);for(let{spin:e,sign:t}of f)e.rotation.y=t*n*(106+t*2);if(h.position.z=t.z,t.z!==y){let n=ps(e.yard,0,i.position.y,t.z);v.visible=n!=null,n!=null&&v.position.set(0,n+.029,t.z),y=t.z}}}}function Qs(e,t){let n=new o({plain:t}),r=0xffb445,i=0xffd985;return n.cyl(0,-.45,0,1,.09,r,`plain`,`y`,12),n.cyl(0,-.385,0,.79,.045,5649954,`plain`,`y`,12),n.cyl(0,-.29,0,.965,.16,i,`plain`,`y`,12),n.cyl(0,.088,0,.94,.603,e?0x9a2322:0xda9336,`plain`,`y`,12),n.cyl(0,.434,0,e?.89:.68,.096,e?0xc3352a:r,`plain`,`y`,12,.94),n.cyl(0,.486,0,e?.896:.69,.024,i,`plain`,`y`,12),n.cyl(0,.5,0,e?.81:.58,.004,2626825,`plain`,`y`,12),n.cyl(0,-.496,0,.33,.014,0xaf9a73,`plain`,`y`,8),n.build(new k,!1).children[0].geometry}function $s(e,t,i){let a=_s(36),o=new ae,s=new x({vertexColors:!0,metalness:.61,roughness:.31,envMapIntensity:1.6});function c(t,n){let r=new ee(t,n,36);return r.count=0,r.frustumCulled=!1,r.visible=!1,e.add(r),r}let l=c(Qs(!1,s),s),u=c(Qs(!0,s),s),d=c(new B(1,1),t.shade),f=[l,u,d],p=!0,m=0,h=0,g,_=n(),v=n(),y=Array.from({length:36},()=>({id:0,age:0}));function b(e,t,n,r,i,o){let s=++h*.61803399%1,c=Math.sin(h*8.94),l=t===10?.65:t===4?.84:1;v.set(1.79+s*.86,1.56+c*.31,.41+.51*Math.cos(h*5.7)).multiplyScalar(l),Is(_,i,n,r,o),i&&v.applyQuaternion(i.root.quaternion),v.applyQuaternion(n.quaternion),v.x+=e.vx*.81,v.z+=e.vz*.81,v.y+=e.vy*.74;let u=a.eject(_,v,t,s);u.tilt=-1.39+.19*c,u.turn=n.rotation.y+.31*(s-.5),u.omega*=t===10?.67:t===4?.81:1}function S(e){if(e<0||e>=12||m===36)return;let t=y[m++];t.id=e,t.age=-1}function C(){m=h=0,g=void 0,p=!0,a.reset();for(let e of f)e.visible=!1,e.count=0}function w(e,t,n,s,c){g!==void 0&&g!==e.recovery?.leg&&C(),g=e.recovery?.leg,a.tick(n,e.yard,e.weather.id===`snow`);for(let r=m-1;r>=0;r--){let i=y[r];if(i.age=i.age<0?0:i.age+n,e.player.hp>0&&!e.recovery?.pause&&(c?.id??e.current.id)===i.id){if(i.age<Xa(i.id))continue;b(e.player,i.id,t,s,c,e.yard)}y[r]=y[--m],y[m]=i}for(let e of f)e.count=0;for(let t of a.slots){if(t.life<=0)continue;let n=t.hull?u:l,a=Math.min(1,t.life*3),s=!e.contract&&t.floor===0?.021:0;o.position.set(t.x,t.y+s,t.z),o.rotation.set(t.tilt,t.turn,0,`YXZ`),o.scale.set(t.radius*a,t.length*a,t.radius*a),o.updateMatrix(),n.setMatrixAt(n.count++,o.matrix),t.asleep&&i.detail&&(o.position.y=t.floor+s+.001,o.rotation.set(-r,t.turn,0,`YXZ`),o.scale.set(t.radius*6*a,t.length*1.94*a,1),o.updateMatrix(),d.setMatrixAt(d.count++,o.matrix))}if(p){o.position.set(0,-500,0),o.updateMatrix();for(let e of f)e.count||=(e.setMatrixAt(0,o.matrix),1);p=!1}for(let e of f)e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0)}return{shot:S,render:w,reset:C,slots:a.slots}}var ec=(e,t=1)=>new _t({color:e,transparent:t<1,opacity:t,depthWrite:!1,toneMapped:!1});function tc(e,t){let n=new o(t),r=1317404,i=7304554;n.rod([.24,-.27,.24],[.091,-.077,.046],.059,3621698,`fabric`,16,.105);for(let e=0;e<5;e++){let t=.021*e;n.rod([.104+t,-.096-t,.065+t],[.095+t,-.086-t,.055+t],.065+.005*e,e===1?i:r,`fabric`,15,.066+.005*e)}n.ball(.065,-.029,.021,.045,.067,.057,r,`fabric`,[.22,-.21,.3]);for(let e=0;e<3;e++){let t=.012*e;n.rod([.052+t,.006-t*.65,.066],[.064+t,-.009-t*.65,.07],.004,3752776,`rubber`,9)}n.box(.096,-.03,.01,.026,.072,.081,2699311,`rubber`,.011,[.2,-.11,.37]);for(let e=0;e<4;e++){let t=.024-.022*e,i=.011+e*.003;n.rod([.073,t,-.009],[i,t+.002,-.051],.014,r,`fabric`,11,.017),n.ball(.061,t,-.026,.022,.014,.021,4278860,`rubber`),n.rod([i,t+.002,-.051],[-.039+e*.004,t,-.038],.013,1975847,`fabric`,12,.014),n.ball(-.039+e*.004,t,-.038,.014,.013,.012,r,`rubber`),n.rod([-.04+e*.004,t,-.037],[-.049+e*.003,t-.002,-.013],.011,r,`fabric`,10,.012)}n.rod([.072,-.031,.051],[.026,-.03,.061],.02,2633520,`fabric`,12,.026),n.ball(.024,-.029,.062,.022,.022,.018,2435886,`rubber`),n.rod([.027,-.029,.06],[-.014,-.025,.056],.016,r,`fabric`,12,.019),n.ball(-.014,-.025,.056,.015,.016,.015,r,`fabric`),n.box(.019,-.029,.078,.029,.014,.004,1514268,`rubber`,.002,[0,.04,-.14]);for(let e=0;e<4;e++)n.box(.01+.006*e,-.029,.081,.0016,.011,.001,i,`fabric`,0,[0,.04,-.14]);n.build(e,!1)}function nc(t){let n=e(t),a=e(n),o=ec(5893614),s=ec(0xffaf46),c=ec(0xfff6e6);for(let e of[nn,.29]){let t=i(a,new T(e-.045,e,64),o);t.rotation.x=-r}i(a,new T(.02,nn,48),ec(52976,.13)).rotation.x=-r;for(let e=0;e<4;e++){let t=e*r,n=i(a,new Xe(.065,.008,.31),c,Math.cos(t)*.93,.007,Math.sin(t)*.93);n.rotation.y=r-t}let l=e(n),u=new Pe,d=new st(new Float32Array(1536),3);u.setAttribute(`position`,d);let f=new nt(u,new Ve({color:0xffd489,toneMapped:!1}));f.frustumCulled=!1,l.add(f);let p=e(l);i(p,new Ee(.095,14,9),s);let m=i(p,new T(.174,.221,40),s),h=Array.from({length:8},()=>i(l,new Ee(.087,10,8),c)),g;return(e,t,n)=>{if(a.visible=!!e?.pin,a.visible&&a.position.set(e.pin.x,e.pin.y-.017,e.pin.z),l.visible=!!n,!n){g=null;return}m.quaternion.copy(t.quaternion);let r=n.damage||n.flash>.1;if(f.material.color.setHex(r?0xff8263:n.start.short?9042172:0xffd489),s.color.setHex(r?0xff5032:n.start.short?4910072:0xffaf46),g===n)return;g=n;let{points:i,contacts:o,end:c}=n;p.position.set(c.x,c.y,c.z);let _=0;for(let e=1;e<i.length;e++){let t=i[e-1],n=i[e];d.setXYZ(_++,t.x,t.y,t.z),d.setXYZ(_++,t.x+(n.x-t.x)*.74,t.y+(n.y-t.y)*.74,t.z+(n.z-t.z)*.74)}u.setDrawRange(0,_),d.needsUpdate=!0,h.forEach((e,t)=>{let n=o[t];e.visible=!!n,n&&(e.position.set(n.x,n.y,n.z),e.scale.setScalar(n.wall?1.35:.8))})}}function rc(t,n,r){let a=e(n),s=e(t);a.visible=s.visible=!1;let c=[],l=[];function u(e){if(!c[e]){let t=new o(r);Ja(t,e);let n=t.build(s,!1),i=n.clone();a.add(i),i.visible=!1,c[e]={root:n,held:i}}return c[e]}let d=0,f,p=!1,m,h;function g(e){if(!(e.contract||e.mode===8)){for(let e=0;e<It.length;e++)u(e);e.practice&&!p&&(tc(a,r),p=!0)}}let _=new Xe(.026,.014,.026),v=ec(5893614),y=[],b=(e,t)=>{e.position.set(t.x,t.y,t.z);let n=t.spin||0;e.rotation.set(n,n*.37,.38+Math.sin(n*.44)*.51),t.y<.12&&(e.position.y=Math.max(t.y,.055+Math.abs(Math.cos(n))*.051))},x=()=>{a.visible=!1,m&&(m.visible=!1),m=null,h=null,f?.(null,null,null)};function S(n,s){let c=n.player,p=n.elapsed;n.practice&&!f&&(f=nc(t)),f&&f(n,s,Et(n));let g=It.indexOf(n.throwing);if(g>=0){let e=u(g).held;m&&m!==e&&(m.visible=!1),e.visible=!0,m=e,h=n.throwing}let x=h&&!n.throwing&&m&&c.swapping>.32&&n.grenades.some(e=>e.owner===c&&e.kind===h),S=g>=0?Vt((p-n.raisedAt)*6,0,1):0,C=x?Vt((c.swapping-.32)/.18,0,1):S*(2-S);if(d=0,a.visible=!!(C>0&&c.hp>0&&!n.drill&&n.practice),a.visible){x&&(m.visible=!1);let e=c.grounded&&!c.slide?Vt((1.54-c.eye)/.4,0,1):0,t=.003*Math.sin(c.stride*2)*c.walking;a.position.set(.176+.023*(1-C)-.025*e,-.101-.32*(1-C)+t-.03*e,-.482-(x?.16*(1-C):0)),a.rotation.set(-.09+(x?1-C:0),-.27,.21+.018*Math.cos(p*2)-.54*e),d=.51*C}else g<0&&(h=null);for(let r=0;r<Math.max(l.length,n.grenades.length);r++){let i=n.grenades[r],a=l[r];if(!i){a.root.visible=!1;continue}let o=Math.max(0,It.indexOf(i.kind));a||=l[r]={root:e(t),models:[]},a.index!==o&&(a.active&&(a.active.visible=!1),a.active=a.models[o]||=u(o).root.clone(),a.active.visible=!0,a.root.add(a.active),a.index=o),a.root.visible=!0,b(a.root,i)}for(let a=0;a<Math.max(y.length,n.decoys.length);a++){let s=n.decoys[a];if(!y[a]){let n=e(t);n.add(u(3).root.clone());let a=i(n,_,v,0,.025,.047),s=new o(r);s.plane(0,-.051,0,.39,.36,0xffffff,`shade`,0,!0),s.build(n,!1),y.push({root:n,light:a})}let{root:c,light:l}=y[a];c.visible=!!s,s&&(c.position.set(s.x,s.y-.024,s.z),l.visible=p%.54<.25)}}return{frame:S,reset:x,prepare:g,lower:()=>d}}function ic(e,t,n){let r=new o(t);for(let e=0;e<48;e++){let t=e*Math.PI/24,i=Math.sin(t),a=Math.cos(t),o=e%12==0;r.box(i*At,.037,a*At,.292,.012,o?.18:.07,2503738,`iron`,0,[0,t,0]),r.box(i*At,.046,a*At,e%3?.18:.28,.004,o?.115:.026,n,`light`,0,[0,t,0]),e%6==0&&(r.plane(i*At,.053,a*At,1.14,.65,n,`aura`,-t,!0),r.plane(i*2.08,.039,a*2.08,.16,.061,0xe3d9be,`plain`,-t,!0))}for(let e of[-1,1])r.label(`DATA`,0,.041,e*1.43,.85,.25,0xc6cac2,e===1?0:Math.PI,!0),r.label(`▸▸▸`,0,.041,e*1.06,.52,.2,n,e*Math.PI/2,!0);return r.build(e,!1)}function ac(t,n){let r=e(t),i=[ic(r,n,4644325),ic(r,n,0xff7031)],a=new o(n),s=1317404,c=3818052;a.box(0,.092,0,.53,.174,.346,2568241,`gun`,.032),a.box(0,.143,0,.538,.046,.351,s,`rubber`,.012),a.box(0,.178,0,.53,.05,.34,0xf29724,`gun`,.018),a.box(0,.206,0,.272,.012,.206,c,`gun`,.007),a.label(`DATA`,0,.213,-.025,.178,.06,0xe9ece1,0,!0),a.label(`BPX · 210824`,0,.213,.045,.176,.033,0xe9ece1,0,!0);for(let e of[-1,1]){a.box(e*.206,.109,0,.035,.206,.356,c,`rubber`,.008),a.box(e*.16,.209,0,.017,.013,.25,0xfcd68a,`iron`);for(let t of[-1,1])a.box(e*.239,.109,t*.15,.065,.218,.067,s,`rubber`,.009),a.box(e*.235,-.009,t*.147,.064,.032,.067,1119257,`rubber`,.005),a.box(e*.235,.006,t*.15,.068,.006,.069,5330515,`iron`,.001),a.cyl(e*.238,.217,t*.15,.008,.004,0x9e9ea0,`iron`,`y`,8),a.box(e*.175,.12,t*.18,.05,.075,.015,9868686,`iron`,.004),a.box(e*.175,.119,t*.192,.027,.034,.008,s,`rubber`),a.cyl(e*.163,.078,t*.174,.015,.013,0xffbd58,`light`,`z`);a.box(e*.084,.089,.201,.024,.034,.067,s,`rubber`,.008)}a.box(0,.089,.234,.184,.029,.024,c,`rubber`,.009),a.box(0,.201,-.128,.151,.019,.019,0xffdf88,`light`,.003);for(let e=0;e<41;e++){let t=Math.sin(e*45.31),n=e%2?1:-1,r=Math.sin(e*9.7)*.221;a.box(r,.2033,n*(.14+.014*t),.003+.011*Math.abs(t),5e-4,.0019,e%3?7821624:0xc0b8a4,`iron`,0,[0,.53*t,0]),e%3==0&&a.box(r,.174+.009*t,n*.1702,.0029,.006+.007*Math.abs(t),7e-4,6905160,`iron`,0,[0,0,-.78*t])}let l=a.build(r,!1);a.plane(0,0,0,1.17,.8,0xffffff,`shade`,0,!0);for(let e of[-1,1])a.plane(.188*e,0,0,.49,.68,0xffffff,`shade`,0,!0);let u=a.build(r,!1),d=u.children[0];d.material=n.shade.clone(),d.renderOrder=2;let f=0,p,m,h;function g(){m=void 0,r.add(l),r.visible=l.visible=!1}function _(e,t){let n=e.recovery,a=jt(e);r.visible=!0,i.forEach((t,n)=>{let r=Dt(e,n);t.position.set(r.x,0,r.z)});let o=a&&a!==e.player?t[a.id-1].top:null,s=o||r;if(l.parent!==s&&s.add(l),l.visible=a!==e.player,u.visible=!a,o)l.position.set(0,.182,.217),l.rotation.set(Math.PI/2,0,0),l.scale.setScalar(.79);else if(!a){l.scale.setScalar(1),l.position.set(n.x,n.y+.025,n.z),l.rotation.set(0,-.27,0),(p!==n.x||m!==n.y||h!==n.z)&&(p=n.x,m=n.y,h=n.z,f=ps(e.yard,n.x,n.y,n.z)??0);let t=Math.max(0,n.y-f);u.position.set(n.x,f+(f<.001?.036:.003),n.z),u.rotation.y=l.rotation.y,d.material.opacity=.76/(1+t*3),u.scale.setScalar(1+Math.min(.36,t*.45))}}return{reset:g,update:_}}function oc(e){let t={value:0},n={value:0},r={value:Array.from({length:10},()=>new dt)},i={value:0},a;function o(a){let o=a?6950:3450,s=new Pe,c=[],l=[],u=1389564,d=()=>(u=Math.imul(u,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<o;e++){let e=[d()*44,d()*18,d()*44];c.push(...e),l.push(0),a||(c.push(...e),l.push(1))}s.setAttribute(`position`,new j(c,3)),s.setAttribute(`tip`,new j(l,1));let f=new xe({transparent:!0,depthWrite:!1,uniforms:{time:t,platform:n,roofs:r,roofCount:i},defines:a?{FLAKE:1}:{},vertexShader:`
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
        } else if(platform>.5 && p.y<${sn.y+sn.h/2} && abs(p.x)>${sn.x-sn.w/2}
          && abs(p.x)<${sn.x+sn.w/2} && abs(p.z)<${(sn.d/2).toFixed(3)})fade=0.;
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
        }`}),p=a?new m(s,f):new nt(s,f);return p.frustumCulled=!1,p.renderOrder=5,e.add(p),p}let s=o(!1),c=o(!0);return(e,o,l,u)=>{if(u!==a){a=u;let e=0;for(let t of u.blocks)[`span`,`loft`,`bay`].includes(t.kind)&&e!==r.value.length&&r.value[e++].set(t.x,t.z,t.w/2+.08,t.d/2+.08);i.value=e}t.value=e,n.value=o.archive?2:+!!o.platform,s.visible=o.id===`rain`,c.visible=o.id===`snow`;let d=l===0?.47:1;for(let e of[s,c])e.geometry.setDrawRange(0,Math.floor(e.geometry.attributes.position.count*d*.5)*2)}}function sc(e,t,n,r){let{sun:i,sky:a}=t;i.color.setHex(r.sun),a.color.setHex(r.sky),a.intensity=r.fill,i.intensity=r.key,i.position.set(24,r.id===`sun`?13:r.id===`snow`?30:18,-37),i.shadow.needsUpdate=!0,e.environmentIntensity=r.env,e.backgroundIntensity=r.exposure,e.background=r.id===`haze`?new H(r.fog):n.storm,e.backgroundRotation.y=r.id===`snow`?3.01:1.49,e.backgroundRotation.x=r.id===`snow`?.27:.315,e.fog.color.setHex(r.fog),e.fog.density=r.density,n.water.value=+!!r.wet,n.rainfall&&(n.rainfall.value=+(r.id===`rain`)),n.snow.value=+(r.id===`snow`),n.tread&&(n.tread.opacity=r.id===`snow`?.58:.79),n.road.roughness=r.wet?.76:1,n.road.normalScale.setScalar(r.id===`snow`?.42:.84)}var cc=8;function lc(e,t=new Uint8Array(2359296)){t.fill(0);function n(e,n,r,i,a,o,s=1){let c=e=>Math.max(0,Math.floor(cc*e+384)),l=e=>Math.min(768,Math.ceil(cc*e+384)),u=c(e-r/2-o),d=l(e+r/2+o),f=c(n-i/2-o),p=l(n+i/2+o);for(let c=f;c<p;c++){let l=Math.max(0,Math.abs((c+.5)/cc-48-n)-i/2);for(let n=u;n<d;n++){let i=Math.max(0,Math.abs((n+.5)/cc-48-e)-r/2),u=Math.max(0,1-Math.sqrt(i*i+l*l)/o),d=(c*768+n)*4+a,f=a===0?u*u:u*u*(3-2*u);t[d]=Math.max(t[d],Math.round(f*255*s))}}}for(let t of e.blocks)t.bottom===0&&t.kind!==`stairs`&&t.kind!==`tree`&&t.h>.22&&n(t.x,t.z,t.w,t.d,0,Math.min(2.36,.57+t.h*.32),Math.min(1,t.h*.44)),[`span`,`loft`,`bay`].includes(t.kind)&&n(t.x,t.z,t.w-.26,t.d-.26,1,.42);if(e.id===5)for(let e of[-1,1])n(sn.x*e,0,sn.w-.24,sn.d-.24,1,.39);if(e.id===6&&n(0,0,28.32,28.32,1,.3),e.id<3){function e(e,n,r){let i=Math.floor(e*cc+384),a=Math.floor(n*cc+384);if(i<0||i>=768||a<0||a>=768)return;let o=4*(a*768+i)+2;t[o]=Math.max(t[o],Math.round(255*r))}function r(t,n){for(let r=0;r<t.length-1;r++){let[i,a]=t[r],[o,s]=t[r+1],c=o-i,l=s-a,u=Math.hypot(c,l);for(let o=0;o<u;o+=.053){let s=Math.min(1,(r+o/u)*.74,(t.length-1-r-o/u)*.74);for(let t=-1.5;t<=1.5;t+=.052){let r=Math.abs(Math.abs(t)-.885),d=.088+.19*Math.max(0,1-r/.61)+.71*Math.max(0,1-r/.236);e(i+(c*o-l*t)/u,a+(l*o+c*t)/u,n*s*d)}}}}for(let e of[-1,1]){r([[-37,37],[-30,37.2],[-23,40.1],[-12,40.3],[1,39.4],[7,39.6],[16,40.6],[20,40.26]].map(([t,n])=>[e*t,e*n]),1),r([[30,28],[30.5,22],[29.8,13],[30,7],[30,1],[29.4,-6],[30.4,-12],[30.2,-19]].map(([t,n])=>[e*t,e*n]),.75),r([[3,40],[6,38],[6.5,34],[6.2,28],[2.2,25],[0,21],[.3,17],[-.13,11],[0,6]].map(([t,n])=>[e*t,e*n]),.84);for(let[t,r,i,a]of[[-7.6,39.1,4.17,1.92],[1,37.72,2.92,3.91],[29,16,3.34,5.3],[12.5,26.44,6.2,3.3],[-5.67,7.2,1.77,4.54],[-34.13,18.45,2.4,6.91],[-2.57,19.2,3.65,1.98]])n(t*e,r*e,i,a,3,.18)}}return t}function uc(){let e=new Uint8Array(2359296),t=new _e(e,768,768,V);t.magFilter=at,t.minFilter=Ne,t.generateMipmaps=!0;let n;return{value:t,select(r){r!==n&&(n=r,lc(r,e),t.needsUpdate=!0)}}}var dc=class e extends W{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new H(8355711):new H(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new P,d=new U,f=new U,p=new U,m=new yt,h=new U(0,0,-1),g=new dt,_=new U,v=new U,y=new dt,b=new yt,x=new gt(a,o,{samples:l,type:be}),S=new xe({name:c.name===void 0?`unspecified`:c.name,uniforms:it.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=x.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=b,this.material=S,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),_.subVectors(f,p),_.dot(d)>0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),v.subVectors(f,h),v.reflect(d).negate(),v.add(f),i.position.copy(_),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(v),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(i.projectionMatrix),b.multiply(i.matrixWorldInverse),b.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-1,y.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(y)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(x),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let S=n.viewport;S!==void 0&&e.state.viewport(S),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};dc.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function fc(){let e=7061,n=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296,r=t(768,768,(e,t,r)=>{e.fillStyle=`#39271f`,e.fillRect(0,0,t,r);let i=[`#be9467`,`#ceaa7e`,`#c6a175`,`#dab683`,`#b89268`,`#cfa976`,`#bf9162`,`#cea477`,`#b99972`];for(let a=0;a<9;a++){let o=Math.floor(r*a/9),s=Math.floor(r*(a+1)/9);e.save(),e.beginPath(),e.rect(0,o+1,t,s-o-2),e.clip(),e.fillStyle=i[a],e.fillRect(0,o,t,s-o);let c=n()*t,l=o+n()*42+18;for(let r=0;r<148;r++){let r=o+n()*110-12,i=n()*1.4+1,s=n()*t+90;e.strokeStyle=n()<.68?`#4d2f1a`:`#fff4d0`,e.globalAlpha=.04+n()*.2,e.lineWidth=n()*1.5+.3,e.beginPath();for(let t=Math.max(0,s-80-n()*720);t<=s;t+=4){let o=(t-c)/59,s=15*Math.exp(-o*o-Math.abs(r-l)/30)*Math.sign(r-l);e.lineTo(t,r+s+i*Math.sin(.022*t+.9*a)+1.3*Math.sin(.065*t+a)+n())}e.stroke()}e.globalAlpha=.48;for(let t=0;t<4;t++)e.beginPath(),e.ellipse(c,l,6+5*t,2+1.9*t,.04,0,2*Math.PI),e.lineWidth=.6+n()*1.5,e.fillStyle=e.strokeStyle=`#63472e`,t?e.stroke():e.fill();e.fillStyle=`#ffebbb`,e.fillRect(0,o+1,t,1),e.fillStyle=`#3a291b`,e.fillRect(0,s-3,t,2),e.restore()}e.save(),e.translate(t/2,r/2),e.globalAlpha=.77,e.fillStyle=`#b24d23`,e.fillRect(-389,-17,778,34),e.fillStyle=`#e8dfc2`;for(let t of[-1,1])e.fillRect(-389,t*22-2,778,4);e.strokeStyle=`#643f27`,e.lineWidth=4,e.beginPath(),e.arc(0,0,363,0,Math.PI*2),e.stroke(),e.fillStyle=`#362e25`,e.textAlign=`center`,e.font=`bold 19px monospace`,e.fillText(`BP   /   07`,0,309),e.fillRect(-64,318,128,3),e.restore();let a=e.getImageData(0,0,t,r),o=a.data;for(let e=0;e<o.length;e+=4){let i=e/4%t/t-.5,a=Math.floor(e/(4*t))/r-.5,s=Math.sqrt(i*i+a*a),c=(n()-.5)*28+Math.sin(a*650+i*19)*5,l=(s<.19?.67+Math.max(0,s-.16)*11:1)*(.8+.2*Math.min(1,(.5-s)*42));for(let t=0;t<3;t++)o[e+t]=o[e+t]*l+c}e.putImageData(a,0,0);for(let i=0;i<2400;i++)e.fillStyle=i%3?`#39221437`:`#ffe3bd66`,e.fillRect(n()*t,n()*r,n()*9+1,.4+n())});return new x({vertexColors:!0,map:r,bumpMap:r,bumpScale:.0025,roughness:.84,metalness:0})}function pc(){let e=t(512,512,(e,t,n)=>{let r=e.createImageData(t,n),i=2037,a=()=>(i=Math.imul(1664525,i)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<r.data.length;e+=4){let t=165+a()*89;r.data.set([t,t,t,255],e)}e.putImageData(r,0,0);for(let r=0;r<3400;r++){let r=a()*t,i=a()*n;e.strokeStyle=a()<.5?`#fff9`:`#0305064b`,e.lineWidth=a()*1.16,e.beginPath(),e.moveTo(r,i),e.lineTo(r+a()*10,i-a()*3),e.stroke()}});return e.wrapS=e.wrapT=I,e.repeat.set(1.4,1.6),e}function mc(e){Ra(e),e.factory=No(),e.timber=fc();let n=pc();e.lens=new w({vertexColors:!0,metalness:.2,roughness:.17,opacity:.18,transparent:!0,depthWrite:!1,side:2,envMapIntensity:.82}),e.gun.onBeforeCompile=t=>{t.vertexShader=`varying vec3 pointOnGun;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
pointOnGun=position;`),t.fragmentShader=`varying vec3 pointOnGun; uniform sampler2D grit;
`+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
    vec2 st = vec2(pointOnGun.x+pointOnGun.z*.69,pointOnGun.y+pointOnGun.z*.56);
    float grain=texture2D(grit,st*3.17).r;
    float worn=smoothstep(.152,.21,grain);
    diffuseColor.rgb *= .72+grain*2.23;
    diffuseColor.rgb+=vec3(.049,.044,.041)*worn;
    `),t.uniforms.grit={value:e.road.map}},e.gun.map=n,e.gun.bumpMap=n,e.gun.bumpScale=13e-5,e.gun.normalScale.set(.42,.42),e.gun.roughness=.83;let r=t(512,512,e=>{e.fillStyle=`#b3b6bb`,e.fillRect(0,0,512,512);for(let t=0;t<512;t+=4)for(let n=0;n<512;n+=4)e.fillStyle=(n+t)%8?`#d5d8db`:`#8a8d8e`,e.fillRect(n,t,3,3)});r.wrapS=r.wrapT=I;for(let t of[`rubber`,`iron`,`fabric`]){let i=e[t];i.map=t===`fabric`?r:n,i.bumpMap=i.map,i.bumpScale=23e-5}e.road.roughness=.76,e.location={value:0},e.skyTime={value:0};let i=`
  uniform float solarTime;
  float cloudAt(vec3 P){
    vec2 high=P.xz+P.y*vec2(-1.07,1.44);
    float layer=sin(dot(high,vec2(.151,.097))+solarTime*.17)
           +.56*sin(dot(high,vec2(.112,-.249))+solarTime*.065)
           +.27*sin(high.x*.48+solarTime*.23);
    return .68+.36*smoothstep(-.84,.79,layer);
  }`;e.siteGround=uc(),e.water={value:1},e.snow={value:0},e.road.onBeforeCompile=t=>{t.uniforms.solarTime=e.skyTime,t.uniforms.siteId=e.location,t.uniforms.wetness=e.water,t.uniforms.groundField=e.siteGround,t.uniforms.snowpack=e.snow,t.vertexShader=`varying vec3 street;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
street=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=i+`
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
       #include <opaque_fragment>`)},e.indoorA={value:new dt},e.indoorB={value:new dt};for(let t of[e.steel,e.wall,e.plain,e.timber])t.onBeforeCompile=t=>{t.uniforms.solarTime=e.skyTime,t.uniforms.shelterMap=e.siteGround,t.uniforms.indoorA=e.indoorA,t.uniforms.indoorB=e.indoorB,t.uniforms.snowpack=e.snow,t.uniforms.siteId=e.location,t.uniforms.rainSurface=e.water,t.vertexShader=`varying vec3 location; varying float faceUp;
`+t.vertexShader.replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
faceUp = (mat3(modelMatrix)*normal).y;location=(modelMatrix * vec4(transformed,1.)).xyz;`),t.fragmentShader=i+`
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
    `),t.uniforms.grit={value:e.road.map}}}function hc(e,t){let n={...dc.ReflectorShader,vertexShader:`varying vec2 surface;
`+dc.ReflectorShader.vertexShader.replace(`void main() {`,`void main() {surface = position.xy;`),fragmentShader:`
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
   }`},i=new dc(new B(84,96),{textureWidth:640,textureHeight:384,clipBias:.002,multisample:0,shader:n});return i.material.uniforms.groundField=t.siteGround,i.material.uniforms.stone={value:t.steel.roughnessMap},i.material.uniforms.norms={value:t.road.normalMap},i.material.uniforms.dropTime=t.skyTime,i.material.uniforms.rainfall=t.rainfall={value:0},i.material.transparent=!0,i.material.depthWrite=!1,i.renderOrder=1,i.rotation.x=-r,i.position.y=.034,e.add(i),i}function gc(e,t,n){let r=new o(t);function i(n,r,i,a,o){let c=new fe(new s({map:t.glow,transparent:!0,blending:2,depthWrite:!1,color:a,opacity:o>8?.078:.31,fog:!1}));c.position.set(n,r,i),c.scale.set(o,o,1),e.add(c)}if(n===2){for(let t of[-1,1]){for(let[n,r,a]of[[-7.21,2.59,20],[9.9,2.59,10]]){i(t*n,r,t*a,0xff9f41,4);let o=new xt(0xffa247,53,12,2);o.position.set(t*(n-Math.sign(n)*.42),r,t*a),e.add(o)}i(-13.9*t,13.01,20*t,0xff2511,1.35)}return}if(n){for(let t of[-1,1]){let n=new xt(8967423,112,15,2);n.position.set(0,4.54,t*16.2),e.add(n),i(0,4.91,t*16.3,8645119,5);let a=new xt(0xff7233,91,14,2);a.position.set(t*8.8,4.9,t*5),e.add(a);for(let e of[-1,1]){let n=t===1?e<0?-13.2:15.6:e<0?-15.6:13.2;for(let e of[-1,1])i(n,3.92,(Math.abs(n)===13.2?19.1:10.4)*t+e*(Math.abs(n)===13.2?5.42:4.71),0xeb9b52,5.36);for(let n=0;n<4;n++){let a=40*t,o=e*(6+n*7),s=t*42.5;r.box(s,3.92,o,.57,.22,.55,4807015,`steel`),r.cyl(s,6.23,o,.124,4.68,3623251,`iron`),r.box((a+s)/2,8.54,o,2.81,.18,.185,3623251,`iron`),r.rod([s,7.32,o],[a+t*.34,8.5,o],.072,5793651,`iron`);for(let e of[4.28,7.3,8.38])r.cyl(s,e,o,.16,.1,7438480,`steel`);r.box(a,8.8,o,.266,.447,1.27,2238765),r.box(a-t*.13,8.81,o,.094,.31,1.09,0xe2faff,`light`),i(a-t*.21,8.83,o,9624831,4.5)}i(e*9,16.44,t*48.2,0xff5124,3)}i(3,9.1,t*30,7976657,21)}r.build(e,!1);return}for(let t of[-1,1]){for(let e of[-1,1]){let n=e*6.94,a=13.1*t;r.cyl(n,6.11,a,.16,.44,2765882),r.cyl(n,6.47,a,.119,.271,0xffeb9b,`light`),i(n,6.46,a+.16*t,0xff7717,2.9),i(n,6.46,a-.16*t,0xff7b24,1.3);for(let e=0;e<5;e++)r.box(n,4.7+e*.33,a,.37,.051,.38,5591889,`steel`);for(let i=0;i<4;i++)r.box(n+e*.21,4.7+i*.34,a+.255*t,.046,.046,.044,0x9d9b85);for(let t=0;t<2;t++)r.box(e*5.18,5.04+t*.305,a,4.4,.075,.42,4735547,`steel`),r.box(e*5.18,5.67+t*.195,a,4.4,.037,.057,7628371);for(let t=0;t<6;t++)r.box(e*(t+2),5.51,a,.054,.73,.044,6445391)}for(let e=0;e<3;e++){let n=-9.57*t,a=t*(14.7+3.25*e);r.box(n,5.45,a,.3,.17,1.34,4146503),r.box(n+.161*t,5.392,a,.038,.084,1.15,0xffe1b0,`light`),i(n+t*.22,5.38,a,0xff943e,2.4)}let n=new xt(0xffa957,43,13,2);n.position.set(-8.55*t,5.2,t*17.6),e.add(n);let a=new xt(0xff9c43,81,16,2);a.position.set(t*6.8,6.85,t*13.92),e.add(a);for(let e of[-1,1])r.box(-8.87*t,5.28,18*t+e*4.37,1.44,.115,.094,2304041),r.box(-8.22*t,5.17,18*t+e*4.37,.51,.195,.86,2368804,`plain`,0,[0,0,.29*t]),r.box(-8.22*t,5.05,18*t+e*4.37,.48,.077,.73,0xffebb3,`light`,0,[0,0,.29*t]),i(-8.14*t,5.04,18*t+e*4.37,0xff9d4a,2.3),i(-8*t,4.64,18*t+e*4.37,0xff9a3c,4.2);for(let e=0;e<5;e++){let n=e*9-18,a=-t*47.87;r.box(n,3.41,a,.47,.38,.25,2567473),r.box(n,3.41,a+t*.16,.29,.16,.088,0xffddad,`light`),i(n,3.41,a+t*.27,0xff7930,3.8)}}r.build(e,!1),i(18,10,-26,0xff8d32,20),i(19,11,-26,0xffc483,5.5),i(32,23,-46,0xff971d,29),i(-21,28.8,-61,0xff3411,3.1),i(9,7,-48,0xff8033,19),i(6,6,-19,0xff7630,14),i(-3,8,-30,0xff9c4d,13);let a=new s({map:t.glow,color:7372946,opacity:.088,transparent:!0,depthWrite:!1});for(let t of[-1,1])for(let n=0;n<6;n++){let r=new fe(a);r.position.set((n-3)*8,3+n*.52,t*(30+n*3)),r.scale.set(43,10,1),e.add(r)}}function _c(e){let t={tint:{value:new H},range:{value:.4},base:{value:.07},key:{value:new U},wash:{value:0}},n=new xe({uniforms:t,depthWrite:!1,side:1,transparent:!0,vertexShader:`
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
   }`}),r=new W(new Ee(1,22,12),n);return r.frustumCulled=!1,r.renderOrder=-9,e.add(r),(e,n,i)=>{let a=n.id===`snow`,o=n.id===`haze`,s=[2,3,6,7,8].includes(i);r.visible=s,t.tint.value.copy(e.world.fog.color),t.key.value.copy(e.sun.position).normalize(),t.base.value=s?a?.224:.208:.06,t.range.value=o?.84:i===8?.568:.478,t.wash.value=o?.44:0,s&&o&&(e.world.background=e.world.environment,e.world.backgroundIntensity=.94)}}function vc(e,t,n){let r=t.build(e,!1).children[0],i=r.geometry.attributes.color,a=new Int32Array(n).fill(-1),o=i.count/n,s=new H,c=!1;function l(e,t){if(a[e]!==t){a[e]=t,c=!0,s.setHex(t);for(let t=o*e;t<o*(e+1);t++)i.setXYZ(t,s.r,s.g,s.b)}}function u(){c&&(i.needsUpdate=!0),c=!1}return{lens:r,set:l,commit:u}}function yc(e,t,n,r=!1){let i=2752,a=()=>(i=Math.imul(i,1664525)+0x3c6ef35f>>>0)/4294967296;function o(t,n,r,i,a,o){e.lineWidth=a,e.strokeStyle=o,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()}e.lineCap=`round`;for(let e=0;e<4;e++){let i=(e+.5)*t/4,s=n-14,c=t=>i+7*Math.sin(t*3+e*4)+t*4;for(let e=0;e<90;e++)o(c(e/90),8+e*s/90,c((e+1)/90),8+(e+1)*s/90,2+e*.126,`#40332a`);for(let t=80;t>=0;t--){let n=(t+a()*.84)/91,i=12+n*s;for(let t of[-1,1]){let s=.8+.18*Math.sin(n*64+e*5)+.08*Math.sin(n*39+t*3),l=(7+n**.81*231)*(.38+.68*a())*s,u=.1+.31*a()+n*.063,d=a(),f=r?d<.34?`#202d1e`:d<.58?`#374932`:`#536642`:d<.34?`#142829`:d<.58?`#273f3e`:`#365353`,p=r?d<.34?`#627345`:d<.58?`#78884a`:`#93a662`:d<.34?`#435f69`:d<.58?`#748f9b`:`#a1bbc6`,m=c(n);o(m,i,m+l*t,i+l*u,1+2*n,f);for(let e=0;e<32;e++){let r=e/32,s=m+l*r*t,c=i+u*l*(r+.22*Math.sin(r*3)),d=(4+25*n)*(.28+a())*(1-.61*r);if(e%4==0)for(let e=0;e<4;e++){let n=s+t*(d*.83+a()*8),r=c+d*(1.12+a()*.72)-e*3;o(s,c,n,r,1.3+a(),f),o(n,r,n+6*t,r+2+a()*4,1.1,f)}o(s,c,s+d*.93*t,c+d*(.48+a()),1.7+3*a(),f),o(s,c,s+d*t,c-d*a(),1.4+2.8*a(),f),a()<.58&&o(s,c-1,s+d*t,c-d*(.08+a()*.52),.7+1.6*a(),p)}}}}}function bc(e,n,r=0,i=0){n.spruce=new _t({map:t(2048,1024,yc),vertexColors:!0,side:2,alphaTest:.36});let a=191,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;for(let t=0;t<314;t++){let n=t%2?-1:1,a=t%4<2,s=a?(26+r+o()*22)*n:o()*87-43.5,c=a?o()*74-37:(34+i+o()*21)*n;if(c>5&&c<17&&Math.abs(s)<36)continue;let l=5.3+o()*12.7,u=l*(.37+.19*o()),d=o()*Math.PI;for(let n=0;n<2;n++){let r=new B(u,l),i=r.attributes.uv;for(let e=0;e<4;e++)i.setX(e,((t+n)%4+i.getX(e))/4);e.put(r,s,l/2-.38,c,t%2?0xe4ebf3:0xf8f7de,`spruce`,[0,d+n*Math.PI*.5,0])}}}function xc(e,n){let r=7937,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=t(512,768,(e,t,r)=>{e.fillStyle=n?`#533e2d`:`#645039`,e.fillRect(0,0,t,r);let a=n?[`#88715c`,`#997357`,`#684833`,`#7d685b`,`#51372a`,`#a28e71`]:[`#bca17d`,`#ac8052`,`#9b714d`,`#866247`,`#6d4328`,`#967863`],o=n?9:19,s=n?28:12;for(let c=0;c<(n?3:1);c++){let l=t/s/(c+1),u=r/o/(c+1);e.globalAlpha=c?.43:1;for(let t=-1;t<o*(1+c)+1;t++)for(let r=-1;r<s*(1+c)+1;r++){let o=r*l+l*(t%2*.51+i()*.16),s=t*u+u*(i()-.5)*(n?.72:.15),d=l*(.31+i()*.29),f=u*(.4+i()*.29);e.beginPath(),e.moveTo(o-d,s-f*.63),e.lineTo(o+d*.22,s-f),e.lineTo(o+d,s-f*.58),e.lineTo(o+d*.92,s+f*.73),e.lineTo(o-d*.54,s+f),e.lineTo(o-d*.75,s+f*.28),e.closePath(),e.lineWidth=2.7/(c+1),e.strokeStyle=`#2a1e12`,e.stroke(),e.fillStyle=a[Math.floor(i()*a.length)],e.fill(),e.lineWidth=1.5,e.strokeStyle=`#eed3a484`,e.beginPath(),e.moveTo(o-d,s-f*.63),e.lineTo(o+d*.22,s-f),e.lineTo(o+d,s-f*.58),e.stroke()}}e.globalAlpha=.39;for(let n=0;n<7600;n++){let a=i()*t,o=i()*r;e.strokeStyle=n%2?`#1a100c`:`#eac79b`,e.beginPath(),e.moveTo(a,o),e.lineTo(a+i()*3-1.5,o+3+i()*18),e.lineWidth=.4+i()*1.8,e.stroke()}});a.wrapT=a.wrapS=I;let o=new x({map:a,vertexColors:!0,roughness:1,normalMap:e.wall.normalMap,normalScale:new Le(.81,.62)});return o.onBeforeCompile=t=>{t.uniforms.snow=e.snow,t.uniforms.damp=e.water,t.vertexShader=`varying vec3 treePosition;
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
    `)},o}function Sc(e,t,n){let{x:r,z:i,w:a,h:o}=t,s=[o,o*.74,o*.46,3.1,1.62,.57,.2,-.04],c=new me(1,1,1,18,s.length-1,!0),{position:l,uv:u}=c.attributes;for(let e=0;e<s.length;e++)for(let t=0;t<=18;t++){let c=e*19+t,d=s[e],f=t*Math.PI*2/18,p=1-(n?.32:.06)*Math.max(0,(d-2)/o),m=Math.sin(f*7+r)+.5*Math.cos(f*3+i),h=Math.max(0,1-d*1.85),g=a/2*(p+m*.042+h*(.21+.13*m));l.setXYZ(c,g*Math.sin(f),d,g*Math.cos(f)),u.setXY(c,t/18,d/(n?3.65:3.01)+i*.17)}if(c.computeVertexNormals(),e.put(c,r,0,i,n?0xded3c1:0xffeacb,n?`pineBark`:`palmBark`),n)for(let t=0;t<6;t++){let n=t*2.4+r,o=a*(.86+.31*Math.sin(2*t+i));e.rod([r+a*.32*Math.sin(n),.26,i+a*.32*Math.cos(n)],[r+o*Math.sin(n),-.048,i+o*Math.cos(n)],.035,0xb7a999,`pineBark`,5,.128)}}function Cc(e){let n=new mt({map:t(2048,1024,(...e)=>yc(...e,!0)),side:2,vertexColors:!0,alphaTest:.37});return n.onBeforeCompile=t=>{t.uniforms.breeze=e.skyTime,t.uniforms.snowCover=e.snow,t.vertexShader=`uniform float breeze;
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
      `)},n}var wc=[[0,35],[14,39],[20,46],[32,32],[55,24],[68,41],[72,39],[77,52],[89,37],[108,44],[126,27],[139,32],[146,45],[159,43],[169,32],[181,38],[185,46],[188,45],[191,48],[194,53],[198,57],[201,48],[204,46],[211,47],[220,29],[232,25],[245,31],[261,44],[269,41],[278,48],[287,39],[313,22],[326,26],[338,48],[349,43],[360,35]],Tc=[[0,13],[26,22],[42,19],[57,10],[79,16],[102,23],[110,17],[131,14],[154,22],[176,13],[185,16],[201,10],[218,18],[237,19],[259,11],[285,17],[311,19],[339,8],[360,13]],Ec=(e,t,n)=>e+(t-e)*n,Dc=e=>e*e*(3-2*e);function Oc(e,t){let n=(t-Math.floor(t))*360,r=1;for(;e[r][0]<n;)r++;let[i,a]=e[r-1],[o,s]=e[r],c=(n-i)/(o-i);return Ec(a,s,Ec(c,Dc(c),.23))}function kc(e,t){let n=new Float32Array(e+1);for(let r=0;r<e;r++)t=Math.imul(t,1664525)+0x3c6ef35f>>>0,n[r]=t/0x80000000-1;return n[e]=n[0],t=>{let r=(t-Math.floor(t))*e,i=Math.floor(r);return Ec(n[i],n[i+1],Dc(r-i))}}var Ac=kc(13,527),jc=kc(19,9528),Mc=kc(41,6627),Nc=kc(88,563),Pc=kc(157,7816),Fc=kc(317,247),Ic=kc(29,941),Lc=kc(79,321),Rc=kc(499,4211),zc=kc(122,4559),Bc=1024,Vc=35,Hc=36;function Uc(e){let t=e>=65,n=t?78:22,r=new Float32Array(Bc*Hc*3),i=new Uint16Array(Bc*Vc*6),a=0;for(let o=0;o<Bc;o++){let s=o/Bc,c=Math.sin(2*Math.PI*s),l=Math.cos(2*Math.PI*s),u=.285+.08*Ac(s)+.048*Ic(s),d=.457+.051*jc(s+.23),f=.921+.041*jc(s)+.022*Mc(s);for(let p=0;p<=Vc;p++){let m=p<=10?u*p/10:p<=14?Ec(u,d,(p-10)/4):p<=33?Ec(d,f,(p-14)/19):Ec(f,1,(p-33)/2),h=e+n*m,g=p<=14,_=g?(10-p)/10:(33-p)/19,v=s+_*(.023*Ac(s+.32)+.009*Ic(s))+.003*jc(s+.05*m),y=Mc(v)*3.56+Nc(v+.006*_)*2.07+Pc(v-.005*_)*1.25+Fc(v+.014*_)*.61,b=Lc(v+.053*m)*.96+Fc(v+.082*m)*.48,x=6+1.69*jc(s+.1)+.94*Ic(s),S;if(g){let e=Oc(Tc,v)+y*.46+b*.27;S=p<=10?Ec(-4,e,(p/10)**.83):Ec(e,x,(p-10)/4),p===0&&(S=-18)}else{let e=v+.018*_*jc(s+.45)+.0023*Lc(v+.11*_),t=2.56-2.3*Math.abs(zc(e))-1.45*Math.abs(Pc(v+.027*_))-1.08*Math.abs(Fc(e-.012*_))+.46*Rc(v+.032*_),n=Oc(wc,v)+y+b+t;S=p<=33?Ec(x,n,((p-14)/19)**1.07):n-3.2*(p-33),S+=3.35*Math.sin(Math.PI*(p-14)/19)*Nc(e+.042),S+=Math.sin(Math.PI*(p-14)/19)*(3.9*jc(v+.022)+3.8*Mc(v+.07)+2.9*Ic(s+.013*m))}let C=o*Hc+p;if(r[C*3]=c*h,r[C*3+1]=t?S:S*.652,r[C*3+2]=l*h,p===Vc)continue;let w=(o+1)%Bc*Hc+p;i[a++]=C,i[a++]=C+1,i[a++]=w,i[a++]=w,i[a++]=C+1,i[a++]=w+1}}let o=new Pe;return o.setAttribute(`position`,new st(r,3)),o.setIndex(new st(i,1)),o.computeVertexNormals(),o}var Wc;function Gc(){if(Wc)return Wc;let e=new Uint8Array(65536),t=78985;for(let n=0;n<e.length;n++)t=Math.imul(t,1664525)+0x3c6ef35f>>>0,e[n]=t>>>24;return Wc=new _e(e,256,256,Ue),Wc.wrapS=Wc.wrapT=I,Wc.generateMipmaps=!0,Wc.minFilter=Ne,Wc.magFilter=at,Wc.needsUpdate=!0,Wc}function Kc(e){let t=new _t;return t.onBeforeCompile=t=>{t.uniforms.shaleMap={value:e.road.map},t.uniforms.strataMap={value:Gc()},t.uniforms.snowfall=e.snow,t.uniforms.district=e.location,t.uniforms.wetDay=e.water,t.vertexShader=`varying vec3 land, landNormal;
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
    `)},t}function qc(e,t){e.mats.spruce.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <fog_fragment>`,`
      #ifdef USE_FOG
        float depth=fogDensity*vFogDepth;
        gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-.401*depth*depth));
      #endif
    `)};let{position:n,normal:r}=t.attributes,i=new B(1,1),a=7288,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;for(let t=0;t<Bc;t++){let a=t/Bc,s=.43+.32*Ic(a)+.31*Nc(a),c=13.7+1.89*jc(a)+2.6*Mc(a);for(let l=4;l<=10;l++){let u=t*Hc+l,d=n.getY(u);if(d<2||d>c||r.getY(u)<.55||o()>s*.53)continue;let f=(2.34+o()*3.13)*(1.21-d*.032),p=i.clone().scale(f*(.37+o()*.15),f,1),m=p.attributes.uv,h=Math.floor(o()*4);for(let e=0;e<4;e++)m.setX(e,(h+m.getX(e))*.25);e.put(p,n.getX(u),d+f*.44,n.getZ(u),o()>.45?0xb0bdbf:9016982,`spruce`,[0,a*2*Math.PI+o()*.53,0])}}}var $=2306106,Jc=6910841,Yc=0xe3dbc7,Xc=0xffb65f,Zc=0xe34223,Qc=1252902,$c=[-1,1];function el(e,t,n,r,i,a){for(let o of[!0,!1])e.box(t,n,r+i*.012,a*(o?.31:1),a*(o?1:.31),.018,0xffffff)}function tl(e,t){let{x:n,z:i,w:a,h:o,d:s,paint:c}=t,l=c<2;e.box(n,o/2,i,a,o,s,0xc2beb4,`wall`),e.box(n,o*.67,i,a+.06,o*.62,s+.06,7753785,`steel`);for(let t of[.27,2.78,o-.19])e.box(n,t,i,a+.19,.17,s+.17,$);for(let t of $c){let u=n+t*a/2,d=i+t*s/2,f=t<0?Math.PI:0;e.box(n-.8,.14+1.18,d+.055*t,4.55,2.6,.11,$),e.box(n-.8,1.23,d+.126*t,4.16,2.46,.06,8817033,`steel`);for(let r=1;r<=13;r++)e.box(n-.8,r*.18,d+.162*t,4.18,.021,.021,3818054);for(let r=0;r<4;r++)e.box(n-2.27+r*.98,1.66,d+.18*t,.8,.3,.035,Qc,`glass`);e.box(n+2.44,1.24,d+.052*t,1.45,2.48,.15,Zc,`steel`),e.box(n+2.44,1.74,d+.132*t,.87,.57,.028,Qc,`glass`),e.box(n+2.1,.93,d+.178*t,.26,.036,.036,Yc);for(let r of $c){e.box(n+r*(a*.5-.2),o*.5,d+.06*t,.22,o,.19,$),e.cyl(n-.8+r*2.36,.55,d+.24*t,.068,1.09,0xffb228);for(let i=0;i<2;i++)e.cyl(n-.8+r*2.36,.72+i*.18,d+.24*t,.069,.09,$)}for(let[f,p,m]of[[!0,u,s],[!1,d,a]]){let a=(r,a,o,s,c,l,u=`plain`,d=.08)=>e.box(f?p+t*d:n+r,a,f?i+r:p+t*d,f?c:s,o,f?s:c,l,u),s=Math.ceil(m/.225);for(let e=0;e<s;e++)a((e+.5-s*.5)*m/s,(o+2.8)/2,o-2.84,m/s-.023,.083,[9462592,0xa07a56,0x9f7250,8409908,0xb8865c][(e*7+c)%5]);a(0,3.8,1.36,m-.82,.11,$,`plain`,.15);for(let e=0;e<8;e++){let t=m/8-.12,n=(e-3.5)*t,r=(e*7+c)%5<2;a(n,3.82,1.08,t-.09,.042,r?0xc9874c:3033430,r?`light`:`glass`,.23),a(n,4.07,.048,t,.046,$,`plain`,.262),r&&a(n,4.27,.08,t-.17,.05,0xffddad,`light`,.256)}a(0,3.06,.09,m,.36,Jc,`steel`,.21),f&&(a(0,1.6,1.25,m*.84,.12,1978943,`plain`,.075),e.label(l?`CABLE STATION`:`RIDGE 09`,u+t*.16,1.64,i,m*.61,.61,Yc,t*r),a(0,2.66,.16,2.5,.34,$,`plain`,.25),a(0,2.59,.065,2.26,.14,0xffcc73,`light`,.43))}l&&(e.box(n,5.42,d+t*.25,a*.81,1.41,.21,$),e.label(`S U M M I T`,n,5.43,d+t*.375,a*.63,.81,Yc,f));for(let r of $c){let i=n+r*a*.32;e.box(i,3.07,d+t*.155,1.15,.14,.29,$),e.box(i,3.01,d+t*.235,.98,.046,.128,0xffd49d,`light`)}for(let n=1;n<o;n+=1.27)e.cyl(u+.34*t,n,i-s*.43,.096,.067,$,`iron`),e.box(u+t*.16,n,i-s*.43,.33,.062,.05,$);e.rod([u+.34*t,o-.33,i-s*.43],[u+.68*t,o,i-s*.43],.076,Jc,`iron`);let p=.24,m=(a/2+.77)/Math.cos(p),h=o+.09+Math.sin(p)*m/2,g=[0,0,-t*p];e.box(n+t*(a/4+.385),h,i,m,.31,s+1.34,$,`steel`,0,g);for(let r=-5;r<=5;r++)e.box(n+t*(a/4+.385),h+.17,i+r*(s+1)/10,m,.083,.065,Jc,`steel`,0,g);e.box(u+t*.69,o+.08,i,.14,.27,s+1.49,$);for(let n=0;n<4;n++){let r=i+(n-1.5)*s*.29;e.rod([u,o-.8,r],[u+.68*t,o,r],.07,$)}e.box(u,o+.021,i,.155,.22,s+.08,6112815,`steel`);for(let t=0;t<5;t++)e.box(n,o+.16+t*.26,d,a*(1-t*.2),.28,.16,7819832,`steel`);e.cyl(u+.34*t,o/2,i-s*.43,.076,o,Jc,`iron`)}if(e.cyl(n+2.4,o+1.08,i-1.5,.24,2.46,$,`iron`),e.cyl(n+2.4,o+2.39,i-1.5,.355,.09,$),l){e.cyl(n-1,o+3.5,i,.085,5.26,Jc);for(let t=0;t<5;t++)e.cyl(n-1,o+4.25+t*.22,i,.033,1.94-t*.25,$,`plain`,`x`);e.cyl(n-1,o+6.21,i,.076,.14,0xff3b20,`light`)}}function nl(e,t){let{x:n,z:i,w:a,d:o,h:s,paint:c}=t,l=c?5794149:0xdbc4a2;e.box(n,s*.5,i,a,s,o,l,`steel`);for(let t of[.17,s-.13])e.box(n,t,i,a+.08,.22,o+.08,$);for(let t of $c){let u=i+t*o/2,d=n+t*a/2,f=t<0?Math.PI:0;e.box(n-a*.19,1.3,u+.04*t,a*.5,1.78,.075,Qc);for(let r=0;r<12;r++)e.box(n-a*.19,.5+r*.14,u+.096*t,a*.47,.06,.13,Jc,`steel`,0,[t*.35,0,0]);e.box(n+a*.26,1.37,u+.039*t,a*.27,1.45,.095,$),e.box(n+a*.26,1.54,u+.104*t,a*.21,.32,.037,Zc),e.label(`HIGH VOLTAGE`,n+a*.26,1.55,u+.129*t,a*.19,.16,Yc,f);for(let r=0;r<3;r++)e.cyl(n+a*.26+(r-1)*.145,1.17,u+.139*t,.041,.065,r?Xc:4846288,`light`,`z`,8);for(let n of $c)e.box(d,1.32,i+n*(o/2-.09),.13,2.61,.15,$),e.box(d+t*.064,1.36,i+n*o*.37,.09,2.12,.088,Jc,`iron`);e.box(d+.04*t,1.46,i,.08,1.84,o*.64,l,`steel`),e.label(`09`,d+.094*t,1.45,i,1.01,1.09,c?Yc:$,t*r),e.cyl(n+t*a*.21,s+.073,i,.475,.17,$),e.cyl(n+t*a*.21,s+.16,i,.34,.04,Jc,`iron`);for(let r=0;r<7;r++)e.box(n+t*a*.21,s+.19,i+(r-3)*.096,.73,.033,.033,Qc)}}function rl(e,t,n=43){let r=Uc(n);return i(e,r,Kc(t)),r}function il(e,t,n){e.box(0,-2.66,0,2.37,.97,1.97,Zc,`plain`,.15),e.box(0,-3.11,0,2.21,.21,1.79,$,`plain`,.08),e.box(0,-1.64,0,2.34,1.39,1.91,2374472,`glass`,.16),e.box(0,-.98,0,2.45,.2,2.02,$,`plain`,.077);for(let t of $c){e.box(0,-2.62,.997*t,.032,.82,.019,$),e.box(1.181*t,-2.61,0,.029,.89,.038,$),e.box(1.192*t,-2.35,0,.019,.077,1.79,Yc),e.box(.143*t,-2.69,t*1.029,.05,.253,.056,Jc,`iron`),e.cyl(.143*t,-2.791,t*1.038,.034,.045,$,`iron`,`z`,8),e.box(0,-3.211,.62*t,1.81,.054,.165,Jc,`steel`);for(let n=0;n<7;n++)e.box((n-3)*.17,-3.23,t*.43,.087,.052,.41,$);e.label(`RIDGE 09`,1.214*t,-2.75,.42,.57,.146,Yc,t*r),e.box(0,-2.34,t*.99,2.26,.078,.026,Yc),e.label(n,t*.71,-2.68,t*1.001,.46,.29,Yc,t>0?0:Math.PI),el(e,-t*.76,-2.68,t*.997,t,.426);for(let n of[-1,0,1])e.box(n*1.02,-1.63,t*.95,.058,1.28,.049,$),e.box(t*1.17,-1.63,n*.76,.046,1.28,.054,$);for(let n of $c)e.box(.54*n,-1.96,t*.971,.91,.046,.042,Jc,`iron`),e.box(.45*n,-2.926,t*.985,.439,.047,.036,Yc),e.box(t*1.168,-1.96,.428*n,.042,.042,.716,Jc,`iron`);e.rod([t*.68,-.93,0],[.04,-.18,0],.063,Jc,`steel`),e.cyl(t*.23,0,0,.107,.144,$,`iron`,`z`),e.box(0,-.99,t*.99,.28,.072,.064,0xffca86,`light`)}return e.box(0,-.096,0,.79,.21,.21,$),e.build(t,!1)}function al(e,t,n){let r=rl(t,n,70);bc(e,n,18,16),qc(e,r);let i=e=>10.8+.0011*e*e;for(let t of $c){let n=44*t;e.cyl(n,6.39,11,.57,12.78,5464688,`steel`,`y`,10,1),e.box(n,12.35,11,1.2,.55,8,$);for(let t of[8,14]){e.rod([n,9.36,11],[n,12.33,t],.14,Jc),e.box(n,12.55,t,4.6,.39,.35,Jc);for(let r=-3;r<=3;r++)e.cyl(n+r*.61,12.77,t,.245,.42,$,`iron`,`z`,9)}}for(let t of[8,14])for(let n=-52;n<52;n+=2)for(let r of[0,.42])e.rod([n,i(n)+r,t],[n+2,i(n+2)+r,t],r?.026:.039,$,`iron`,6);for(let t of $c){let n=t*19,r=-52*t;e.cyl(n,5,r,.93,10,Jc,`steel`,`y`,10,1.6),e.cyl(n,9,r,3,.45,$),e.ball(n,11,r,2.77,2.77,2.77,0xe5e6e1,`wall`),e.cyl(n-5,10,r,.106,20,$);for(let t=0;t<8;t++)e.cyl(n-5,6.63+t*1.63,r,.119,.83,Zc);e.cyl(n-5,20.2,r,.12,.21,0xff351a,`light`)}e.build(t,!1);let a=[`09`,`04`,`02`,`07`].map(e=>il(new o(n),t,e));return e=>a.forEach((t,n)=>{let r=(n%2?-1:1)*((e*2.68+(n%2?35:28)+Math.floor(n/2)*49)%98-49);t.position.set(r,i(r),n%2?8:14),t.rotation.x=Math.sin(e*.97+n*2)*.017})}var ol=2635328,sl=0xe09d31,cl=0xbabdb6,ll=3694698,ul=1055008,dl=0xc75329,fl=0xffbd63,pl=4587441,ml=8488840,hl=[-1,1];function gl(e,t){let n=new xe({uniforms:{clockTime:t.skyTime,storm:t.water},vertexShader:`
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
      }`}),a=i(e,new B(280,214,86,88),n,0,-3.1,-45);a.rotation.x=-r}function _l(t,n,i){t.environment=n.sky,t.fog=new pe(7837103,.006);let a=new we(cl,7432024,1.65),s=new Ke(fl,2);s.target.position.set(0,0,-20),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-58,right:58,bottom:-60,top:60,near:.2,far:195}),s.shadow.mapSize.set(2048,2048),s.shadow.normalBias=.024,s.shadow.bias=-18e-5,s.shadow.autoUpdate=!1,t.add(s,s.target,a);let c=e(t,0,-5,-55);rl(c,n),c.scale.set(3.24,.78,2.76),gl(t,n);let l=new o(n),u=(e,t,n,r,i,a,o=ol)=>l.box(e,t,n,r,i,a,o,`iron`),d=(e,t,n,r=fl,i=1.95)=>{l.ball(e,t,n,.125,.114,.125,r,`light`),l.plane(e,t,n+.16,i,i,r,`aura`)},f=(e,n,r,i,a,o)=>{let s=new xt(i,a,o);return s.position.set(e,n,r),t.add(s),s};l.box(0,-2.5,-68,226,5,8,4541267,`wall`),l.box(0,-2.5,-56,116,5,32,7503749,`wall`),l.box(0,-.055,-56,116,.11,32,0x9b9f9c,`road`),u(0,-.13,-39.98,116,.22,.18,ml);for(let e=-17;e<=17;e++){let t=e*3.11;l.box(t,-1.64,-39.91,2.95,2.9,.14,e%3?8025968:9275265,`wall`),u(t,-1.76,-39.7,1.06,2.56,.37,ul);for(let e of hl){u(t+.32*e,-1.76,-39.47,.061,2.56,.105,ol);for(let n=0;n<3;n++)l.cyl(t+e*.396,-.74-.86*n,-39.386,.047,.07,ml,`iron`,`z`,8)}e%2==0&&(l.cyl(t,.224,-40.6,.22,.48,sl,`iron`),l.cyl(t,.47,-40.6,.28,.095,sl),u(t,.065,-40.6,.86,.122,.67)),u(t,.57,-40.4,.047,1.18,.047,ml),e%3==0&&(u(t,.178,-39.85,.29,.55,.34,ol),d(t,.28,-39.65,fl,1.02))}for(let e of[.53,1.1])u(0,e,-40.4,106,.044,.044,0xa7a999);for(let e of[-20.32,-7.86,7.86,20.32]){for(let t of hl)u(e+t*.39,-1,-39.02,.066,4.1,.066,sl);for(let t=0;t<11;t++)u(e,.31-t*.32,-39,.84,.052,.065,sl);l.put(new $e(.36,.079,8,30),e+1.4,1.08,-40.23,dl);for(let t of hl)u(e+1.4+t*.35,1.08,-40.14,.151,.12,.024,cl)}for(let e of i.blocks){if(pn(l,e,4))continue;let{x:t,z:n,w:r,h:i,d:a,top:o,kind:s}=e,c=n+a*.5;if(s!==`receiver`&&s!==`reel`){if(l.box(t,o-i*.5,n,r,i,a,s===`gallery`?7504010:s===`radio`||s===`switch`?4805721:0xb1ada0,s===`deck`?`road`:[`switch`,`radio`,`pier`].includes(s)?`steel`:`wall`),s===`pier`){for(let e of hl)u(t+e*.69,.93,c,.098,i,.12);for(let e=0;e<4;e++)u(t,.39+e*.3,c+.028,1.28,.061,.04);u(t,i+.012,n,r+.045,.11,a+.045,ol),l.plane(t,.019,n,3.4,2.6,0,`shade`,0,!0)}if(s===`tower`){let e=Math.sign(t),i=t+e*.25;u(i,7.56,c+.055,3.36,2.76,.15,ul);for(let e=0;e<10;e++)l.box(i,6.46+e*.244,c+.218,3.19,.103,.327,e%3?5858915:6910828,`iron`,0,[.39,0,0]);for(let e of hl)u(i+e*1.64,7.56,c+.235,.104,2.78,.34),u(i,7.56+e*1.347,c+.21,3.4,.098,.51),l.rod([i+e*1.37,8.64,c+.31],[i+e*1.37,9.055,c+.776],.048,ml);u(i,9.099,c+.394,3.84,.135,.91,ll),u(i,5.207,c+.055,1.33,.728,.15,ol),l.label(t<0?`A`:`B`,i-.388,5.207,c+.145,.234,.299,0xbeb4a3),l.label(`05`,i+.147,5.207,c+.145,.535,.354,0xd4bc8b);for(let n of hl){l.cyl(i+n*.574,5.207,c+.15,.035,.053,ml,`iron`,`z`,6);let r=t-e*(2.23+n*.124);l.cyl(r,5.868,c+.121,.073,11.74,n===e?ll:ml,`iron`,`y`,8);for(let e=0;e<5;e++)u(r,1.31+e*2.3,c+.12,.247,.101,.296)}u(t,o,n,r+.21,.25,a+.16);for(let e of hl)u(t+e*2.76,5.92,c+.12,.16,12.16,.16,ml);for(let e of hl)u(t+e*.74,13.5,c-1,.13,3.2,.13);for(let e=0;e<9;e++)u(t,12.42+e*.275,c-1,1.58,.05,.06);u(t,15,c-1,2.23,.19,2.3),d(t,15.47,c-1,pl,3.8),d(t,3.8,c+.26)}}}for(let e=-2;e<=2;e++){let t=e*8.48;u(t,3.11,-51.38,7.88,6.21,.41),l.box(t,2.87,-51.15,7.42,5.45,.18,8554891,`steel`);for(let e=0;e<28;e++)u(t,.24+e*.195,-51.032,7.45,.044,.048,4605768);for(let e of hl)u(t+e*3.93,3.71,-50.91,.23,7.46,.56),u(t+e*3.93,.51,-50.61,.26,.94,.077,sl);u(t,5.96,-50.86,2.35,.13,.84),l.box(t,5.87,-50.48,1.94,.11,.085,fl,`light`),l.plane(t,5.85,-50.23,5.9,3.45,fl,`aura`),e%2==0&&f(t,5.62,-49.91,fl,62,13)}u(0,6.48,-50.94,45,.24,1.52);for(let e=-14;e<=14;e++)u(e*1.56,7.11,-50.25,.052,1.25,.063,ml);for(let e of[6.97,7.68])u(0,e,-50.25,44,.063,.063,ml);u(0,8.93,-55,46,.49,11,ll);for(let e=0;e<65;e++)u(e*.701-22.48,9.22,-55,.088,.21,11,3163210);l.box(12.91,9.96,-52,17.6,4.8,6.55,cl,`wall`),l.box(12.91,10.59,-48.62,17.46,2.66,.23,2503223,`glass`);for(let e=0;e<16;e++){let t=4.94+1.05*e;l.box(t,10.63,-48.43,.98,2.44,.072,e%4?0xf5c780:9729888,e%4?`light`:`glass`),u(t,9.65+e%3*.22,-48.32,.99,.75,.18,e%2?4606534:ol),u(t+.5,10.56,-48.29,.074,2.9,.125)}u(12.9,12.39,-52,18.51,.34,7.99,ll);for(let e=0;e<4;e++){let t=6.82+e*3.91;u(t,14.04,-51,.088,4.6-e*.42,.08),u(t,14.65,-51,1.34,.055,.08)}for(let e of hl){let t=34*e;for(let e of hl)u(t+4.35*e,3.85,-46,.51,7.69,.89,sl),u(t+4.35*e,.58,-46,.73,1.16,1.34);u(t,7.73,-46,10.11,.9,1.29,sl),u(t,7.21,-46,1.56,.7,1.24);for(let e of hl)u(t+e*.25,5.93,-46,.039,2.55,.065);u(t,4.59,-46,.62,.7,.61,sl);for(let t=0;t<9;t++)l.rod([e*(30+t*.39),.71+t*.96,-42],[e*(30+(t+1)*.39),.71+(t+1)*.96,-42],.12,t%2?dl:cl);for(let t=0;t<13;t++){let n=e*(32+5.41*t),r=2.4+t*13%7;l.box(n,r*.5,-68,5.36,r,8,6647929,`wall`);for(let e=0;e<4;e++)l.box(n+e-1.4,r-1.2,-63.93,.66,.56,.1,(t+e)%3?6644833:fl,(t+e)%3?`glass`:`light`)}}l.cyl(-61,7,-61,3.31,19,cl,`wall`,`y`,14,2.03),l.cyl(-61,13.2,-61,2.55,2.62,dl),l.cyl(-61,16.73,-61,3.6,.47,ol),l.cyl(-61,18,-61,2.1,2.37,0xfabb6c,`light`),l.cyl(-61,19.32,-61,2.6,1.3,ol,`iron`,`y`,16,.2),d(-61,18,-58.8,fl,7),l.box(0,-2.2,27,32,4.5,10,6911349,`wall`);for(let e=-9;e<=9;e++)u(e*1.68,3.853,22.14,.042,.68,.043,ml);u(0,4.183,22.14,30.34,.046,.053,ml);for(let e of hl)u(e*6.55,4.94,23,.25,4.1,.24),u(e*6.55,5.8,23.26,.095,.27,.62),d(e*6.55,5.57,23.46,fl,1.42);let p=-1.35,m=22.83;l.box(p,4.044,m,1.07,.62,.64,ul,`iron`,.038),l.box(p,4.06,23.162999999999997,.684,.314,.064,1060153,`glass`);for(let e=0;e<36;e++)l.box(-1.6400000000000001+e*.0166,4.044,23.200999999999997,.008,.043+.165*Math.sin(e*2.61)**6,.014,5627900,`light`);for(let e of hl){l.cyl(p+e*.43,4.08,23.189999999999998,.066,.085,8622746,`iron`,`z`);for(let t=0;t<6;t++)u(p+e*.39,3.19+t*.058,23.319999999999997,.29,.026,.019)}l.plane(-1.76,3.012,23,3.8,1.94,0,`shade`,0,!0),l.label(`RELAY`,-1.2530000000000001,4.27,23.159999999999997,.315,.048,cl),l.label(`BP-01`,-1.3,4.363,22.781,.31,.118,9678004,0,!0);for(let e of hl){l.box(p+.47*e,4.344,m,.091,.05,.613,ol,`gun`,.012),u(p+.351*e,4.06,23.191999999999997,.016,.346,.03,ml),u(p,4.06+e*.169,23.191999999999997,.71,.018,.03,ml),l.cyl(p+.431*e,4.08,23.244,.051,.031,ol,`gun`,`z`,24),l.cyl(p+.431*e,4.08,23.262999999999998,.038,.008,ul,`rubber`,`z`,24);for(let t=0;t<15;t++){let n=t*.34-.81;l.box(p+.431*e+Math.cos(n)*.083,4.08+Math.sin(n)*.083,23.162999999999997,.004,t%5?.009:.016,.014,cl,`plain`,0,[0,0,n-r])}l.box(p+.432*e,4.106,23.269,.005,.024,.007,sl,`light`);for(let t=0;t<7;t++)u(p+.534*e,3.919+.047*t,m,.036,.014,.433,5400181);for(let t of hl)l.box(p+.468*e,4.046+.252*t,23.147,.093,.074,.031,ol,`gun`,.007),l.cyl(p+.468*e,4.046+.252*t,23.165999999999997,.017,.016,ml,`iron`,`z`,6),l.cyl(p+.47*e,4.367,m+.224*t,.02,.019,ml,`iron`,`y`,6);u(p+.443*e,3.902,23.198999999999998,.027,.179,.06,ml),l.rod([p+.443*e,3.974,23.217],[p+.443*e,3.949,23.273999999999997],.014,ml)}for(let e=0;e<11;e++)l.box(-1.639+.058*e,3.807,23.177999999999997,.042,.042,.052,[4,8].includes(e)?dl:5664889,`gun`,.01);let h=new o(n);for(let e=0;e<7;e++)h.box(-1.6420000000000001+e*.027,4.271,23.163999999999998,.014,.019,.022,ol,`light`);for(let e=0;e<9;e++)l.cyl(-1.7400000000000002,4.365+e*.013,m,.031,.011,ml,`gun`);let g=e(t,p,4.061,23.22),_=new o(n);_.box(0,0,0,.003,.281,.007,0xc4f8ff,`light`),_.build(g,!1),l.cyl(-1.7400000000000002,4.65,m,.014,1.11,ol),l.label(`RX`,p,3.34,23.319999999999997,.26,.166,cl);for(let e=0;e<8;e++)l.put(new $e(.438,.051,6,32),-2.51,3.076+e*.1,22.88,ul,`iron`,[r,.014*e,.02]);for(let e of hl){let t=e*5.57;l.box(t,3.008,26.99,.442,.012,8.864,ul,`iron`);for(let e=0;e<78;e++)u(t,3.023,22.652+e*.113,.401,.023,.053,ml);for(let t=0;t<17;t++)l.box(e*5.932,3.011,23.05+t*.47,.115,.024,.316,sl,`plain`,0,[0,.43*e,0]);if(e===1)for(let e=0;e<4;e++){let t=3.43+e*.26;l.cyl(0,t,31.284,.091,13.67,e%2?ml:ll,`gun`,`x`);for(let e of[-6,-4,-2,0,2,4,6])l.cyl(e,t,31.284,.115,.126,ol,`iron`,`x`)}u(e*4.85,4.6,31.338,.141,3.03,.22,ol),u(e*4.85,5.93,31.055,1.82,.151,.511,ml),l.box(e*4.85,5.84,31.019,1.67,.079,.16,fl,`light`),l.plane(e*4.85,5.785,30.854,2.07,.67,fl,`aura`,Math.PI)}u(0,5.262,31.411,2.13,.42,.095,ol);for(let e of hl)l.cyl(e*.965,5.262,31.356,.024,.052,ml,`iron`,`z`,6);l.label(`PORT AUTHORITY`,0,5.262,31.346,1.696,.202,0xbeb7a6,Math.PI),l.label(`KEEP CLEAR`,4.564,3.027,26.254,1.635,.249,sl,Math.PI,!0);let v=4.5,y=27.45;l.plane(v,3.015,y,3.9,2.69,0,`shade`,0,!0),l.box(v,3.048,y,1.57,.085,1.147,ol,`iron`,.02),l.box(v,4.051,y,1.43,.081,1.057,ll,`iron`,.022),l.box(v,3.91,26.944,1.219,.284,.052,ol,`iron`,.011),l.label(`GATE`,4.719,3.918,26.909,.47,.141,cl,Math.PI),l.label(`05`,4.25,3.913,26.909,.252,.203,sl,Math.PI),l.label(`CONTROL`,4.69,3.51,26.949,.46,.073,cl,Math.PI);for(let e of hl){for(let t of hl)l.cyl(v+e*.714,3.098,y+t*.477,.033,.032,ml,`iron`,`y`,6),l.cyl(v+e*.54,3.91+.099*t,26.904,.015,.03,ml,`iron`,`z`,6);l.box(v+.647*e,3.577,26.942,.057,.9,.056,ml,`iron`,.011),l.box(3.795,3.58,y+.456*e,.054,.885,.069,ml,`iron`,.009)}for(let e=0;e<6;e++)u(4.279,3.249+e*.071,26.94,.414,.026,.07,ol);l.box(3.8,3.573,y,.088,.779,.79,ol,`iron`,.016),l.cyl(3.735,3.688,y,.193,.047,ul,`iron`,`x`,32),l.cyl(3.698,3.688,y,.175,.042,0xaeafa2,`plain`,`x`,32);for(let e=-7;e<=7;e++){let t=e*.305;l.rod([3.674,3.688+.13*Math.cos(t),y+.13*Math.sin(t)],[3.674,3.688+.159*Math.cos(t),y+.159*Math.sin(t)],.005,e<5?ol:dl)}l.cyl(3.654,3.688,y,.028,.049,ml,`iron`,`x`,9);let b=e(t,3.662,3.688,y),x=new o(n);x.box(0,.066,0,.009,.131,.013,dl),x.build(b,!1),u(3.742,3.322,y,.048,.126,.648,ul);for(let e=0;e<11;e++)h.box(3.708,3.323,27.195999999999998+e*.051,.019,.057,.032,ol,`light`);let S=vc(t,h,18);for(let e=0;e<3;e++)l.cyl(4.544+e*.145,3.326,26.924,.053,.064,ul,`iron`,`z`),l.cyl(4.544+e*.145,3.326,26.882,.042,.041,[dl,fl,pl][e],e===1?`light`:`iron`,`z`);let C=e(t,v,4.16,y);C.rotation.set(-.46,-2.16,0,`YXZ`),l.cyl(v,4.129,y,.236,.18,ol,`gun`,`y`,24),x.cyl(0,0,.088,.19,.339,ll,`gun`,`z`,18),x.cyl(0,0,.273,.205,.065,ml,`iron`,`z`,24),x.cyl(0,0,.357,.109,.113,ul,`gun`,`z`,18);for(let e=0;e<8;e++){let t=e*Math.PI/4;x.cyl(.162*Math.cos(t),.162*Math.sin(t),.318,.02,.041,ol,`iron`,`z`,6)}x.build(C,!1);let w=e(C,0,0,.506);x.put(new $e(.338,.032,12,48),0,0,0,dl,`gun`);for(let e=0;e<6;e++){let t=e*Math.PI/3;x.rod([0,0,-.043],[.338*Math.cos(t),.338*Math.sin(t),0],.017,dl,`gun`,8,.027),x.ball(.315*Math.cos(t),.315*Math.sin(t),.001,.041,.041,.033,dl,`gun`)}x.cyl(0,0,-.083,.053,.208,ml,`iron`,`z`),x.cyl(0,0,-.012,.088,.105,dl,`gun`,`z`,24),x.cyl(0,0,.05,.056,.039,ol,`iron`,`z`,6),x.cyl(0,0,.077,.031,.019,ml,`iron`,`z`,12),x.cyl(.336,0,.064,.018,.141,ml,`iron`,`z`),x.cyl(.336,0,.151,.031,.104,ul,`rubber`,`z`),x.cyl(.336,0,.211,.027,.02,sl,`iron`,`z`),x.build(w,!1),f(-2.55,5.12,23.4,fl,4.6,5.5);let T=f(3.27,4.55,26.428,0xffab60,0,3.44),E=f(p,4.34,23.319999999999997,4774655,3,2.2),D=ls();l.build(t,!0,D);let O=e(t,0,0,-50.55),k=new o(n);for(let e=0;e<19;e++)k.box((e-9)*.4,3.34,0,.4,.35,.26,e%2?sl:ul);return k.build(O,!1),{sky:a,marks:D,sun:s,update(e,t){let n=Mt(e),r=e.stage===2&&!n?e.disarm/e.duration:0;w.rotation.z=-r*Math.PI*2,b.rotation.x=-1.71+r*3.021,O.position.y=-2.92*r,g.position.x=p+.314*(e.tuned&&!n?1:e.disarm?2*e.disarm/e.duration-1:Math.sin(t*2.8));let i=e.stage===2&&!n,a=e.trial?.relay&&e.stage===2&&wt(e)<=5,o=n?1-e.disarm/e.duration:e.relayCleared?0:e.tuned?1:e.disarm?e.disarm/e.duration:.56;for(let e=0;e<7;e++)S.set(e,e<Math.round(o*7)?n?0xff904b:pl:ol);for(let e=0;e<11;e++)S.set(e+7,i?e<Math.round(11*r)?9822658:e===10?a?0xff7043:fl:ol:ol);S.commit(),E.color.setHex(n?0xff8b49:4774655),E.intensity=e.tuned&&!n?.35:2.66+1.41*Math.sin(t*4),T.color.setHex(a?0xff6032:0xffab60),T.intensity=i?3.67+.67*Math.sin(t*5.1):1.74}}}var vl=2635067,yl=0xa1b1ae,bl=0xffab48,xl=1120543,Sl=0xcc5324,Cl=0xe2e3dd;function wl(t,n,a,s,c,l){let u=e(t,a,s,c),d=e(u),f=new o(n);d.scale.setScalar(l);let p=new ot(Array.from({length:11},(e,t)=>new Le(t*.5,t*t*.016)),32),m=i(d,p,new x({color:0xedebe1,metalness:.19,roughness:.63,side:2}));m.receiveShadow=!0;for(let e=0;e<32;e++){let t=e*Math.PI*2/32,n=Math.cos(t),r=Math.sin(t);f.rod([n*.53,-.33,r*.53],[5*n,1.62,5*r],.048,yl,`iron`,5),e%8==0&&f.rod([5*n,1.61,5*r],[0,4.7,0],.051,vl)}for(let[e,t,n]of[[5,1.62,Cl],[4.94,1.49,Sl],[3.02,.38,yl]])f.put(new $e(e,.074,5,32),0,t,0,n,`gun`,[r,0,0]);return f.cyl(0,4.7,0,.36,.67,vl,`gun`),f.cyl(0,5.1,0,.34,.18,Sl),f.cyl(0,-.35,0,.86,.69,vl),f.build(d,!1),d.rotation.x=1.1,u}var Tl=[-1,1],El=6715002;function Dl(e,t,n,r,i,a,o){let s=(a-.087)/o;e.box(t,n,r,i,a,.1,xl);for(let a=0;a<o;a++)e.box(t,n+(a-(o-1)/2)*s,r+.069,i-.109,s*.37,s*.91,El,`plain`,0,[.42,0,0]);e.box(t,n+a*.5,r+.036,i+.049,.049,.219,yl,`steel`)}function Ol(e,t,n,r,i){let a=i?3.4:2.36;e.box(t,a/2,n-.056,r,a,.215,vl);for(let o of Tl){let s=t+o*r/4;e.box(s,a/2,n+.067,r/2-.078,a-.095,.071,i?7111562:0xb6bdb7),e.box(s,.174,n+.117,r/2-.132,.235,.056,El,`steel`),e.box(t+o*.118,1.014,n+.123,.052,.302,.05,vl,`iron`),i&&(fn(e,s,2.34,n+.154,0,r*.368,.49,7046540,2634811,`glass`),e.box(s,2.07,n+.128,r*.393,.064,.086,yl))}e.box(t,a+.081,n+.143,r+.238,.159,.346,El,`steel`),e.box(t,a-.004,n+.229,r*.623,.036,.084,0xe1c59a,`light`)}function kl(e,t){let{x:n,z:r,w:i,top:a,d:o}=t,s=t.kind===`wing`,c=r+o/2,l=a-2.515,u=1.78,d=l+u/2,f=s?4:12,p=(i-.812)/f,m=Math.sign(n);e.box(n,l/2,r-(s?0:.06),i,l,o-(s?0:.12),0xacb2ac,`wall`),e.box(n,d,r-.149,i,u,o-.298,3292993),e.box(n,a-.3675,r,i,.735,o,9083031,`steel`),e.box(n,a+.037,r,i+.286,.217,o+.536,vl,`steel`),e.box(n,a-.127,c+.141,i+.305,.074,.283,yl,`iron`),e.box(n,l-.044,c+.051,i,.138,.416,El,`steel`),e.box(n,.133,c-.061,i,.266,.228,El,`steel`);for(let t of Tl){let r=n+t*(i/2-.22);e.box(r,d,c-.103,.44,u,.346,El),s||e.box(r,l/2,c-.054,.44,l,.213,El),e.box(r,a/2,c+.078,.179,a,.132,vl,`steel`),e.box(r,a-.403,c+.142,.386,.174,.204,0xc6864e),e.box(r,.373,c+.066,.308,.746,.158,6780022,`steel`)}for(let t=0;t<f;t++){let r=n+(t-(f-1)/2)*p,i=s?t===(m>0?3:0):[0,3,8,11].includes(t),a=s?t===1:[1,4,5,9].includes(t);if(e.box(r-p/2,d,c-.092,.097,u,.401,El),i)Dl(e,r,d,c-.063,p-.089,1.724,9);else{if(fn(e,r,d,c-.266,0,p-.065,1.73,a?0xba9771:8428457,a?5258545:2570564,a?`light`:`glass`),e.box(r,d+.371,c-.052,p,.064,.187,vl),e.box(r,d,c-.082,.063,u,.21,vl),a){e.box(r,d+.615,c-.24,p*.704,.051,.069,0xe6c999,`light`);let n=r+p*(t%2?-.231:.205);e.box(n,d-.651,c-.232,p*.358,.444,.101,4475465)}if(t%3==2)for(let t=0;t<4;t++)e.box(r,d+.677-t*.148,c-.182,p-.083,.077,.111,9017497)}}if(s){Ol(e,n-1.583*m,c,4.129,!0);for(let t of[1.323,4.831])Dl(e,n+m*2.161,t,c+.014,2.796,1.369,7);e.box(n,5.864,c+.035,i,.115,.158,9398606,`steel`);let t=n+m*.575;for(let n of Tl)e.cyl(t+n*.122,2.95,c+.09,.056,5.9,n>0?yl:9659722,`iron`,`y`,7),e.box(t,2.951+n*1.872,c+.087,.466,.085,.182,vl);if(m>0){let t=n-2.191;e.box(t,4.436,c+.032,2.058,.5,.081,vl,`steel`),e.label(`ARRAY 16`,t,4.436,c+.081,1.716,.297,0xc8c5ad)}e.cyl(n,10.081,r,2.63,2.725,vl,`steel`),e.cyl(n,12.379,r,1.232,2.136,yl,`iron`),e.cyl(n,13.619,r,.921,.604,El,`steel`);for(let t of Tl)e.cyl(n,11.315+t*.131,r,2.691,.155,t<0?El:9853755,`iron`),e.box(n+t*.674,13.822,r,.285,.782,.697,vl,`iron`)}else{for(let t=-5;t<=5;t++){let n=t*3.005;fn(e,n,1.483,c+.012,0,2.983,2.461,t%2?0xdadcd1:0xd2d9d6,9608088,`plain`),e.box(n,2.65,c-.012,2.986,.081,.256,yl)}for(let t of[-12.024,3.005,12.024])Ol(e,t,c,2.585,!1);e.box(0,2.781,c+.155,2.31,.181,.444,vl,`steel`);for(let t of Tl){let n=t*7.55;e.box(n,2.781,c+.155,3.262,.177,.446,vl,`steel`);for(let t of Tl)e.box(n+t*1.4,2.621,c+.161,.094,.411,.075,El,`iron`,0,[.741,0,0]);let i=t*9.893;e.box(i,a+.214,r,8.1,.223,2.564,vl,`steel`),e.box(i,a+.487,r-.785,7.14,.473,.49,El,`steel`);for(let n of Tl){let o=i+n*1.969,s=n===t?1.174:.891;e.box(o,a+.298+s/2,r,3.107,s,1.951,8952215,`steel`),Dl(e,o-.351*t,a+.286+s/2,r+.952,1.917,s*.78,5),e.box(o,a+.315+s,r,3.225,.085,2.106,yl),e.cyl(o,a+s+.417,r,.718,.188,vl,`iron`,`y`,12)}}}}function Al(e,t,n){let r=new o(t),i=n.z+n.d/2+.383;for(let e of Tl)r.box(e*7.55,2.781,i,1.96,.089,.061,Cl,`light`);for(let e=-2;e<=2;e++)r.box(e*.403,2.781,i,.323,.091,.061,Cl,`light`);let{lens:a,set:s,commit:c}=vc(e,r,7);return(e,t)=>{let n=e.trial;if(a.visible=!!(n?.witnesses||n?.lock||t),!a.visible)return;let r=n?.witnesses&&e.dossier.has(4),i=n?.witnesses&&e.dossier.has(5),o=n?.lock?Math.min(5,e.dossier.size):0,l=n?.lock?qt(e)?5:Math.min(4,Math.floor(5*e.lockTime/n.lock)):0,u=n?.lock&&e.stage===2?Math.ceil(5*wt(e)/n.window):0,d=4740693,f=0xf3ba68,p=8772035,m=0xf16b3b;s(0,t?m:r?p:n?.witnesses?f:d),s(1,t?m:i?p:n?.witnesses?f:d);for(let r=0;r<5;r++){let i=r<l?p:r<o?f:d;s(2+r,t?n?.lock&&e.stage===2&&r>=u?d:m:i)}c()}}function jl(t,n,r){t.environment=n.sky,t.fog=new pe(0x9aafb3,.006);let i=new we(Cl,9404021,1.55),a=new Ke(bl,3);a.target.position.set(0,0,-21),a.castShadow=!0,Object.assign(a.shadow.camera,{left:-65,right:65,bottom:-58,top:58,near:.1,far:200}),a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.029,a.shadow.bias=-18e-5,a.shadow.autoUpdate=!1,t.add(i,a,a.target);let c=e(t,0,-1,-22);rl(c,n),c.scale.set(2.3,1.39,2.5);let l=new o(n);bc(l,n);let u=l.build(t,!1);u.position.set(0,-4,-17),u.scale.set(1.4,1.3,1.75);let d=new o(n);Ml(t,n,d),d.box(0,-13,-53,67,26,30,7895664,`wall`),d.box(0,-.081,-53,68,.16,30,0xc4c9c4,`road`),d.box(0,-12,31,36,24,24,9608856,`wall`),d.box(0,-21,0,268,1,282,3755094,`glass`);let f=[];function p(e,n,r,i,a=49){let o=new xt(i,a,13);o.position.set(e,n,r),t.add(o),d.plane(e,n,r,2.124,1.608,i,`aura`)}for(let e of r.blocks){if(pn(d,e,3))continue;let{x:r,z:i,w:a,d:o,h:s,top:c,kind:l}=e,u=l===`deck`;if([`wing`,`hut`].includes(l))kl(d,e),l===`wing`&&f.push(wl(t,n,r,14.04,i,1.35));else{if(d.box(r,c-s/2,i,a,s,o,u?0x9a9d9b:l===`crate`?8483676:0xa5b1b4,u?`road`:l===`crate`?`steel`:`wall`),l===`crate`){let e=i+o/2,t=s<2;for(let t of Tl){let n=r+t*a*.38;d.box(n,s*.5,i,.112,s+.032,o+.078,vl,`steel`),d.box(n,s-.287,e+.046,.158,.223,.052,yl,`iron`),d.box(n,s-.298,e+.076,.078,.108,.035,vl)}d.box(r,s-.123,i,a+.024,.176,o+.044,t?6781045:9204309,`steel`),d.box(r,.102,i,a+.02,.201,o+.051,vl,`steel`),d.box(r,s*.71,e+.018,.467,.134,.051,xl,`steel`),d.box(r,s*.71,e+.044,.331,.046,.061,El,`iron`),r<-5&&d.box(r-.572,.505,e+.008,.414,.221,.033,0xada788),d.plane(r,.035,i,a*2.1,o*2.3,0,`shade`,0,!0)}if(l===`lip`){d.box(r,c+.019,i,a+.02,.063,o+.04,vl,`steel`);let e=i+o/2;d.box(r,c-.141,e,a,.173,.073,6713970,`steel`);for(let t=-a/2+.258;t<a/2;t+=2.611){let n=r+t;d.box(n,c-.308,e+.027,.169,.536,.066,vl,`steel`),d.cyl(n,c-.451,e+.066,.037,.033,yl,`iron`,`z`,6),d.box(n,c-.129,e+.061,.119,.108,.024,0xc89555)}}if(l===`post`&&(d.box(r,c,i,1.45,.44,.68,vl,`steel`),d.box(r,c,i+.36,1.28,.32,.07,0xffdf99,`light`),p(r,c-.165,i+.52,0xe9c294,38)),l===`console`){d.box(r,c+.11,i,1.23,.218,.54,xl,`gun`,.05),d.box(r,c+.38,i+.12,1.06,.52,.09,vl,`iron`,.024),d.box(r,c+.38,i+.066,.91,.397,.04,535865,`glass`),d.label(`UPLINK`,r,c+.39,i+.032,.74,.164,7796731,Math.PI),d.box(r,c-.57,i-.421,1.34,.89,.053,5135452,`steel`);for(let e of[-1,1]){d.box(r+e*.72,c-.55,i,.084,1.07,.87,vl,`steel`),d.box(r+e*.72,c-.21,i-.45,.084,.156,.055,Sl),d.cyl(r+e*.59,c+.39,i+.203,.013,.65,vl,`iron`),d.cyl(r+e*.59,c+.79,i+.203,.007,.24,xl,`iron`);for(let t=0;t<3;t++)d.cyl(r+e*.59,c+.12+t*.056,i+.203,.021,.033,yl,`iron`);for(let t=0;t<5;t++)d.box(r+e*.34,c-.35-t*.094,i-.456,.43,.048,.051,xl,`iron`);for(let t of[-1,1])for(let n of[-1,1])d.cyl(r+e*.338+t*.249,c-.56+.356*n,i-.455,.021,.023,yl,`iron`,`z`,6)}for(let e=0;e<6;e++)d.box(r-.225+e*.09,c+.235,i-.069,.064,.022,.044,yl,`gun`,.004),d.box(r-.225+e*.09,c+.249,i-.063,.029,.002,.008,xl);for(let e=0;e<2;e++){let t=t=>[r-.59-.42*(1-Math.cos(Math.PI*t/24)),c+.12-1.17*t/24,i+.018+e*.14-.28*Math.sin(t*Math.PI/24)];for(let n=0;n<24;n++)d.rod(t(n),t(n+1),.021,e?Sl:xl,`rubber`,8)}d.label(`BP-01`,r,c-.184,i-.458,.31,.071,0xe4dcc1,Math.PI),p(r,c+.63,i-.2,3131361,5);for(let e=0;e<10;e++)d.box(r-.54+e*.117,c+.224,i-.15,.083,.016,.085,e%4?yl:bl)}}}for(let e of[-1,1]){let t=30*e;for(let e=0;e<3;e++){let n=2*Math.PI*e/3,r=n+2*Math.PI/3;for(let e=0;e<11;e++){let i=(e,n)=>[t+Math.cos(e)*(1.25-n*.029),n,-43+Math.sin(e)*(1.25-n*.029)],a=e*2.3,o=e%2?Cl:Sl;d.rod(i(n,a),i(n,a+2.3),.112,o),d.rod(i(n,a),i(r,a+2.3),.054,o),d.rod(i(n,a),i(r,a),.071,o)}}d.cyl(t,25.51,-43,.184,.66,0xff4121,`light`),d.plane(t,25.51,-43,5,5,0xff3110,`aura`);let n=e*9.93;d.box(n,6.86,32.6,.28,13.72,.28,vl,`steel`),d.box(n,13.51,32.6,3.09,.19,.24,vl,`steel`),d.box(e*30.93,17.72,-43,3.13,.18,.25,vl,`steel`);for(let e of[-1,1])d.rod([n,11.81,32.6],[n+e*1.24,13.44,32.6],.055,vl,`iron`),d.rod([n,7.43,32.6],[n+e*2.9,0,33.5],.034,yl,`iron`);for(let t=0;t<4;t++)for(let[n,r,i]of[[e*(9+t*.62),13.8,32.6],[e*(30+t*.62),18,-43]]){d.cyl(n,r-.136,i,.046,.317,yl,`iron`);for(let e=1;e<4;e++)d.cyl(n,r-.061*e,i,.084,.032,4744293,`glass`)}for(let t=0;t<4;t++){let n=n=>[e*(30-n*.5+t*.62),18-6.82*Math.sin(Math.PI*n/42)-n*.1,-43+n*1.8];for(let e=0;e<42;e++)d.rod(n(e),n(e+1),.025,xl,`iron`,5)}for(let t=-18;t<=18;t++)d.box(t*1.35,.016,-49+e*7.4,1,.022,.081,0xf5dbac);for(let t=0;t<4;t++){let n=e*(6.19-t*.139);d.cyl(n,6.092,26.58,.049,7.66,vl,`iron`,`z`);for(let e=0;e<6;e++)d.cyl(n,6.092,23+e*1.32,.057,.091,yl,`iron`,`z`)}d.box(0,6.007,26+e*2.66,12.68,.012,.057,0xd7b57e),d.box(e*4.5,6.006,26,.046,.01,6.99,0xdaab60),d.box(e*5,8.63,31.32,1.57,.12,.15,0xffb94e,`light`)}for(let e=-16;e<=16;e++){let t=e*2;if(d.cyl(t,.51,-38.49,.037,1.01,yl),e<16)for(let e of[.54,1.02])d.cyl(t+1,e,-38.49,.031,2,vl,`iron`,`x`);d.box(t,.042,-38.24,.98,.073,.21,e%2?xl:0xdfac45)}for(let e=0;e<63;e++)d.box(-15.52+e*.5,6.009,22.72,.22,.018,.31,0xc89f5e,`plain`,0,[0,-.58,0]),d.box(-15.52+e*.5,6.012,30.54,.39,.018,.29,vl,`steel`);for(let e=0;e<9;e++)d.box(0,6.004,23.24+e*.89,12.98,.008,.012,vl);let m=ls();d.build(t,!0,m);let h=new xt(0xff3917,0,16,2);h.position.set(0,3.8,-55),t.add(h);let g=Al(t,n,r.blocks.find(e=>e.kind===`hut`)),_=[];for(let e=0;e<14;e++){let r=new fe(new s({map:n.glow,color:0xa3b5c4,transparent:!0,depthWrite:!1,opacity:.16}));r.position.set((e-7)*10,-8-e%4*1.86,-10+Math.sin(e)*13),r.scale.set(59,16,1),t.add(r),_.push(r)}return{marks:m,sun:a,sky:i,update(e,t){let n=!!(e.alertTime||e.stage===2);g(e,n),h.intensity=n?81+29*Math.sin(t*4.5):0,f.forEach((e,n)=>e.rotation.y=(n?-.59:.61)+.32*Math.sin(t*.11+n*1.25)),_.forEach((e,n)=>e.position.x=(n-7)*10+Math.sin(.08*t+n)*9)}}}function Ml(e,t,n){let a=new _t({map:t.road.map,vertexColors:!0,side:2});function o(t,n,r,o,s,c,l,u=!1){let d=Math.ceil(o/.48),f=new B(o,1,d,38),p=f.attributes.position;for(let e=0;e<p.count;e++){let t=(Math.floor(e/(d+1))/38)**1.32,n=p.getX(e),r=n+l,i=Math.sin(.41*r+t*.9)+.64*Math.sin(.79*r+2.63*t)+.33*Math.cos(2.16*r+2*t),a=Math.sin(t*29+1.17*i+.22*r)+.57*Math.sin(t*52+.67*r+i)+.62*Math.sin(.21*r+t*8),o=Math.sin(51*r+14*t)*.12+Math.sin(9*r+79*t)*.067,m=(u?1.6:0)+t*(u?10:4.4)+.83*Math.min(1,t*8)*Math.sin(.6*r+t*5.4)+(1.29*i+.34*a+o)*Math.min(1,t*9)+Math.min(1,6*t)*2.45,h=s+(c-s)*t+(u?1.3*i+.6*Math.cos(.26*r):.72*i+.14*a+o)*Math.min(1,t*7);f.attributes.uv.setXY(e,n*.187+.078*a+.079*m,h*.239-m*.142+.182*o),p.setXYZ(e,n+o,h,m)}f.computeVertexNormals();let m=f.attributes.normal,h=[];for(let e=0;e<m.count;e++){let t=Math.max(0,m.getY(e)),n=Math.max(0,1+p.getY(e)/23),r=(.63+1.14*Oe.smoothstep(t+.19*Math.cos(p.getX(e)*4.7),.41,.88))*(.31+.69*n)*(.91-.38*m.getX(e));h.push(.79*r,.897*r,r)}f.setAttribute(`color`,new j(h,3));let g=i(e,f,a,t,0,n);g.rotation.y=r}o(0,-37.98,0,68,-.66,-22.5,1),o(0,18.99,Math.PI,37,-.44,-22,3),o(0,-67.5,0,157,-3.7,-24,11,!0),n.box(0,-.42,-37.57,68.2,.83,.55,4674912,`wall`);for(let e of[-1,1]){n.box(e*68,-13.92,-16,68,19.72,175,4608091,`wall`),n.box(0,-13.91,-91,148,19.74,49,3753555,`wall`),o(33.83*e,-14,-e*r,108,-3.57,-23,5+e,!0),o(33.6*e,-52,e*r,30,-.47,-22,13+e);for(let t=0;t<5;t++){let r=e*(4.28+t*6.65);n.box(r,-.96,-37.39,.48,1.91,.704,yl,`wall`),n.box(r,-.39,-37.1,1.11,.22,.324,vl,`iron`),n.box(r,-.403,-36.925,.78,.107,.057,bl,`light`)}}}var{smoothstep:Nl,clamp:Pl}=Oe;function Fl(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}function Il(e){let t=[],n=[],r=[],i=[];for(let a of[-1,1]){let o=Fl(718+a),s=e.blocks.find(e=>e.kind===`district`&&e.z===a*33.2);if(!s)continue;let c=e.blocks.filter(e=>e===s||e.kind===`goods`&&Math.abs(e.x)<7&&Math.abs(e.z-s.z)<2),l=new Float32Array(13041).fill(-.018),u=new Float32Array(13041);for(let e=0;e<81;e++)for(let t=0;t<161;t++){let n=a*(t*.1-7),r=a*(29+e*.1),i=t+e*161;for(let e of c){let t=Math.abs(n-e.x)-e.w*.5,a=Math.abs(r-e.z)-e.d*.5;if(Math.max(t,a)>.64||Math.max(t,a)<-.12)continue;let c=Math.hypot(Math.max(0,t),Math.max(0,a)),d=e===s&&a>-.12?Nl(Math.abs(n-e.x),1.9,2.32):1;if(!d)continue;let f=Pl(.49+.21*Math.sin(3.2*n+2.4*r)+.16*Math.sin(5.9*n-7.2*r)+.14*Math.sin(13.7*n+11.9*r)+.2*(o()-.5),0,1),p=1-Nl(c,.07,.315+.14*f),m=1-Nl(c,.22,.42+.21*f),h=d*(((e===s?.075:.052)+.144*f)*p+.031*m)-.018;if(h<=l[i])continue;l[i]=h;let g=Nl(c,.025,.176);u[i]=1-.22*(Nl(h,0,.018)*(1-Nl(h,.02,.112)))+Nl(h,0,.066)*(-.35+.31*g+.13*f)}}let d=new Int32Array(l.length).fill(-1),f=e=>{if(d[e]!==-1)return d[e];let i=a*(e%161*.1-7),o=a*(29+Math.floor(e/161)*.1),s=u[e]||1;return d[e]=t.length/3,t.push(i,l[e],o),n.push(.5+i/85,.5-o/97),r.push(s,s,s),d[e]};for(let e=0;e<80;e++)for(let t=0;t<160;t++){let n=t+e*161;if(Math.max(l[n],l[n+1],l[n+161],l[n+161+1])<=0)continue;let r=f(n),a=f(n+161),o=f(n+1),s=f(n+161+1);i.push(r,a,o,o,a,s)}}let a=new Pe;return a.setAttribute(`position`,new j(t,3)),a.setAttribute(`color`,new j(r,3)),a.setAttribute(`uv`,new j(n,2)),a.setIndex(i),a.computeVertexNormals(),a}function Ll(){let e=Fl(9329),t=new Float32Array(294912),n=(e,n,r,i,a,o)=>{let s=Math.cos(a),c=Math.sin(a),l=(e+8)*48,u=(n-34)*48,d=Math.ceil(Math.max(r,i)*48);for(let e=Math.max(0,Math.floor(u-d));e<Math.min(384,u+d);e++)for(let n=Math.max(0,Math.floor(l-d));n<Math.min(768,l+d);n++){let a=(s*(n-l)-c*(e-u))/(48*r),d=(c*(n-l)+s*(e-u))/(48*i),f=1-a*a-d*d;f>0&&(t[e*768+n]+=o*Math.min(1,2*f))}};for(let[t,r,i]of[[-7.5,37.2,15],[7.5,36.6,12],[-3.7,40.1,11],[3.7,39.6,10],[-1.05,41.7,13]]){let a=1+(e()-.5)*.88;for(let o=0;o<i;o++){let s=(o+.3)/i,c=Math.atan2((t-a)*(s+.09),(r-34.9)*(1-s*.66)),l=(o%2?-.128:.128)+(e()-.5)*.143,u=a+(t-a)*s*s+Math.cos(c)*l,d=34.91+(r-34.91)*s*(1.57-.57*s)-Math.sin(c)*l,f=(.55+.4*e())*(1-.41*s);n(u,d,.41,.56,c,.13*f),n(u,d,.072,.103,c,f),n(u-.143*Math.sin(c),d-.143*Math.cos(c),.063,.06,c,.89*f);for(let t=0;t<12;t++)n(u+(e()-.5)*.75,d+(e()-.5)*.6,.02+e()*.12,.04+e()*.16,c,.24*e())}}for(let t=0;t<410;t++){let t=(e()-.5)*3.84,r=e()**2;n(1+t,34.62+r*1.21,.018+e()*.095,.017+e()*.07,e()*3,.26*e()*(1-r))}for(let t=0;t<545;t++){let t=e()*10.6-5.54;n(t,(t<-3.05?35.61:34.52)+.16+e()**2*1.07,.018+e()*.049,.022+e()*.073,e()*6.28,.4*e())}let r=new Uint8Array(1179648);for(let n=1;n<383;n++)for(let i=1;i<767;i++){let a=n*768+i,o=Nl(Math.min(i,n,768-i,384-n),0,20),s=Math.min(1,t[a]*o*(.67+.51*e()));r[a*4]=Math.round(s*255),r[a*4+1]=128+Pl(59*o*(t[a+1]-t[a-1]),-71,71),r[a*4+2]=128+Pl(59*o*(t[a-768]-t[a+768]),-71,71),r[a*4+3]=255}let i=new _e(r,768,384);return i.name=`Grove / compressed snow`,i.minFilter=Ne,i.magFilter=at,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}function Rl(e){if(e.id===7)return Il(e);let t=[],n=[],r=[],i=[],a=896+e.id,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296,s=new Set([`district`,`goods`,`lodge`,`hall`,`plant`,`filter`,`warehouse`,`container`,`bank`,`wall`,`bay`,`cover`]);for(let a of e.blocks)if(!(a.bottom>0||!s.has(a.kind)))for(let e of[!0,!1])for(let s of[-1,1]){let c=e?a.w:a.d;if(c<1.95||a.kind===`wall`&&(e?s*a.z>0:s*a.x>0))continue;let l=o()*6.28,u=Math.ceil(c/.53),d=t.length/3;for(let f=0;f<=u;f++){let p=c*f/u,m=p-c*.5,h=Math.min(1,f*.53,(u-f)*.53),g=h*(.48+.32*o()+.21*Math.sin(p*1.26+l)+.13*Math.sin(p*3.22+l)),_=Math.max(.01,(s===1?.165:.125)*g),v=.13+.36*g;for(let c=0;c<4;c++){let l=[-.045,.098,v*.74,v+.066][c],u=[_*.84,_,_*.31,-.023][c]-.024*(1-h),p=a.x+(e?m:s*(a.w*.5+l)),g=a.z+(e?s*(a.d*.5+l):m);t.push(p,u,g);let y=[.42,.82,.68,.32][c]*(.84+.16*o());if(n.push(y*.83,y*.91,y),r.push(p*.52,g*.52),f===0||c===0)continue;let b=d+f*4+c;e===s>0?i.push(b-5,b-4,b-1,b-1,b-4,b):i.push(b-5,b-1,b-4,b-1,b,b-4)}}}let c=new Pe;return c.setAttribute(`position`,new j(t,3)),c.setAttribute(`uv`,new j(r,2)),c.setAttribute(`color`,new j(n,3)),c.setIndex(i),c.computeVertexNormals(),c}function zl(e,t,n){let r=n.id===7?t.loam:t.windrow??=new x({roughness:.92,vertexColors:!0,normalMap:t.road.normalMap,normalScale:new Le(.4,.4)}),i=new W(Rl(n),r);return i.name=`Snow / roadside banks`,i.receiveShadow=!0,i.visible=!1,e.add(i),i}var Bl=[-1,1],Vl=e=>()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296;function Hl(e){let n=Vl(83815),r=t(1024,1024,e=>{let t=(t,n,r,i,a,o)=>{e.beginPath(),e.moveTo(r,i),e.lineTo(a,o),e.strokeStyle=t,e.lineWidth=n,e.stroke()};e.fillStyle=`#533924`,e.fillRect(0,0,1024,512);for(let r=0;r<8;r++){e.save(),e.translate(128+r%4*256,128+256*Math.floor(r/4));let i=6.28*n(),a=n()*32-16,o=n()*24-12,s=(t,r)=>{e.beginPath();for(let s=0;s<=112;s++){let c=s*Math.PI/56,l=t*(1+.047*Math.sin(c*3+i)+.02*Math.cos(c*7-i)+.015*Math.sin(c*13+i))+n()*1.45;e.lineTo(a*r+l*Math.cos(c),o*r+l*Math.sin(c)*.97)}e.closePath()};s(113,0),e.fillStyle=`#eed09c`,e.fill(),s(96,.35),e.fillStyle=[`#d8a16e`,`#c99057`,`#dfb07a`,`#c88e5a`][r%4],e.fill();for(let t=4;t<108;t+=1.8+2.7*n())s(t,1-t/109),e.strokeStyle=n()<.35?`#7c411eaa`:`#8a4d2767`,e.lineWidth=n()*1.74+.57,e.stroke();for(let e=0;e<4;e++){let r=i+1.68*e+.64*n(),a=e===0?37+n()*31:68+44*n(),o=121*Math.cos(r),s=121*Math.sin(r);for(let e=0;e<9;e++){let i=121-(121-a)*(e+1)/9,c=i*Math.cos(r)+n()*4-2,l=i*Math.sin(r)+n()*4-2;t(`#482817`,3.3-e*.33,o,s,c,l),e===4&&t(`#5a331d`,1.5,c,l,c-17*Math.cos(r+.39),l-17*Math.sin(r+.39)),o=c,s=l}}e.restore()}for(let r=0;r<8;r++){let i=512+r*64;e.fillStyle=[`#c58e5b`,`#b88150`,`#cc9b66`,`#d0a671`,`#b78655`][r%5],e.fillRect(0,i,640,64);let a=130+n()*392;for(let t=0;t<83;t++){let r=n()*64;e.strokeStyle=n()<.58?`#5a301a40`:`#f7e4b146`,e.lineWidth=.4+n()*1.3,e.beginPath();for(let o=0;o<=640;o+=6){let s=r-32,c=s*Math.exp(-((o-a)**2/1600+s**2/147))*.98;e.lineTo(o,i+r+c+Math.sin(.042*o+t*.11)*1.08+n()*.78)}e.stroke()}for(let t=0;t<4;t++)e.beginPath(),e.ellipse(a,i+33,9+6*t,3+2.1*t,.035,0,2*Math.PI),e.fillStyle=e.strokeStyle=`#6d3e24a5`,t||e.fill(),e.stroke();e.fillStyle=`#4c301d`,e.fillRect(0,i,640,3),e.fillStyle=`#ffdaa4`,e.fillRect(0,i+3,640,2);for(let n of[14,625])for(let r of[14,49])e.beginPath(),e.arc(n,i+r,3.8,0,2*Math.PI),e.fillStyle=`#48382b`,e.fill(),t(`#dbc9ad`,1.7,n-2,i+r-2,n+2,i+r-2)}let r=Float32Array.from({length:65536},()=>n()-.5),i=(e,t,n)=>{let i=e/n,a=t/n,o=Math.floor(i),s=Math.floor(a),c=o+s*256,l=i-o,u=a-s;return(1-u)*((1-l)*r[c]+l*r[c+1])+u*((1-l)*r[c+256]+l*r[c+257])},a=e.getImageData(0,0,1024,1024),o=a.data;for(let e=0;e<1024;e++)for(let t=0;t<1024;t++){let r=4*(t+e*1024),a=t>=640&&e>=512,s=(n()-.5)*(a?49:29);if(a){let a=i(t,e,6)+.6*i(t,e,13)+.4*i(t,e,29),s=202+a*49+34*i(t,e,47)+(a<-.385?-31:0)-(n()<.07?66:0);o[r]=s+16,o[r+1]=s,o[r+2]=s-19,o[r+3]=255}for(let e=0;e<3;e++)o[r+e]+=s}e.putImageData(a,0,0);for(let e=0;e<1900;e++){let r=646+n()*372,i=515+n()*506;t(e%4?`#6d472f4c`:`#fff4c9aa`,n()*1.8,r,i,r+n()*5-2,i+n()*2)}}),i=new x({map:r,roughness:.96,vertexColors:!0,normalMap:e.road.normalMap,normalScale:new Le(.17,.17)});return i.onBeforeCompile=t=>{t.uniforms.frostCover=e.snow,t.vertexShader=`varying vec2 exposureBand;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      exposureBand=vec2(position.y,normal.y);
    `),t.fragmentShader=`varying vec2 exposureBand; uniform float frostCover;
`+t.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      diffuseColor.rgb*=.67+.33*smoothstep(.0,.37,exposureBand.x);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.77,.81),.85*frostCover*smoothstep(.44,.92,exposureBand.y));
    `)},i}var Ul=new Xe;function Wl(e,t,n,r,i,a=!1){let o=e.attributes.uv;for(let e=0;e<o.count;e++){let s=o.getX(e),c=o.getY(e);o.setXY(e,(t+(a?c:s)*r)/1024,1-(n+(a?s:c)*i)/1024)}return e}function Gl(e,t,n){let{x:r,z:i,w:a,h:o,d:s}=t,c=Vl(Math.round(372*r+23*i)),l=(t,a,o,s,l,u,d=!1,f=null)=>{let p=d?0:Math.floor(c()*8),m=Wl(Ul.clone().scale(s,l,u),4,518+64*p,631,d?501:51,l>Math.max(s,u));e.put(m,r+t,a,i+o,d?0xe3cba9:n?0xdab589:0xffebc1,`backlot`,f)};l(0,o/2,0,a-.108,o-.028,s-.108,!0);for(let t of Bl){for(let e of Bl){let n=e<0?.068:o-.068;l(0,n,t*(s/2-.038),a,.136,.076),l(t*(a/2-.038),n,0,.076,.136,s-.152),l(t*(a/2-.069),o/2,e*(s/2-.069),.138,o-.272,.138)}let c=a-.341,u=o-.334;l(0,o/2,t*(s/2-.035),Math.hypot(c,u),.119,.047,!1,[0,0,t*Math.atan2(u,c)]);let d=r+a*.315*t;e.box(d,o-.017,i,.054,.023,s-.15,n?3887951:4482919,`steel`),e.box(r+t*(a/2-.029),o/2,i,.058,.074,s-.276,6311995,`steel`)}}function Kl(e,t,n){let{x:i,z:a,w:o,d:s,h:c}=t,l=o>s,u=Math.max(o,s),d=Math.min(o,s),f=Array.from({length:24},n),p=[0,.264,.525,.768,1];e.box(i,c*.46,a,o-.105,c*.918,s-.105,9328700,`wall`);for(let t=0;t<4;t++){let n=t%2?4:5,o=-u/2;for(let s=0;s<n;s++){let m=t*6+s,h=f[m],g=s===n-1?u/2:u*((s+1+(h-.5)*.24)/n-.5),_=(o+g)/2,v=(p[t]+p[t+1])*c/2,y=g-o-.014,b=(p[t+1]-p[t])*c-.013,x=d-.008-h*.026,S=Wl(t===3?new Xe(y,b,x,1,2,1):Ul.clone().scale(y,b,x),650+h*60,526+f[(m+3)%24]*290,297,147),C=S.attributes.position;for(let e=0;e<C.count;e++){let n=t===3&&C.getY(e)===0;n&&C.setY(e,b*.5-.05-.028*h);let r=Math.sign(C.getX(e)),i=Math.sign(C.getY(e)),a=Math.sign(C.getZ(e)),o=f[(m+6+r+2*i+3*a)%24],s=t===3&&i>0&&!n?.033+.047*o:0;C.setX(e,C.getX(e)-r*(o*.023+s)),C.setZ(e,C.getZ(e)-a*(o*.027+s)),C.setY(e,C.getY(e)+(t===0&&i<0?-.0065:(.5-o)*(t===3&&i>0?.023:.012)))}S.computeVertexNormals(),e.put(S,i+(l?_:0),v,a+(l?0:_),[0xd59976,0xd6ab8d,0xebba8c,0xcd906b][Math.floor(h*4)],`backlot`,l?null:[0,-r,0]),o=g}}}function ql(e,t){let n=[],i=[],a=[];for(let i=0;i<4;i++){let a=i===0||i===3?.63:-.63,o=i<2?t-e:e;for(let t=0;t<=5;t++){let s=(i+t/5)*r;n.push([a+.215*Math.cos(s),o+(e+.005)*Math.sin(s)])}}let o=0;for(let e=0;e<n.length;e++){let t=n[e],r=n[(e+1)%n.length],s=o+Math.hypot(t[0]-r[0],t[1]-r[1]);for(let[e,n]of[[t,-1],[r,-1],[r,1],[t,-1],[r,1],[t,1]])i.push(...e,n*.033),a.push(n*.08+.5,(e===t?o:s)*.7);o=s}let s=new Pe;return s.setAttribute(`position`,new j(i,3)),s.setAttribute(`uv`,new j(a,2)),s.computeVertexNormals(),s}function Jl(e,t){let{x:n,z:i,w:a,d:o,h:s}=t,c=Vl(Math.round((n*128+i*43)*17)),l=a>o,u=l?[0,r,0]:null,d=Math.max(a,o),f=s/6;for(let n of t.parts){let t=6.28*c(),i=d/2-.043*c(),a=d/2-.043*c(),o=(e,n,r)=>{let i=e.getX(n),a=e.getY(n),o=1-Math.abs(i*a)*.047*(1+Math.sin(5*Math.atan2(a,i)+t));e.setXYZ(n,i*.21*o,a*f*o,r)},s=new me(1,1,1,20,3,!0).rotateX(r),{position:l,uv:p}=s.attributes;for(let e=0;e<l.count;e++)o(l,e,(l.getZ(e)+.5)*(i+a)-a),p.setXY(e,p.getX(e)+t,p.getY(e)*(i+a)/2.6+t);s.computeVertexNormals(),e.put(s,n.x,n.y,n.z,0xfff1dc,`pineBark`,u);for(let t of Bl){let r=new Re(1,20);t<0&&r.rotateY(Math.PI);let s=Math.floor(c()*8),l=c()*Math.PI*2,d=r.attributes.position;for(let e=0;e<d.count;e++){let n=d.getX(e),c=d.getY(e),u=n*Math.cos(l)-c*Math.sin(l),f=n*Math.sin(l)+c*Math.cos(l);r.attributes.uv.setXY(e,(128+s%4*256+122*u)/1024,1-(128+256*Math.floor(s/4)+122*f)/1024),o(d,e,t>0?i:-a)}e.put(r,n.x,n.y,n.z,new H(0xffefd6).multiplyScalar(.83+c()*.29),`backlot`,u)}}for(let t of Bl){let r=t*d*.342,a=n+(l?r:0),o=i+(l?0:r),c=(t,n,r,i,s,c,u)=>e.box(a+(l?0:t),n,o+(l?-t:0),l?s:r,i,l?r:s,c,u);e.put(ql(f,s),a,0,o,0xb57836,`fabric`,u);for(let e of Bl)c(e*.846,s*.58,.022,.154,.112,3421489,`steel`),c(e*.857,s*.58,.016,.04,.098,0x999d8e,`iron`),c(e*.779,.04,.118,.08,.26,0xaa7340,`wall`)}}function Yl(e,t,n,r,i){let a=t/4;for(let t=0;t<4;t++){e.save(),e.beginPath(),e.rect(t*a+4,0,a-8,n),e.clip(),e.translate((t+.5)*a,n);let o=(t,n,r,i,a,o,s)=>{let c=r-t,l=i-n,u=Math.hypot(c,l),d=(t+r)/2,f=(n+i)/2;e.fillStyle=s,e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(d+l*(a+o)/u,f-c*(a+o)/u,r,i),e.quadraticCurveTo(d+l*(a-o)/u,f-c*(a-o)/u,t,n),e.fill()};if(t<2)for(let a=0;a<78;a++){let s=i()-.5,c=s*92,l=s*(t===0?342:260)+i()*40-20,u=(.34+.63*i())*n*(1-1.77*s*s),d=e.createLinearGradient(0,0,0,-u);d.addColorStop(0,`#282011`),d.addColorStop(.4,r?a%3?`#57602b`:`#83834a`:`#957038`),d.addColorStop(1,r?a%5?`#b1bd5e`:`#dfbd7c`:`#f2d798`);let f=(l-c)*.53;o(c,8,l,-u,f,3+i()*6,d),t===1&&a%5==0&&o(l,-u+1,l+(l-c)*.15,-u-25,2,6,r?`#d3ba7d`:`#efd69d`)}else{let e=t===2?7:5;for(let a=0;a<e;a++){let s=(a-(e-1)*.5)/(e*.5),c=s*193+i()*22-11,l=(.65+.29*i())*n*(1-.75*s*s),u=e=>[c*e*(.6+.4*e),5-l*(e+.32*Math.sin(e*3.14))],d=r?17:9;for(let e=0;e<d;e++){let n=e/d,[a,s]=u(n),[c,l]=u(n+1/d),f=Math.hypot(c-a,l-s);if(o(a,s,c,l,0,5-n*3,r?`#8f9548`:`#c3a159`),!(e<3))for(let e of[-1,1]){let u=(.46+.69*i())*Math.sin(n*3.14)*(t===2?31:46),d=r?[`#526f37`,`#799443`,`#92a94d`,`#adb65a`]:[`#716432`,`#8b8d4b`,`#a7a85b`,`#c9b370`];o(a,s,c+u*((c-a)*.34+e*(l-s))/f,l+u*((l-s)*.34-e*(c-a))/f,e*4,(r?11:17)*(1-.6*n),d[Math.min(3,Math.floor(2.4*n+i()*1.6))])}}}}e.restore()}}function Xl(e,n,r){let i=new mt({map:t(1536,256,(e,t,i)=>Yl(e,t,i,n,r)),side:2,vertexColors:!0,alphaTest:.32});return i.onBeforeCompile=t=>{t.uniforms.breeze=e.skyTime,t.uniforms.snowCover=e.snow,t.vertexShader=`uniform float breeze, snowCover;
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
      `)},i}function Zl(e,t){let n=Math.sin(t*.196+Math.sin(t*.536))*1.1;return Math.min(Math.abs(e-n),Math.abs(Math.abs(e)-29.58+n*1.78),Math.abs(Math.abs(t)-37.83+2.13*Math.cos(e*.341)))}function Ql(e,t,n,r,i){let a=9919+n.id,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296,s=i?`understory`:`scrub`;t[s]=Xl(t,i,o);let c=n.blocks.filter(e=>!e.bottom),l=n.blocks.filter(e=>e.kind===`loft`||e.kind===`span`),{image:u}=t[r].map,d=u.getContext(`2d`);d.save(),d.translate(u.width/2,u.height/2),d.scale(u.width/85,u.height/97);let f=document.createElement(`canvas`);f.width=f.height=64;let p=f.getContext(`2d`),m=p.createRadialGradient(32,32,0,32,32,32);m.addColorStop(0,i?`#151705be`:`#4f2d18a1`),m.addColorStop(.49,i?`#2f310b58`:`#7747224d`),m.addColorStop(1,`#45210e00`),p.fillStyle=m,p.fillRect(0,0,64,64);let h=i?[0xc1be9d,0x9dad96,0xd7c997,8952962]:[0xf8e7c0,0xf8cd90,0xdfdc9b,0xdbc89e],g=h.map(()=>({xyz:[],uv:[]}));function _(e,t,r,i){if(Math.abs(e)>41.8||Math.abs(t)>47.8||Zl(e,t)<1.61+o()*.82||n.points.some(n=>(n.x-e)**2+(n.z-t)**2<23)||n.crates.some(n=>(n.x-e)**2+(n.z-t)**2<1)||c.some(n=>e>=n.x0-.04&&e<=n.x1+.04&&t>=n.z0-.04&&t<=n.z1+.04)||l.some(n=>e>=n.x0-.49&&e<=n.x1+.49&&t>=n.z0-.49&&t<=n.z1+.49))return;let{xyz:a,uv:s}=g[Math.floor(o()*g.length)],u=o()*Math.PI,p=i?3:2,m=r*(i?1.26:.96);d.drawImage(f,e-m,t-m,2*m,2*m);for(let n=0;n<p;n++){let c=u+n*Math.PI/p,l=Math.floor(o()*2)+(i?2:0),d=Math.cos(c)*m,f=Math.sin(c)*m,h=r*(.83+o()*.17);for(let n of[0,1,2,2,1,3]){let r=(n%2-.5)*1.82,i=n>>1;a.push(e+r*d-.17*i*f,i?h:-.018,t+r*f+.17*i*d),s.push((l+n%2)*.25,i)}}}for(let e of c)if(e.kind===`tree`){d.drawImage(f,e.x-2,e.z-2,4,4);for(let t=0;t<(i?23:14);t++){let n=o()*6.28,r=e.w/2+.07+o()**1.5*1.84;_(e.x+Math.sin(n)*r,e.z+Math.cos(n)*r,.19+o()*.21,t%3==0)}}else if(![`stairs`,`terrace`,`abutment`].includes(e.kind)){let t=e.w+e.d;for(let n=0;n<t*(i?1.45:.83);n++){let r=n%2?1:-1,a=o()*t<e.w,s=.12+o()**2*.58;_(e.x+(a?(o()-.5)*e.w:r*(e.w/2+s)),e.z+(a?r*(e.d/2+s):(o()-.5)*e.d),.13+o()*(i?.23:.15),o()<.18)}}for(let e=0;e<(i?990:290);e++){let e=o()*84-42,t=o()*96-48,n=(i?.12:.09)+o()*(i?.17:.1);for(let r=0;r<5;r++)_(e+o()*1.46,t+o()*.97,n*(.6+o()*.54),r===0&&o()<.45)}d.restore(),g.forEach(({xyz:t,uv:n},r)=>{let i=new Pe;i.setAttribute(`position`,new j(t,3)),i.setAttribute(`uv`,new j(n,2)),i.computeVertexNormals(),e.put(i,0,0,0,h[r],s)})}function $l(e,t,n,r,i){let a=e.createImageData(t,n);for(let e=0;e<a.data.length;e+=4){let t=171+(i()-.5)*(r?100:62);a.data[e]=a.data[e+1]=a.data[e+2]=t,a.data[e+3]=255}e.putImageData(a,0,0);let o=r?[`#eec885`,`#725336`,`#e2be84`,`#463a24`,`#a29055`]:[`#e6c195`,`#74614a`,`#e7d6ba`,`#957057`,`#d2bd90`];for(let a=0;a<(r?5100:2700);a++){let s=i()*t,c=i()*n,l=i()*Math.PI;if(r&&a%3){let t=6+i()*18;e.beginPath(),e.moveTo(s,c),e.lineTo(s+Math.cos(l)*t,c+Math.sin(l)*t),e.strokeStyle=a%2?`#381e1396`:`#f3cca069`,e.lineWidth=.65+i(),e.stroke()}else{let t=.6+i()**3*(r?5.2:3.7);for(let n of[!0,!1])e.fillStyle=n?`#281d1590`:o[a%5]+`b0`,e.beginPath(),e.ellipse(s,c+(n?.37*t:0),t,.68*t,l,0,Math.PI*2),e.fill()}}}function eu(e,t,n,r,i){e.save(),e.translate(t*.5,n*.5),e.scale(t/85,n/97);for(let t=-30.3;t<30.3;t+=.19){let n=Math.sin(t*.196+Math.sin(t*.536))*1.1,r=1.1*Math.cos(t*.196+Math.sin(t*.536))*(.196+.536*Math.cos(t*.536));for(let a of[-1,1]){e.save(),e.translate(n+.94*a,t),e.rotate(-Math.atan(r)),e.globalAlpha=(.1+i()*.2)*Math.min(1,(30.3-Math.abs(t))*.8);for(let t of[-1,1])e.fillStyle=`#342011`,e.rotate(t*.26),e.fillRect(t*.104-.092,-.065,.18,.089),e.fillStyle=`#ffe1af`,e.fillRect(t*.104-.092,.026,.18,.042),e.rotate(-t*.26);e.restore()}}for(let t=0;t<(r?1020:690);t++){let t=i()*85-42.5,n=i()*97-48.5,a=i()*2.1+.2;for(let o=0;o<11;o++){let o=t+(i()-.5)*a,s=n+.35*(i()-.5),c=.014+i()**2*.085;e.fillStyle=r?`#301a0f9d`:`#623b2069`,e.beginPath(),e.ellipse(o,s,c*1.3,c,.38,0,6.284),e.fill(),e.fillStyle=r?`#e4c48685`:`#ffdfadab`,e.fillRect(o-c*.78,s-c,c*1.36,c*.91)}}e.restore()}function tu(e,n,r){let i=t(1536,2048,(e,t,i)=>{let a=e.createImageData(t,i);for(let e=0;e<i;e++){let o=(e/i-.5)*97;for(let i=0;i<t;i++){let s=(i/t-.5)*85,c=Zl(s,o),l=Math.sin(.44*s+Math.cos(.64*o))*Math.sin(.32*o-.11*s)+.55*Math.cos(1.14*s+.82*o)*Math.sin(1.28*o),u=Math.abs(c-.94),d=Oe.smoothstep(2.68-c+.46*l,0,1.63),f=(1-Oe.smoothstep(u,.14,.51))*(.74+.16*l),p=n?0:Math.sin(e*.21+Math.sin(i*.033+e*.003)*1.2+i*.042+Math.sin(i*.014)*3),m=(r()-.5)*(n?25:13)+l*(n?15:8)+p*(5-3*d),h=4*(e*t+i);n?(a.data[h]=89+d*43+f*29+m,a.data[h+1]=84+d*16+f*14+m,a.data[h+2]=52+d*13+f*11+m):(a.data[h]=201-d*10-f*23+m,a.data[h+1]=157-d*15-f*22+m,a.data[h+2]=109-d*17-f*18+m),a.data[h+3]=255}}e.putImageData(a,0,0),eu(e,t,i,n,r)}),a=n?`loam`:`sand`,o=t(512,512,(e,t,i)=>$l(e,t,i,n,r));o.wrapS=o.wrapT=I,o.colorSpace=``,e[a]=new x({map:i,vertexColors:!0,roughness:.97,normalMap:e.road.normalMap.clone(),normalScale:new Le(n?.72:.48,n?.72:.48)}),e[a].normalMap.repeat.set(23,26);let s=n?Ll():null,c=s?`
        vec3 pressed=vec3(0.);
        if(thaw>.5){
          // The main tyre marks end before the gatehouse. The two courts face opposite ways.
          trough=mix(trough,1.,smoothstep(29.,31.,abs(terrain.y)));
          vec2 court=vec2(terrain.x,-terrain.y)*sign(-terrain.y);
          if(court.y>34. && court.y<42. && abs(court.x)<8.){
            vec3 track=texture2D(courtWear,(court-vec2(-8.,34.))/vec2(16.,8.)).rgb;
            pressed=vec3(track.r,(track.gb-128./255.)*sign(-terrain.y)*step(.003,track.r));
          }
        }
  `:``;return s&&(e[a].customProgramCacheKey=()=>`grove-soil`),e[a].addEventListener(`dispose`,()=>{o.dispose(),s?.dispose()}),e[a].onBeforeCompile=t=>{t.uniforms.thaw=e.snow,t.uniforms.damp=e.water,t.uniforms.litterMap={value:o},s&&(t.uniforms.courtWear={value:s}),t.fragmentShader=(s?`uniform sampler2D courtWear;
`:``)+`uniform float thaw, damp; uniform sampler2D litterMap;
`+t.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        vec2 terrain=(vMapUv-.5)*vec2(85.,97.);
        vec3 fleck=texture2D(litterMap,terrain*.338).rgb;
        float grit=texture2D(litterMap,mat2(.139,.088,-.088,.139)*terrain).r;
        float churn=smoothstep(.04,.51,diffuseColor.r);
        float trough=smoothstep(.13,.48,abs(abs(terrain.x-1.1*sin(-terrain.y*.196-sin(terrain.y*.536)))-.94));
        ${c}
        float snowDepth=clamp(.53+.29*trough+.40*(grit-.67)+.14*churn,.39,.94);
        diffuseColor.rgb*=max(vec3(.26),1.+(fleck-.66)*1.53+(grit-.66)*.83);
        diffuseColor.rgb*=1.-damp*(.16+.24*(1.-trough));
        vec3 drift=vec3(.57,.64,.71)*(.67+.31*fleck.r+.12*grit)*(.69+.31*trough);
        diffuseColor.rgb=mix(diffuseColor.rgb,drift,snowDepth*thaw);
        ${s?`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.132,.117,.095),pressed.x*.81)*vColor.rgb;`:``}
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        ${s?`roughnessFactor-=pressed.x*.31;`:``}
        roughnessFactor-=damp*(.17+.31*(1.-trough)*smoothstep(.43,.86,grit));
      `),s&&(t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
       if(pressed.x>0.) normal=normalize(normal+tbn*vec3(pressed.yz,0.));`))},a}function nu(e,t){let{x:n,z:r,w:i,h:a,d:o,paint:s}=t;e.box(n,a/2,r,i,a,o,s?7492161:7488813,`wall`);for(let t of[-1,1]){let c=r+t*o/2;for(let t=0;t<i/.28;t++)e.box(n-i/2+.12+t*.28,a/2,c,.032,a,.034,4206370);e.box(n,1.42,c+t*.048,3.1,2.84,.093,3681828,`steel`);for(let r=1;r<18;r++)e.box(n,r*.155,c+t*.104,3.05,.019,.019,1382682);e.box(n,3.03,c+t*.12,3.4,.12,.46,3226692,`steel`),e.box(n,2.963,c+t*.18,2.2,.035,.08,0xffebc0,`light`);for(let r of[-1,1]){let o=n+i*.347*r;e.box(o,2,c+t*.033,1.03,1.39,.092,1910049);for(let n=0;n<2;n++)for(let r=0;r<3;r++)e.box(o+(n-.5)*.455,1.59+r*.42,c+t*.092,.416,.38,.023,r===2&&s?0xffb14c:4281178,r===2&&s?`light`:`glass`);e.box(n+r*(i/2-.08),a/2,c,.16,a,.21,3483677,`wall`)}e.box(n+t*i/2,.31,r,.09,.62,o,4933183,`wall`);for(let s=0;s<10;s++)e.box(n+t*i/2,a/2,r+(s-4.5)*o/10,.081,a,.061,3813414);e.box(n,a-.09,c,.01+i,.22,.21,2503221,`steel`)}e.box(n,a,r,i+.33,.18,o+.35,3753025,`steel`);for(let t=0;t<21;t++)e.box(n+(t-10)*i/21,a+.09,r,.05,.047,o+.32,6713707,`steel`)}function ru(e,t){let{x:n,z:r,w:i,h:a,d:o,paint:s}=t,c=[0xe0ac7a,0xba7753,0xffce96,0xd59766][s],l=5848624,u=s===2?0xa84624:2188392;e.box(n,a/2,r,i,a,o,c,`wall`),e.box(n,.28,r,i+.06,.56,o+.06,0x9c593b,`wall`),e.box(n,a-.35,r,i+.12,.17,o+.12,0xa36d4f,`wall`);for(let t of[-1,1]){let s=r+t*o/2;e.box(n,1.2,s,1.73,2.4,.12,4203284);for(let r=0;r<10;r++)e.box(n+(r-4.5)*.151,1.14,s+t*.064,.143,2.28,.05,u,`wall`);for(let r of[.45,1.67,2.04])e.box(n,r,s+t*.1,1.6,.064,.055,l,`steel`);for(let r=0;r<2;r++)e.ball(n+(r-.5)*.29,1.26,s+t*.113,.048,.049,.049,0xf8ba62,`iron`);for(let t=0;t<i-.45;t+=.62)e.box(n-i/2+.36+t,a-.64,s,.128,.134,.59,l);for(let s of[-1,1]){let d=r+s*o*.241;for(let r=0;r<(a>=6?2:1);r++){let a=1.84+r*2.79;e.box(n+i/2*t,a,d,.095,1.36,1.11,3483422);for(let r of[-1,1])e.box(n+(i/2+.066)*t,a,d+r*.381,.076,1.29,.329,u,`wall`);for(let r=0;r<8;r++)e.box(n+(i/2+.12)*t,a-.56+.16*r,d,.04,.027,1.1,l);e.box(n+i/2*t,a-.72,d,.35,.081,1.32,c,`wall`)}}if(a>=6)for(let r=0;r<3;r++){let o=n+(r-1)*i*.285;e.box(o,a-1.9,s,1.12,1.41,.1,l);for(let n=0;n<5;n++)e.box(o+(n-2)*.19,a-1.9,s+t*.068,.127,1.34,.063,u,`steel`)}for(let r of[-1,1])e.rod([n+1.49*r,2.45,s],[n+1.49*r,2.62,s+1.02*t],.047,l);for(let r=0;r<13;r++){let i=n+(r-6)*.244,a=r%4<2?u:0xf5d6a1;e.box(i,2.74,s+t*.515,.246,.043,1.11,a,`fabric`,0,[t*.217,0,0]),e.box(i,2.52,s+t*1.05,.245,.227,.041,a,`fabric`)}}e.box(n,a-.064,r,i+.22,.15,o+.22,c,`wall`)}function iu(e,t,n,r,i){for(let a=0;a<14;a++){let o=a*2.4+t,s=(a<4?1.32:2.49)+i()*1.48,c=[],l=[];for(let e=0;e<=16;e++){let t=e/16,n=(.03+.51*Math.sin(Math.PI*t))*(e%3==0?.69:1),i=r+1.41*Math.sin(t*2.98)+(.84-a*.227)*t;for(let e of[-1,1])c.push(t*s,i+.28*e*n*Math.sin(t*6+o),n*e+.21*t*t*Math.sin(o)),l.push(t,e*.5+.5)}let u=new B(1,1,1,16);u.setAttribute(`position`,new j(c,3)),u.setAttribute(`uv`,new j(l,2)),u.computeVertexNormals(),e.put(u,t,0,n,a>11?9466436:a%2?8557123:5730875,`fronds`,[0,o,0]),e.rod([t,r-.12,n],[t+Math.cos(o)*s*.37,r+1.47-a*.082,n-Math.sin(o)*s*.37],.05,8218152,`plain`,6,.075)}}function au(e,n,i){let a=i.id===7;n.backlot??=Hl(n);let o=i.id*903,s=()=>(o=Math.imul(o,1664525)+0x3c6ef35f>>>0)/4294967296;if(n[a?`pineBark`:`palmBark`]=xc(n,a),a)n.conifer=Cc(n);else{let e=t(768,256,(e,t,n)=>{e.fillStyle=`#beab76`,e.fillRect(0,n/2-3,t,6);for(let t=0;t<61;t++)for(let r of[-1,1]){let i=t*11.94+3.39*r,a=n/2+r*(69+46*Math.abs(Math.sin(t*2.46+r*3))),o=i+39+38*Math.sin(t*.054);e.fillStyle=[`#eedfbb`,`#b6c584`,`#bfc999`,`#f1ebc4`][t%4],e.beginPath(),e.moveTo(i,n/2),e.quadraticCurveTo(i+8,.56*a+57,o,a),e.quadraticCurveTo(i+32,.56*a+57,i+12,n/2),e.fill()}});n.fronds=new x({map:e,alphaTest:.38,vertexColors:!0,side:2,roughness:.85}),n.fronds.onBeforeCompile=e=>{e.uniforms.frost=n.snow,e.fragmentShader=`uniform float frost;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
          #include <color_fragment>
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.62,.67),frost*(.41+.46*vMapUv.x));
        `),e.uniforms.phase=n.skyTime,e.vertexShader=`uniform float phase;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
       #include <begin_vertex>
       float wind=sin(position.x*.6+position.z*.53+phase*1.94);
       transformed.xz+=uv.x*uv.x*wind*vec2(.105,.031);
       transformed.y+=uv.x*.12*sin(phase*1.63+position.y+wind*.48);
      `)}}let c=tu(n,a,s);e.plane(0,0,0,85,97,0xffffff,c,0,!0),e.box(0,-.15,0,210,.26,210,a?4933926:0xc68a51,`wall`);function l(t,n,i,a){let o=i*(.36+s()*.18),c=s()*Math.PI;for(let l=0;l<(a?3:2);l++){let u=a?new B(o,i,4,5):new B(o,i);if(a){let e=u.attributes.position;for(let r=0;r<e.count;r++){let a=e.getX(r)/o,s=e.getY(r)/i;e.setZ(r,a*o*.29*Math.sin(s*13+t+l)),e.setY(r,e.getY(r)+a*.59*Math.sin(s*17+n+l))}u.computeVertexNormals()}let d=u.attributes.uv,f=Math.floor(s()*4);for(let e=0;e<d.count;e++)d.setX(e,(f+d.getX(e))/4);e.put(u,t,i/2+(a?2.86+.43*Math.sin(t+n):-.18),n,a?[0xcad0ab,0xabbe9f,0xd9d6b2][l]:0x9dac92,`conifer`,[0,c+l*(a?Math.PI/3:r),0])}}for(let t of i.blocks){let{kind:n,x:r,z:o,w:c,h:u,d}=t;if(t.bottom||e.plane(r,.013,o,c*1.46+1.85,d*1.46+1.85,1708812,`shade`,0,!0),!pn(e,t,i.id)){if(n===`wall`){let t=c>d,n=t?c:d;e.box(r,u/2,o,c,u,d,a?5588020:0xcc8759,`wall`);for(let i=1;i<n;i+=a?.31:1.89){let s=t?r+i-n/2:r,l=t?o:o+i-n/2;e.box(s,u*.5,l,t?.071:c+.08,u,t?d+.08:.071,a?3155228:0xb87d55,`wall`)}for(let t=0;t<3;t++)e.box(r,.42+t*1.31,o,c+.099,.13,d+.099,a?4601129:0xe1a267,`wall`)}else if(n===`tree`){if(Sc(e,t,a),a){l(r,o,u,!0);for(let t=0;t<8;t++){let n=t*2.4,i=2.85+s()*(u-4);e.rod([r,i,o],[r+Math.cos(n)*1.41,i+.61,o+Math.sin(n)*1.41],.018,4337953,`wall`,5,.09)}}else iu(e,r,o,u,s)}else n===`logs`?Jl(e,t):n===`lumber`?nu(e,t):n===`kasbah`?ru(e,t):n===`stone`?Kl(e,t,s):n===`pallet`&&Gl(e,t,a)}}if(!a)for(let t=0;t<2;t++){let r=new me(99+t*29,75+t*21,30,160,9,!0),i=r.attributes.position;for(let e=0;e<i.count;e++){let n=i.getX(e),r=i.getZ(e),a=Math.atan2(r,n),o=(i.getY(e)+15)/30,c=24+16*t+5*Math.sin(5*a)+3*Math.sin(11*a+t)+2*Math.cos(22*a)+Math.sin(66*a);i.setY(e,-2+o**1.24*c+s()*.71)}r.computeVertexNormals(),n.dune??=new x({vertexColors:!0,side:2,roughness:1,flatShading:!0}),e.put(r,0,0,0,t?0xcd8250:0xb36737,`dune`)}for(let t=0;t<(a?270:39);t++){let n=t%2?1:-1,r=t%4<2,i=r?n*((a?45:50)+s()*24):s()*144-72,o=r?s()*144-72:n*((a?51:56)+s()*21);if(a)l(i,o,8+s()*20,!1);else if(t%4!=1){let n=8+s()*20,r=5+s()*7,a=[0,.26,.39,.45,.68,.78,.88,.95,1],c=[0xae663d,0xaa6039,0xd79160,0xb77047,0xc57949,0xbc7145,0xa55d38,0xd18756],l=Math.sin(t*53)*.27;for(let s=0;s<a.length-1;s++){let u=new me(1,1,1,23,2),d=u.attributes.position;for(let e=0;e<d.count;e++){let i=d.getX(e),o=d.getZ(e),c=Math.atan2(o,i),u=d.getY(e)+.5,f=a[s]+(a[s+1]-a[s])*u,p=1+.16*Math.cos(c*3+t)+.095*Math.sin(c*7+t)+.055*Math.cos(c*11-t),m=1-.28*f-.27*Math.min(1,3*f)+.07*Math.sin(s*3.7+t)-.021*u,h=n*(f+.048*i-.038*o+.018*Math.sin(5*c+t)*Math.hypot(i,o));d.setXYZ(e,r*(i*p*m+l*f),h,r*o*p*m*(1.12+l))}u.computeVertexNormals(),e.put(u,i*1.62,0,o*1.48,c[s],`dune`)}}else u(i,o)}function u(t,n){let r=6+s()*10;e.cyl(t,r/2,n,.29,r,8937536,`wall`,`y`,8),iu(e,t,n,r,s)}if(!a)for(let t of[-1,1])for(let n=-6;n<=6;n++){let r=t*(47.4+s()*2.3),i=n*7.75+.63*s(),a=3.74+s()*6,o=n%3==0?0xb9653d:0xcf9664;e.box(r,a*.5,i,6.6,a,7.36,o,`wall`),e.box(r,a,i,6.81,.264,7.55,0xe0ad79,`wall`),e.box(r-t*3.11,a+.286,i,.355,.508,7.43,o,`wall`);for(let n=-2;n<=2;n++)e.box(r-t*3.32,a-1.441,i+n*1.26,.13,1.27,.69,6374458,`wall`),e.box(r-t*3.38,a-1.411,i+n*1.26,.071,1.09,.53,2444369,`wall`),e.box(r-t*3.43,a-2.09,i+n*1.26,.361,.15,.836,0xe0b47d,`wall`);n%4==0&&(e.cyl(r,a+1.39,i,1.6,2.81,o,`wall`,`y`,18,1.74),e.ball(r,a+2.72,i,1.71,1.289,1.71,7377035,`wall`),e.cyl(r,a+4.4,i,.037,1.021,9005889,`iron`)),n%2&&u(44*t,i+3.6)}Ql(e,n,i,c,a);for(let t=0;t<(a?315:140);t++){let t=s()*83-41.5,n=s()*95-47.5;if(Math.abs(t)<2.65)continue;let r=.046+s()*.119;for(let i=0;i<3;i++){let o=r*(1-i*.3),c=new D(o).scale(1,.37+s()*.33,.54+s()*.41);e.put(c,t+i*(s()-.5)*.5,-.008,n+i*(s()-.5)*.5,a?9864812:0xc98e59,`wall`,[0,s()*6.28,0])}}}var ou=3623251,su=0xd35e31,cu=0xeaeadd,lu=0xffb83e,uu=924449,du=0x9eb6bc;function fu(e,t,n,r,i){e.cyl(t,n,r,.081,.34,ou,`iron`,`z`),e.put(new $e(i,.021,6,20),t,n,r+.148,su,`plain`);for(let a=0;a<3;a++)e.box(t,n,r+.148,.03,i*2,.023,su,`plain`,0,[0,0,a*1.047]);e.cyl(t,n,r+.174,.056,.044,du,`iron`,`z`,6)}function pu(e,t){let{x:n,z:i,w:a,h:o,d:s,paint:c}=t,l=Math.max(a,s),u=a<s;e.box(n,.23,i,a,.46,s,9608609,`wall`),e.box(n,o*.56,i,a-.21,o-.55,s-.21,5466481,`steel`),e.box(n,o-.1,i,a,.19,s,ou);for(let t of[-1,1]){let l=i+t*(s/2-.12);e.box(n,o*.56,l,a-.37,o-.91,.18,2306619,`steel`);for(let r=0;r<12;r++)e.box(n,.64+r*(o-.97)/12,l+t*.075,a-.47,.068,.097,du,`iron`);e.box(n,o*.7,l+t*.114,a*.74,.53,.12,ou),e.label(String(1+Math.round(Math.abs(n+i))%9).padStart(2,`0`),n+a*.17,o*.7,l+t*.184,.39,.26,cu,t===1?0:Math.PI),e.label(`▲`,n-a*.15,o*.7,l+t*.184,.26,.21,lu,t===1?0:Math.PI);for(let t of[-1,1]){let r=n+t*(a/2-.095);e.box(r,o*.5,l,.186,o,.25,c%2?0xe1e0cf:su);for(let t=0;t<3;t++)e.box(r,.51+t*.287,l,.194,.12,.26,uu)}let u=n+t*(a/2-.12);e.box(u,o*.54,i,.187,o-.52,s-.48,8494498,`steel`),e.label(`12`,u+t*.12,o*.6,i,.92,.78,cu,t*r);for(let n=0;n<4;n++)e.box(u+t*.082,.7+n*.109,i,.062,.062,s-.62,ou);e.box(n,o-.21,l+t*.145,.92,.071,.07,0xffc075,`light`)}fu(e,n-.24,1.07,i+s/2-.015,.22);for(let t of[-1,1]){let r=n+(u?0:t*l*.23),a=i+(u?t*l*.23:0);e.cyl(r,o+.06,a,.74,.165,uu,`plain`,`y`,32);for(let t=0;t<6;t++)e.box(r,o+.161,a,.044,.061,1.45,ou,`plain`,0,[0,t*Math.PI/6,0])}}function mu(e,t){let{x:n,z:i,w:a,h:o,d:s}=t;e.box(n,o/2,i,a,o,s,0x9caca9,`wall`),e.box(n,1.01,i,a+.06,2,s+.06,4226432,`steel`),e.box(n,2.2,i,a+.09,.29,s+.09,su),e.box(n,o-.76,i,a+.12,1.58,s+.12,ou,`steel`);for(let t of[-1,1]){let c=t>0?0:Math.PI,l=i+t*s/2,u=n+t*a/2;e.box(n,.17,l,4,.34,.25,ou),e.box(n,1.98,l,3.86,3.96,.11,uu);for(let r=0;r<22;r++)e.box(n,.12+r*.173,l+t*.061,3.67,.153,.089,8491418,`steel`);e.box(n,4.1,l+t*.46,4.86,.151,1.44,ou),e.box(n,4,l+t*.987,3.62,.082,.174,0xffe0bf,`light`),e.label(`RESTRICTED`,n,2.25,l+t*.124,2.75,.373,cu,c),e.label(`12`,n+t*2.69,3.23,l+t*.126,1.33,1.5,2635324,c),e.label(`LOCK  12`,u+t*.08,3.62,i,5.41,1.14,uu,t*r),e.label(`CONTROL`,u+t*.075,1.4,i,2.24,.37,cu,t*r);for(let r=-3;r<=3;r++){e.box(n+r*.98,o-.79,l+t*.067,.88,1.23,.103,r%3?3626593:0xaf8251,`glass`),e.box(u+t*.092,o-.79,i+r*.94,.083,1.21,.84,r%3?4217189:9537392,`glass`);for(let a=0;a<2;a++)e.box(n+r*.98,o-.52-a*.47,l+t*.12,.93,.053,.075,ou),e.box(u+t*.151,o-.52-a*.47,i+r*.94,.06,.044,.92,ou)}for(let r of[-1,1]){let c=n+r*(a/2-.112);e.box(c,o/2,l,.245,o,.32,ou),e.cyl(c-r*.213,o*.5,l+t*.104,.098,o+.3,su),e.cyl(u+t*.117,o*.5,i+r*(s/2-.51),.11,o+.61,du,`iron`),e.box(u,o+.68,i+r*(s/2-.09),.064,1.19,.064,lu)}for(let t of[o+.11,o+.66,o+1.21])e.box(n,t,l,a,.068,.068,t===o+.11?ou:lu),e.box(u,t,i,.068,.068,s,t===o+.11?ou:lu);for(let t=-2;t<=2;t++)e.box(n+t*1.36,o+.66,l,.044,1.18,.044,lu),e.box(u,o+.66,i+t*1.34,.044,1.18,.044,lu)}for(let t=0;t<3;t++)e.cyl(n-1.65+t*1.62,o+1.12,i,.61,2.36,0xa0b6b6,`steel`,`y`,24),e.cyl(n-1.65+t*1.62,o+2.23,i,.74,.17,su),e.cyl(n-1.65+t*1.62,o+2.34,i,.63,.087,uu)}function hu(e){for(let t of[-1,1]){let n=t*16.3;for(let r of[-1,1]){for(let t=0;t<2;t++){let i=5.41+t*.63;e.cyl(0,i,n+r*.31,.275,36.8,t?su:9874088,`steel`,`x`,18);for(let t=-8;t<=8;t++)e.cyl(t*2.15,i,n+r*.31,.315,.094,ou,`iron`,`x`)}for(let t of[5,6.44,7.41])e.box(0,t,n+r*.69,37,.086,.091,t===7.41?lu:ou);for(let t=-9;t<=9;t++)e.box(t*2,5.72,n+r*.7,.127,1.64,.127,ou),e.box(t*2,6.91,n+r*.69,.063,1,.061,lu),e.rod([t*2,5.03,n+r*.7],[t*2+r,6.39,n+r*.7],.058,ou,`plain`,6);for(let i of[-5.04,6.9])e.box(t*i,4.08,n+r*.55,.219,2.25,.218,ou),e.rod([t*i,3.74,n+r*.55],[t*i+1.63,4.99,n+r*.55],.1,ou),e.rod([t*i,3.74,n+r*.55],[t*i-1.63,4.99,n+r*.55],.1,ou);e.box(0,5.72,n+r*.827,5.72,1.72,.184,uu),e.box(-2*r,5.72,n+r*.925,1.56,1.61,.044,su),e.label(`12`,-2*r,5.72,n+r*.96,1.26,1.06,cu,r>0?0:Math.PI),e.label(`PUMP`,.72*r,5.93,n+r*.96,2.98,.67,cu,r>0?0:Math.PI),e.label(`▸▸▸`,.72*r,5.24,n+r*.96,1.78,.31,lu,r>0?0:Math.PI)}e.box(0,6.41,n,37,.088,1.44,ou);for(let r of[-1,1]){e.box(0,4.93,n+r*.51,2.45,.095,.17,0xd8f9fa,`light`);let i=r*45.1;e.box(i,5,n,4.7,10,46,7898500,`wall`),e.box(i,10.43,n,5.2,1.09,46,ou);for(let t=-4;t<5;t++){let a=n+t*5;e.box(i-r*2.34,5.5,a,.76,11,.87,9476242,`wall`),e.box(i-r*2.64,8.34,a,.21,.32,.76,0xffc78e,`light`)}for(let n=0;n<4;n++){let i=r*(7.8+4*n),a=13+n*3;e.cyl(i,a*.5,57*t,1.44,a,9343371,`wall`,`y`,24);for(let n=0;n<3;n++)e.cyl(i,a-1.3-n*2,57*t,1.48,.87,su,`plain`,`y`,24);e.cyl(i,a+.11,57*t,.19,.24,0xff431b,`light`)}e.box(r*9,8,t*52,4.77,16,6,0xadb2a6,`wall`),e.box(r*9,15,t*52,5.92,2.5,6.6,ou,`steel`);for(let n=-2;n<=2;n++)e.box(r*9+n,15,t*48.66,.89,1.39,.11,8675653,`glass`);e.box(r*9,12.45,t*48.97,4.4,2.4,.13,su),e.label(`12`,r*9,12.43,t*48.87,2.71,1.89,cu,t>0?Math.PI:0)}e.box(0,6,t*51,14.4,12,3,3761001,`steel`);for(let n=0;n<14;n++)e.box(0,n*.775+1,t*49.41,14.4,.28,.35,ou);e.box(0,12.72,t*51,15.8,1.66,4,ou),e.label(`LOCK  12`,0,12.69,t*48.97,6,1,cu,t>0?Math.PI:0);for(let n=-30;n<=30;n+=5){e.box(-41.96*t,2.86,n,.14,1.1,.14,ou),e.box(-41.7*t,2.34,n,.72,.1,.132,ou),e.rod([-41.97*t,2.02,n],[-41.49*t,2.35,n],.043,ou);for(let r=0;r<3;r++)e.cyl(-41.51*t,2.55+r*.32,n,.159,.086,ou,`iron`,`z`,18)}for(let n=0;n<3;n++)e.cyl(-41.51*t,2.55+n*.32,0,.132,63,n===1?su:du,`steel`,`z`)}}var gu=1516072,_u=1316890,vu=0xdedccf,yu=9081999,bu=0xd54920,xu=0xffad32,Su=4871771,Cu=[-1,1];function wu(e,{x:t,z:n,w:i,d:a}){let o=n+a*.5,s=n-a*.5;e.box(t,.42,n,i-.3,.37,a-.26,gu,`steel`,.06),e.box(t,.93,n,i-.05,.85,a-.17,bu,`plain`,.1),e.box(t,1.79,n+.69,i-.09,1.35,a-1.6,vu,`plain`,.082),e.box(t,1.55,n+.69,i-.062,.45,a-1.58,bu),e.box(t,2.47,n+.69,i-.06,.11,a-1.58,vu,`plain`,.043),e.box(t,1.72,n-1.36,i-.18,.93,1.38,gu,`glass`,.099),e.box(t,2.17,n-1.26,i-.14,.19,1.39,vu,`plain`,.078),e.box(t,1.81,n-2.04,i-.17,.93,.08,2766916,`glass`,0,[-.26,0,0]),e.box(t,1.37,n-2.05,i-.13,.134,.61,bu,`plain`,.048),e.box(t,.59,s+.09,i,.27,.17,Su,`steel`,.041),e.box(t,.48,o-.08,i,.23,.16,gu,`steel`,.03),e.box(t,1.06,s+.075,i*.5,.42,.094,_u);for(let n=0;n<5;n++)e.box(t,.896+n*.075,s+.019,i*.48,.024,.025,yu,`iron`);e.cyl(t,1.052,s,.104,.044,yu,`iron`,`z`),e.box(t,2.31,n-1.25,1.74,.088,.31,gu),e.box(t,2.393,n-1.25,.63,.105,.27,vu),e.box(t,.74,o-.024,.52,.122,.045,xu),e.label(`H · 09`,t,.74,o+.002,.42,.094,gu);for(let a of Cu){let c=t+a*(i/2-.045);e.box(t+a*.589,2.405,n-1.25,.543,.128,.26,0xff7830,`light`,.046),e.box(t+a*.845,1.12,s+.098,.397,.248,.054,0xe9dbb0,`light`,.042),e.box(t+a*.577,1.526,o-.1,1.088,1.77,.066,4739160,`steel`,.026),e.box(t+a*.577,1.526,o-.055,1.03,1.701,.042,vu),e.box(t+a*.577,1.45,o-.026,1.033,.326,.021,bu),e.box(t+a*.577,1.976,o-.024,.81,.56,.031,2439236,`glass`,.067),e.box(t+a*.189,1.19,o-.025,.251,.044,.06,gu),e.box(t+a*1.125,1,o-.042,.116,.53,.089,5312009,`glass`);for(let n=0;n<3;n++)e.box(t+a*1.125,.841+n*.153,o+.005,.094,.082,.023,n===2?xu:0xe24531,`light`);e.box(c,1.604,n+.72,.028,1.2,2.93,vu),e.box(c+a*.021,1.45,n+.72,.029,.33,2.97,bu),e.box(c+a*.02,1.91,n+.72,.03,.613,2.95,vu);for(let t of[-1,0,1]){let r=n+.74+t*.88,i=c+a*.043;e.box(i,.996,r,.027,.606,.832,gu,`rubber`),e.box(i+a*.014,.996,r,.03,.555,.79,0xbc3723,`steel`),e.box(i+a*.033,1.16,r,.027,.107,.174,gu,`rubber`),e.box(i+a*.05,1.153,r,.014,.036,.132,yu,`iron`);for(let t of Cu)e.box(i+a*.03,.738,r+t*.265,.018,.044,.139,yu,`iron`)}for(let t of Cu)e.box(c+a*.045,1.954,n+.718+t*1.437,.025,.795,.034,Su),e.box(c+a*.046,1.952,n+.718+t*1.37,.04,.152,.055,yu,`iron`),e.box(c+a*.065,1.413,n+.718+t*1.244,.024,.081,.185,0xe8d8a3,`light`);e.box(c+a*.053,1.333,n+.73,.019,.033,2.84,vu,`iron`),e.box(c+a*.039,2.279,n+.73,.021,.037,2.85,yu,`iron`),e.box(c+a*.037,2.183,n+.73,.017,.034,2.7,bu),e.box(c+a*.046,1.728,n-1.227,.026,.725,.04,gu),e.box(c+a*.045,1.331,n-1.243,.026,.022,.86,vu),e.box(c+a*.05,2.418,n-.499,.041,.078,.21,0xffb454,`light`);for(let n=0;n<6;n++)e.box(t+a*.577,1.8+.066*n,o-.006,.706,.007,.009,Su,`iron`);for(let n of[.817,1.368,2.16])e.box(t+a*1.048,n,o-.007,.148,.093,.035,Su,`iron`),e.cyl(t+a*1.088,n,o+.018,.022,.139,yu,`iron`);e.box(t+a*.335,2.364,o-.014,.534,.067,.044,0x9a2617,`glass`),e.box(t+a*.335,2.36,o+.008,.449,.021,.009,0xf34423,`light`),e.rod([t+a*.85,1.47,n-2.181],[t+a*.211,1.555,n-2.163],.015,gu,`rubber`),e.label(`RESCUE`,c+a*.04,1.92,n+.78,1.76,.33,bu,a*r),e.box(c,1.41,n-1.23,.067,1.381,.96,bu),e.box(c+a*.041,1.735,n-1.23,.022,.734,.836,2438983,`glass`),e.box(c+a*.046,1.212,n-.89,.026,.047,.235,gu),e.box(c+a*.07,.457,n-.06,.115,.063,1.83,Su,`steel`),e.rod([c,1.38,n-1.71],[c+a*.131,1.62,n-1.78],.022,gu),e.box(c+a*.145,1.68,n-1.78,.137,.253,.158,Su,`plain`,.035),e.box(c,1.788,n-2.02,.076,.951,.08,vu,`plain`,0,[-.26,0,0]);for(let i of Cu){e.box(c+a*.051,1.91,n+.73+i*1.17,.022,.39,.097,bu,`plain`,0,[a*.42,0,0]),e.box(c+a*.052,1.91,n+.73+i*1.17+a*.158,.024,.39,.097,bu,`plain`,0,[a*.42,0,0]),e.box(t+a*.59+i*.084,1.467,o-.007,.087,.26,.014,vu,`plain`,0,[0,0,-.38]);let s=n+i*1.446;for(let t=0;t<32;t++){let n=t*Math.PI/16;e.box(c+a*.048,.461+.436*Math.sin(n),s+.436*Math.cos(n),.057,.041,.041,2369066,`rubber`,0,[-n,0,0])}e.cyl(c-a*.075,.461,s,.445,.278,_u,`rubber`,`x`,28),e.cyl(c+a*.074,.461,s,.255,.044,Su,`steel`,`x`,20),e.cyl(c+a*.102,.461,s,.165,.056,yu,`iron`,`x`,18),e.cyl(c+a*.137,.461,s,.077,.033,gu,`iron`,`x`,8);for(let t=0;t<8;t++){let n=t*Math.PI/4;e.cyl(c+a*.134,.461+.117*Math.sin(n),s+.117*Math.cos(n),.021,.021,gu,`iron`,`x`,6)}for(let t=0;t<=10;t++){let n=t*Math.PI/10;e.box(c+a*.044,.471+.475*Math.sin(n),s+.475*Math.cos(n),.116,.081,.152,_u,`plain`,0,[r-n,0,0])}e.plane(c,.041,s,.84,1.28,gu,`shade`,0,!0)}for(let r=0;r<3;r++)e.box(t+a*.876,2.551,n+.13+r*.79,.056,.135,.087,gu);e.box(t+a*.876,2.633,n+.92,.059,.052,2.36,yu,`iron`)}e.label(`RESCUE`,t,1.456,n-2.116,1.18,.242,vu,0,!0)}function Tu(e,{x:t,z:n,w:r,d:i,h:a}){let o=t*n>0?0xa1ada7:0xadb5af;e.box(t,.122,n,r,.238,i,gu,`steel`),e.box(t,a*.5+.084,n,r-.128,a-.28,i-.128,o,`plain`,.105),e.cyl(t,a-.035,n,.193,.086,bu,`rubber`,`y`,20);for(let o of Cu){let s=t+o*(r/2-.027),c=n+o*(i/2-.027);for(let o=0;o<6;o++)e.box(s,.26+o*(a-.3)/5,n,.042,.033,i,yu,`iron`),e.box(t,.26+o*(a-.3)/5,c,r,.033,.042,yu,`iron`);for(let o=0;o<8;o++)e.box(s,a*.5+.1,n+(o/7-.5)*(i-.106),.026,a-.21,.032,Su,`iron`),e.box(t+(o/7-.5)*(r-.106),a*.5+.1,c,.032,a-.21,.026,Su,`iron`);e.box(t,a*.673,c+o*.03,r*.38,.36,.037,vu),e.box(t,a*.785,c+o*.053,r*.36,.061,.02,1337736),e.label(`SERVICE`,t,a*.68,c+o*.058,r*.32,.096,gu,o<0?Math.PI:0),e.box(t,.364,c,.4,.258,.094,gu),e.cyl(t,.37,c+o*.071,.088,.156,bu,`plain`,`z`,12),e.cyl(t,.37,c+o*.161,.061,.032,Su,`steel`,`z`,12);for(let n of Cu)e.box(t+n*r*.251,.131,c,.232,.093,.071,_u)}}function Eu(e,{x:t,z:n,w:i,d:a,h:o}){let{radius:s,rim:c,width:l,hub:u,cable:d}=Xt({w:i,d:a,h:o});e.box(t,.098,n,i,.185,a,Su,`steel`),e.cyl(t,o-s,n,d,a-.12,_u,`rubber`,`z`,32);let f=Math.max(12,Math.round((a-.27)/.067));for(let r=0;r<f;r++){let i=n+((r+.5)/f-.5)*(a-.262);e.put(new $e(d-.009,.034,6,32),t,o-s,i,r%3?2897208:2634035,`rubber`)}for(let d of Cu){let f=n+d*c,p=o-s,m=new me(s,s,l,64),{position:h,normal:g,uv:_}=m.attributes;for(let e=0;e<h.count;e++)Math.abs(g.getY(e))>.5&&_.setXY(e,.5+d*h.getX(e)/(s*2),.5-h.getZ(e)/(s*2));e.put(m,t,p,f,0xfff4e6,`timber`,[r,0,0]),e.cyl(t,p,f+d*.061,u,.038,7108475,`iron`,`z`,32),e.cyl(t,p,f+d*.081,u*.84,.011,3687754,`steel`,`z`,32),e.cyl(t,p,f+d*.089,u*.64,.014,9937048,`iron`,`z`,32),e.cyl(t,p,f+d*.097,s*.175,.008,1184788,`rubber`,`z`,32);for(let n=0;n<6;n++){let r=n*Math.PI/3,i=Math.sin(r),a=Math.cos(r),o=t+i*s*.625,c=p+a*s*.625;e.cyl(o,c,f+d*.061,.052,.009,4798507,`rubber`,`z`,16),e.cyl(o,c,f+d*.068,.044,.008,0xb7ae99,`iron`,`z`,16),e.cyl(o,c,f+d*.081,.031,.022,6845816,`iron`,`z`,6),e.cyl(o,c,f+d*.094,.015,.008,0xc6c9bd,`steel`,`z`,10),e.cyl(t+i*u*.745,p+a*u*.745,f+d*.089,.012,.012,0xafb3a9,`iron`,`z`,6)}e.label(`FREIGHT`,t,o-s*.224,f+d*(l*.5+.002),Math.min(.532,s*.84),Math.min(.11,s*.168),gu,d<0?Math.PI:0),e.box(t+d*i*.34,.245,n,.185,.254,a-.14,0xc9aa8e,`timber`)}}var Du=6580592,Ou=9672847,ku=1448735,Au=()=>{let e=18743;return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296};function ju(){let e=Au();return t(2048,2730,(t,n,r)=>{t.translate(n/2,r/2),t.scale(n/48,r/64);function i(e,n,r){t.strokeStyle=n,t.lineWidth=r,t.beginPath();for(let[n,r]of e)t.lineTo(n,r);t.stroke()}for(let[e,n,r]of[[-2.2,25,.75],[.53,22,.28],[3.14,19,.45],[-2.4,-9,1.2],[9,10,1.15],[-15,5,.51],[1,1,.73]]){let i=t.createRadialGradient(e,n,0,e,n,r);i.addColorStop(0,`#12141189`),i.addColorStop(.66,`#1315154a`),i.addColorStop(1,`#26221a00`),t.fillStyle=i,t.fillRect(e-r,n-r,2*r,2*r)}for(let t=0;t<68;t++){let t=e()*47-23.5,n=e()*64-32,r=e()*6.28,a=[[t,n]];for(let o=0;o<26;o++)t+=Math.sin(r)*.144+e()*.25-.125,n+=Math.cos(r)*.144+e()*.25-.125,a.push([t,n]),e()<.32&&i([[t,n],[t+.12,n-.05],[t+e()*.45,n+.19],[t+.38,n+.23]],`#0a111cb0`,.017);i(a,`#9a8e782f`,.069),i(a,`#080e14cb`,.028)}for(let[n,r,i,a]of[[0,18,.019,30],[.3,24,-.16,13],[.12,-18,-.05,28],[-16,1,1.45,13],[16,-2,1.36,15],[10,17,.14,24],[-16,-15,.02,22],[16,19,-.03,22],[0,26,1.54,46],[-9,-8,-.16,34]]){t.save(),t.translate(n,r),t.rotate(i);for(let n of[-1,1])for(let r=-a/2;r<a/2;r+=.118){let i=n*1.02+.53*Math.sin(r*.27);t.fillStyle=e()<.29?`#10121c37`:`#090c114a`,t.fillRect(i-.154,r,.308,.107),t.fillStyle=`#1110165b`;for(let e=0;e<4;e++)t.fillRect(i+e*.087-.15,r,.042,.127)}t.restore()}for(let n=0;n<18e3;n++)t.fillStyle=e()<.55?`#c5ba9179`:`#0911149a`,t.fillRect(e()*48-24,e()*64-32,.012+e()*.076,e()*.035+.011);for(let[n,r,i]of[[-2.1,26,.228],[2.4,-27,.04],[-18,13,.35],[12,-6,.71],[5.2,13,.44]]){t.save(),t.translate(n,r),t.rotate(i);for(let n=0;n<14;n++){t.save(),t.translate(.133*(-1)**n+e()*.06,-n*.635),t.rotate(e()*.26-.13),t.fillStyle=`rgba(17,15,12,`+(.17+e()*.36)+`)`;for(let e=0;e<5;e++)t.fillRect(-.061,e*.039,.122,.029);t.fillRect(-.045,.214,.09,.067),t.restore()}t.restore()}})}function Mu(e,t,n,r){if(!t.tread){t.tread=new _t({map:ju(),transparent:!0,depthWrite:!1,opacity:.83}),t.stripe=new x({vertexColors:!0,metalness:.05,roughness:.65});for(let e of[t.stripe,t.ink])e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 painted;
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
          }`),e.uniforms.snowpack=t.snow,e.uniforms.asphalt={value:t.road.map},e.uniforms.wear={value:t.iron.map}}}e.plane(0,.021,0,48,64,0xffffff,`tread`,0,!0);function i(t,n,r){e.box(t,.016,n,.386,.022,r+.12,Du,`iron`),e.box(t,.029,n,.32,.007,r,ku);for(let i=0;i<r;i+=.075)e.box(t,.035,n-r/2+i+.023,.32,.012,.029,Ou,`iron`);for(let i of[-1,1]){e.box(t+i*.124,.041,n,.013,.01,r,Du,`iron`);for(let a of[-1,1])e.cyl(t+i*.163,.037,n+a*r*.46,.015,.02,ku,`plain`,`y`,6)}}function a(t,n){e.cyl(t,.012,n,.487,.03,ku,`plain`,`y`,40),e.cyl(t,.029,n,.462,.016,Du,`iron`,`y`,40),e.cyl(t,.038,n,.4,.011,ku,`plain`,`y`,40),e.cyl(t,.043,n,.38,.009,6317931,`steel`,`y`,40);for(let r=0;r<12;r++){let i=r*Math.PI/6;e.cyl(t+.431*Math.sin(i),.051,n+.431*Math.cos(i),.016,.011,ku,`plain`,`y`,6)}for(let r=-6;r<=6;r++)e.box(t,.048,n+r*.05,.69*Math.sqrt(1-r*r/50),.007,.017,Du,`iron`);e.box(t,.055,n,.365,.015,.108,ku),e.label(r?`RIDGE 09`:`PORT AUTHORITY`,t,.064,n,.334,.059,Ou,0,!0)}for(let t of[-1,1]){for(let[e,n,r]of[[-3.23,23.52,2.1],[3.27,15.84,2.8],[9.28,7.8,3.6],[-20.85,18,4.62],[-14.72,2,2.8],[-9,26,1.8],[18,17,2.8],[-4,2.1,1.62]])i(e*t,n*t,r);for(let[e,n]of[[-1.86,22.47],[2.24,11.57],[-7.5,23.65],[19.3,26],[-17,4.5],[1.54,3.2],[11.23,3.25]])a(e*t,n*t);for(let n=-10;n<=10;n++)e.box(n*2,.019,t*28.4,1.9,.009,.018,ku),e.box(n*2,.019,t*28.34,1.9,.009,.019,Du,`iron`);for(let r=0;r<8;r++){let i=(6.7+3.06*r)*t;for(let t of[-1,1]){let r=t*(n?4.52:3.93);e.box(r,.022,i,.12,.022,.21,ku),e.box(r,.034,i,.09,.02,.164,Du,`iron`),e.box(r,.045,i,.076,.009,.079,0xe8b873,`light`)}}for(let i of[-1,1])e.label(`LANE`,i*5.46,.022,t*24.51,1.05,.31,0xc0bdad,t<0?Math.PI:0,!0),e.label(r?`09`:n?`12`:`07`,i*5.46,.022,t*25.08,.79,.6,0xebc976,t<0?Math.PI:0,!0)}let o=Au();for(let t=0;t<480;t++){let n=(o()<.5?-1:1)*(2.55+o()*19),r=o()*62-31;e.box(n,.019,r,.016+o()*.083,.02+o()*.04,.045,t%3?4869189:0x998c71,`plain`,0,[.32,o()*6,.1])}}var Nu=3357762,Pu=7436673,Fu=0xdde3de,Iu=0xff5724,Lu=0xffbb38,Ru=1581610,zu=[0xb34127,3562866,4620408,0xc4974d,5398901];function Bu(e,t,n){let{x:i,z:a,w:o,h:s,d:c,bottom:l}=t,u=l+s/2,d=o<c,f=Math.max(o,c),p=Math.min(o,c),m=zu[t.paint%zu.length],h=new H(m).multiplyScalar(.62);function g(t,n,r,o,s,c,u,f=`plain`){e.box(i+(d?r:t),l+n,a+(d?-t:r),d?c:o,s,d?o:c,u,f)}function _(t,n,o,s,c,u,f,p=0){e.label(t,i+(d?s:n),l+o,a+(d?-n:s),c,u,f,p+(d?r:0))}e.box(i,u,a,o-.13,s-.11,c-.13,m,`steel`);for(let e of[-1,1]){let t=p/2*e,i=f/2*e,a=Math.round(f/.29);for(let n=0;n<a;n++)g(-f/2+(n+.5)*f/a,s/2,t-e*.058,.125,s-.18,.095,h,`steel`);for(let n of[.065,s-.065])g(0,n,t-e*.06,f,.13,.12,m),g(i-e*.06,n,0,.12,.13,p,m);for(let t of[-1,1]){g(i-e*.071,s/2,(p/2-.069)*t,.143,s,.14,m),g(i-e*.058,s/2,t*.56,.06,s-.29,1.08,h,`steel`);for(let n of[.25,.86]){g(i+e*.015,s/2,n*t,.053,s-.2,.045,Pu,`iron`);for(let r of[.32,1.04,2.23])g(i+e*.025,r,n*t,.065,.058,.105,Fu,`iron`)}g(i+e*.024,1.1,t*.53,.047,.069,.7,Ru),g(i+e*.061,1.096,t*.554,.034,.04,.427,0xa5a39a,`iron`);for(let n of[.18,.91,1.54,2.41])g(i+e*.013,n,t*1.095,.064,.08,.222,Pu,`iron`),g(i+e*.026,n,t*1.119,.063,.152,.056,4736836);g(i+e*.093,1.08,t*.443,.056,.142,.075,Pu,`iron`),g(i+e*.132,1.075,t*.443,.033,.062,.031,Ru);for(let n of[.139,2.475])g(i+e*.041,n,t*.855,.08,.15,.081,Pu,`iron`),g(i+e*.045,n,t*.25,.073,.157,.08,Pu,`iron`);for(let n of[.12,s-.12])g(i-e*.085,n,(p/2-.06)*t,.2,.17,.17,Nu)}_(`NORTHLINE`,0,1.52,t+.015*e,Math.min(4.4,f-.72),.72,0xe4e4d7,e===1?0:Math.PI),_(`BPX · 210824`,0,.88,t+.018*e,1.71,.19,Fu,e===1?0:Math.PI),_(String(n%9+1).padStart(2,`0`),i+e*.077,1.87,-e*.56,.5,.37,Fu,e*r);for(let n of[-1,1]){g(n*(f*.5-.45),.191,t+.002*e,.54,.063,.024,0xf2db89),g(n*(f*.5-.44),s-.27,t+.002*e,.413,.183,.025,Ru);for(let r=0;r<3;r++)g(n*(f*.5-.44),s-.322+r*.053,t+.019*e,.354,.02,.01,Pu,`iron`)}_(`CAUTION`,i+e*.078,.47,e*.54,.53,.109,Lu,e*r),_(`BPX · 210824`,i+e*.08,1.98,e*.54,.54,.125,Fu,e*r),_(`9  6  0  4`,i+e*.08,1.805,e*.54,.52,.126,Fu,e*r),_(`▲`,i+e*.08,1.365,e*.54,.236,.207,Lu,e*r),_(`FREIGHT`,i+e*.08,.765,-e*.54,.44,.125,Fu,e*r),_(`0 2 1`,i+e*.08,.61,-e*.54,.38,.122,Fu,e*r)}for(let e=-1;e<=1;e++)g(0,s-.026,e*.74,f,.04,.08,h)}function Vu(e,{x:t,z:n,w:i,h:a,d:o,paint:s}){let c=s?9867125:9270867;e.box(t,a/2,n,i-.06,a-.05,o-.06,c,`steel`);for(let r of[.09,a-.09,a*.47])e.box(t,r,n,i,.105,o,Nu);for(let s of[-1,1]){for(let r of[-1,1]){e.box(t+s*(i/2-.08),a/2,n+r*(o/2-.08),.155,a,.16,Nu),e.box(t+s*i*.31,a/2,n+r*o*.487,.05,a,.055,2371375);for(let c of[.09,a-.09])e.box(t+s*(i/2-.08),c,n+r*(o/2-.08),.19,.14,.19,Pu)}let c=n+s*(o/2+.014);e.box(t,a*.731,c,i*.54,.2,.026,2239026);for(let r of[-1,1]){let l=t+r*i*.31;e.box(l,a*.5,c,.05,a-.05,.017,5003086),e.box(l,a+.013,n,.052,.025,o,5660755),e.box(l,a*.5,c+s*.025,.089,.157,.053,9145467,`iron`),e.box(l,a*.5,c+s*.054,.053,.087,.01,Ru),e.box(l,a*.88,c,.094,.052,.057,0xeac769);for(let n of[.098,a-.098])e.cyl(t+r*(i/2-.08),n,c,.028,.04,Fu,`iron`,`z`,6),e.box(t+r*i*.2,n,c,.125,.075,.036,Pu,`iron`);e.box(t+s*(i/2+.007),a/2,n+r*o*.303,.036,a,.06,4608327)}e.label(`LIFT`,t,a*.27,c+s*.012,.33,.099,0xcfb475,s>0?0:Math.PI),e.label(`BPX · 210824`,t,a*.73,n+s*(o/2+.033),i*.46,.12,Fu,s===1?0:Math.PI),e.label(`▲`,t+s*(i/2+.005),a*.69,n,.27,.27,Lu,s*r),e.box(t+s*i*.395,a/2,n,.06,a,o,Nu)}}function Hu(e,t){let{x:n,z:i,w:a,h:o,d:s}=t;e.box(n,o/2,i,a,o,s,0xb0bac5,`wall`),e.box(n,o*.738,i,a+.09,o*.48,s+.09,7308685,`steel`);for(let t=0;t<3;t++)e.box(n,o+t*.12,i,a+.48-t*.1,.12,s+.48-t*.1,t===1?Pu:Nu);for(let t of[-1,1]){let c=i+s*.5*t,l=t===1?0:Math.PI;e.box(n,1.92,c,5.5,3.84,.14,Nu);for(let t=0;t<25;t++)e.box(n,.1+t*.15,c,5.3,.119,.19,6844793,`steel`);e.box(n,4,c+t*.48,6,.16,1.2,Nu),e.box(n,3.905,c+t*.92,2.8,.055,.07,0xfff6d0,`light`),e.label(`DOCK  07`,n,6.11,c+t*.08,5.4,1.35,Fu,l),e.label(`RESTRICTED`,n,2.2,c+t*.107,2.65,.34,Lu,l);let u=n+a/2*t;e.box(u,o*.69,i,.22,1.8,s-.35,Ru);for(let n=0;n<4;n++)e.box(u+t*.15,o*.55+.62*n,i,.044,.05,s,Nu);for(let t=-5;t<=5;t++)e.box(u,5.23,i+t*.75,.26,1.5,.68,t%5==0?0x997d5e:2439241,`glass`),e.box(u,5.4,i+t*.75,.27,.05,.7,Nu);for(let n of[-1,1]){let a=i+n*(s/2-1.13);e.box(u+t*.086,1.53,a,.18,1.17,.781,4610400,`steel`),e.box(u+t*.181,1.53,a,.033,1.02,.72,8753298,`steel`),e.box(u+t*.219,1.61,a,.044,.09,.117,Ru),e.label(`CAUTION`,u+t*.205,1.84,a,.455,.113,Lu,t*r);for(let n of[-1,1])e.cyl(u+t*.099,3.07,a+n*.22,.036,2.03,Pu,`iron`);for(let n=0;n<5;n++)e.box(u+t*.21,1.21+n*.043,a,.024,.022,.52,Ru)}e.label(`17`,u+t*.085,2.6,i,2.4,1.95,3554109,t*r);for(let r of[-1,1]){e.box(u,3.9,i+r*(s/2-.1),.25,7.9,.3,Nu),e.cyl(u+t*.18,3.94,i+r*(s/2-.44),.085,7.9,Pu,`iron`),e.cyl(n+r*2.95,1,c+t*.32,.095,2,Lu);for(let i=0;i<3;i++)e.cyl(n+r*2.95,1.85-i*.36,c+t*.32,.1,.17,Ru)}}e.box(n-2,8.7,i,3.4,1.35,3.4,0x9d9b8f,`steel`);for(let t=0;t<7;t++)e.box(n-2,8.23+t*.15,i,3.54,.06,3.54,Nu);e.cyl(n+3,10.3,i,.066,5,Nu);for(let t=0;t<5;t++)e.cyl(n+3,11.6+t*.28,i,.027,1.3-t*.14,Nu,`plain`,`z`)}function Uu(e,t){let{x:n,z:i,w:a,h:o,d:s}=t;e.box(n,.14,i,a,.28,s,0xcfcbbb,`wall`),e.box(n,o/2+.086,i,a>s?a:.43,o-.17,a>s?.43:s,0xd8d8d8,`wall`);let c=a>s,l=Math.max(a,s);for(let t of[-1,1]){e.box(n+(c?0:t*.217),o-.244,i+(c?t*.217:0),c?l:.022,.451,c?.022:l,Ru);let u=Math.floor(l/.63);for(let a=0;a<u;a++){let s=(a+.5)*l/u-l*.5,d=new B(.31,.43),f=d.attributes.position;for(let e=0;e<4;e++)f.setX(e,f.getX(e)+f.getY(e)*.63);e.put(d,n+(c?s:t*.231),o-.245,i+(c?t*.231:s),Lu,`stripe`,[0,(c?0:r)+(t===1?0:Math.PI),0])}for(let r of[-1,1]){let u=r*(l/2-.23);e.box(n+(c?u:t*.237),o-.1,i+(c?t*.237:u),c?.138:.019,.057,c?.019:.138,0xffd9ae,`light`),e.box(n+(c?u:t*a*.492),.109,i+(c?t*s*.492:u),c?.287:.021,.136,c?.021:.287,Ru)}}}function Wu(e,t,n){let{x:i,z:a,w:o,h:s,d:c}=t,l=o<c,u=Math.max(o,c);e.box(i,s/2,a,o,s,c,0xcacaca,`wall`),e.box(i,s,a,o+.12,.16,c+.12,Nu),e.box(i,.6,a,o+.06,1.2,c+.06,6386041,`wall`);for(let t=-u/2+1;t<u/2;t+=4){let n=i+(l?0:t),r=a+(l?t:0);e.box(n,s/2,r,l?1.23:.19,s+.4,l?.19:1.23,0xb9b4ac,`wall`),e.cyl(n,s+.52,r,.035,1.18,Nu)}for(let t=0;t<4;t++)e.box(i,s+.36+t*.22,a,l?.019:u,.019,l?u:.019,Nu);if(l)for(let t of[-1,1])e.label(n===2?`ALPINE`:`PORT AUTHORITY`,i-Math.sign(i)*.68,2.25,t*9,5.6,.69,2503483,-Math.sign(i)*r);else{e.label(n===2?`FROST LINE`:n===1?`LOCK  12`:`B R E A K W A T E R`,0,2.42,a-Math.sign(a)*.68,8.75,.8,Fu,a<0?0:Math.PI);for(let t of[-1,1])e.label([`07`,`12`,`09`][n],t*11,2.31,a-Math.sign(a)*.68,1.9,1.7,Iu,a<0?0:Math.PI)}}function Gu(e,t,n,r){let i=0xb6502c,a=7944231;for(let o of[-1,1]){for(let r of[-1,1])e.rod([t+6*r,0,n+4*o],[t+r*2,19,n+o*1.35],.58,i,`plain`,4),e.rod([t+4*r,6,n+3*o],[t-2*r,18,n+o*1.4],.15,a);e.box(t+r*7,20.45,n+o*1.86,44,1.05,.74,i),e.box(t+r*7,18.5,n+o*1.86,44,.65,.66,i);for(let a=-14;a<29;a+=2)e.rod([t+r*a,18.6,n+o*1.86],[t+r*(a+1),20.4,n+o*1.86],.11,i);e.rod([t,20,n+o*1.86],[t,28,n+o*1.86],.34,i);for(let i of[-12,14,27])e.rod([t,28,n+o*1.86],[t+r*i,20.7,n+o*1.86],.06,Nu);for(let i=0;i<2;i++)e.rod([t+r*(16+i*2),18.9,n+o],[t+r*(16+i*2),11.7,n+o],.042,Ru)}for(let i of[-1,1]){let o=t+(17+i)*r;e.box(o,18.81,n,.63,.444,4.11,a,`steel`);for(let a of[-1,1])e.cyl(o,18.713,n+a,.348,.23,Pu,`iron`,`z`,10),e.box(t+7*r+i*1.37,17.45,n+a*1.78,.115,1.36,.132,Nu);e.box(t+7*r,17.45,n+i*1.78,.099,1.38,.105,Nu)}e.box(t+17*r,11.55,n,3.9,.57,3.3,Lu),e.box(t,28,n,.86,.9,4.3,i),e.cyl(t,28.68,n,.17,.44,Iu,`light`),e.box(t+7*r,17.05,n,3,2.5,3.4,0xd8c5a4),e.box(t+7*r,17.45,n,3.1,1.18,3.57,Ru,`glass`),e.box(t-8*r,22.03,n,7,2.7,4.1,9210492,`steel`);for(let i of[-1,1])e.label(`NORTHLINE`,t-8*r,22,n+2.1*i,5.3,1,Fu,i===1?0:Math.PI)}function Ku(e){Gu(e,-21,-61,1),Gu(e,31,58,-1),Gu(e,56,-24,-1),e.box(0,5.87,-51.5,696,.64,4.3,6842209,`wall`);for(let t of[-52.38,-50.62])e.box(0,6.27,t,696,.16,.18,Pu,`iron`);for(let t=-28;t<=28;t++)e.box(t*12,2.8,-51.5,1.25,5.6,2.48,6646122,`wall`),e.box(t*12,5.28,-51.5,2.64,.62,3.65,Nu);for(let t of[-1,1]){for(let n=0;n<6;n++){let i=t*(49+n%2*9),a=t*(4-n*8),o=9+n%3*2;e.cyl(i,o/2,a,4,o,0xe7e5d2,`wall`,`y`,32),e.cyl(i,o,a,4.18,.24,Nu,`plain`,`y`,32),e.cyl(i,o+.6,a,2.45,1.13,0xb9bab1,`plain`,`y`,32,4.1),e.cyl(i,o*.74,a,4.03,.87,0xc45d35,`plain`,`y`,32);for(let t=0;t<3;t++)e.cyl(i,t*2.4+1,a,4.02,.09,Pu,`plain`,`y`,32);e.cyl(i-t*4,o/2,a,.14,o+1,Nu),e.label(`FUEL`,i-t*4.07,o*.55,a,2.4,1,Nu,-t*r)}for(let n=0;n<4;n++){let r=13+n*4.3,i=t*(8+n*5),a=t*58;e.cyl(i,r/2,a,1.28,r,0xe7d6be,`wall`,`y`,16,1.78);for(let t=0;t<3;t++)e.cyl(i,r-1.47-t*3,a,1.33+t*.07,1.5,0xa94c39);e.cyl(i,r+.22,a,.16,.32,Iu,`light`)}for(let n=0;n<16;n++){let r=n*7-54,i=5+n*13%9;e.box(r,i/2,t*(61+n%4*2),6.8,i,10,zu[n%5],`steel`),e.box(r,i,t*(61+n%4*2),7.2,.36,10.3,Nu)}for(let n of[-29,-9,14,31]){let i=43.4*t;e.cyl(i,6,n,.114,12,Nu),e.box(i,12,n,.3,1.45,3.1,Nu);for(let a=0;a<4;a++)for(let o of[11.7,12.32]){let s=n-1.11+a*.74;e.box(i-t*.16,o,s,.12,.44,.57,0xfaffff,`light`),e.plane(i-t*.25,o,s,3,2,9674144,`aura`,-t*r)}}for(let n=0;n<3;n++){let r;for(let i=0;i<=24;i++){let a=[-43+i*86/24,10.5-Math.sin(Math.PI*i/24)*(2.1+n*.7),t*(22-i*.47+n*.31)];r&&e.rod(r,a,.023,1647140,`plain`,5),r=a}for(let r of[-1,1]){let i=r*43,a=t*(22-(r===1?11.28:0)+n*.31);e.cyl(i,10.41,a,.061,.279,0xb7bbaf,`iron`),n===1&&(e.box(i,10.286,a,.2,.132,1.34,Nu),e.cyl(i,5.15,a,.111,10.3,Nu))}}}}function qu(e,t,n){let{points:a,blocks:s,id:c}=n,l=c===1,u=c===2;e.background=t.storm,e.backgroundRotation.y=l?3.09:1.49,e.backgroundRotation.x=.315,e.backgroundIntensity=l?1.17:1.45,e.environment=t.sky,e.environmentIntensity=l?.54:.57,e.fog=new pe(l?6324105:6650254,l?.023:.0178);let d=new we(0xadc9e2,9536642,l?1.69:1.58),f=new Ke(l?0xcceded:0xffbc78,l?1.48:2.52);f.position.set(24,18,-37),f.castShadow=!0,Object.assign(f.shadow.camera,{left:-65,right:65,bottom:-57,top:58,near:.1,far:168}),f.shadow.mapSize.set(2048,2048),f.shadow.bias=-3e-4,f.shadow.normalBias=.024,f.shadow.autoUpdate=!1,f.shadow.needsUpdate=!0,e.add(f,d);let p=new o(t),m=c>=7;if(m)au(p,t,n);else{Mu(p,t,l,u),p.box(0,-.16,0,98,.32,110,0xa3aebd,`road`);for(let e=-42;e<43;e+=4)for(let t=-46;t<48;t+=4)(t+30)%12==0&&p.box(e,.008,t,3.87,.008,.045,3160892,`steel`);for(let e of[-1,1]){for(let t of[-1,1]){for(let n of[3.6,9.5,21.76])p.box(t*n,.005,e*18.6,.106,.008,25.5,n===3.6?0xe6b34a:0xb9bbb0,`stripe`);for(let n=0;n<9;n++)p.box(15*t,.007,e*(27.5-n*.36),3.1,.01,.15,0xd9b243,`stripe`);for(let n=0;n<12;n++)p.box(2.88*t,.006,e*(9.9+n*2),.15,.007,.79,0xdee1d8,`stripe`);for(let n=0;n<5;n++)p.box(9*t,.009,e*(7+4*n),5.3,.012,.112,0xe0c263,`stripe`)}p.label(u?`SLOW`:l?`RESTRICTED`:`KEEP CLEAR`,0,.018,23.82*e,4.28,.87,0xe3c480,e<0?Math.PI:0,!0);for(let t=0;t<6;t++)p.box(0,.008,e*(22.4-t*.43),2.4+t*.49,.01,.16,0xe8cb82,`stripe`);for(let t=0;t<2;t++)p.box(0,.012,e*(29+t*.28),47.5,.007,.11,0xead79b,`stripe`),p.box(e*(22.15+t*.24),.019,0,.07,.009,64,2435114);p.box(0,.006,17*e,46,.006,.12,0xdbd8be,`stripe`)}s.forEach((e,t)=>{if(e.bottom===0){if(p.plane(e.x,.024,e.z,e.w*1.65+2,e.d*1.65+2,1118481,`shade`,0,!0),e.kind!==`wall`)for(let t of[-1,1])p.plane(e.x+t*e.w*.49,.042,e.z,.79,e.d*1.36,1118481,`shade`,0,!0),p.plane(e.x,.042,e.z+t*e.d*.49,e.w*1.36,.79,1118481,`shade`,0,!0);[`wall`,`van`].includes(e.kind)||p.box(e.x,.028,e.z,e.w+.24,.014,e.d+.24,4475210,`steel`)}if(!pn(p,e,c)&&(e.kind===`lodge`&&tl(p,e),e.kind===`plant`&&nl(p,e),e.kind===`hall`&&mu(p,e),e.kind===`filter`&&pu(p,e),e.kind===`warehouse`&&Hu(p,e),e.kind===`container`&&Bu(p,e,t),e.kind===`van`&&wu(p,e),e.kind===`cargo`&&(e.shape===`tote`?Tu(p,e):e.shape===`spool`?Eu(p,e):Vu(p,e)),e.kind===`cover`&&Uu(p,e),e.kind===`wall`&&Wu(p,e,c),e.kind===`drums`))for(let t of[-.34,.34])for(let n of[-.34,.34]){let{x:r,z:i}=e;p.cyl(r+t,.52,i+n,.324,1.04,n>0?0xbc462f:4155502,`steel`);for(let e of[.05,.31,.72,1.03])p.cyl(r+t,e,i+n,.34,.039,Nu);p.cyl(r+t,1.045,i+n,.31,.034,Pu,`iron`),p.cyl(r+t+.14,1.067,i+n,.045,.029,Ru,`iron`),p.cyl(r+t,.52,i+n,.327,.18,0xcec9af),p.cyl(r+t,1.065,i+n,.27,.006,n>0?9516573:3426636,`steel`),p.cyl(r+t-.15,1.073,i+n,.039,.024,Pu,`iron`,`y`,6),p.cyl(r+t+.14,1.079,i+n,.029,.011,9016211,`iron`,`y`,6),p.box(r+t,.827,i+n+Math.sign(n)*.323,.15,.142,.016,0xa46929),p.label(`▲`,r+t,.827,i+n+Math.sign(n)*.335,.1,.089,0xeac470,n>0?0:Math.PI);for(let e of[.404,.629])p.cyl(r+t,e,i+n,.329,.013,4535854)}})}for(let{x:e,z:t,label:n}of a){p.label(n,e,.026,t,2.6,3.1,0xe8bf6c,0,!0);for(let n=0;n<36;n++){let r=n*Math.PI/18;p.box(e+Math.sin(r)*Jt,.022,t+Math.cos(r)*Jt,.57,.01,.13,0xdfd1ab,`steel`,0,[0,r,0])}}if(!m){for(let e of[-1,1])if(!(l||u)){p.box(0,5.2,e*13.1,14.9,.42,.45,Nu);for(let t of[-1,1]){let n=t*6.94,r=e*13.1;p.box(n,3.877,r,.32,2.588,.31,Nu),p.box(n-.08*t,2.661,r,.426,.143,.748,Pu,`steel`),p.rod([n,4.132,r],[n-t*1.129,5.105,r],.089,Pu,`steel`,6),p.box(n,4.927,r,.449,.203,.405,Pu,`steel`),p.box(n-t*2.064,5.433,r,4.126,.099,.55,Pu,`steel`),p.box(t*6.94,5.84,e*13.1,.15,1.13,.15,Lu),p.cyl(t*6.94,6.46,e*13.1,.095,.18,Iu,`light`)}p.box(0,5.4,e*13.1,6.038,1.702,.43,Pu,`steel`),p.box(0,5.4,e*13.1,5.96,1.61,.465,1388089);for(let t of[-1,1])p.box(-2.17*t,5.4,e*13.1+t*.24,1.42,1.6,.057,0xe45322),p.label(`A`,-2.17*t,5.4,e*13.1+t*.281,.87,1.23,Fu,t<0?Math.PI:0),p.label(`TRANSIT`,.74*t,5.76,e*13.1+t*.248,3.17,.54,Fu,t<0?Math.PI:0),p.label(`▸▸▸`,.64*t,4.92,e*13.1+t*.248,2.2,.33,Lu,t<0?Math.PI:0)}}for(let t of s)if(t.kind===`loft`){let n=new xt(0xffdcb7,13,6.3,2);n.position.set(t.x,2.56,t.z+.13),e.add(n)}let h=ls();p.build(e,!0,h);let g=m&&c!==7?null:zl(e,t,n),_=u?al(p,e,t):null;l?hu(p):!u&&!m&&Ku(p),p.build(e,!1);let v=i(e,new me(Jt,Jt,.53,72,1,!0),new _t({transparent:!0,opacity:.105,side:2,depthWrite:!1}),0,.28,0),y=i(e,new T(Jt-.085,Jt+.03,96),new _t({side:2}),0,.052,0);return y.rotation.x=-r,{marks:h,sun:f,sky:d,update(e,n){if(g&&(g.visible=t.snow.value>.5),_?.(n),y.visible=v.visible=!e.mode||e.defense,v.visible){let t=[6092287,0xff5639,0xffb638][e.owner]||0xfdf1d8;v.material.color.setHex(t),y.material.color.setHex(t),y.position.set(e.point.x,.052,e.point.z),v.position.set(e.point.x,.28,e.point.z),v.material.opacity=.12+.055*Math.sin(e.elapsed*5)}}}}var Ju=1780529,Yu=3954012,Xu=8491412,Zu=0xf3ecd5,Qu=0xffb431,$u=0xed541e,ed=0xffdda1,td=[0xb74424,2058865,0xd38a26,4412777],nd=[-1,1];function rd(e){let t=new x({map:e.wall.map,roughnessMap:e.road.roughnessMap,normalMap:e.road.normalMap,normalScale:new Le(.52,.52),roughness:.98});return t.onBeforeCompile=t=>{t.uniforms.brineWet=e.water,t.uniforms.brineSnow=e.snow,t.uniforms.bayA=e.indoorA,t.uniforms.bayB=e.indoorB,t.vertexShader=`varying vec2 plan;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
plan = position.xz;`),t.fragmentShader=`
    varying vec2 plan;
    uniform float brineWet,brineSnow;
    uniform vec4 bayA,bayB;
    float shelterAt(vec4 bay){
      vec2 edge=abs(plan-bay.xy)-bay.zw;
      return 1.-smoothstep(-.31,.17,max(edge.x,edge.y));
    }
    float paintLine(float d,float width,float aa){
      return 1.-smoothstep(max(0.,width-aa),width+aa,abs(d));
    }
    float mineral(vec2 p){
      vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
      v+=dot(v,v.yzx+33.33);
      return fract((v.x+v.y)*v.z);
    }
    float bed(vec2 p){
      vec2 q=floor(p), f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(mineral(q),mineral(q+vec2(1.,0.)),f.x),
                 mix(mineral(q+vec2(0.,1.)),mineral(q+1.),f.x),f.y);
    }
    float seam(vec2 st){
      vec2 period=vec2(1.73205,1.);
      vec2 a=mod(st,period)-period*.5;
      vec2 b=mod(st+period*.5,period)-period*.5;
      vec2 q=abs(dot(a,a)<dot(b,b)?a:b);
      return max(dot(q,vec2(.866,.5)),q.y);
    }
    `+t.fragmentShader.replace(`#include <color_fragment>`,`
      vec2 st=plan;
      vec2 drift=texture2D(normalMap,st*.037).rg-.5;
      vec2 grit=texture2D(normalMap,vNormalMapUv).rg-.5;
      float grain=clamp(diffuseColor.r*3.8,.22,1.5);
      vec2 basin=st*vec2(.09,.133)+.33*drift+.14*grit;
      float crust=.57*bed(basin)+.29*bed(basin*3.48)+.14*bed(basin*11.7);
      float ridge=seam(st*.8+.24*drift+.042*grit);
      float white=smoothstep(.33,.69,crust+.12*(grain-.7));
      vec3 salt=mix(vec3(.237,.154,.096),vec3(.52,.488,.412),white);
      salt*=.91+.16*smoothstep(.422,.481,ridge)-.26*smoothstep(.47,.505,ridge);
      vec2 service=abs(mod(st+30.,60.)-30.);
      float spur=min(service.x,service.y)+.52*drift.x+.23*grit.y;
      float tracks=1.-smoothstep(.11,.34,abs(spur-1.13));
      salt*=1.-(.06+.16*tracks)*(1.-smoothstep(2.,3.,spur));
      float aa=clamp(length(fwidth(st))*.48,.012,.24);
      vec2 lane=abs(abs(st)-30.);
      if(st.y>33.) lane.x=min(lane.x,abs(st.x));
      float d=min(lane.x,lane.y);
      float station=max(lane.x,lane.y);
      float along=lane.x<lane.y?st.y:st.x;
      float edge=d+.58*drift.x+.37*grit.y+.48*(crust-.45);
      float tar=1.-smoothstep(3.28,3.68,edge);
      if(st.y>84.&&abs(st.x)<4.) tar*=1.-smoothstep(84.,87.,st.y);
      float tire=paintLine(abs(d-.91)-.12+drift.y*.11,.16,.12);
      vec3 asphalt=vec3(.115,.132,.145)*(.78+.42*grain-.29*tire);
      float dash=paintLine(d,.063,aa)*step(.57,fract(along*.2083));
      float stripe=paintLine(d-3.07,.078,aa);
      float wear=smoothstep(.16,.72,grain+.94*grit.y);
      vec3 road=mix(asphalt,vec3(.82,.6,.22),max(dash,stripe)*smoothstep(3.7,4.1,station)*wear);
      vec3 shoulder=mix(vec3(.226,.166,.106),salt,smoothstep(3.1,5.4,edge+1.8*(crust-.5)));
      vec3 albedo=mix(shoulder*(.76+.33*grain),road,tar);
      float r=length(st);
      vec3 pad=vec3(.176,.194,.203)*(.68+.55*grain);
      float bars=max(paintLine(abs(st.x)-1.05,.31,aa)*step(abs(st.y),2.2),
                     paintLine(st.y,.29,aa)*step(abs(st.x),1.1));
      pad=mix(pad,vec3(.84,.76,.57),bars*wear);
      pad=mix(pad,vec3(.935,.469,.043),paintLine(r-5.94,.18,aa)*wear);
      float apron=1.-smoothstep(7.0,7.17,r+grit.x*.18);
      float shelter=max(shelterAt(bayA),shelterAt(bayB));
      float rain=brineWet*(1.-shelter);
      float snow=brineSnow*(1.-shelter)*(.47+.49*white)*(1.-.66*tar-.56*apron);
      vec3 soil=mix(albedo,pad,apron)*(1.-.33*rain-.31*shelter);
      diffuseColor.rgb=mix(soil,vec3(.63,.709,.79)*(.82+.24*grain),snow);
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor-.36*rain+.12*snow,.24,1.);
    `)},t}function id(e,{x:t,z:n,w:i,d:a,h:o}){let s=i>a;function c(r,i,a,o,c,l,u){e.box(t+(s?r:0),i,n+(s?0:r),s?a:c,o,s?c:a,l,u)}c(0,o/2,Math.max(i,a),o,1,0xe2d6b9,`wall`),c(0,o-.11,Math.max(i,a),.22,1.07,Yu,`steel`);for(let i=-84;i<=84;i+=12){if(c(i,o/2,.24,o,1.1,Xu,`wall`),c(i,o-.65,.25,.49,1.14,$u),i%36)continue;let a=t+(s?i+3:-Math.sign(t)*.52),l=n+(s?-Math.sign(n)*.52:i+3);e.label(`RESTRICTED`,a,1.42,l,3,.47,Ju,s?n>0?Math.PI:0:-Math.sign(t)*r)}}function ad(e,{x:t,z:n,bottom:i,w:a,h:o,d:s,paint:c},l){let u=a<s,d=Math.max(a,s),f=td[c],p=new H(f).multiplyScalar(.62);function m(r,a,o,s,c,l,d,f){e.box(t+(u?o:r),i+a,n+(u?-r:o),u?l:s,c,u?s:l,d,f)}m(0,o/2,0,d-.08,o,2.4,f,`steel`);for(let a of nd){let s=(a<0?Math.PI:0)+(u?r:0),c=Math.round(d/.5)*4,h=new B(d-.16,o-.22,c,1),{position:g,uv:_}=h.attributes;for(let e=0;e<g.count;e++){let t=e%(c+1)%4;g.setZ(e,t===1||t===2?.04:0),_.setX(e,_.getX(e)*d/3)}let v=h.toNonIndexed(),y=v.attributes.position;v.computeVertexNormals(),e.put(v,t+(u?a*1.206:0),i+o/2,n+(u?0:a*1.206),f,`steel`,[0,s,0]);let b=v.attributes.color;for(let e=0;e<y.count;e++){let r=a*(u?y.getX(e)-t:y.getZ(e)-n)>1.225,s=(y.getY(e)-i)/o,c=(r?1.1:.57)*(.79+.21*s);b.setXYZ(e,b.getX(e)*c,b.getY(e)*c,b.getZ(e)*c)}for(let e of[.07,o-.07])m(0,e,1.21*a,d,.14,.09,f);let x=a*(d/2-.04);for(let e of nd){m(x,o/2,e*1.18,.1,o,.14,Yu),m(x,o/2,e*.55,.082,o-.26,1.06,p,`steel`);for(let t of[.24,.89])m(x+a*.068,o/2,e*t,.047,o-.26,.052,Xu,`iron`);m(x+a*.093,.94,e*.55,.048,.057,.72,Zu,`iron`)}let S=-.5*d+.84;m(S,2.01,a*1.249,.89,.36,.026,Ju);for(let r of[0,1]){let o=S+(r-.5)*.38*a,c=1+(r?l%9:Math.floor(l/9));e.label(`0`+c,t+(u?a*1.268:o),i+2.01,n+(u?-o:a*1.268),.31,.19,0xd3d1b9,s)}for(let e of nd)m(e*(d/2-.29),.13,a*1.262,.34,.084,.018,Qu)}}function od(e,{x:t,z:n,w:r,h:i,d:a}){e.box(t,.099,n,r,.198,a,9527362,`steel`);let o=[0xe0d8bf,0xb9b8aa,0xb0aaa0,0xbfa689][Math.floor(Math.abs(t+n))%4];e.box(t,i/2+.099,n,r,i-.198,a,o,`fabric`);for(let o=1;o<Math.round(i/.31);o++)e.box(t,.198+o*(i-.198)/Math.round(i/.31),n,r+.012,.018,a+.012,0xbebaa7);for(let o of nd){e.box(t+o*r*.31,i/2,n,.08,i+.013,a+.025,2709857),e.box(t,i/2,n+o*a*.31,r+.025,i+.016,.08,2709857);let s=n+o*(a/2+.031);o>0&&(e.box(t,i*.56,s,.43,.31,.017,Zu),e.label(`▲`,t,i*.56,s+.012,.23,.21,Ju))}}function sd(e,t){let{x:n,z:r,w:i,d:a,h:o}=t;for(let n of t.parts)e.box(n.x,n.y,n.z,n.x1-n.x0,n.top-n.bottom,n.z1-n.z0,0xd7d5bc,`wall`);let s=i<a;for(let t of nd){let c=t*(Math.max(i,a)/2-.46);e.box(n+(s?0:c),o-.31,r+(s?c:0),s?.47:.52,.386,s?.52:.47,Ju),e.box(n+(s?0:c),o-.31,r+(s?c:0),s?.48:.224,.391,s?.224:.48,Qu)}}function cd(e,{x:t,z:n,w:r,h:i,paint:a}){let o=r/2,s=td[a],c=(r,i,a,o)=>e.put(new me(a,a,i,32,1,!0),t,r,n,o,`steel`);e.cyl(t,i/2,n,o,i,0xe9e5d3,`steel`,`y`,32),c(.31,.62,o+.026,Yu),c(i*.71,i*.16,o+.015,s);for(let e of[i*.26,i*.49,i-.132])c(e,.098,o+.03,Xu);e.cyl(t,i+.29,n,o*.32,.58,Xu,`steel`,`y`,32,o),e.cyl(t,i+.66,n,.53,.24,Ju,`iron`,`y`,12),e.cyl(t,i+.83,n,.18,.25,$u,`light`,`y`,8);for(let r of nd)r>0&&e.label(String(1+Math.abs(t+n)%9).padStart(2,`0`),t,i*.71,n+o+.045,1.18,Math.min(.96,i*.118),Zu),e.cyl(t+o+.056,i/2+.12,n+r*.31,.04,i+.24,Yu,`iron`,`y`,6);for(let r=.31;r<i;r+=.39)e.box(t+o+.053,r,n,.046,.038,.66,Xu,`iron`)}function ld(e,t){let{x:n,z:i,w:a,d:o,h:s,bottom:c,top:l,paint:u,kind:d}=t,f=td[u],p=d===`span`,m=d===`loft`,h=d===`panel`||d===`pier`;if(e.box(n,c+s/2,i,a,s,o,h?0xe7e3d0:0xd4d6cb,`wall`),h){if(e.box(n,.48,i,a+.02,.96,o+.02,f,`steel`),e.box(n,1.18,i,a+.028,.12,o+.028,Qu),d===`pier`)for(let t of nd){let r=i+t*(o*.5+.024);e.box(n,2.37,r,1.06,1.89,.08,Yu,`steel`),e.box(n,2.37,r+t*.05,.23,1.16,.063,ed,`light`),e.box(n,3.47,r+t*.031,1.3,.09,.16,Ju)}}else{e.box(n,l-.12,i,a+.44,.24,o+.51,Yu,`steel`),e.box(n,c+.18,i,a+.07,.36,o+.07,f,`steel`);for(let t of nd){let d=i+t*o*.5,h=n+t*a*.5,g=t<0?Math.PI:0,_=Math.ceil(o/1.85);e.box(h,l-.91,i,.11,.98,o-.24,Ju);for(let n=0;n<_;n++)e.plane(h+t*.075,l-.91,i+o*((n+.5)/_-.5),o/_-.18,.85,5732740,`glass`,t*r);if(e.box(h,l-1.47,i,.156,.14,o,f,`steel`),p||m){let r=c+s*.5;e.box(n,r,d,a,p?1.91:1.18,.092,f,`steel`);let i=p?n===0?`BASIN`:n<0?`WEST`:`EAST`:u?`HIGH VOLTAGE`:`GARAGE`,o=n-(p&&n===0?t*.58:0),l=p&&n!==0?3.32:4.86;e.box(n,r,d+t*.07,l,.94,.061,Ju,`steel`),e.box(n,r+.493,d+t*.114,l+.15,.057,.184,Yu,`iron`);for(let i of nd)for(let a of nd)e.cyl(n+i*(l*.5-.11),r+a*.35,d+t*.109,.032,.027,Xu,`iron`,`z`,6);if(e.label(i,o,r,d+t*.108,p?2.76:4.1,p?.68:.49,0xc9c8ad,g),p&&n===0){let i=n+1.3*t,a=d+.115*t;for(let t of[-.25,0,.25])e.box(i,r+t,a,.355,.075,.034,Zu);e.box(i+t*.139,r,a,.079,.574,.035,Zu),e.box(i+t*.439,r,a,.081,.574,.035,Zu),e.box(i+t*.378,r+.219,a,.124,.078,.035,Zu)}for(let i of nd)e.box(n+i*a*.37,r,d+t*.059,1.35,p?1.23:.78,.08,Ju),e.box(n+i*a*.37,r,d+t*.105,1.19,p?1.04:.65,.027,6653843,`glass`);e.box(n,c-.029,d-t*.72,a*.55,.058,.13,ed,`light`);continue}let v=Math.min(5,a*.53),y=Math.min(s-1.8,4.15);e.box(n,y/2,d,v,y,.108,Yu,`steel`);for(let r=.28;r<y;r+=.33)e.plane(n,r,d+.071*t,v,.026,Ju,`iron`,g);e.box(n,y+.14,d,v+.29,.28,.45,Ju,`steel`),e.box(n,y+.074,d+t*.239,v*.64,.084,.044,ed,`light`);for(let t of nd)e.box(n+t*(a*.5-.115),s*.5,d,.23,s,.16,f,`steel`),e.box(n+t*(v*.5+.044),y*.5,d,.15,y,.237,f,`steel`);let b=Math.floor(a/1.7);e.box(n,l-.94,d,a-.52,1.21,.143,Ju,`steel`);for(let r=0;r<b;r++){let i=n+(a-.6)*((r+.5)/b-.5);e.plane(i,l-.94,d+t*.092,(a-.6)/b-.11,.91,r===2&&u===3?0xffc779:6324623,r===2&&u===3?`light`:`glass`,g)}e.box(n,l-.46,d+t*.124,a-.54,.127,.35,f,`steel`);let x=n+t*(v/2+a/4)*.73;e.box(x,1.94,d,1.58,1.3,.12,Ju,`steel`);for(let n=0;n<7;n++)e.box(x,1.43+n*.166,d+t*.088,1.51,.068,.12,Xu,`iron`);e.box(n-t*(a/2-.95),1.34,d,1.17,2.68,.16,f,`steel`),e.box(n-t*(a/2-.95),1.91,d+t*.092,.79,.51,.043,5469309,`glass`),e.box(n-t*(a/2-.81),1.16,d+t*.115,.34,.061,.06,Zu,`iron`),e.box(n,.016,d+t*.83,v+.6,.024,1.63,0xa99475,`steel`);for(let r=-3;r<=3;r++)e.plane(n+r*v*.133,.037,d+t*1.38,.119,.49,Qu,`plain`,.52,!0);e.box(h,s*.27,i,.092,s*.54,o-.22,f,`steel`);for(let t=1;t<o-1;t+=2.45)e.box(h,s*.5,i-o/2+t,.188,s,.131,Yu,`steel`);e.box(n+t*a*.28,l+.33,i,1.87,.72,2.55,Xu,`steel`),e.box(n+t*a*.28,l+.71,i,1.94,.096,2.61,Ju,`iron`);for(let r=-2;r<=2;r++)e.box(n+t*a*.28+r*.33,l+.775,i,.085,.056,2.39,Xu,`steel`);if(t<0)for(let t=0;t<3;t++){let r=n+(t-1)*.95,a=u===1?3.4+t*1.1:1.4+t*.3,s=i-o*.28;e.cyl(r,l+a*.5,s,.24,a,Yu,`iron`,`y`,10),e.cyl(r,l+a-.18,s,.247,.24,u===1?$u:Zu,`plain`,`y`,10),e.cyl(r,l+a+.1,s,.33,.2,Ju,`iron`,`y`,10)}}}}function ud(e,t,n,r){for(let i=0;i<6;i++){let a=n+i*2.65,o=1.32-.177*i,s=i%2?$u:0xe3e4d6;for(let n of nd){for(let i of nd)e.rod([t+n*o,a,r+i*o],[t+n*(o-.177),a+2.65,r+i*(o-.177)],.077,s,`plain`,6);e.rod([t-n*o,a,r+n*o],[t+n*(o-.177),a+2.65,r+n*(o-.177)],.049,s,`plain`,5),e.rod([t+n*o,a,r+n*o],[t+n*(o-.177),a+2.65,r-n*(o-.177)],.049,s,`plain`,5)}e.box(t,a,r,2*o+.31,.15,2*o+.31,Yu,`steel`)}e.cyl(t,n+17,r,.128,2.55,Zu,`steel`,`y`,8),e.cyl(t,n+18.437,r,.212,.33,$u,`light`,`y`,8);for(let i of nd)e.box(t+.79*i,n+13.6,r,.35,2.48,.45,Zu),e.cyl(t,n+10.14,r+i*.81,.82,.71,Zu,`steel`,`z`,16)}function dd(e,t){let n=[],r=[],i=[],a=[[0,-3,0,0xa17759],[8,0,.28,0xb5896d],[15,1,.52,8869698],[17,2,.79,0x9a705f],[20,2.4,.9,6503989],[23,3,1,0xc48c6a]];for(let e of[0,1]){let t=a.map(([t,n,r,i],a)=>{let o=new H(i);return Array.from({length:513},(i,s)=>{let c=s%512*Math.PI*2/512,l=5*Math.sin(17*c+e)+2.4*Math.sin(33*c)+1.8*Math.cos(53*c+e),u=Math.sin(113*c+e)*Math.cos(67*c+e)*3.7+Math.sin(209*c+e),d=Math.sin(7*c+.7)+.72*Math.cos(14*c)+.26*Math.cos(23*c),f=e?19+8*Math.tanh(1.43*d)+.42*l+u*.21:6+4*Math.sin(12*c)+2.3*Math.cos(19*c)+l*.39+u*.18,p=t+(e?156:139)+l*.68+u*.49+1.18*Math.sin(38*c-a*.47),m=n+r*Math.max(0,f)+u*.055,h=o.clone().multiplyScalar(.69+.14*Math.cos(c*98)+.06*u);return{xyz:[p*Math.sin(c),m,p*Math.cos(c)],rgb:h.toArray(),uv:[s/512*48,(m+1.67*Math.sin(c*14)+.47*u)/11]}})});for(let e=1;e<a.length;e++)for(let a=0;a<512;a++){let o=a+1,s=t[e-1],c=t[e];for(let e of[s[a],c[a],s[o],s[o],c[a],c[o]])n.push(...e.xyz),r.push(...e.rgb),i.push(...e.uv)}}let o=new Pe;o.setAttribute(`position`,new j(n,3)),o.setAttribute(`color`,new j(r,3)),o.setAttribute(`uv`,new j(i,2)),o.computeVertexNormals();let s=new mt({vertexColors:!0,side:2,map:t.wall.map});s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      float scree=texture2D(map,vMapUv*vec2(3.5,6.1)).r;
      float ledge=texture2D(map,vMapUv+vec2(.14*scree,.6*scree)).r;
      float shelf=sin(54.*vMapUv.y+2.*scree+ledge);
      diffuseColor.rgb*=clamp(.12+2.35*ledge+1.25*scree+.12*shelf,.24,1.3);
    `)},e.add(new W(o,s))}function fd(e){for(let t of[-67,-41]){for(let n of[-78,-63,-48]){let r=n===-63?13:9;for(let i of nd){let a=t+i*.68;e.cyl(n,(15+r)/2,a,.217,15-r,Xu,`steel`,`y`,10),e.cyl(n,15,a,.27,.57,$u,`steel`,`x`,10)}for(let i=0;i<12;i++){let a=i*Math.PI/6,o=a+Math.PI/6,s=(e,r)=>[n+4.93*Math.sin(e),r,t+4.93*Math.cos(e)];e.rod(s(a,r),s(a,r+1.05),.038,Yu,`steel`,4),e.rod(s(a,r+1.05),s(o,r+1.05),.04,Qu,`plain`,4)}}for(let n of nd){let r=t+n*.68;e.cyl(-63,15,r,.212,30,Xu,`steel`,`x`,12),e.box(-63,14.58,r,30,.36,.23,Yu,`steel`);for(let i=0;i<15;i++){let a=-77+i*2;e.cyl(a,15,r,.25,.176,Yu,`steel`,`x`,10),n>0&&e.box(a,14.76,t,.176,.28,1.57,Yu,`steel`)}}}e.cyl(-63,15.44,-54,.28,26,td[1],`steel`,`z`,12);for(let t of[-67,-41])e.box(-63,15.36,t,1.1,.84,1.86,Ju,`steel`)}function pd(e,t,n){dd(e,n),t.box(0,-.71,0,320,.8,320,6596773,`plain`);for(let e of nd){for(let n of[-72,-36,0,36,72])t.box(n,0,110*e,1.16,.71,40,0xe1d7bc,`wall`),t.box(110*e,0,n,40,.71,1.16,0xe1d7bc,`wall`);for(let n of[-60,0,60]){let r=96*e;t.cyl(r,-.11,n,.69,.98,Xu,`wall`,`y`,8),t.cyl(r,6,n,.15,12,Yu,`steel`,`y`,8),t.box(r,12,n,.32,1.5,3.8,Ju,`steel`);for(let i of nd)for(let a of[-1,0,1])t.box(r-e*.18,12+i*.328,n+a*1.05,.12,.55,.9,ed,`light`)}}let r=new o(n),i=[];for(let[n,a,o]of[[-83,-105,32],[-34,-112,43],[18,-110,34],[99,58,31],[107,21,38],[-99,18,37]]){t.cyl(n,-.09,a,2.23,1.18,Xu,`wall`,`y`,12),t.cyl(n,o/2,a,.61,o,Zu,`plain`,`y`,12,1.16),t.box(n,o,a,2,1.79,4.55,Zu,`plain`),t.cyl(n,o,a+2.34,1.12,1.57,Yu,`plain`,`z`,12);let s=new k;s.position.set(n,o,a+3.2),e.add(s);for(let e=0;e<3;e++){let t=e*2*Math.PI/3,n=new Se().setFromAxisAngle(new U(0,0,1),t),i=e=>[-e*Math.sin(t),e*Math.cos(t),0];r.cyl(...i(8),.26,16,Zu,`plain`,n,4,1),r.cyl(...i(17),.11,2,$u,`plain`,n,4,.26)}r.cyl(0,0,0,1.21,1.82,Zu,`plain`,`z`,12),r.build(s,!1),i.push(s)}return t.build(e,!1),(e,t)=>{let n=t??e.elapsed;for(let[e,t]of i.entries())t.rotation.z=e*1.92-n*(.41+e%3*.039)}}function md(e,t,n){let r=new k;e.add(r);let i=new yt,a=Ot.map((e,i)=>{let a=new o(t),s=[3234125,2442331,7951921][i];a.box(0,.145,0,.94,.28,.57,1975850,`plain`,.03),a.box(0,.284,0,.94,.099,.58,s,`plain`,.027),a.box(0,.222,0,.933,.017,.58,1185817);let c=(t,n,r,i)=>{for(let o of nd)a.box(t,n+.145,o*.289,r,i,.013,e);a.box(t*1.5,.337,n*1.5,r*1.5,.011,i*1.5,e)};if(i===0)c(0,0,.194,.056),c(0,0,.056,.194);else if(i===1)for(let e of nd)c(.078*e,0,.035,.177),c(0,.072*e,.122,.033);else for(let e of[-.075,0,.075])c(e,0,.04,.158);for(let t of nd){a.box(t*.34,.179,0,.086,.344,.61,s),a.box(t*.34,.353,0,.086,.012,.44,e),a.box(t*.5,.18,0,.044,.046,.25,1055006);for(let e of nd)a.box(t*.477,.18,e*.1,.067,.046,.047,Xu),a.box(t*.264,.206,e*.301,.069,.1,.032,Xu),a.box(t*.264,.191,e*.318,.036,.044,.009,1909540)}return a.plane(0,.02,0,1.84,1.18,1052944,`shade`,0,!0),a.build(new k,!1).children.map(({geometry:e,material:t})=>{let a=new ee(e,t,n);return a.name=`Supply `+i,a.count=0,r.add(a),a})}),s,c;return e=>{if(r.visible=!!e.royale,!(!r.visible||s===e.royale&&c===s.taken)){s=e.royale,c=s.taken;for(let e of r.children)e.count=0;for(let t of e.supply)if(!t.cool){i.makeTranslation(t.x,0,t.z);for(let e of a[t.type])e.setMatrixAt(e.count++,i)}for(let e of r.children)e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere()}}}function hd(e,t,n){e.background=t.sky,e.backgroundIntensity=.83,e.environment=t.sky,e.environmentIntensity=.68,e.fog=new pe(0xd8c1a1,.0065);let r=new we(0xc6dcfa,0xb48d6b,1.62),i=new Ke(0xffb36c,3.73);i.position.set(31,24,-38).setLength(175),i.castShadow=!0,Object.assign(i.shadow.camera,{left:-130,right:130,bottom:-84,top:84,near:1,far:345}),i.shadow.mapSize.set(2048,2048),i.shadow.bias=-19e-5,i.shadow.normalBias=.045,i.shadow.autoUpdate=!1,i.shadow.needsUpdate=!0,e.add(i,r);let a=ls(n.size),s=0,c=new o({...t,road:rd(t)});c.box(0,-.14,0,182,.28,182,Zu,`road`);for(let e of n.blocks){switch(!e.bottom&&e.kind!==`stairs`&&((e.kind===`mill`||e.kind===`cistern`||e.kind===`filter`)&&c.box(e.x,.002,e.z,e.w+1.12,.012,e.d+1.12,0xa9a597,`steel`),c.plane(e.x,.015,e.z,e.w*1.64+1.3,e.d*1.64+1.3,Ju,`shade`,0,!0)),e.kind){case`wall`:id(c,e);break;case`mill`:case`span`:case`pier`:case`loft`:case`panel`:ld(c,e);break;case`container`:ad(c,e,s++);break;case`salt`:od(c,e);break;case`cistern`:cd(c,e);break;case`cover`:sd(c,e);break;case`van`:wu(c,e);break;case`filter`:pu(c,e);break;case`stairs`:case`terrace`:case`parapet`:pn(c,e,1)}e.kind===`span`&&e.x===0&&ud(c,e.x-4,e.top,e.z)}return fd(c),c.build(e,!0,a),{sun:i,sky:r,marks:a,update:pd(e,c,t)}}function gd(e){let t={value:0},n=new xe({transparent:!0,depthWrite:!1,side:2,uniforms:{wind:t},vertexShader:`
      varying vec3 point;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        point=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }
    `,fragmentShader:`
      varying vec3 point;
      uniform float wind;
      float hash(vec2 a){
        vec3 p=fract(a.xyx*vec3(.1031,.1030,.0973));
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float cloud(vec2 p) {
        vec2 a=floor(p),t=fract(p);
        t=t*t*(3.-2.*t);
        return mix(mix(hash(a),hash(a+vec2(1,0)),t.x),
                   mix(hash(a+vec2(0,1)),hash(a+1.),t.x),t.y);
      }
      void main(){
        float h=max(0.,point.y);
        vec2 p=vec2((point.x+.74*point.z)*.18-wind*.4,h*.21-wind*.17);
        float d=.56*cloud(p)+.32*cloud(p*2.85+.12*wind)+.12*cloud(p*7.23);
        float edge=1.-smoothstep(.015,.1,abs(h-.09));
        float fade=1.-smoothstep(1.3,9.+18.*d,h);
        float a=fade*(.13+d*.33+.24*exp(-h))+.4*edge;
        gl_FragColor=vec4(mix(vec3(.46,.126,.03),vec3(1.,.52,.15),d+edge*.44),a);
        #include <colorspace_fragment>
      }
    `});n.forceSinglePass=!0;let r=new W(new me(1,1,29,144,1,!0),n);return e.add(r),e=>{let n=e.royale?.ring;r.visible=!!n&&n.r>.02,r.visible&&(r.position.set(n.x,14.4,n.z),r.scale.set(n.r,1,n.r),t.value=e.reducedMotion?0:e.elapsed)}}var _d=4861729,vd=1910053,yd=0xcb9e56,bd=0xffdfac;function xd(t,n,r){let i=r.label===`W`,a=i?0xcb6325:1471342,s=e(t,r.x,0,r.z);s.name=`Case `+r.label,s.rotation.y=i?.34:-.31;let c=new o(n);c.plane(0,.023,0,1.7,1.28,vd,`shade`,0,!0),c.box(0,.092,0,.91,.184,.55,_d,`rubber`,.034),c.box(0,.186,0,.904,.021,.55,yd,`iron`,.008),c.box(0,.197,0,.862,.012,.501,vd,`fabric`),c.box(0,.418,-.29,.914,.48,.065,_d,`rubber`,.025,[-.14,0,0]),c.box(0,.423,-.254,.84,.41,.024,a,`fabric`,.01,[-.14,0,0]),c.label(r.label,0,.418,-.221,.185,.15,bd);for(let e of[-1,1])c.box(e*.32,.109,0,.066,.189,.56,vd,`rubber`,.012),c.box(e*.32,.154,.29,.081,.077,.022,yd,`iron`,.009),c.box(e*.312,.427,-.231,.042,.4,.016,bd,`fabric`,0,[-.14,0,0]),c.cyl(e*.312,.57,-.236,.014,.014,yd,`iron`,`z`,10),c.cyl(e*.111,.115,.294,.023,.057,yd,`iron`,`z`,10);c.cyl(0,.115,.323,.019,.236,vd,`rubber`,`x`,12),c.build(s,!1);for(let e=0;e<3;e++)c.box(-.122,.224+e*.052,0,.537-.022*e,.063,.405,e===1?bd:a,`fabric`,.03);for(let e of[-.29,.032])c.box(e,.36,0,.046,.01,.393,vd,`fabric`,.005);if(c.box(-.107,.367,.006,.177,.009,.116,bd,`plain`),c.label(`ID`,-.103,.373,.006,.102,.061,vd,0,!0),i){for(let e of[-.116,.04])c.cyl(.269,.269,e,.061,.235,bd,`plain`,`x`,18),c.cyl(.269,.269,e,.064,.028,9451057,`fabric`,`x`,18);c.cyl(.269,.333,.04,.033,.015,0xbd3327,`rubber`)}else{c.box(.264,.247,0,.192,.091,.322,vd,`rubber`,.019),c.box(.264,.296,-.058,.144,.011,.146,7853242,`light`);for(let e=0;e<3;e++)for(let t=0;t<3;t++)c.box(.214+e*.05,.298,.052+t*.034,.033,.012,.019,yd,`iron`)}let l=c.build(s,!1);return l.name=`Uniform `+r.label,l}function Sd(e,t){let n=new o(t);n.plane(0,.023,0,2.36,1.25,vd,`shade`,0,!0);for(let[e,t,r]of[[-.147,.147,1342330],[.147,.147,0xcb6325],[0,.402,9318705]]){n.cyl(0,t,e,.143,1.45,r,`fabric`,`x`,20);for(let r of[-1,1])n.cyl(r*.46,t,e,.147,.046,bd,`fabric`,`x`,20),n.cyl(r*.726,t,e,.116,.008,bd,`fabric`,`x`,18),n.cyl(r*.736,t,e,.038,.032,_d,`rubber`,`x`,12)}let r=n.build(e,!1);r.name=`West consignment`,r.position.set(Rt.x,0,Rt.z+2.62)}function Cd(e,t,n){let r=new o(t);r.plane(0,.02,0,1.68,1.28,vd,`shade`,0,!0),r.box(0,.078,0,.69,.156,.414,3425077,`rubber`,.022),r.box(0,.161,0,.694,.026,.418,yd,`iron`,.009),r.label(`EXIT`,.032,.177,0,.316,.116,vd,n.label===`N`?0:Math.PI,!0);for(let e of[-1,1])r.box(e*.258,.09,0,.058,.182,.428,vd,`rubber`,.012),r.cyl(e*.258,.194,0,.063,.032,7105368,`iron`),r.cyl(e*.258,.249,0,.045,.089,8649433,`light`);let i=r.build(e,!1);return i.name=`Exit `+n.label,i.position.set(n.x,0,n.z),i}function wd(t,n){let r=e(t);r.visible=!1;let i=Lt.map(e=>xd(r,n,e)),a=zt.map(e=>Cd(r,n,e));return Sd(r,n),e=>{if(r.visible=!!e.cover,r.visible){for(let t=0;t<i.length;t++)i[t].visible=e.cover.role!==Lt[t].label;for(let t of a)t.visible=e.stage>=3}}}var Td=new Map,Ed=[`m17`,`kac-pdw`,`haenel-rs9`,null,`bulldog`,`sr1`,null,`kac-pdw`,`mk47`,`kac-pdw`,`haenel-rs9`,`haenel-rs9`];function Dd(e){return Td.has(e)||Td.set(e,on(()=>import(`./shoulderModel-PuS0Av5-.js`).then(t=>t.shoulderModel(e)),__vite__mapDeps([0,1,2]),import.meta.url).catch(t=>(Td.delete(e),console.warn(`Field weapon`,e,t),null))),Td.get(e)}function Od(e,t,n,r){let i,a=null,o=!1,s,c;return{show(l,u,d,f){let p=d?Ed[l]:null;a!==p&&(a=p,i?.removeFromParent(),i=s=c=null,p&&Dd(p).then(t=>{!t||o||a!==p||i||(i=t.clone(),i.visible=!1,s=i.getObjectByName(`Magazine`),c=i.getObjectByName(`Bolt`),e.add(i),r?.())}));let m=!!i;if(t.visible=!!Ed[l]&&!m,u&&(u.visible=!m),m&&(i.visible=!0,i.position.copy(n.position),i.scale.setScalar(-n.position.z-.007),c&&(c.position.z=c.userData.baseZ+Math.min(1,(f.flash||0)/.048)*.042),s)){let e=f.reloading?1-f.reloading/cn[l].reload:0,t=Math.max(0,Math.min(1,(e-.18)/.24,(.77-e)/.22));s.position.y=s.userData.baseY-.205*t*t*(3-2*t),s.visible=t<.986}},dispose(){o=!0,i?.removeFromParent()}}}var kd=1120025,Ad=0xa08352,jd=5857896,Md=[{cloth:3361107,shell:2636097,vest:2371377,lens:0xbc743a},{cloth:4085610,shell:2900301,vest:1781047,lens:0xe79132},{cloth:5724493,shell:4936265,vest:3291441,lens:9291462},{cloth:5592929,shell:5068384,vest:2436405,lens:0xd9b269}],Nd=e=>Md[e]||Md[0];function Pd(e,t,n,r){for(let t of[-1,1]){e.box(t*.106,.788,-.168,.055,.024,.029,jd,`plain`,.005,[.21,-t*.5,0]),e.rod([t*.078,.844,-.07],[t*.099,.806,-.142],.008,r,`plain`),e.cyl(t*.18,.655,-.03,.041,.022,kd,`plain`,`x`,14),e.cyl(t*.192,.655,-.03,.028,.009,jd,`plain`,`x`,14),e.box(t*.196,.657,-.03,.003,.014,.033,r,`plain`),e.rod([t*.16,.615,-.078],[t*.079,.54,-.175],.008,4739158);for(let n=0;n<3;n++)e.cyl(t*.171,.745,-.082+n*.066,.006,.012,8358275,`plain`,`x`,7)}if(t===1||t===2){e.box(0,.802,-.225,.107,.066,.038,r,`plain`,.013),e.box(0,.806,-.247,.067,.046,.012,kd,`plain`,.005),e.cyl(0,.806,-.258,.019,.017,jd,`plain`,`z`,16),e.cyl(0,.806,-.269,.015,.01,t===1?4749447:1581087,`glass`,`z`,16);for(let t of[-1,1])e.cyl(t*.042,.803,-.245,.005,.006,Ad,`plain`,`z`,7)}if(e.cyl(0,.782,-.24,.012,.015,kd,`plain`,`z`,10),e.cyl(0,.782,-.249,.006,.005,Ad,`plain`,`z`,8),t===1){e.box(.18,.71,.021,.048,.061,.091,kd,`plain`,.012),e.rod([.182,.736,.044],[.167,.913,.145],.006,kd),e.cyl(.202,.722,.002,.008,.008,0xff9931,`plain`,`x`);for(let t=0;t<3;t++)e.box(.204,.711,.009+t*.014,.004,.023,.006,Ad)}else if(t===2)for(let t of[-1,1]){let n=[-1.72,0,-.58*t];e.cyl(t*.092,.548,-.194,.051,.069,kd,`plain`,n,16),e.cyl(t*.109,.543,-.218,.052,.025,7700597,`plain`,n,16),e.cyl(t*.119,.54,-.232,.043,.014,1251609,`plain`,n,16),e.cyl(t*.125,.54,-.242,.025,.012,3620409,`plain`,n,16),e.cyl(t*.13,.54,-.247,.01,.012,jd,`plain`,n,10)}else if(t===3){for(let t of[-1,1]){e.rod([0,.8,-.213],[t*.066,.838,-.225],.021,kd);let n=[t*.063,.793,-.179],i=[t*.063,.881,-.3];e.rod(n,i,.042,r,`plain`,20),e.rod([t*.063,.865,-.278],i,.045,kd,`plain`,20),e.rod(i,[t*.063,.885,-.306],.035,jd,`plain`,20),e.rod(i,[t*.063,.887,-.308],.03,5014414,`glass`,20),e.rod(n,[t*.063,.817,-.212],.046,kd,`plain`,20)}e.rod([-.13,.81,-.083],[.13,.81,-.083],.013,n)}}function Fd(e,t,n,r,i){for(let t of[-1,1]){e.rod([t*.166,.42,-.19],[t*.182,.268,-.221],.015,kd),e.box(t*.17,.343,-.203,.06,.042,.028,jd,`plain`,.005),e.box(t*.17,.343,-.22,.037,.021,.007,kd),e.box(t*.132,.217,.316,.04,.12,.024,1515813),e.box(t*.132,.217,.332,.024,.053,.012,jd);for(let n=0;n<3;n++)e.box(t*.136,.204+.013*n,.341,.022,.006,.005,kd)}let a=t?`0`+t:`OPS`;if(e.box(0,.367,-.211,.168,.071,.019,1713708,`plain`,.007),e.label(a,0,.37,-.223,.111,.051,0xdedaca,Math.PI),t&&(e.box(0,.242,.312,.15,.066,.009,n),e.label(a,0,.241,.319,.088,.048,0xdededa)),t===1){e.box(-.159,.248,.301,.135,.21,.089,2573397,`plain`,.014),e.box(-.157,.256,.349,.117,.061,.008,859686),e.box(-.157,.25,.355,.078,.014,.006,r);for(let t=0;t<2;t++)e.cyl(-.2+.068*t,.358,.299,.013,.031,kd);e.rod([-.212,.336,.308],[-.239,.762,.315],.006,kd),e.rod([-.239,.76,.315],[-.24,.787,.314],.008,Ad)}else if(t===2){e.box(.016,.11,.334,.256,.151,.101,5855047,`plain`,.024),e.box(.016,.11,.391,.082,.088,.012,0xd2d0bb),e.label(`+`,.016,.11,.399,.078,.078,0xbd3932);for(let t of[-.075,.105])e.box(t,.11,.383,.022,.146,.01,kd)}else if(t===3){e.cyl(0,.072,.331,.081,.328,5396061,`plain`,`x`,16);for(let t of[-1,1])e.cyl(t*.089,.072,.331,.083,.028,kd,`plain`,`x`,16)}if(i){for(let t=0;t<23;t++){let n=(t-11)*.014;e.box(n,.449,-.2,.009,.0025,.003,0x9aaab0),e.box(n,.307,.303,.009,.0025,.003,8686727)}for(let t=0;t<11;t++){let n=t/10;e.rod([.152+.059*Math.sin(n*Math.PI),.301+n*.015,-.21+n*.35],[.152+.059*Math.sin((n+.1)*Math.PI),.301+(n+.1)*.015,-.21+(n+.1)*.35],.007,kd)}}}var Id=1515041,Ld=3291710,Rd=6844782;function zd(e,t,n,r,i,a=`plain`,o=null){let s=[],c=[],l=[];for(let e=0;e<=n;e++)for(let i=0;i<=t;i++){let a=i/t,o=e/n;if(s.push(...r(a*2-1,o)),c.push(a,o),e&&i){let n=(e-1)*(t+1)+i-1,r=n+t+1;l.push(n,r,n+1,n+1,r,r+1)}}let u=new Pe;u.setAttribute(`position`,new j(s,3)),u.setAttribute(`uv`,new j(c,2)),u.setIndex(l),u.computeVertexNormals();let d=u.toNonIndexed();if(e.put(d,0,0,0,i,a),o){let{color:e,uv:t}=d.attributes,n=new H;for(let r=0;r<e.count;r++)o(n,t.getX(r)*2-1,t.getY(r)),e.setXYZ(r,n.r,n.g,n.b)}}function Bd(e,t,n,r){let i=r?38:22;function a(e,t,n,r){let i=e*(1.23+n*.85),a=.61+.028*Math.exp(-e*e*28)+.015*e**6-n*.114,o=.679+.005*(1-e*e)-.006*e**6+n*.086,s=.167+r+.009*(1-(2*t-1)**2);return[Math.sin(i)*s*.855,a+(o-a)*t,-.075-Math.cos(i)*s]}zd(e,i,4,(e,t)=>a(e,t,.132,-.003-.022*(e**10+(2*t-1)**6)),Id),zd(e,i,4,(e,t)=>a(e,t,.062,.001),Ld);let o=new H(8690080).lerp(new H(t),.21),s=new H(1647141);zd(e,i,8,(e,t)=>a(e,t,0,.004),0xffffff,`glass`,(e,t,n)=>{let r=1-.44*t**4;e.copy(s).lerp(o,(.07+.77*n*n+.31*n-.77*n**6)*r)});for(let t of[0,1])zd(e,i,2,(e,n)=>a(e,t+.048*(n-.5),.02,.006+.001*Math.sin(n*Math.PI)),Id);for(let t of[-1,1]){e.box(t*.149,.646,-.109,.023,.054,.094,n,`fabric`,.008,[.08,-t*.22,0]),e.box(t*.148,.647,-.138,.025,.063,.019,Ld,`plain`,.004,[0,-t*.24,0]),e.cyl(t*.16,.649,-.137,.008,.006,Rd,`plain`,`x`,8);for(let n of[.627,.666])e.rod([t*.155,n,-.132],[t*.162,n-.004,-.083],.0025,Rd,`plain`,5)}}function Vd(e,t,n){function r(e,t){let n=e*1.39,r=.102+.029*Math.sin(t*2.12),i=Math.exp(-e*e*16),a=.486+.033*e*e+t*(.133-.04*e*e+.023*i),o=-.066-(.106+.043*Math.sin(t*1.82)+.028*i*t)*Math.cos(n);return[Math.sin(n)*r,a,o]}zd(e,18,6,r,5266528,`fabric`),zd(e,18,2,(e,t)=>{let n=r(e,0),i=1-t;return[n[0]*(1-.12*i),n[1]-.012*Math.sin(i*Math.PI),n[2]+.074*i]},3752260,`fabric`);for(let n of[-1,1]){for(let t=0;t<4;t++){let i=n*(.36-.06*t),a=i-.06*n;e.rod(r(i,t/4),r(a,(t+1)/4),.0045,Ld,`plain`,5)}e.rod(r(n*.9,.58),r(n*.56,.22),.0065,t,`fabric`,6),e.rod(r(n*.56,.22),r(n*.31,.18),.0055,t,`fabric`,6)}for(let t=0;t<3;t++){let n=.37+t*.083,i=.19-t*.028;zd(e,8,1,(e,t)=>{let a=r(e*i,n+.036*t);return a[2]-=.0025,a},Id)}function i(e,t){let n=e*Math.PI,r=.005*Math.cos(t*4*Math.PI+n*2)+.012*(1-t);return[(.122+r)*Math.sin(n),.447+.103*t+.009*Math.sin(n),-.014-(.124+r)*Math.cos(n)]}if(zd(e,20,8,i,t,`fabric`),zd(e,20,1,(e,t)=>{let n=i(e,.49+t*.042);return[n[0]*1.023,n[1],n[2]*1.023]},Ld),n)for(let t=-5;t<=5;t++){let n=r(t*.029,.275),i=r((t+.51)*.029,.275);e.rod(n,i,.0016,Rd,`plain`,5)}}function Hd(e,t,n,r,i,a,o){Bd(e,i,r,a),Vd(e,n,a);function s(e,t){let n=e*Math.PI,r=Math.max(0,Math.cos(n)),i=.006*Math.sin(t*Math.PI);return[(.164+i)*Math.sin(n),.698+.025*t+.027*Math.sin(n)**2-.026*Math.max(0,-Math.cos(n)),-.025-(.191+i+.021*r*r)*Math.cos(n)]}let c=a?40:24;zd(e,c,3,s,t);function l(e,t){let[n,r,i]=s(e,1),a=t*Math.PI/2,o=Math.cos(a)+.055*Math.sin(4*a)*(1-t);return[n*o,r+(.875-r)*Math.sin(a),-.025+(i+.025)*o]}if(zd(e,c,9,l,t,`fabric`),o===2||o===1){let t=o===2;zd(e,4,t?12:4,(e,n)=>{let r=t?(n*2-1)*6/9:n*3/9+1/9,[,i,a]=l(r<0?0:1,1-Math.abs(r)),o=t?.014:.024,s=.002-.006*e**6;return[e*o,i+s,a+s*r]},t?0xcccdbf:0xc58437,`fabric`)}for(let t of[-1,1]){let n=(e,n)=>{let[r,i,a]=l(t*.25+e*.009,1/9+n*5/9);return[r*1.012,i+.0012,a*1.012]};if(zd(e,2,5,n,r,`fabric`),a)for(let t=0;t<10;t++){let r=t*.1;e.rod(n(0,r),n(0,r+.045),.0015,Rd,`plain`,4)}}zd(e,c,2,(e,t)=>{let[n,r,i]=s(e,0),a=.61+t*.39;return[n*a,r-.007*Math.sin(Math.PI*t),-.025+(i+.025)*a]},Id),zd(e,c,1,(e,t)=>{let[n,r,i]=s(e,.035+.2*t);return[1.01*n,r,1.01*i]},Id);for(let t of[-1,1]){let n=t*.76;e.rod([t*.069,.846,-.088],[t*.12,.793,-.132],.007,r,`fabric`,7),e.cyl(t*.147,.657,-.028,.06,.041,Id,`plain`,`x`,14),e.rod([t*.147,.74,-.107],[t*.178,.687,-.056],.009,Ld,`plain`,6),e.rod([t*.16,.741,.024],[t*.178,.687,.007],.009,Ld,`plain`,6),e.cyl(t*.179,.691,-.055,.012,.011,Rd,`plain`,`x`,9),e.box(t*.113,.752,-.166,.048,.027,.015,r,`fabric`,.005,[0,-n,0]),e.cyl(t*.118,.753,-.172,.006,.008,Rd,`plain`,[Math.PI*.5,-n,0],8)}}var Ud={bicep:[565,592,511,576,484,617,474,627,472,604,451,564,401,530,394,501,409,464],forearm:[409,464,395,454,363,428,335,401,303,374,270,352,247,343,228,344,216,360],thigh:[836,984,815,889,758,863,696,817,621,747,558,675,519,602,475,576,396,581],shin:[396,581,451,572,501,576,493,561,437,518,360,463,322,428,298,426,332,469]},Wd={bicep:.034,forearm:.028,thigh:.035,shin:.036};function Gd(e,t,n){let r=Ud[e],i=[],a=[],o=[],s=Wd[e];for(let e=0;e<=16;e++){let c=e/16,l=e-e%2,u=(r[l]+r[e+e%2])*5e-5+s,d=(r[l+1]+r[e+e%2+1])*5e-5+s;for(let r=0;r<12;r++){let s=r*Math.PI*2/12,l=Math.cos(s),f=Math.sin(s),p=.006*Math.sin(2.36*e+n*f*1.53+.75*l)*(.3+.85*c),m=.008*Math.sin(2*s+c*5)*Math.sin(Math.PI*c);if(i.push((u+p)*l,-t*c+m,(d+p)*f),a.push(r/12,c),e>0){let t=e*12+r,n=e*12+(r+1)%12;o.push(t-12,n-12,t,n-12,n,t)}}}let c=new Pe;c.setAttribute(`position`,new j(i,3)),c.setAttribute(`uv`,new j(a,2)),c.setIndex(o),c.computeVertexNormals();let l=c.toNonIndexed(),u=l.attributes.uv;for(let e=0;e<16;e++){let t=(e*12+12-1)*6;for(let e of[1,3,4])u.setX(t+e,1)}return l}function Kd(e,t,n,r,i,a=`plain`){let o=Gd(t,r,n);e.put(o,0,0,0,i,a);let{position:s,color:c,uv:l}=o.attributes;for(let e=0;e<s.count;e++){let t=l.getY(e),r=l.getX(e)*Math.PI*2,i=.86+.12*Math.sin(37.76*t+n*Math.sin(r)*1.53+.75*Math.cos(r))-.25*Math.abs(2*t-1)**5;c.setXYZ(e,c.getX(e)*i,c.getY(e)*i,c.getZ(e)*i)}}var qd=new U(0,-1,0),Jd=.309,Yd=.339,Xd=1646112,Zd=5264979;function Qd(t,n,r,i,a,s,c){let l=new o({plain:t.fabric}),u=e(n,.226*i,.403,-.024),d=e(n),f=e(r),p=i<0;u.name=`Shoulder `+i,d.name=`Elbow `+i,f.name=`Grip `+i,Kd(l,`bicep`,i,Jd,a),l.ball(0,0,0,.102,.103,.111,a),l.cyl(0,-.113,0,.105,.111,s,`plain`,`y`,14,.103),l.cyl(0,-.109,0,.106,.042,c,`plain`,`y`,14,.106),l.box(i*.094,-.127,0,.027,.145,.11,s,`plain`,.013),l.box(i*.109,-.107,0,.008,.046,.095,c);for(let e of[-.033,.033])l.box(i*.11,-.157,e,.007,.011,.015,Zd);l.cyl(0,-.254,0,.086,.023,s,`plain`,`y`,12),l.build(u,!1),Kd(l,`forearm`,i,Yd,a),l.ball(0,0,0,.084,.088,.086,a),l.box(i*.055,.003,.032,.053,.106,.081,s,`plain`,.02),l.box(i*.081,.003,.032,.018,.073,.058,Xd,`plain`,.007),l.cyl(0,-.246,0,.073,.052,s,`plain`,`y`,14,.071),l.box(i*.068,-.248,0,.022,.031,.055,Xd,`plain`,.004),l.cyl(0,-.273,0,.072,.019,Xd,`plain`,`y`,14),l.cyl(0,-.309,0,.069,.082,Xd,`plain`,`y`,12),l.build(d,!1),l.mats=t,l.ball(0,0,0,.058,.056,.062,Xd);for(let e=0;e<4;e++){let t=(e-1.5)*.022;p?l.box(.03,-.012,t,.087,.036,.021,Zd,`plain`,.009):l.box(-.024,t,-.029,.079,.021,.045,Zd,`plain`,.009)}l.rod([i*.025,.016,.023],[i*.048,.048,-.017],.021,Xd),l.build(f,!1);let m=new U,h=new U,g=new U;function _(e,t,n){e.scale.y=t.length()/n,e.quaternion.setFromUnitVectors(qd,t.normalize())}return(e,t,n,a,o,s,c,l,v)=>{let y=e===3||e===6||e===13,b=J(s/.19)*J((1-s)/.19),x=J(Math.min((s-.18)/.24,(.77-s)/.22));if(f.rotation.set(0,0,0),!p)f.position.set(.125+.058*c,-.066+.117*c,y?-.271:-.245+.062*c),f.rotation.z=-.67*c;else if(e===13)f.position.set(-.164,-.061,-.249);else if(y)f.position.set(.057+.026*b,-.084-.057*b-.13*x,-.296+.021*b),f.rotation.x=.77*b;else{let e=t?-.435:-.491;f.position.set(.066-.026*x,-.023-.061*b-(t?.13:.162)*x,e+((t?-.29:-.335)-e)*b+.045*x),f.rotation.x=1.12*b,f.rotation.z=-.31*x}if(v>0){let e=J(v),t=f.position;t.x+=((p?-.024:.125)-t.x)*e,t.y+=(-.067-t.y)*e,t.z+=((p?-.302:-.26)-t.z)*e}u.position.z=-.015-(p?.047:.011)*n+i*o+(p?0:.014*l),u.position.y=.402+.018*n-i*o*.63-.012*a,g.copy(f.position).applyQuaternion(r.quaternion).add(r.position),m.subVectors(g,u.position);let S=Math.max(.001,m.length());m.multiplyScalar(1/S);let C=Math.min(.647,Math.max(S,.034)),w=(Jd*Jd-Yd*Yd+C*C)/(2*C),T=Math.sqrt(Math.max(0,Jd*Jd-w*w));h.set(i*((p?.48:.73)+.14*n+.19*b),-1,.28+.14*l),h.addScaledVector(m,-h.dot(m)),h.lengthSq()<.001&&h.set(1,0,0).cross(m),d.position.copy(u.position).addScaledVector(m,w).addScaledVector(h.normalize(),T),_(u,m.subVectors(d.position,u.position),Jd),_(d,m.subVectors(g,d.position),Yd)}}function $d(e,t,n,r,i){let a=1382941,o=4344140;if(r===13){let r=new Te;r.moveTo(-.31,.022),r.lineTo(-.426,.022),r.lineTo(-.508,.006),r.lineTo(-.458,-.015),r.lineTo(-.344,-.019),r.lineTo(-.31,-.013),r.closePath(),e.put(new ce(r,{depth:.003,bevelSegments:1,bevelSize:.002,bevelThickness:.002}),n+.0015,-.063,0,9870752,`gun`,[0,-Math.PI/2,0]),e.cyl(n,-.063,-.257,.022,.134,a,`gun`,`z`,10),e.box(n,-.063,-.316,.039,.079,.014,o,`gun`,.004),e.box(n,-.063,-.194,.036,.044,.012,o,`gun`);for(let t=0;t<6;t++)e.cyl(n,-.063,-.212-t*.017,.023,.005,o,`gun`,`z`,10);return e.build(t,!1)}let s=r===6,c=i+.015,l=s?-.224:-.237,u=s?8616038:3686211,d=s?.044:.039;e.box(n,-.073,-.271,d+.006,.129,.063,a,`gun`,.008,[-.19,0,0]),e.box(n,-.136,-.26,d+.011,.014,.071,o,`gun`,.003),e.box(n,-.018,(c+l)/2+.009,d,.029,l-c-.022,a,`gun`,.005),e.box(n,-.039,-.36,.026,.039,.009,a,`gun`),e.box(n,-.058,-.329,.026,.009,.069,a,`gun`),e.cyl(n,.012,i+.073,.013,.141,o,`gun`,`z`,14),e.cyl(n,.012,i+.002,.008,.003,395273,`gun`,`z`,12),e.cyl(n,-.005,c+.017,.007,.036,a,`gun`,`z`,10);let f=e.build(t,!1);e.box(n,.013,(c+l)/2,d,.041,l-c,u,`gun`,.006),e.box(n,.036,c+.018,.008,.01,.013,a,`gun`),e.box(n,.036,l-.019,d*.9,.008,.017,a,`gun`);for(let t of[-1,1]){e.box(n+d*t*.29,.042,l-.019,.009,.008,.013,a,`gun`);for(let r=0;r<7;r++)e.box(n+d*t*.501,.012,l-.014-r*.005,.0016,.029,.002,a,`gun`,0,[-.21,0,0])}e.box(n+d*.49,.017,-.316,.003,.018,.046,o,`gun`);let p=e.build(f,!1);return p.name=`Sidearm slide`,f}function ef(){let e=[],t=[],n=[];function r(r,i,a,o,s,c){e.push(r,i,a),t.push(o,s),n.push(c,c*(.23+.43*c),c*(.05+.24*c))}function i(e,t){let n=e*Math.PI*2/t,i=(e%2?.052:.122)*(1+.16*Math.sin(3*n)),a=Math.cos(n),o=Math.sin(n);r(i*a,i*o,-.044-.018*Math.sin(n*5),.5+a*.46,.5+o*.46,.34)}for(let e=0;e<14;e++)r(0,0,-.008,.5,.5,1.2),i(e,14),i(e+1,14);for(let e=0;e<5;e++){let t=e*Math.PI*2/5,n=Math.cos(t),i=Math.sin(t),a=.14+.051*Math.cos(2*t);for(let e of[-1,1])r(0,0,-.004,.5,.5,1.12),r(n*.041-e*i*.035,i*.041+e*n*.035,-.066,.5+e*.38,.49,.51),r(n*.057,i*.057,-a,.5,.95,.38)}let a=new Pe;return a.setAttribute(`position`,new j(e,3)),a.setAttribute(`uv`,new j(t,2)),a.setAttribute(`color`,new j(n,3)),a}var tf=2896950,nf=1317148,rf=7764081;function af(t,a=!1,s=!1,c=!1,l=!1,u=0,d=!1,f){!s&&t.rubber&&(t={...t,plain:t.rubber});let p=new k,m=e(p,0,1,0),h=Nd(u),g=new H(c?2306103:a?7431251:h.cloth).multiplyScalar(1.55),_=new H(a?4276023:h.vest).multiplyScalar(1.54),v=new H(c?0xd7d6bd:a?6708556:h.shell).multiplyScalar(c?1:1.8),y=c?0xffc531:a?0xe34c23:2605783,b=a?5721665:h.cloth,x=new o(t),S,C,w,T,E,D,O=!1,A=!1,j=[],M=new Map,ee,te,N,P=-1,F,ne,re=!1,ie=!1,I=[],L=[],ae=e(m,0,.495,0),R=e(m,0,.392,0);if(s){x.box(0,.197,0,.49,.58,.172,6778993,`iron`,.048),x.cyl(0,.22,-.098,.192,.023,0xf6efdb,`plain`,`z`,28),x.cyl(0,.22,-.121,.116,.024,0xef4720,`plain`,`z`,28),x.cyl(0,.22,-.136,.06,.015,2368034,`plain`,`z`),x.box(0,.62,0,.274,.314,.17,0xd7542c,`iron`,.043),x.box(0,.62,-.087,.165,.063,.014,0xfdf6ce,`light`),x.box(0,-.426,0,.088,.766,.088,rf,`iron`);for(let e of[-1,1]){x.box(.182*e,.19,.064,.034,.52,.095,4739413,`iron`);for(let t of[-.04,.43])x.cyl(.19*e,t,-.087,.017,.019,rf,`iron`,`z`,8)}let n=new o(t);n.box(0,.063,0,.74,.125,.6,tf,`iron`,.03),n.box(0,.117,0,.56,.082,.32,5792106,`iron`,.02),n.cyl(0,.208,0,.097,.38,2897207,`iron`,`x`);for(let e of[-1,1]){n.cyl(e*.195,.208,0,.074,.031,8884368,`iron`,`x`);for(let t of[-.228,.228])n.cyl(.298*e,.133,t,.026,.03,9936027,`iron`,`y`,6);n.box(.255*e,.081,-.302,.137,.035,.01,0xf2ac42,`plain`)}n.build(p,!1),S=e(p,0,.208,0),S.add(m),m.position.y=.792;let r=new o(t);r.box(0,.196,-.158,.51,.605,.038,1455171,`plain`,.018),r.box(0,.615,-.125,.28,.33,.034,1455171,`plain`);for(let e of[-1,1])r.box(0,.208,-.184,.47,.084,.013,6942463,`light`,0,[0,0,e*.7854]);r.box(0,.62,-.15,.19,.059,.022,0xa0edff,`light`),C=r.build(m,!1);for(let e of[-1,1])r.box(.229*e,.205,-.09,.034,.45,.019,0xff8e31,`light`);w=r.build(m,!1)}else{if(R.name=`Weapon pivot`,m.name=`Torso`,ae.name=`Neck`,m.scale.set(.94,1,.97),ae.scale.set(.89,.95,.88),x.ball(0,.226,.01,.189,.294,.135,g,`fabric`),x.ball(0,.39,0,.254,.112,.129,g,`fabric`),x.ball(0,-.023,.005,.212,.154,.157,b),x.box(0,.235,.21,.335,.453,.113,_,`fabric`,.047),x.box(0,.253,.265,.312,.34,.056,b,`plain`,.024),x.box(0,.345,.295,.245,.086,.014,nf),l){x.build(m,!1),x.box(-.096,.326,.207,.122,.226,.111,2305329,`plain`,.015),x.box(-.096,.316,.261,.109,.172,.014,4016460,`plain`,.006),x.box(-.096,.362,.27,.079,.033,.008,1120026),x.box(-.096,.362,.275,.061,.014,.004,6543077,`light`);for(let e=0;e<5;e++)x.box(-.096,.272+e*.011,.271,.069,.005,.007,nf);for(let e of[-1,1])x.box(-.096+e*.05,.298,.225,.015,.169,.109,4211002,`plain`,.007),x.cyl(-.096+e*.034,.447,.221,.013,.037,nf,`plain`,`y`,10);x.rod([-.13,.456,.221],[-.144,.54,.222],.011,tf),x.rod([-.144,.54,.222],[-.198,.829,.224],.005,tf),x.cyl(-.198,.829,.224,.011,.028,nf,`plain`,`y`,10),x.cyl(-.198,.829,.224,.012,.014,0xf07a30,`light`),D=x.build(m,!1)}if(c)for(let e of[-1,1]){x.box(e*.153,.384,0,.083,.186,.424,0xffbd13,`light`,.012);for(let t of[-1,1])x.box(e*.153,.38,t*.215,.084,.038,.012,2169875)}x.label(a?`D 7`:`OPS`,0,.346,.304,.154,.065,0xf7e9c8),x.box(0,-.003,0,.431,.09,.338,nf,`plain`,.027),x.box(0,-.008,-.173,.082,.073,.025,rf);for(let e=0;e<4;e++)x.box((e-1.5)*.081,.15,.297,.045,.117,.014,_);for(let e of[-1,1]){for(let t=0;t<4;t++)x.box(e*.105,.073+t*.048,.305,.09,.014,.014,nf);x.box(e*.168,.262,.251,.023,.28,.032,g),x.box(e*.167,.133,.257,.033,.043,.035,rf),x.box(e*.175,.08,.173,.071,.185,.092,_,`plain`,.015),x.box(e*.17,.12,.216,.063,.036,.015,g),x.box(e*.188,-.041,.154,.035,.048,.066,nf)}for(let e of[-1,1]){x.box(e*.19,.012,-.107,.11,.159,.105,b,`plain`,.021),x.box(e*.194,.022,-.155,.09,.034,.044,_),x.box(e*.194,.021,-.181,.025,.026,.012,rf),x.box(e*.09,-.051,.168,.124,.096,.065,nf,`plain`,.014);for(let t=0;t<5;t++)x.box(e*.177,.09+t*.051,.259,.021,.012,.062,tf);x.box(e*.126,.383,.299,.021,.172,.018,tf)}x.box(-.194,.256,.176,.105,.234,.093,nf,`plain`,.013);for(let e=0;e<4;e++)x.box(-.247,.296-e*.021,.158,.009,.013,.041,b);if(l||x.rod([-.14,.308,.175],[-.203,.885,.21],.008,tf),!a){Fd(x,u,_,y,d),x.box(0,.36,-.181,.177,.085,.049,_,`fabric`,.008);for(let e of[-1,1])x.rod([e*.102,.46,-.108],[e*.165,.343,-.185],.025,_,`fabric`,8),x.rod([e*.165,.343,-.185],[e*.134,.256,-.154],.024,_,`fabric`,8);d&&x.box(0,.443,-.16,.32,.024,.084,_,`fabric`,.01)}x.build(m,!1),x.box(0,.278,0,.435,.45,.335,_,`fabric`,.068),x.box(0,.271,-.161,.322,.358,.081,b,`plain`,.041);for(let e=0;e<4;e++){let t=(e-1.5)*.081;x.box(t,.185,-.205,.072,.167,.095,_,`fabric`,.013),x.box(t,.24,-.251,.065,.058,.022,g),x.box(t,.201,-.254,.025,.032,.024,nf)}for(let e of[-1,1]){x.rod([.17*e,.448,.203],[.2*e,.513,-.087],.035,b,`plain`,7),x.rod([.2*e,.513,-.087],[.125*e,.361,-.193],.033,_,`plain`,7);for(let t=0;t<5;t++)x.box(e*.21,.087+t*.044,0,.038,.017,.303,nf)}if(ne=x.build(m,!1),ne.name=`Carrier proxy`,x.cyl(0,.504,-.015,.108,.139,3554622),x.ball(0,.638,-.045,.139,.169,.149,3752518,`fabric`),Hd(x,v,b,_,a?9527611:h.lens,d,a?-1:u),x.box(0,.735,.144,.139,.05,.045,_,`plain`,.012),x.box(0,.735,.17,.103,.022,.009,rf),x.box(0,.777,-.202,.083,.094,.042,nf,`plain`,.012),x.box(0,.792,-.226,.064,.036,.023,rf),!a&&(u===0||u===4))for(let e of[-1,1])x.cyl(e*.036,.818,-.239,.031,.094,tf,`plain`,[.51,0,0],9);for(let e of[-1,1]){x.box(e*.152,.659,-.023,.058,.132,.101,_,`plain`,.021),x.box(e*.172,.667,-.023,.031,.091,.072,b,`plain`,.014),x.box(e*.148,.75,-.021,.037,.039,.189,nf,`plain`,.009);for(let t=0;t<4;t++)x.box(e*.17,.75,-.088+t*.04,.013,.018,.023,rf);x.rod([e*.163,.704,-.06],[e*.085,.843,-.014],.008,b),x.rod([e*.127,.738,.064],[e*.11,.545,-.129],.012,nf),a||u!==0&&u!==4||(x.rod([e*.078,.842,-.17],[e*.044,.813,-.222],.015,nf),x.cyl(e*.049,.833,-.266,.028,.023,1119765,`plain`,[.51,0,0]),x.cyl(e*.049,.83,-.27,.021,.027,2569780,`glass`,[.51,0,0]))}x.rod([-.182,.632,-.046],[-.114,.551,-.244],.009,nf),x.ball(-.113,.551,-.244,.024,.016,.018,nf),a||Pd(x,u,v,_),x.build(ae,!1).position.y=-.495;let n=.106;for(let e of[-1,1])L.push(Qd(t,m,R,e,g,_,y));x.box(n,.411,-.308,.079,.106,.536,3751747,`plain`,.017),x.box(n,.335,-.24,.053,.105,.052,nf,`plain`,.009,[-.21,0,0]),x.box(n,.483,-.304,.058,.069,.111,tf,`plain`,.009),x.box(n,.298,-.319,.063,.17,.1,tf,`plain`,.01,[.19,0,0]),x.cyl(n,.417,-.633,.023,.238,tf,`plain`,`z`,10),x.cyl(n,.417,-.784,.019,.006,592652,`plain`,`z`,12),x.cyl(n,.417,-.738,.035,.089,4409674,`plain`,`z`,14),x.cyl(n,.417,-.775,.037,.011,6844015,`plain`,`z`,14);for(let e=0;e<3;e++)x.cyl(n,.417,-.71-e*.017,.036,.008,nf,`plain`,`z`,14);x.box(n,.437,-.53,.074,.084,.203,tf,`plain`,.009),x.box(n,.421,-.084,.077,.138,.126,_,`plain`,.015),x.box(n,.407,-.021,.086,.153,.031,nf,`plain`,.008),x.cyl(n,.504,-.317,.047,.112,4409419,`plain`,`z`),x.cyl(n,.504,-.366,.048,.012,6712169,`plain`,`z`),x.cyl(n,.552,-.323,.021,.019,tf,`plain`,`y`,12),x.cyl(n,.504,-.375,.031,.008,9202234,`glass`,`z`);for(let e of[-1,1]){for(let t=0;t<6;t++)x.box(n+e*.037,.41,-.442-t*.029,.011,.024,.017,b);x.box(n+e*.037,.422,-.269,.014,.034,.135,tf);for(let t=0;t<3;t++)x.box(n+e*.031,.302,-.283-t*.03,.009,.128,.017,_)}for(let e=0;e<12;e++)x.box(n,.467,-.527+e*.022,.054,.012,.016,tf);ee=x.build(R,!1),ee.name=`Rifle proxy`,ee.position.y=-.392;for(let n of[-1,1]){let r=e(p,n*.116,.936,0),i=e(p),a=e(p);r.name=`Hip `+n,i.name=`Knee `+n,a.name=`Boot `+n;let s=new o({plain:t.fabric});Kd(s,`thigh`,n,$t,g),s.box(n*.08,-.232,.008,.084,.178,.162,b,`plain`,.021),s.cyl(0,-.296,0,.112,.036,_,`plain`,`y`,14,.109),s.box(n*.124,-.208,.008,.012,.061,.156,_),s.box(n*.13,-.236,.008,.012,.053,.031,rf),s.box(n*.129,-.167,.006,.018,.045,.15,_,`plain`,.007);for(let e of[-.048,.048])s.cyl(n*.141,-.175,e,.008,.006,rf,`plain`,`x`,8);s.cyl(0,-.373,0,.107,.029,_,`plain`,`y`,14),s.box(n*.1,-.371,0,.015,.037,.053,tf),s.build(r,!1),Kd(s,`shin`,n,an,g),s.ball(0,.018,0,.099,.106,.101,g),s.box(0,-.013,-.076,.156,.162,.093,_,`plain`,.036),s.cyl(0,-.295,0,.091,.061,b,`plain`,`y`,14,.088),s.cyl(0,-.373,.001,.088,.098,nf),s.box(0,-.016,-.119,.124,.119,.026,b,`plain`,.02),s.box(0,-.018,-.131,.091,.056,.019,tf,`plain`,.009),s.cyl(0,-.105,0,.104,.031,_,`plain`,`y`,14);for(let e=0;e<4;e++){let t=-.313-e*.026;s.box(0,t,-.068,.114,.016,.026,_);for(let e of[-1,1])s.rod([e*.045,t+.012,-.09],[-e*.045,t-.012,-.09],.004,tf,`plain`,5)}s.build(i,!1),s.mats=t,s.box(0,.008,-.036,.162,.139,.28,nf,`plain`,.039),s.box(0,-.073,-.036,.17,.042,.296,1119251,`plain`,.011),s.box(0,.045,-.079,.117,.05,.1,b,`plain`,.017);for(let e=0;e<4;e++)s.box(0,.063,-.117+e*.022,.124,.018,.009,tf);for(let e=0;e<7;e++)s.box(0,-.072,-.153+e*.039,.179,.026,.024,tf);s.box(0,-.014,-.14,.167,.074,.089,2370089,`plain`,.022),s.box(0,.034,.058,.163,.113,.078,tf,`plain`,.014),s.build(a,!1),I.push({hip:r,knee:i,foot:a,s:n})}}x.build(m,!1),s||p.traverse(e=>{e.isMesh&&e.parent!==ee&&e.parent!==D&&j.push(e)});let oe=i(p,new B(1.84,1.48),t.shade,0,.041,0);oe.rotation.x=-r;let z=i(R,ef(),new _t({map:t.glow,vertexColors:!0,blending:2,transparent:!0,depthWrite:!1,side:2}),.106,.026,-.816);z.name=`Muzzle flash`;let se=s?null:Od(R,ee,z,f),ce=n(0,-1,0),le=n(),ue=n(),de=new He(0,0,0,`YXZ`),fe=new Se;p.traverse(e=>{e.isMesh&&e.material?.isMeshStandardMaterial&&(e.receiveShadow=!0)});function pe(e){if(e===P)return;te&&(M.has(P)?te.visible=!1:(te.removeFromParent(),te.traverse(e=>e.geometry?.dispose())),te=null,N=null),P=e;let t=.106,n=[1,7,9].includes(e),r=cn[e].high,i=[3,6,13].includes(e);ee.visible=!i&&e!==12,ee.scale.z=n?.87:1;let a=r||e===2,o=e===4||e===8;if(z.position.set(t,e===12?.038:i?.012:a?.025:o?-.008:.025,e===3?-.451:i?-.494:e===12?-1.038:a?-1.012:o?-.83:-.793*ee.scale.z),e===12){x.cyl(t,.038,-.348,.072,.846,7365444,`gun`,`z`),x.cyl(t,.038,-.823,.086,.169,6581833,`gun`,`z`),x.cyl(t,.038,-.97,.082,.13,6777930,`gun`,`z`,12,.014);for(let e of[-.691,-.779,-.311,.043])x.cyl(t,.038,e,.083,.03,nf,`gun`,`z`);x.box(t,.118,-.413,.054,.061,.096,nf)}else if(i){M.has(e)||M.set(e,$d(x,R,t,e,z.position.z)),te=M.get(e),te.name=`Hand prop`,te.visible=!0,N=te.getObjectByName(`Sidearm slide`);return}else if(r||e===2){x.cyl(t,.117,-.329,.046,.328,4541776,`gun`,`z`),x.cyl(t,.117,-.481,.059,.082,tf,`gun`,`z`),x.cyl(t,.117,-.525,.053,.009,3296864,`glass`,`z`),x.cyl(t,.025,-.859,.025,.289,tf,`gun`,`z`),x.cyl(t,.025,-1.005,.012,.004,658444,`gun`,`z`,10);for(let e of[-1,1])x.rod([t+e*.03,.011,-.52],[t+e*.05,-.061,-.735],.017,nf)}else if(e===4||e===8)x.cyl(t,-.008,-.642,.029,.37,e===4?nf:6509122,`gun`,`z`);else return;te=x.build(R,!1),te.name=`Special proxy`}function me(e,n,r,i){let o=n?((e.x-n.x)**2+(e.z-n.z)**2+(e.y-n.y)**2)/(i*i):d?0:1/0,s=r!==0&&!A;if(s&&!O&&o<1156&&typeof window<`u`&&(O=!0,on(()=>import(`./operatorTrooper-DHyy3y6D.js`).then(e=>e.trooperAsset(d&&!a&&!c)),__vite__mapDeps([3,1,4,5,6,2]),import.meta.url).then(e=>{if(ie)return;let n=e(p,a,c,u,t);T=n.actor,E=n.kit,f?.(T)}).catch(e=>{A=!0,console.warn(`Unavailable field trooper`,e)})),T){let e=s&&o<(T.visible?729:576);if(e!==T.visible){T.visible=e,E&&(E.visible=e),D&&(D.position.z=e?0:.055);for(let t of j)t.visible=!e}}!s&&!re&&o<484&&typeof window<`u`&&(re=!0,on(()=>import(`./operatorGear-CbuvIw3O.js`).then(e=>e.carrierMesh(a)),__vite__mapDeps([7,1,2]),import.meta.url).then(e=>{ie||(F=e,F.visible=!1,m.add(F),f?.())}).catch(e=>console.warn(`Unavailable field carrier`,e))),F&&(F.visible=!T?.visible&&o<(F.visible?256:196),ne.visible=!T?.visible&&!F.visible)}function he(e,t,n,i,a=1,o=1){if(p.visible=e.hp>0||e.dead>2.17,!p.visible)return;if(p.position.set(e.x,e.y,e.z),s){S.rotation.x=(1-(e.plate??1))*r,C.visible=!!e.protectedPlate,w.visible=!!e.livePlate&&!e.protectedPlate,p.rotation.y=e.yaw,z.visible=!1;return}me(e,i,a,o);let c=e.kit[e.slot].id;pe(e.swapping>.16&&cn[e.swapFrom]?e.swapFrom:c),se.show(P,te,!!T?.visible,e);let l=e.hp>0?0:J((3-e.dead)*1.83);p.rotation.set(-l*1.48,e.yaw+l*.36,.32*Math.sin(l*Math.PI),`YXZ`),p.position.y+=l*.173;let d=e.walking,f=Math.max(.78*Math.sin(l*Math.PI),Math.min(1,(1.62-e.eye)/.47)),h=e.shoulderAim??0,g=e.posture,_=cn[P],v=P===3||P===6,y=1-Math.max(h,g.ready),b=e.relaxed?0:y*(1-d)*(1-l)*(1-f),x=e.id*2.38,E=Math.sin(t*(1.53+e.id%4*.084)+x),D=(.0049*E+.0012*Math.sin(t*3.18+x))*(1-.65*h),O=e.feet[1].y-e.feet[0].y,k=.013*g.support-O*.093+.009*b*Math.sin(t*.71+x),A=(e.feet[0].x-e.feet[1].x)*Math.sin(e.yaw)+(e.feet[0].z-e.feet[1].z)*Math.cos(e.yaw),j=.086*d*Math.max(-1,Math.min(1,A*1.71))*(1-.73*h),M=Math.min(1.82,.54+_.kick*27)*(1-.18*h-.11*f),F=P===13?0:g.recoil*M,ne=P===13?0:g.shoulder*M,re=e.reloading&&_.reload?1-e.reloading/_.reload:0;if(N){let t=P===c&&e.kit[e.slot].count===0?J((.85-re)/.11):0;N.position.z=.033*Math.max(t,Math.min(1,Math.max(0,g.recoil)))}let ie=J(re/.28)*J((1-re)/.31),B=e.swapping?e.swapping/(e.swapFrom===c?.5:.32):0,he=J(1-Math.abs(B*2-1)),ge=_.bolt&&e.bolt?1-e.bolt*_.rpm/60:0,_e=J((ge-.12)/.16)*J((.72-ge)/.19),ve=e.blind?J(Math.min(1,e.blind*1.2)):0,ye=e.relaxed?(.5+.5*Math.sin(t*1.2+u))**4:0,be=.949-.452*f-d*(.069-.04*g.lift)-.149*e.skid-.016*Math.abs(g.drive)-.102*l-.082*Math.sin(e.landing*Math.PI),xe=Math.cos(e.yaw),Se=Math.sin(e.yaw);for(let t=0;t<I.length;t++){let{foot:n,s:r}=I[t],i=e.feet[t],a=i.x-e.x,o=i.z-e.z;if(n.position.set(xe*a-Se*o,i.y,Se*a+xe*o),n.rotation.set(i.roll,i.yaw-e.yaw,0,`YXZ`),e.grounded&&!l){let t=r>0?.84*J((f-.5)*2)*(1-J(d*2)):0,a=.69*J((n.position.z-.215)/.306)*J(e.forward*2)*(1-J((i.y-Kt)/.129)),o=Math.max(t,a)*(1-e.skid);if(o>0){let e=Math.cos(o),t=Math.sin(o),r=.184*(e-1)-Kt*t;n.position.x+=Math.sin(n.rotation.y)*r,n.position.z+=Math.cos(n.rotation.y)*r,n.position.y+=.184*t+Kt*(e-1),n.rotation.x-=o}let s=.896**2-((n.position.x-k-r*.116)**2+(n.position.z-r*j*.45)**2);(be-n.position.y)**2>s&&(be=Math.min(be,n.position.y+Math.sqrt(Math.max(.57**2,s))))}}let Ce=e.lean||0;m.position.set(k+.071*Ce,be+.072+D-.019*Ce*Ce-.012*ne,.021*ne-g.drive*.018+e.skid*.075),m.rotation.set(-.119-.119*f-.11*e.forward+ne*.032-g.drive*.075+e.skid*.43,-j-e.twist*.51+.015*b*Math.sin(t*.67+x)+ne*.019,-k*.85-.052*e.lateral-.453*Ce-.075*g.bank);let we=e.relaxed?0:(e.human?0:y*.153)+.152*d*y+.176*e.rush,Te=(e.lowReady||0)*.32,Ee=P===13?Math.sin((e.slash||0)/.46*Math.PI):0,V=y*(1-he)*(1-ie);de.set(of(e.pitch)-e.tilt*(.085+V*.32)-we-Te-.415*ie-.59*he-.084*_e+(v?.103:.049)*F+.44*ve+(.007*E-.045*g.drive+.022*g.lift)*V,.86*Ee-.11*he-.095*ie-(e.twist*.47+j*.55)*V+.008*F,-.36*ie+.27*he-.25*_e-.36*Ce+.052*g.support*V-.041*F),R.quaternion.copy(m.quaternion).invert().multiply(fe.setFromEuler(de)),le.set(0,0,1).applyQuaternion(R.quaternion),ue.copy(le).divide(m.scale).normalize(),R.quaternion.premultiply(fe.setFromUnitVectors(le,ue));let De=v?1-he:0;R.position.set(.024*h+.018*ie-De*(.027+.058*h),.424+.017*f-.048*d*y+.04*h-.098*he-.036*ie-.024*g.lift*V+.044*h*De,.027*F-.055+.014*h+.042*he-De*(.103+.055*h));for(let e of L)e(P,ee.scale.z<1,h,ie,j*.36,re,_e,ne,he);if(ae.position.y=.495-.023*h,ae.position.x=e.relaxed?.006:.022+.013*h,ae.position.z=-.043-.018*h-.009*ne,ae.rotation.set(e.relaxed?.082+.025*Math.sin(t*1.4)+(u===2?-.13:.046)*ye:.72*of(e.pitch)-.51*m.rotation.x-.24*ie-.25*ve-.105*he-.042*g.drive+.016*b*E,.69*e.twist+.023*Math.sin(t*1.15+e.id)+(e.relaxed?.127*Math.sin(t*.71+e.id):y*(.118*Math.sin(t*.78+x)+.044*Math.sin(t*1.71+x))),.044*e.lateral-.084*h-.17*ve+(u===1?.105:-.043)*ye),z.visible=!!e.flash&&P!==13,z.visible){let n=Math.min(1,Math.max(0,e.flash/.048)),r=(P===3||P===6?.68:1)*(.45+.55*n);z.scale.set(r,r,r*(1.1-.2*n)),z.material.opacity=.34+.59*n,z.rotation.z=1.75*e.id+49*t}let H=n&&hs(n,e);oe.visible=!l&&(!n||!!H),H&&(oe.position.y=H.y-e.y,oe.scale.setScalar(H.scale));for(let{hip:e,knee:t,foot:n,s:r}of I){e.position.set(k+r*.116,be-r*O*.052,r*j*.45),le.subVectors(n.position,e.position);let i=Bt(le.x,le.y,le.z,r);t.position.copy(e.position).add(le.set(i.x,i.y,i.z)),e.quaternion.setFromUnitVectors(ce,le.normalize()),le.subVectors(n.position,t.position),t.scale.y=le.length()/an,t.quaternion.setFromUnitVectors(ce,le.normalize())}}return{root:p,top:m,update:he,dispose(){ie=!0,F?.removeFromParent(),T?.removeFromParent(),T?.skeleton.dispose(),se?.dispose(),p.traverse(e=>e.geometry?.dispose()),z.material.dispose()}}}var of=e=>Math.max(-.54,Math.min(.54,e)),sf=n(0,0,1);function cf(e){let t=new A,n=new M(29,1,.01,10);t.environment=e.sky,t.environmentIntensity=.96;let r=new Ke(0xffdfc0,1.95),i=new Ke(0xb1e5ff,4);r.position.set(-2,3,1),i.position.set(.2,2,-2);let a=new we(0xdce7ff,0xf4d4be,.88);return t.add(r,i,a),{scene:t,camera:n,light:r,rim:i,fill:a}}var lf=(e,t={})=>new _t({color:e,...t});function uf(e,n){let r=-1,a=t(512,224,()=>{}),o=i(e,new B(.775,.349),lf(0xffffff,{map:a}),0,.538,-.222),s=a.image.getContext(`2d`);return(e,t)=>{let i=e.ended&&e.success,c=i?24:Math.min(23,Math.floor(e.disarm/e.duration*24));if(n.visible=!e.ended&&!e.reducedMotion,n.material.opacity=(1-c/24)*(.13+.58*(.5+.5*Math.cos(t*Math.PI*2))**3),o.visible=!e.ended||i,!o.visible||r===c)return;r=c;let l=i?`#77ffe3`:`#ff6d42`;s.fillStyle=`#0a1114`,s.fillRect(0,0,512,224),s.fillStyle=l,s.font=`500 19px monospace`,s.textAlign=`left`,s.fillText(`BP  /  07`,20,31),s.textAlign=`right`,s.fillText(i?`OK`:`LOCK`,492,31),s.fillRect(20,46,472,2),s.textAlign=`center`,s.font=`bold 76px monospace`,s.fillText(i?`SAFE`:`ARMED`,256,130);for(let e=0;e<24;e++)s.fillStyle=e<c?`#77ffe3`:`#e14b24`,s.fillRect(18+e*20,160,15,40);s.fillStyle=`#06090e39`;for(let e=0;e<224;e+=4)s.fillRect(0,e,512,1);a.needsUpdate=!0}}function df(e,t){let n=new o(t);n.box(0,.147,0,.86,.285,.57,2897977,`plain`,.036),n.box(0,.27,.27,.86,.03,.02,0xbdb697);for(let e of[-1,1])n.box(e*.29,.145,0,.056,.29,.58,1317661),n.box(e*.29,.148,.287,.05,.075,.02,0xb09d76);n.box(0,.141,.293,.095,.22,.015,0xe4e3cb),n.box(0,.141,.294,.218,.096,.015,0xe4e3cb),n.box(0,.303,0,.8,.016,.45,4350042),n.label(`SUPPLY`,0,.315,0,.48,.154,0xe5e6cd,0,!0);for(let e of[-1,1]){n.box(e*.394,.145,0,.081,.284,.599,2700336,`plain`,.017),n.box(e*.389,.223,0,.071,.039,.604,7569525,`iron`),n.box(e*.227,.267,0,.043,.084,.603,1449245),n.box(e*.287,.21,.297,.069,.089,.025,9734516,`iron`),n.box(e*.287,.21,.315,.035,.055,.012,2566955);for(let t=0;t<3;t++)n.box(e*(.167+t*.031),.113,.29,.014,.179,.022,1055004);n.box(e*.439,.151,0,.036,.071,.236,2895661,`plain`,.012),n.cyl(e*.29,.212,.326,.009,.008,0xe2cca6,`iron`,`z`,6)}n.plane(0,.026,0,1.89,1.3,1118481,`shade`,0,!0);let a=n.build(e,!1);n.box(0,.14,0,.93,.28,.6,2107173,`plain`,.037),n.box(0,.53,-.282,.93,.54,.062,3488570,`plain`,.024,[-.08,0,0]),n.box(0,.538,-.246,.821,.438,.042,1581090,`glass`,.021);for(let e of[-1,1]){for(let t of[.357,.718])n.cyl(e*.43,t,-.24,.015,.023,8817539,`iron`,`z`,8),n.cyl(e*.43,t,-.226,.008,.007,2238246,`steel`,`z`,6);n.cyl(e*.265,.291,-.213,.031,.29,7370615,`iron`,`x`,12),n.box(e*.274,.078,.295,.105,.066,.038,3225400,`steel`,.009),n.box(e*.31,.164,0,.073,.328,.62,4146758),n.box(e*.31,.16,.317,.066,.073,.02,8619384)}n.box(0,.28,.024,.497,.045,.31,0xb4af84),n.box(0,.31,.026,.401,.023,.21,2502450),n.label(`CAUTION`,0,.324,0,.34,.118,0xffb651,0,!0);let c=n.build(e,!1),l=i(c,new B(1.35,.94),lf(0xff2200,{map:t.glow,blending:2,transparent:!0,depthWrite:!1,side:2}),0,.52,-.17);n.box(0,.24,0,.66,.48,.5,2239795,`plain`,.049),n.box(0,.814,-.142,.64,.674,.117,4214353,`plain`,.03),n.box(0,.834,-.074,.567,.537,.042,859942,`glass`),n.label(`DATA`,0,.938,-.039,.418,.128,0xaefff4);for(let e=0;e<3;e++)n.box(-.046*e,.703+e*.064,-.041,.402-.091*e,.021,.015,6350841,`light`);for(let e of[-1,1])n.box(e*.302,.231,0,.043,.485,.525,0xfe7028);let u=n.build(e,!1);n.box(0,.176,0,.82,.326,.692,2438201,`plain`,.053),n.box(0,.39,0,.767,.17,.63,4609115,`steel`,.021),n.box(0,.527,0,.639,.123,.551,2372408,`plain`,.023),n.cyl(0,.622,0,.208,.095,6189432,`iron`),n.cyl(0,.746,0,.126,.165,2172456,`rubber`),n.cyl(0,.951,0,.048,.3,0xc1c7b7,`steel`),n.cyl(0,1.164,0,.052,.141,1778984,`iron`);for(let e of[-1,1]){n.box(.317*e,.238,0,.052,.445,.736,1383715),n.box(.317*e,.294,0,.063,.099,.739,0xff8a3b),n.label(`RELAY`,0,.184,.353*e,.347,.099,0xe8e8dc,e>0?0:Math.PI);for(let t=0;t<7;t++)n.box(.392*e,.391,(t-3)*.065,.029,.091,.033,1251611);n.cyl(.238*e,.905,-.193,.012,.773,2306360,`iron`,`y`,8),n.cyl(.238*e,.675,-.193,.031,.245,1186079),n.cyl(.238*e,1.293,-.193,.021,.057,0xff8931,`light`)}n.plane(0,.044,0,2.08,1.76,1118481,`shade`,0,!0);let d=n.build(e,!1),f=i(d,new me(.079,.079,.116,14),lf(6087663),0,1.056,0),p=new fe(new s({map:t.glow,transparent:!0,depthWrite:!1,blending:2}));p.position.set(0,1.054,0),d.add(p);let m=i(e,new T(2.09,2.2,64),lf(7792091,{side:2}));return m.rotation.x=-r,{kit:a,device:c,displayStatus:uf(c,l),terminal:u,exit:m,radio:d,pulse:f,halo:p}}var ff=class{constructor(e,n){this.scene=e,this.m=n,this.items=[],this.waves=Array.from({length:18},()=>{let t=i(e,new T(.92,1,30),lf(0xc1deef,{transparent:!0,opacity:0,depthWrite:!1}));return t.rotation.x=-r,t.visible=!1,{ring:t,age:1}}),this.waveIndex=0;let a=t(64,128,e=>{e.fillStyle=`#fff`,e.beginPath(),e.ellipse(32,39,27,36,0,0,Math.PI*2),e.roundRect(10,79,44,41,14),e.fill(),e.globalCompositeOperation=`destination-out`,e.lineWidth=5;for(let t=0;t<9;t++)e.beginPath(),e.moveTo(0,t*14),e.lineTo(32,t*14+10),e.lineTo(64,t*14),e.stroke()}),o=new B(.151,.315);this.prints=Array.from({length:60},()=>{let t=i(e,o,lf(3361107,{transparent:!0,opacity:.5,map:a,depthWrite:!1}));return t.visible=!1,t.rotation.x=-r,t}),this.press=0,this.left=!1,this.pixel=new Xe(1,1,1),this.flare=new B(1,1),this.solid=[lf(0xff9540),lf(0xffda93),lf(0xcac2ad)],this.flash=lf(0xff9940,{map:n.glow,transparent:!0,blending:2,depthWrite:!1}),this.holes=fs(e),this.smoke=[],this.tags=[],this.rockets=[],this.rings=[],this.light=new xt(0xff9a42,0,5,2),e.add(this.light)}spawn(e,t,n,r,a){if(this.items.length>140)return;let o=i(this.scene,e,t,n.x,n.y,n.z);return this.items.push({o,v:r,life:a}),o}event(e,t,r,i,a){if(this.m.water.value&&(e===`step`||e===`land`||e===`impact`||e===`bounce`)&&(t.actor||t).y>=0&&(t.actor||t).y<.12&&a.id!==3&&a.id!==4){let n=t.actor||t,r=this.waves[this.waveIndex++%this.waves.length];r.ring.position.set(t.foot?.x??n.x,.036,t.foot?.z??n.z),r.age=0,r.base=e===`land`?.56:e===`step`?.28:.15}if(e===`step`&&t.actor.grounded&&this.m.snow.value&&!(this.m.location.value===6&&Ht(t.foot?.x??t.actor.x,t.foot?.z??t.actor.z))){let e=t.actor,n=t.foot;n||(this.left=!this.left);let r=this.left?-.137:.137,i=n?.x??e.x+Math.cos(e.yaw)*r,o=n?.z??e.z-Math.sin(e.yaw)*r,s=n?.yaw??e.yaw,c=ms(a,i,e.y,o,s);if(c===null)return;let l=this.prints[this.press++%this.prints.length];l.visible=!0,l.position.set(i,c+(c<.001?.022:.001),o),l.rotation.z=s,l.userData.age=0}if(e===`impact`){let e=i?.locate(t,!0),n=ds(e?.material,this.m.snow.value,t.b?.kind);e&&!e.edge&&this.holes.place(e,n),r.impact(t,e,n)}if(e===`blast`){for(let e=0;e<45;e++){let r=n(Math.random()-.5,Math.random()-.22,Math.random()-.5).multiplyScalar(11);this.spawn(this.pixel,this.solid[e%3],t,r,.1+Math.random()*.62)?.scale.set(.015,.015,.17)}this.spawn(this.flare,this.flash,t,null,.22)?.scale.setScalar(8),this.light.position.set(t.x,t.y+.3,t.z),this.light.intensity=90}e===`stun`&&(this.light.position.set(t.x,t.y,t.z),this.light.intensity=64,this.spawn(this.flare,this.flash,t,null,.09)?.scale.setScalar(2.5))}update(t,n,a){for(let e of this.prints)if(e.visible){let n=e.userData.age+=t;e.material.opacity=.54*Math.max(0,1-n/15),n>15&&(e.visible=!1)}for(let e of this.waves){if(e.age>=1)continue;let n=e.age=Math.min(1,e.age+t*2.35);e.ring.visible=n<1,e.ring.scale.setScalar((.17+.88*n)*e.base),e.ring.material.opacity=.205*(1-n)*(1-n)}this.light.intensity*=Math.exp(-26*t);for(let t=0;t<Math.max(this.smoke.length,n.clouds.length);t++){if(!this.smoke[t]){let t=e(this.scene);for(let e=0;e<27;e++){let n=new fe(new s({map:this.m.glow,color:e%3?7570059:6583422,depthWrite:!1,transparent:!0,opacity:.69})),r=2.4*e,i=.72*Math.sqrt(e/27);n.position.set(Math.sin(r)*i,.78*Math.cos(e*1.27),Math.cos(r)*i),n.scale.setScalar(1.72+.23*Math.sin(r)),t.add(n)}this.smoke.push(t)}let r=n.clouds[t],i=this.smoke[t];i.visible=!!r,r&&(i.position.set(r.x,r.y,r.z),i.rotation.y=n.elapsed*.16,i.scale.set(r.r,r.r*.79,r.r))}let o=n.bullets.filter(e=>e.g.rocket);for(let t=0;t<Math.max(this.rockets.length,o.length);t++){let n=o[t];if(!this.rockets[t]){let t=e(this.scene),n=i(t,new me(.049,.066,.41,10),lf(3486507));n.rotation.x=r;let a=i(t,new me(.005,.043,.69,10),lf(0xffbd6f),0,0,.53);a.rotation.x=r;let o=new fe(new s({map:this.m.glow,blending:2,color:0xff8b36,depthWrite:!1}));o.position.z=.39,o.scale.setScalar(1.35),t.add(o),this.rockets.push(t)}let a=this.rockets[t];a.visible=!!n,n&&(a.position.set(n.x,n.y,n.z),a.lookAt(n.x-n.vx,n.y-n.vy,n.z-n.vz))}for(let t=0;t<Math.max(this.tags.length,n.tags.length);t++){let r=n.tags[t];if(!this.tags[t]){let t=e(this.scene);i(t,new Xe(.21,.31,.043),lf(0xffffff)),i(t,new Xe(.136,.053,.048),lf(2372409));let n=i(t,new $e(.083,.013,7,18),lf(0xb7bebe),0,.167,0);n.rotation.y=1.39,this.tags.push(t)}let a=this.tags[t];a.visible=!!r,r&&(a.position.set(r.x,.54+Math.sin(r.life*3)*.061,r.z),a.rotation.y=r.life*1.55,a.children[0].material.color.setHex(r.team?0xff8021:5692649))}for(let e=0;e<Math.max(this.rings.length,n.sites.length);e++){let t=n.sites[e];if(!this.rings[e]){let e=i(this.scene,new T(4.26,4.36,80),lf(0xffffff));e.rotation.x=-r,this.rings.push(e)}let a=this.rings[e];a.visible=!!t,t&&(a.position.set(t.x,.06,t.z),a.material.color.setHex([5692649,0xff8021][t.owner]||0xf2f2ec))}for(let e=this.items.length-1;e>=0;e--){let{o:n,v:r}=this.items[e];(this.items[e].life-=t)<0?(n.removeFromParent(),this.items.splice(e,1)):r?(n.position.addScaledVector(r,t),r.lengthSq()<250&&(r.y-=t*9.81,n.rotation.x+=t*13,n.rotation.z+=t*20,n.position.y<.02&&(n.position.y=.02,r.y=Math.abs(r.y)*.35))):n.quaternion.copy(a.quaternion)}}clear(){for(let e of this.prints)e.visible=!1;for(let e of this.waves)e.age=1,e.ring.visible=!1;this.holes.clear();for(let e of this.items)e.o.removeFromParent();this.items=[],this.light.intensity=0}};async function pf(r,i){let o=new Ca({canvas:r,antialias:!0,alpha:!0,powerPreference:`high-performance`});o.setClearColor(0,0),o.autoClear=!1,o.shadowMap.enabled=!0,o.shadowMap.type=1,o.toneMapping=4,o.toneMappingExposure=1.08;let s=await a(),c=new k,l=e(c),u=new M(71,1,.035,290),d=ts(o,l),f=os(o,u,i,d.rig),p;mc(s);let m=_c(c),h=hc(c,s),g=oc(c),_=[],v,y,b,x,S,C=cf(s),w=cf(s);w.camera=new de(-1,1,.5,-.5,.01,20),w.camera.position.z=4,w.light.position.set(-2,3,3.5),w.light.color.setHex(0xe4f2ff),w.light.intensity=3.1,w.rim.position.set(-1,1.35,-1.6),w.rim.intensity=5;let T=new Ke(0xffac75,2.4);T.position.set(3,-.7,-.9),w.scene.add(T);let E=$s(l,s,i),D=rc(l,C.scene,s),O=new ff(l,s),{kit:j,device:ee,displayStatus:te,terminal:N,exit:P,radio:F,pulse:ne,halo:re}=df(l,s),ie=[j],I=[],L,ae=[],R=[],oe=e(w.scene),z=new xt(0xffa24b,0,.92),se=Rs(l,C.scene,z,O.light),ce=new Ke(0xffd9a5,0),le=[],ue=new Se;C.scene.add(z,ce);let fe,pe,B=0;function me(){let e=innerWidth,t=innerHeight,n=[.73,1,1.45][i.detail]||1,r=Math.min(devicePixelRatio,Math.sqrt(24e5/(e*t)),n);o.setSize(Math.round(e*r),Math.round(t*r),!1);for(let n of[C.camera,u,w.camera])n.aspect=e/t,n.updateProjectionMatrix();o.shadowMap.enabled=i.detail!==0,fe&&d.prepare(s,i.detail!==0),h.visible=!(fe?.yard?.id>=7)&&!fe?.contract&&i.detail!==0&&!!s.water.value}let he=rn(o,w,C,e=>{en[e.key]&&Fo(e,i.coats?.[en[e.key][0]])}),ge=new Map,_e=new Map;function ve(e=new Set){for(let[t,n]of _e)e.has(t)||(_e.delete(t),n.controller.abort());for(let[t,n]of ge)e.has(t)||(ge.delete(t),n.dispose())}async function ye(e,t,n){let r;try{let[a,o]=await Promise.all([on(()=>import(`./fieldModel-CcCf4eWr.js`),__vite__mapDeps([8,1,9,10,5,6,2,4]),import.meta.url),Yt(e,t,n)]);if(t.aborted)return;if(r=await a.fieldModel(e,o,s,i,t),t.aborted||await he(r,t),t.aborted)return r.dispose();Cs(r,e.id),r.root.visible=!1,C.scene.add(r.root),ge.set(e.id,r)}catch(n){r?.dispose(),t.aborted||console.warn(`Stock view selected`,e.id,n)}finally{_e.get(e.id)?.controller.signal===t&&_e.delete(e.id)}}function be(e){_e.size&&_e.get(i.variants?.[e])?.start?.(`high`)}function xe(e,t){if(ge.has(e.id))return;if(_e.has(e.id))return _e.get(e.id).ready;let n=new AbortController,r={controller:n};return r.ready=new Promise(i=>{let a=setTimeout(o,t*(Wt.ready(e.id)?8:70));function o(t=`low`){r.start&&(r.start=null,clearTimeout(a),ye(e,n.signal,t).then(i))}n.signal.addEventListener(`abort`,()=>{clearTimeout(a),i()}),r.start=o}),_e.set(e.id,r),r.ready}function Ce(e){let t=e.player.kit.map(({id:e})=>Gt(i,e)).filter(Boolean);ve(new Set(t.map(e=>e.id)));let n=Promise.all(t.map((e,t)=>xe(e,t+1)));return be(e.current?.id??e.player.kit[e.player.slot]?.id),n}function we(e,t){f.reset(),fe=e,pe=i.operator;let n=e.yard;if(!_[n.id]){let r=new A;!e.contract&&!e.story&&n.id<7&&gc(r,s,n.id),_[n.id]={world:r,...(n.id===9?hd:e.archive?t.valeScene:e.story?Js:e.tidal?_l:e.contract?jl:qu)(r,s,n)}}if(v=_[n.id],n.frontier&&!v.props){let e=v,t=on(()=>import(`./districtModels-Dh-LyHoP.js`).then(t=>t.populate(e,n.id)),__vite__mapDeps([11,1,2]),import.meta.url),r=n.id===8?on(async()=>{let{market:e}=await import(`./marketSet-DiQYQQy1.js`);return{market:e}},__vite__mapDeps([12,1,2,4,5,6]),import.meta.url).then(({market:t})=>t(e,s,n)):null;e.props=Promise.all([t,r]).catch(e=>console.warn(`District props`,e))}let r=n.blocks.filter(e=>e.kind===`loft`);for(let[e,t]of[`indoorA`,`indoorB`].entries()){let n=r[e];n?s[t].value.set(n.x,n.z,n.w/2,n.d/2):s[t].value.set(0,0,0,0)}if(s.location.value=n.id,s.siteGround.select(n),d.prepare(s,i.detail!==0),e.weather||=e.archive?{...St(2,3),archive:!0,sky:0xadc6df,sun:0x9fc9fb,fill:1.45,key:2.04,fog:5600915,density:.018,env:.47,exposure:.85}:e.story?{...St(0,1),platform:!0,sky:0xa6c9ec,sun:0xacc6f1,env:.43,fill:1.38,key:1.55,exposure:.47,fog:3491929,density:.021}:Nt(n.id,i.weather,e.trial),v.defaultGround??=v.sky.groundColor.clone(),v.sky.groundColor.copy(v.defaultGround),sc(v.world,v,s,e.weather),n.id===9)v.sun.position.set(31,24,-38).setLength(175),v.world.fog.density=e.weather.id===`haze`?.013:.0065,e.weather.id===`sun`&&(v.world.backgroundIntensity=1.23,v.world.backgroundRotation.x=.285,v.world.fog.color.setHex(0xc59e85));else if(n.id>=7){let t=n.id===8;v.sky.groundColor.setHex(t?0xbb8254:5390635),v.sun.position.set(t?31:-23,t?22:32,-29),e.weather.id!==`snow`&&(v.world.fog.color.lerp(new H(t?0xd49a6c:9016961),.43),v.world.fog.density=t?.013:.027)}if(e.archive?v.sun.position.set(-23,29,24):e.story&&v.sun.position.set(-25,43,-4),e.contract&&(v.world.fog.density=e.weather.id===`haze`?.009:.0058,v.sun.position.set(-46,49,11),e.tidal&&(v.world.backgroundRotation.x=.115,v.sun.position.set(44,28,32),v.world.fog.color.setHex(7048609),v.world.fog.density=e.weather.id===`haze`?.011:.0066,e.weather.id===`rain`&&(v.world.backgroundIntensity=.87,v.world.environmentIntensity=.44,v.sky.intensity=1.13,v.sun.intensity=1.6)),v.world.fog.color.lerp(new H(7837103),.39),v.sun.shadow.needsUpdate=!0),n.frontier&&v.sun.position.setLength(92),m(v,e.weather,n.id),e.night&&(p??=Uo(l,s),v.world.fog.color.setHex(e.weather.fog),v.world.fog.density=e.weather.density,v.world.backgroundIntensity=e.weather.exposure,v.sky.groundColor.setHex(3160904),v.sun.position.set(-31,42,-25).setLength(92),v.sun.shadow.needsUpdate=!0),p&&(p.root.visible=!!e.night),C.light.color.copy(v.sun.color),C.rim.color.copy(v.sky.color),C.scene.environment=v.world.environment||s.sky,C.scene.environmentIntensity=v.world.environmentIntensity*1.82,C.fill.color.copy(v.sky.color),C.fill.groundColor.copy(v.sky.groundColor),C.fill.intensity=.78*e.weather.fill,C.rim.intensity=1.22*e.weather.fill,le=v.world.children.filter(e=>e.isPointLight),ce.intensity=0,h.visible=n.id<7&&!e.contract&&i.detail!==0&&e.weather.wet,v.world.add(c),l.visible=!e.survey,!e.survey){O.clear(),e.story||f.warm(O.holes.mesh),se.reset(),E.reset(),D.reset(),D.prepare(e),e.recovery&&!y&&(y=ac(l,s)),y?.reset(),e.escort&&!b&&(b=Zs(l,s)),b?.reset(),e.cover&&(x??=wd(l,s)),e.royale&&(S??=gd(l),L??=md(l,s,e.supply.length)),B=0;for(let e of I)e.root.removeFromParent(),e.dispose();I.length=0;for(let t of e.actors.slice(1)){let n=t.team||t.dummy?0:t.role??(t.seat??t.id)%5,r=e.story?Xs(s,t.id,e.story.contact===t.id,e.archive?e.story.code:null):af(s,t.team!==0,t.dummy,t.courier||!!(e.cover&&t.id<=2),e.tidal,n,!1,f.warm);r.muzzle=r.root.getObjectByName(`Muzzle flash`),d.rig.add(r.root),I.push(r)}if(!e.story)for(let t of e.player.kit.map(e=>e.id))ae[t]||(ae[t]=yo(C.scene,s,t,!0));for(let t=0;!e.royale&&t<e.supply.length;t++)ie[t]||(ie[t]=j.clone(),l.add(ie[t])),ie[t].position.set(e.supply[t].x,0,e.supply[t].z);ee.visible=e.mode===1,ee.position.set(e.device.x,0,e.device.z)}}function Te(e,t){if(e===`shot`){let e=t.actor===fe.player;e&&E.shot(t.id),se.shot(t,e,e?null:I[fe.actors.indexOf(t.actor)-1]?.muzzle)}else e===`hit`&&t.victim===fe.player?B=.038:O.event(e,t,se,v.marks,fe.yard)}function Ee(e,t){u.position.set(t.x,t.y,t.z),u.rotation.set(t.pitch,t.yaw,0,`YXZ`),u.fov=t.fov,u.updateProjectionMatrix(),u.updateMatrixWorld(),s.skyTime.value=e.time,v.update(e,e.time),v.passing?.(e.time,e.reducedMotion),g(e.time,e.weather,i.detail,e.yard),f.draw(v.world,e)}function V(e,t,n){let r=e.player,a=e.elapsed,c=r.swapping>.16?r.swapFrom:e.current.id,l=cn[c],m=ge.get(i.variants?.[c]),h=e.story?null:m||(ae[c]||=yo(C.scene,s,c,!0));be(e.current.id);let _=e.reducedMotion?0:r.walking*(1-r.ads),w=Math.sin(r.landing*Math.PI)*r.landing,T=r.hp<=0?Vt((3-r.dead)*2,0,1):0,k=tn(r);u.position.set(k.x,k.y+(.014*Math.sin(r.stride*2)+.0035*Math.sin(r.stride*4-.36))*_-(e.reducedMotion?.026:.076)*w-T*1.16,k.z),u.rotation.set(r.pitch+r.kick+r.swayY+B-T*.15,r.yaw+r.swayX,-r.lean*(e.reducedMotion?.035:.117)+(.0046*Math.cos(r.stride-.21)+.0017*Math.cos(2*r.stride+.42))*_+.049*r.skid-.011*r.lateral*(1-r.ads)+T*.57,`YXZ`),B*=Math.exp(-16*t);let A=i.fov+4*r.rush*(1-r.ads),j=Tt(e);u.fov=360/Math.PI*Math.atan(Math.tan(A*Math.PI/360)/j);let M=e.entry||0;if(n&&i.cinema&&(u.rotation.x+=n.pitch,u.fov*=1-.043*n.settle),M>0){let t=is(e.yard.id,M,{...u.position,pitch:u.rotation.x,yaw:u.rotation.y,roll:u.rotation.z,fov:u.fov});u.position.set(t.x,t.y,t.z),u.rotation.set(t.pitch,t.yaw,t.roll,`YXZ`),u.fov=t.fov}u.updateProjectionMatrix(),u.updateMatrixWorld();let R=i.detail!==0&&l.high?e.contract?ln(r):j:1;I.forEach((t,n)=>{t.update(e.actors[n+1],a,e.yard,u.position,i.detail,R),t.muzzle&&(t.muzzle.visible=!1)}),e.recovery&&y.update(e,I),e.escort&&b.update(e),x?.(e),S?.(e),L?.(e);for(let t=0;t<ie.length;t++)ie[t].visible=!e.royale&&!!e.supply[t]&&!e.supply[t].cool;ee.visible&&te(e,a),N.visible=e.mode===3&&e.stage<2,e.contract&&(N.visible=!1),F.visible=e.defense,e.defense&&(ne.material.color.setHex(e.owner===1?0xff381a:e.owner===2?0xffa344:6087663),re.material.color.copy(ne.material.color),re.scale.setScalar(1.12+.49*Math.sin(a*(e.owner===1?11:4)))),P.visible=e.mode===3&&e.stage===2,e.mode===3&&(N.position.set(e.device.x,0,e.device.z),N.rotation.y=e.stage===0?1.1:-1.1,P.position.set(e.device.x,.074,e.device.z));let oe=a+(e.shotTime||0);s.skyTime.value=oe,v.update(e,oe),v.passing?.(oe,e.reducedMotion),g(oe,e.weather,i.detail,e.yard),O.update(t,e,u),D.frame(e,u);let z=!e.story&&r.hp>0&&M<.23&&!(l.high&&r.ads>.84);if(z){for(let e of ae)e&&(e.root.visible=e===h);for(let e of ge.values())e.root.visible=e===h;e.modelLabel=m?.label,Po(h,s,i.coats?.[c],pe),Eo(h,r,a,e.reducedMotion),m?.animate(r,a,i.coats?.[c],e.reducedMotion),n&&(h.root.position.y-=.28*n.lower,h.root.rotation.x-=.13*n.lower),h.root.position.y-=D.lower(),h.root.position.y-=r.lower*.38+.46*(M/.23)**2;let o=r.lean*(e.reducedMotion?.024:.072);o&&(h.root.position.applyAxisAngle(sf,o),h.root.rotateOnWorldAxis(sf,o)),h.root.updateMatrixWorld(),ue.copy(u.quaternion).invert(),C.scene.environmentRotation.setFromQuaternion(ue),C.rim.position.set(-.7,1.8,-1.5).applyQuaternion(ue),C.fill.position.set(0,1,0).applyQuaternion(ue),C.light.position.copy(v.sun.position).sub(v.sun.target.position).applyQuaternion(ue);let l=v.sun.position,d=!!e.yard.trace(k.x,k.y,k.z,l.x,l.y,l.z);C.light.intensity+=((d?.36:.83)*e.weather.key-C.light.intensity)*(1-Math.exp(-14*t));let f=0,p=null;for(let e of le){let t=e.position.distanceTo(u.position),n=e.intensity/(t*t+1)*Math.max(0,1-t/e.distance);n>f&&(f=n,p=e)}p&&(ce.color.copy(p.color),ce.position.copy(p.position).sub(u.position).applyQuaternion(ue)),ce.intensity+=(Math.min(2.5,f*.76)-ce.intensity)*(1-Math.exp(-10*t)),C.camera.fov=(innerWidth<innerHeight?72:54)-5*r.ads,C.camera.updateProjectionMatrix()}E.render(e,u,t,C.camera,z?h:null),se.frame(t,e,u,C.camera,z?h:null,i.detail!==0),d.draw(u.position,v,e,i.detail!==0),e.night&&p.update(e);let de=f.draw(v.world,e,n?.focus,z?C:null,e.night?p.root:null);z&&!de&&(o.clearDepth(),o.render(C.scene,C.camera))}let De=n(0,1,0);function U({scene:e,camera:t}){let n=s.snow.value,r=s.water.value;try{s.snow.value=s.water.value=0,o.clear(),o.render(e,t)}finally{s.snow.value=n,s.water.value=r}}function Oe(e,n,r,a=1,o=null,c=0,l=0,u=0,d=i.coats,f){if(w.scene.environment===s.sky){let e=t(512,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#79808b`),r.addColorStop(.43,`#424852`),r.addColorStop(.56,`#151c22`),r.addColorStop(1,`#44474a`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#edf9ff`,e.fillRect(322,61,140,53),e.fillRect(65,61,183,20),e.fillRect(284,84,10,75),e.fillStyle=`#ffc591`,e.fillRect(38,112,21,69),e.fillRect(352,161,124,6)});e.mapping=303,w.scene.environment=e,w.scene.environmentIntensity=2.8}if(w.scene.environmentRotation.y=u,w.light.position.set(-2,3,3.5).applyAxisAngle(De,u),!o&&!R[e]){let t=yo(new k,s,e);t.span=dn(t),R[e]=t}let p=o||R[e];oe.children[0]!==p.root&&(oe.clear(),oe.add(p.root)),o?.key&&en[o.key]&&Fo(o,d?.[en[o.key][0]]),o||Po(p,s,d?.[e]),Zt(w.camera,oe,p.span,n,r,a,c,l,f),U(w)}let ke=cf(s);ke.camera.far=20;let Ae=ke.light;Ae.intensity=3.75,Ae.color.setHex(0xffead2),Ae.castShadow=!0,Ae.shadow.mapSize.set(1024,1024),Ae.shadow.bias=-22e-5,Ae.shadow.normalBias=.0016,Ae.shadow.radius=2,Object.assign(Ae.shadow.camera,{left:-1.14,right:1.14,top:1.14,bottom:-1.14,near:1.5,far:8}),Ae.shadow.camera.updateProjectionMatrix(),ke.scene.add(Ae.target),ke.rim.position.set(2.4,2,-2.3),ke.rim.intensity=6.2,ke.fill.intensity=1.28;let je=new Ke(0xff7237,3.25);je.position.set(-2,1,-1.8),ke.scene.add(je);let W=[],Me;function Ne(e){return Me??=e(s),(e,t,n,r)=>Me(o,e,t,n,r)}function Pe(t,n,r,i,a=1,o=0,c){let l=W[t];if(!l){let n=[0,1,0,2][t],r={id:t,hp:150,slot:0,kit:[{id:n}],primary:n,x:0,y:0,z:0,eye:1.62,yaw:0,pitch:-.51,flash:0,relaxed:!0};Qt(r);let i=t===4?Xs(s,1,!1,`ID`):af(s,!1,!1,!1,!1,t,!0,e=>{e&&(e.castShadow=!0),l?.mount.visible&&l.invalidate?.()}),a=e(ke.scene);a.add(i.root),W[t]=l={mount:a,actor:r,rig:i}}l.invalidate=c;for(let e of W)e&&(e.mount.visible=e===l);let u=ke.camera,d=innerWidth/innerHeight;u.aspect=d,u.zoom=a,u.updateProjectionMatrix();let f=d<=1,p=[2.39,5.58,t===3?1.6:1.41][r]*(f?r===1?2.4:2.15:1+Math.max(0,1.6-d)*.47),m=[1.45,.83,t===3?1.69:1.655][r],h=t!==4;l.mount.rotation.y=Math.PI+n-(h&&r!==2?.24:0),l.mount.rotation.x=o*.13,l.mount.position.set(f?0:p*d*(innerWidth<1001?.111:.097),f?p*(r===1?.134:.117):0,0),h&&(l.actor.twist=r===2?.18:.38),Ae.target.position.set(l.mount.position.x,l.mount.position.y+1.01,0),Ae.position.copy(Ae.target.position),Ae.position.x-=2.3,Ae.position.y+=2.85,Ae.position.z+=3.13,l.actor.pitch=(h?-.415:-.515)+.012*Math.sin(i*1.3+t),l.rig.update(l.actor,i),u.position.set(0,m,p),U(ke)}function G(e,t,r){let i=n(e,t,r).project(u);return{x:(.5+i.x/2)*innerWidth,y:(.5-i.y/2)*innerHeight,ahead:i.z>0&&i.z<1,visible:i.z>0&&i.z<1&&Math.abs(i.x)<1&&Math.abs(i.y)<1}}return me(),{resize:me,districtReady:()=>v?.props,loadKit:Ce,releaseKit:ve,match:we,event:Te,frame:V,survey:Ee,portrait:Pe,dutyRoom:Ne,preview:Oe,screen:G,canvas:r,cam:u}}export{pf as makeRenderer,xo as n,Y as r,Fo as t};