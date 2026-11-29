// Microphone and browser recognition require a secure origin on the public site.
(() => {
  if (location.protocol === 'http:' && ['sophistudio.com', 'www.sophistudio.com'].includes(location.hostname)) {
    const secure = new URL(location.href);
    secure.protocol = 'https:';
    location.replace(secure.href);
  }
})();
