(function () {
  "use strict";
  if (window.__nibrasPagesApi) return;
  window.__nibrasPagesApi = true;
  var API = "https://api.nibrascode.com";

  function map(value) {
    if (typeof value !== "string" && !(typeof URL !== "undefined" && value instanceof URL))
      return null;
    try {
      var u = new URL(String(value), document.baseURI || location.href);
      if (
        u.origin !== location.origin &&
        u.origin !== "https://nibrascode.com" &&
        u.origin !== "https://www.nibrascode.com"
      )
        return null;
      if (
        u.pathname === "/api" ||
        u.pathname.indexOf("/api/") === 0 ||
        u.pathname.indexOf("/_serverFn/") === 0
      )
        return API + u.pathname + u.search + u.hash;
    } catch (e) {}
    return null;
  }

  var originalFetch = window.fetch;
  window.fetch = function (input, init) {
    var isRequest = typeof Request !== "undefined" && input instanceof Request;
    var mapped = map(isRequest ? input.url : input);
    if (!mapped) return originalFetch.apply(this, arguments);
    var options = Object.assign({}, init || {});
    var credentials = options.credentials || (isRequest ? input.credentials : undefined);
    if (credentials !== "omit") options.credentials = "include";
    options.mode = "cors";
    if (isRequest) return originalFetch.call(this, new Request(mapped, input), options);
    return originalFetch.call(this, mapped, options);
  };

  if (navigator.sendBeacon) {
    var beacon = navigator.sendBeacon;
    navigator.sendBeacon = function (url, data) {
      var mapped = map(url);
      if (!mapped) return beacon.apply(this, arguments);
      originalFetch
        .call(window, mapped, {
          method: "POST",
          body: data,
          keepalive: true,
          credentials: "include",
          mode: "cors",
        })
        .catch(function () {});
      return true;
    };
  }

  var xhrOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url) {
    var mapped = map(url);
    if (!mapped) return xhrOpen.apply(this, arguments);
    var args = Array.prototype.slice.call(arguments);
    args[1] = mapped;
    var result = xhrOpen.apply(this, args);
    this.withCredentials = true;
    return result;
  };

  if (window.EventSource) {
    var OriginalEventSource = window.EventSource;
    var MappedEventSource = function (url, options) {
      var mapped = map(url);
      if (!mapped) return new OriginalEventSource(url, options);
      return new OriginalEventSource(
        mapped,
        Object.assign({}, options || {}, { withCredentials: true }),
      );
    };
    MappedEventSource.prototype = OriginalEventSource.prototype;
    MappedEventSource.CONNECTING = 0;
    MappedEventSource.OPEN = 1;
    MappedEventSource.CLOSED = 2;
    window.EventSource = MappedEventSource;
  }

  function patch(proto, property) {
    if (!proto) return;
    var desc = Object.getOwnPropertyDescriptor(proto, property);
    if (!desc || !desc.set) return;
    Object.defineProperty(proto, property, {
      configurable: desc.configurable,
      enumerable: desc.enumerable,
      get: desc.get,
      set: function (value) {
        desc.set.call(this, map(value) || value);
      },
    });
  }
  patch(window.HTMLImageElement && HTMLImageElement.prototype, "src");
  patch(window.HTMLMediaElement && HTMLMediaElement.prototype, "src");
  patch(window.HTMLAnchorElement && HTMLAnchorElement.prototype, "href");
  patch(window.HTMLFormElement && HTMLFormElement.prototype, "action");
  patch(window.HTMLIFrameElement && HTMLIFrameElement.prototype, "src");

  var setAttribute = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    var n = String(name).toLowerCase();
    if (n === "src" || n === "href" || n === "action") {
      var mapped = map(value);
      if (mapped) return setAttribute.call(this, name, mapped);
    }
    return setAttribute.apply(this, arguments);
  };

  function rewrite(el) {
    if (!el || el.nodeType !== 1) return;
    ["src", "href", "action"].forEach(function (attr) {
      var value = el.getAttribute(attr);
      var mapped = map(value);
      if (mapped) setAttribute.call(el, attr, mapped);
    });
  }
  function scan(node) {
    if (!node || node.nodeType !== 1) return;
    rewrite(node);
    node.querySelectorAll('[src*="/api/"],[href*="/api/"],[action*="/api/"]').forEach(rewrite);
  }
  new MutationObserver(function (records) {
    records.forEach(function (r) {
      if (r.type === "attributes") rewrite(r.target);
      else r.addedNodes.forEach(scan);
    });
  }).observe(document, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["src", "href", "action"],
  });
  document.addEventListener("DOMContentLoaded", function () {
    scan(document.documentElement);
  });

  // The download attribute is ignored for cross-origin links.
  document.addEventListener(
    "click",
    function (event) {
      var a = event.target && event.target.closest ? event.target.closest("a[download]") : null;
      if (!a) return;
      var href = a.getAttribute("href") || "";
      var mapped = map(href) || (href.indexOf(API + "/api/") === 0 ? href : null);
      if (!mapped) return;
      event.preventDefault();
      var filename = a.getAttribute("download") || "";
      originalFetch
        .call(window, mapped, { credentials: "include" })
        .then(function (r) {
          if (!r.ok) throw new Error("Download failed");
          return r.blob();
        })
        .then(function (blob) {
          var url = URL.createObjectURL(blob);
          var link = document.createElement("a");
          link.href = url;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          link.remove();
          setTimeout(function () {
            URL.revokeObjectURL(url);
          }, 1000);
        })
        .catch(function () {
          window.open(mapped, "_blank", "noopener");
        });
    },
    true,
  );
})();
