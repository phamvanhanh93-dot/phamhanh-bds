// Google Analytics 4: chỉ bật khi SITE.GA_ID có giá trị. track() luôn tồn tại để trang gọi an toàn.
(function(){
  var id = (window.SITE && window.SITE.GA_ID) || "";
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ window.dataLayer.push(arguments); };
  window.track = function(name, params){ try { if (id) window.gtag("event", name, params || {}); } catch (e) {} };
  if (!id) return;
  var s = document.createElement("script");
  s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(s);
  window.gtag("js", new Date());
  window.gtag("config", id);
})();
