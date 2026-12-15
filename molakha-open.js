
(function () {
  var input = document.getElementById("code");
  var err = document.getElementById("err");
  var gate = document.getElementById("gate");
  var done = document.getElementById("done");
  var dl = document.getElementById("dl");
  var prog = document.getElementById("progress");
  var KEY = "mlk_unlocked";
  function b64(s) { var bin = atob(s), o = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) o[i] = bin.charCodeAt(i); return o; }
  function norm(s) { return (s || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); }
  async function derive(code, salt) {
    var base = await crypto.subtle.importKey("raw", new TextEncoder().encode(norm(code)), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt, iterations: 250000, hash: "SHA-256" },
      base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  }
  async function unlock(raw) {
    var hit = window.MLK.byCode(raw);
    if (!hit) throw new Error("bad-code");
    var p = window.MLK.products[hit.pid];
    prog.textContent = "بنجهّز الملف…";
    var kek = await derive(hit.entry.code, b64(hit.entry.salt));
    var w = b64(hit.entry.w);
    var wdata = w.slice(0, w.length - 16), wtag = w.slice(w.length - 16);
    var wrappedKey = new Uint8Array(wdata.length + wtag.length);
    wrappedKey.set(wdata, 0); wrappedKey.set(wtag, wdata.length);
    var fileKey = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(hit.entry.iv), tagLength: 128 }, kek, wrappedKey);
    var res = await fetch(p.file, { cache: "no-store" });
    if (!res.ok) throw new Error("file");
    var buf = new Uint8Array(await res.arrayBuffer());
    var iv = buf.slice(0, 12), data = buf.slice(12, buf.length - 16), tag = buf.slice(buf.length - 16);
    var ct = new Uint8Array(data.length + tag.length);
    ct.set(data, 0); ct.set(tag, data.length);
    var k = await crypto.subtle.importKey("raw", fileKey, "AES-GCM", false, ["decrypt"]);
    var plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: iv, tagLength: 128 }, k, ct);
    return { pid: hit.pid, name: p.name, url: URL.createObjectURL(new Blob([plain], { type: "application/pdf" })),
             filename: p.download, code: hit.entry.code };
  }
  function show(r) {
    gate.style.display = "none"; done.style.display = "block";
    document.getElementById("doneTitle").textContent = r.name;
    dl.href = r.url; dl.setAttribute("download", r.filename);
    prog.textContent = "";
  }
  document.getElementById("go").addEventListener("click", async function () {
    err.style.display = "none";
    try {
      var r = await unlock(input.value);
      try { localStorage.setItem(KEY, r.code); } catch (e) {}
      show(r);
    } catch (e) { err.style.display = "block"; prog.textContent = ""; }
  });
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") document.getElementById("go").click(); });
  try {
    var m = (location.hash || "").match(/^#code=([A-Za-z0-9-]+)/);
    if (m) { input.value = decodeURIComponent(m[1]); document.getElementById("go").click(); return; }
  } catch (e) {}
  try { var saved = localStorage.getItem(KEY); if (saved) { input.value = saved; document.getElementById("go").click(); } } catch (e) {}
})();
