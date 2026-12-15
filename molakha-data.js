// ====== الإعدادات: غيّر من هنا وبس ======
// الأسعار بتتقرأ من شيت المتابعة (تبويب الإعدادات). القيم دي احتياطية لو الشيت مش متاح.
// 0 = السعر لسه بيتحدد.
var PRICES = {prep1:0, prep2:0, guide1:0, guide2:0};
var WALLET = '01027929975';
var WHATSAPP = '201065732515';
// لينك الـApps Script Web App (بيتحط بعد النشر)
var API_URL = 'https://script.google.com/macros/s/AKfycby9RyjHZwceq3htLM4x9jmC8wqjbG6gWw5c1WS4xdjO6Oy3Ed36GnnywuSojtZuhAcxag/exec';

var PRODUCTS = {"prep1": {"name": "مذكرة أولى إعدادي", "grade": "الصف الأول الإعدادي", "file": "mlk-prep1.bin", "download": "مذكرة-تكنولوجيا-المعلومات-الصف-الأول-الإعدادي-ترم-1.pdf", "codes": [{"code": "M1-XE48-Y4V2", "salt": "63OmPZG3u+iUXUg0a85cww==", "iv": "29+hvywLVcVS400O", "w": "EXezZSi80Zk3e210ONTZ+6uYLmGqXZqepbiijozshao0DSmEWuIHpWzhr1SNT7UI"}, {"code": "M1-6WLZ-E66C", "salt": "SpUbtihEsK3ipByNfoassg==", "iv": "drbWZc+/UPy3FYMu", "w": "osi0NJr2+3nIld8+MY5yJSZHSfbDnSxVEtNBEGQC0Ufs1IsxshRE/jHB+taXagy7"}, {"code": "M1-BND8-CSDF", "salt": "CP2H98zKo6hTalpH5qyCLw==", "iv": "6JNOLBxlrleeYOsS", "w": "aj+9f9+5JJFbJC8qPqwcvczfMqueq5IIqDgIBOcJoDw6hFHkxErXKEa2/Zh7SdcB"}, {"code": "M1-GMX6-2HWW", "salt": "zmBwl6NJ/WezKsJpnr7Vzg==", "iv": "PqfmiSDhlfgjsCRl", "w": "FYcb7Pl+H2yFSHUcB5KjOyS9uK/716nTKN3Ht8KOyxGY9pB0r35ExUU/EKnrHykN"}, {"code": "M1-ZS6P-BLGE", "salt": "88wXmuiO46WtAb4ip3uXLg==", "iv": "FQTmwRBTnClmu1g9", "w": "bP/zT2nA/3fdyp9Ik1UNhg38bDzCXVr9gugafQMcpGu488JlU47nv49bqPklIg+U"}, {"code": "M1-YGKN-2MX9", "salt": "GMomOkCv1h7Da4PjzriLHA==", "iv": "RcQ+xKiDu7U9l+bO", "w": "vWhDPoeY9V03uMsg+KejakE7dQHD3l8AFCVcKMLNmVKPaRYRQlv5+s7SorQdTwAk"}, {"code": "M1-27JJ-2LR7", "salt": "it5zd/GDnL+MdP047xLkIg==", "iv": "XRGRb+AH1RV5BWob", "w": "D6dtTctqV4dj+sw9abviWoq1bamTVB5HtJA8B0eRCGIxxhhjvc/Rjt2AzXXrzilR"}, {"code": "M1-PPFL-DEUF", "salt": "TCtlvBBjj17hafvYadLBgA==", "iv": "OBvhDqcR/XekefLD", "w": "lb74PzLv+nTiv2f9oh+6tk9ZqXv/VcRM8sV1RJaYskQMcDUSSqEOqO13VbrOfjTI"}, {"code": "M1-EAJU-FCWQ", "salt": "xoRpbBUzQPhF4noKVnXqIg==", "iv": "GwZJKerdrvy3BIDh", "w": "Qox4hta1xUC25Ogq6SPPs/FlcCbIiq9FcWNNVy4/zghAHT1vT52b+f3l9kpltpp5"}, {"code": "M1-6ND4-7K35", "salt": "ZpZfNpsTTBc/N19xG99YMA==", "iv": "HUe4fUPxcoTESGW4", "w": "sEAg7uge2ljRMAVLO/voMBk+0iYJALZ5lJojgm1Cm+UjtGAREoeq9iFK0dVD9oFf"}]}, "prep2": {"name": "مذكرة تانية إعدادي", "grade": "الصف الثاني الإعدادي", "file": "mlk-prep2.bin", "download": "مذكرة-تكنولوجيا-المعلومات-الصف-الثاني-الإعدادي-ترم-1.pdf", "codes": [{"code": "M2-GXDY-P22T", "salt": "GRqtdkZL+0hBmYWWtwnQ+A==", "iv": "Y91njK4q5i7QKQ3V", "w": "gzN4lR7GL8HHSYBI2A2+WxBS6Zt0kXzjb5QXAlZ9Hy32TYjKfhm51Tk4eHgwN0eC"}, {"code": "M2-6CVX-CTKL", "salt": "V8bzU9vFTxO4QWwIt51Jgg==", "iv": "/Um502d8yBFtXDDa", "w": "REzindO4GT6S53Xh0cRnZ7Ou5tht7vSUD/P29wijJc3qHgHfDrDxZyjeppADdQOW"}, {"code": "M2-DN3Z-U44L", "salt": "jwis9oX7MAzNlL4pchVIIg==", "iv": "PpCgjOAZY+eo5feK", "w": "LqtRaSbVIQveC9Mj1VucXl83gWoAaiU9DF1IS6fjNSh2uviG3AAgXN0iRxLBWxqi"}, {"code": "M2-U7HZ-FELP", "salt": "e+AMvlEu4vMbEk3NBDEXgg==", "iv": "49iIbjUBaujMw9Yo", "w": "6uZDWu+k7O/dnrrzC3puFjRDG/mfZlfPtwVlWbfaL0/TzFC6Q2Vz9BWpNsyXlGtH"}, {"code": "M2-8NYP-3RJP", "salt": "bM/e6XKHYPCKxqiliw/DyQ==", "iv": "D4AT4E+lRgxnR+2i", "w": "QKieUHwde7GoDBErzGm6mGn7KoMDocmUXF5pP2feOL4ZOfg3uDXSxAFw9FYHNOJG"}, {"code": "M2-F72J-KTYQ", "salt": "vXa+TO18RWgzXv3wGO3p4Q==", "iv": "qZ696iBvRxPKIIoq", "w": "bbSqAJhUBih5Uc4WgKpjqGjuyq/zhjdj0IMPYuqQOaNbRKFOTskUgQ/J5kIxBxcW"}, {"code": "M2-6PGQ-KJNP", "salt": "J43vibBUitGxjoHsSbPB6w==", "iv": "ij/zc+k1ZDjYh7n0", "w": "zChabcb47GrZfzqsAMMWNbhykeJ2HNNT56DfXim3ssmsaPmknIa2XXFj2iVxGa24"}, {"code": "M2-HHT3-TWVL", "salt": "q1XWWm8qpjNlRG/qx3z8iQ==", "iv": "9mR7/f+t6q7garYb", "w": "Sqp/QmolgL/nJa2i36m1c8B181IHrM9Y52dWBv5ExuJOgQwJRVMAl97tn/Mqn+rb"}, {"code": "M2-VVP6-VW5A", "salt": "ZLYS5/01Bue0CZ2kqWAlHw==", "iv": "FY4wRcfSeJdJocxw", "w": "UZaa2fogkKUzWBVCl9L4snpR2AdxtuV86XmHeCAcBDoGF0c2Hf6eaXunnM4IIcXo"}, {"code": "M2-9H4C-YGKN", "salt": "rBGF/axBdb9WB3XUMmBfxQ==", "iv": "aIjhsSJiSeKBZeID", "w": "d5fC5ALIgU9Q6x+2SLtHtVrd/rz9qSr3vwFwdnZbru99lLvxSPFRqbAzsA6FYybl"}]}, "guide1": {"name": "دليل المدرس — أولى إعدادي", "grade": "الصف الأول الإعدادي", "file": "mlk-guide1.bin", "download": "دليل-المدرس-تكنولوجيا-المعلومات-الصف-الأول-الإعدادي-ترم-1.pdf", "codes": [{"code": "G1-E2LD-BC7C", "salt": "Myio47SZdZyIfcuY+9Y6UA==", "iv": "beElQHBlNiqjfzFA", "w": "W45XU+3+DKnjb5oD8MoJ8KBprDsNX+iA7MALM0iFS9wqBoqyFv0GWedLTMAhEQU0"}, {"code": "G1-M9VJ-FD7U", "salt": "z9C7StYn7Gz2xyQksED+jA==", "iv": "GMASjggUUuHl8rDB", "w": "uS1194VijTdPdF5S31N4oRYHpBQ1qpzQAqZafkPaqC3R/z0WaARYue8yoMRRFbf5"}, {"code": "G1-NKHG-ZD53", "salt": "ojqiERoyKPPDY+6T7+zwYA==", "iv": "UiVUvxr9EWVt+QJe", "w": "RPZI0a47LuBW+nNZVLVgkWEGZskhjcaOmKXFo6N1uH8Ym94a6Q6/oWL8tGmDh8Nn"}, {"code": "G1-JRVC-HCP7", "salt": "oZEf2tF9eZ7EvTRwN+y7Rw==", "iv": "daRSAT4Xt0LZoHGb", "w": "Zxs4XJ4No3KTg3ZEM2hn+4eAgeZYxF3idSjDnp6Fgx22n64dWrXFEpa5K77bUEtQ"}, {"code": "G1-J6GA-BXUA", "salt": "CYWUoT8lfXyVLB4Pi7HXrQ==", "iv": "oDYRU4OqqGoY1S7e", "w": "8TtDqvTao0KlGlNaW9t6lM+5utl/Fwxnv7LhRcF2uWt6w8UXpqF92CEr7wE+Z+x1"}, {"code": "G1-C5Q7-K2DE", "salt": "7hnotC45Edg+G9LLXg7HrA==", "iv": "i3iE69aOu/X2g5lN", "w": "JKXNRHsdvoI8DPbTolnQMxg8EFgm0pGp9eOLju/V6wx/UJUd4F8iu9n17SLuy6ns"}, {"code": "G1-C8YS-3MPT", "salt": "JgUl+rUiAV6x6V+wHiIUag==", "iv": "hsoeyjg9qAShMUom", "w": "NO4nDMPtU8//iBwzNje6dXhe26j86Dc0krtoC2NJqZXpxlvbtNIjDGRGsyKo+1IL"}, {"code": "G1-72NG-LX4W", "salt": "3YNL9hYn3/clOyQ7jNEnXQ==", "iv": "Op10h/pJIGz5/95T", "w": "ZuANMu3BMVlOl0rD2Z8Ab7rFP+ThbbMiqT6yU7j/Q1yyDpohSMVSCcjybNlBBCy9"}]}, "guide2": {"name": "دليل المدرس — تانية إعدادي", "grade": "الصف الثاني الإعدادي", "file": "mlk-guide2.bin", "download": "دليل-المدرس-تكنولوجيا-المعلومات-الصف-الثاني-الإعدادي-ترم-1.pdf", "codes": [{"code": "G2-BGPA-KNPS", "salt": "AjDhVMyp216vT0UC4S8VXA==", "iv": "N3NWJgGwXMzhEtIA", "w": "unYpiq9OxOUNJbC/E92jwSM+S4UUOch+lcyzPSTr+hYzqky1C4ewvnuC4/zLAlDz"}, {"code": "G2-WKBU-XE4M", "salt": "3vMbZe5oXodbztXh0sC00g==", "iv": "odnT4UhtkWglJkW9", "w": "s/p6ifieu3L9705T/VpH5LM8+BQXENgG6MsfXYShb8kTbKxB8pUPVhzjSAseUc0I"}, {"code": "G2-M39C-HJAW", "salt": "3YZsLZjZh116koPNoriL4w==", "iv": "uGQ7cfAUWLA5EQwG", "w": "pkIrZ4pJYPtT1g3Uey2dheSlEpfkLXjIeSAkNK8ED8A+k7hJZp7JlJIIusW22Bym"}, {"code": "G2-SPCY-BYLW", "salt": "TDq3QYIP5Dr/+4Y9PGPoKA==", "iv": "bG4qJQnt/vsW+YAF", "w": "hI6HCBgIdXN63HPPFVsoSotGw/8S5S/Ha9A2SRju5MASVRcLGL83FAbDXZWpl0+U"}, {"code": "G2-46X5-6UPJ", "salt": "xjH7QO1SVaZeHsseCZTRhA==", "iv": "WnuKbKTEJ8y6bvK5", "w": "r8UJ5V9mqErbGTCVXrCUrDD14bcTm3EfQy0bivOZTAutIwLt88cuSOLvOnjrbIEm"}, {"code": "G2-A5QA-89AU", "salt": "gV8/Q8OL+AIKXz15iVjNXg==", "iv": "uLW2Z5wyt5ex0zmc", "w": "Lh6TOjH+ZXv5UKXE2hilUBHcG8NDcLnL7F0aQ2V4XnY4U5sKIAojXYxAmfj+APCP"}, {"code": "G2-4EQQ-9YD8", "salt": "ZM0fZsEHZsCHPT1UTelOGQ==", "iv": "DZ6/rCovZ7vAoJZe", "w": "Q5UPuQSDcplDkEQfmE7QOERiuv+6XfrLnmaEz25Wrt03sKAaclMgokDS6eXBWfsX"}, {"code": "G2-B2KW-AMUA", "salt": "NjscBU4pG1rBtNgexU0Zvg==", "iv": "nqcP79tAvW4ySC/g", "w": "RbH8HJhzUFvAreZVGNnfip6ABo3CcV6XRixBlKP2zO3UR+E3mZkbdVjxn/LSII4+"}]}};

