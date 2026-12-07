/* Serve the same demonstration records as the local review build. */
(() => {
  const base = new URL('./', document.currentScript.src);
  const fetchAsset = window.fetch.bind(window);
  const samples = fetchAsset(new URL('sample-data.json', base)).then(response => response.json());
  window.fetch = async (input, options = {}) => {
    const url = new URL(input instanceof Request ? input.url : input, location.href);
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) {
      return fetchAsset(input, options);
    }
    const path = decodeURIComponent(url.pathname.slice(base.pathname.length));
    const method = (options.method || (input instanceof Request ? input.method : 'GET')).toUpperCase();
    if (method !== 'GET' && path !== 'logout') {
      return Response.json({error: 'This preview uses sample data. Changes and AI tasks require the live workspace.'}, {status: 403});
    }
    return Response.json((await samples)[path] ?? {});
  };
})();
