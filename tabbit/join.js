// Shows the invite code from the link's fragment (#tabbit1:<id>). The fragment is never sent to the server.
// Only a well-formed code is shown, and only as plain text (textContent), never as HTML.
(function () {
  var match = /^#(tabbit1:[A-Za-z0-9_-]{10,128})$/.exec(window.location.hash);
  if (!match) return;
  var code = match[1];
  document.getElementById('code').textContent = code;
  var button = document.getElementById('copy');
  if (navigator.clipboard) {
    button.hidden = false;
    button.addEventListener('click', function () {
      navigator.clipboard.writeText(code).then(function () { button.textContent = 'Copied'; });
    });
  }
})();
