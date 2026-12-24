import {createRemoteJWKSet, jwtVerify} from 'jose';

// Only the fixed production hostname may use this Access application.
// The team, audience and single permitted identity come from Pages settings.
let cached;
export async function allowed(request,env) {
  try {
    const { ADMIN_TEAM:team, ADMIN_AUD:aud, ADMIN_EMAIL:email }=env;
    if (!/^[a-z0-9][a-z0-9-]{0,62}$/.test(team||'') || !aud?.trim() || !email?.includes('@')) return false;
    const token=request.headers.get('Cf-Access-Jwt-Assertion');
    if (!token || token.length>16384) return false;
    const issuer='https://'+team+'.cloudflareaccess.com';
    if (cached?.issuer!==issuer) {
      const keys=createRemoteJWKSet(new URL(issuer+'/cdn-cgi/access/certs'),{
        timeoutDuration:6000,cacheMaxAge:300000
      });
      cached={issuer,keys};
    }
    const {payload}=await jwtVerify(token,cached.keys,{
      issuer,audience:aud,algorithms:['RS256'],requiredClaims:['email','exp','iat','sub']
    });
    return payload.type==='app' && payload.iat<=Date.now()/1000+30 &&
      typeof payload.sub==='string' && !!payload.sub &&
      payload.email.toLowerCase()===email.trim().toLowerCase();
  } catch {
    // Includes missing or expired identity, bad signatures and unavailable signing keys.
    return false;
  }
}
