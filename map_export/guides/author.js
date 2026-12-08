(() => {
  function getToken() {
    if (!/^https?:$/.test(location.protocol) || location.hostname !== '127.0.0.1') return Promise.resolve(null);
    return fetch('/api/author', {cache:'no-store'}).then(response => response.ok ? response.json() : {})
      .then(result => result.token).catch(() => null);
  }
  let renewedToken;
  async function post(path, token, data, type) {
    const send = credential => fetch('/api/' + path, {method:'POST', headers:{'Content-Type':type,'X-Guide-Token':credential}, body:data});
    const credential = renewedToken || token;
    let response = await send(credential);
    if (response.status === 403) {
      const current = await getToken();
      if (current && current !== credential) {
        renewedToken = current;
        response = await send(current);
      }
    }
    const result = await response.json();
    if (!response.ok) throw Error(Locale.t(result.error) || Locale.t('发布服务暂不可用'));
    return result;
  }
  const token = getToken();
  window.GuideAuthor = {token, post};
  token.then(available => {
    const addPoint = document.getElementById('addPoint');
    if (!available || !addPoint) return;
    const download = document.createElement('a');
    download.href = '/api/export';
    download.download = 'monomoon-site.zip';
    download.textContent = Locale.t('导出只读发行版（ZIP）');
    addPoint.after(download);
  });
})();
