(function () {
  function getBasePrefix() {
    var path = window.location.pathname || "";
    return path.indexOf("/pages/") !== -1 ? "../" : "";
  }

  function injectFooter() {
    var container = document.getElementById("global-footer");
    if (!container) return;
    var prefix = getBasePrefix();
    var request = new XMLHttpRequest();
    request.open("GET", prefix + "components/footer.html", true);
    request.onreadystatechange = function () {
      if (
        request.readyState === 4 &&
        request.status >= 200 &&
        request.status < 300
      ) {
        container.innerHTML = request.responseText;
      }
    };
    request.send();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectFooter);
  } else {
    injectFooter();
  }
})();
