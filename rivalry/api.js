// The backend, through the login of the study app around this page (cloud.js). Without an address in prime.js, or in the sample: made-up rivals (sample.js).
const Api = (() => {
  const P = parent.PRIME || {}, C = parent.Cloud;
  if (parent.SAMPLE || !P.url) return RivalrySample(parent.HOST, !!parent.SAMPLE);
  async function read(q) {
    const r = await fetch(P.url + '/rest/v1/' + q, { headers: { apikey: P.key, Authorization: 'Bearer ' + await C.token() } }), j = await r.json().catch(() => null);
    if (!r.ok) throw Object.assign(new Error((j && j.message) || 'HTTP ' + r.status), { status: r.status });
    return j;
  }
  return { me: C.me, url: P.url, key: P.key, token: C.token, rpc: C.rpc, read, login: () => parent.Login.check() };
})();
