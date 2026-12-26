/* Shared by every admin page: API calls and the login session. */
(function () {
  var KEY = 'azbt_admin';
  var memory = '';

  function getToken() {
    try { return localStorage.getItem(KEY) || memory; } catch (e) { return memory; }
  }
  function setToken(token) {
    memory = token || '';
    try { token ? localStorage.setItem(KEY, token) : localStorage.removeItem(KEY); } catch (e) {}
  }

  async function api(fn, args, module) {
    if (!/^https:\/\/script\.google\.com\//.test(window.AZBT_API || '')) {
      throw new Error('Set the web app URL in /common/config.js');
    }
    var res, data;
    try {
      // No custom headers: this keeps the request simple for Apps Script.
      res = await fetch(window.AZBT_API, {
        method: 'POST',
        body: JSON.stringify({ fn: fn, module: module || '', token: getToken(), args: args || [] })
      });
      data = await res.json();
    } catch (e) {
      throw new Error('Could not reach the server. Check your connection and the deployment.');
    }
    if (!data.ok) {
      if (data.code === 'auth') setToken('');
      var err = new Error(data.error || 'Request failed');
      err.code = data.code;
      throw err;
    }
    return data.result;
  }

  window.AZBTAdmin = {
    api: api,
    getToken: getToken,
    setToken: setToken,
    logout: function () { setToken(''); location.href = '/admin/'; },
    /* Module pages call this first. */
    requireLogin: async function () {
      try {
        if (!getToken()) throw new Error('No session');
        return await api('session');
      } catch (e) {
        location.href = '/admin/';
        throw e;
      }
    }
  };
})();
