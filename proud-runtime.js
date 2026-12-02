/* ProudAI runtime: proudApi for this website. Generated at deploy; do not edit. */
(function () {
  var BASE = "https://marbling-earache-cinch.ngrok-free.dev/public/v1", KEY = "proud_live_79f1a55686_XJWlziwJlGMPwP0MJTuOMfpmdiUWc_QEGFCJGmWJ07Q", EP = {};
  function request(method, path, query, body) {
    var qs = Object.keys(query || {}).filter(function (k) { return query[k] !== undefined && query[k] !== null; })
      .map(function (k) { return encodeURIComponent(k) + "=" + encodeURIComponent(String(query[k])); }).join("&");
    var init = { method: method, headers: { "Authorization": "Bearer " + KEY } };
    if (BASE.indexOf("ngrok") !== -1) init.headers["ngrok-skip-browser-warning"] = "1";   // a local test tunnel: skip ngrok's warning page
    if (body !== undefined) { init.headers["Content-Type"] = "application/json"; init.body = JSON.stringify(body); }
    return fetch(BASE + path + (qs ? "?" + qs : ""), init).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
        if (!r.ok) throw new Error((j && j.error && j.error.message) || "The request failed (" + r.status + ").");
        return j;
      });
    }, function () { throw new Error("Couldn't reach the server. Check your connection and try again."); });
  }
  function endpoint(key) {
    var e = EP[key];
    if (!e) throw new Error("Unknown API endpoint: " + key);
    function at(id) { return "/" + e.resource + (id !== undefined && id !== null ? "/" + encodeURIComponent(id) : ""); }
    function check(m) { if (e.method !== m && !(e.method === "PUT" && m === "PATCH") && !(e.method === "PATCH" && m === "PUT")) throw new Error(key + " is a " + e.method + " endpoint."); }
    function opts(q, o) {
      o = o || {};
      if (o.orderBy !== undefined) q.order_by = o.orderBy;
      if (o.ascending !== undefined) q.ascending = o.ascending;
      if (o.limit !== undefined) q.limit = o.limit;
      if (o.offset !== undefined) q.offset = o.offset;
      return q;
    }
    return {
      get: function (params, o) {
        check("GET"); params = params || {};
        if (e.hasId) return request("GET", at(params.id));
        var q = {}; Object.keys(params).forEach(function (k) { q[k] = params[k]; });
        return request("GET", at(), opts(q, o));
      },
      post: function (body) { check("POST"); return request("POST", at(), null, body || {}); },
      put: function (id, body) { check("PUT"); return request(e.method, at(id), null, body || {}); },
      patch: function (id, body) { check("PATCH"); return request(e.method, at(id), null, body || {}); },
      delete: function (id) { check("DELETE"); return request("DELETE", at(id)); },
      call: function (input, o) {
        input = input || {};
        if (e.method === "GET") return this.get(e.hasId ? { id: input.id } : input.params, o);
        if (e.method === "POST") return this.post(input.body);
        if (e.method === "DELETE") return this.delete(input.id);
        return request(e.method, at(input.id), null, input.body || {});
      }
    };
  }
  Object.defineProperty(window, "proudApi", { value: Object.freeze({ endpoint: endpoint }), writable: false, configurable: false });
  // Visitors may only ADD records, to the tables this page declared. Reading, changing and deleting are not possible here.
  function addOnly() { throw new Error("This website can only add records."); }
  function database(db) {
    return { from: function (table) {
      return {
        insert: function (data) { return request("POST", "/_site/" + encodeURIComponent(db) + "/" + encodeURIComponent(table), null, data || {}); },
        select: addOnly, get: addOnly, update: addOnly, delete: addOnly
      };
    } };
  }
  Object.defineProperty(window, "proudDb", { value: Object.freeze({ database: database, from: addOnly }), writable: false, configurable: false });
})();