(function () {
  function fmt(n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
  var cbSeq = 0, cbMap = {};
  window.__mlkCb = function (id, data) {
    var f = cbMap[id]; if (f) { delete cbMap[id]; f(data); }
  };
  function jsonp(params, timeoutMs) {
    return new Promise(function (resolve, reject) {
      if (!API_URL) { reject(new Error('no_api')); return; }
      var id = 'mlk' + (++cbSeq) + Date.now();
      var qs = Object.keys(params).map(function (k) {
        return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]);
      }).join('&');
      var s = document.createElement('script');
      var done = false;
      cbMap[id] = function (data) { done = true; cleanup(); resolve(data); };
      function cleanup() { try { delete window[id]; } catch (e) {} if (s.parentNode) s.parentNode.removeChild(s); }
      window[id] = window.__mlkCb.bind(null, id);
      s.src = API_URL + '?' + qs + '&callback=' + id;
      s.onerror = function () { if (!done) { cleanup(); reject(new Error('net')); } };
      setTimeout(function () { if (!done) { cleanup(); reject(new Error('timeout')); } }, timeoutMs || 20000);
      document.body.appendChild(s);
    });
  }
  function postNoCors(payload) {
    if (!API_URL) return Promise.reject(new Error('no_api'));
    return fetch(API_URL, {
      method: 'POST', mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
  }

  window.MLK = {
    wallet: WALLET,
    whatsapp: WHATSAPP,
    products: PRODUCTS,
    prices: Object.assign({}, PRICES),
    price: function (pid) { return Number(window.MLK.prices[pid] || 0); },
    priceLabel: function (pid) {
      var v = window.MLK.price(pid);
      return v > 0 ? fmt(v) + " جنيه" : "السعر لسه بيتحدد";
    },
    fmt: fmt,
    api: { get: jsonp, post: postNoCors, ready: function () { return !!API_URL; } },
    byCode: function (raw) {
      var n = (raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
      if (!n) return null;
      for (var pid in PRODUCTS) {
        var arr = PRODUCTS[pid].codes;
        for (var i = 0; i < arr.length; i++) {
          if (arr[i].code.replace(/[^A-Z0-9]/g, "") === n) return { pid: pid, entry: arr[i] };
        }
      }
      return null;
    },
    loadConfig: function () {
      return jsonp({ action: 'config' }, 12000).then(function (d) {
        if (d && d.ok && d.prices) {
          for (var k in d.prices) if (d.prices[k] !== undefined) window.MLK.prices[k] = Number(d.prices[k]) || 0;
        }
        return d;
      }).catch(function () { return null; });
    },
    paintPrices: function () {
      document.querySelectorAll('[data-price]').forEach(function (el) {
        el.textContent = window.MLK.priceLabel(el.getAttribute('data-price'));
      });
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    window.MLK.paintPrices();
    if (API_URL) {
      window.MLK.loadConfig().then(function () { window.MLK.paintPrices(); });
    }
  });
})();
