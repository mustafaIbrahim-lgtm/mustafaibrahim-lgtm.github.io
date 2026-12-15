
(function () {
  var form = document.getElementById('orderForm');
  if (!form) return;
  var pid = form.getAttribute('data-product');
  var order = { id: '', amount: 0 };
  function show(id) {
    ['s1', 's2', 's3', 's4'].forEach(function (s) {
      var el = document.getElementById(s);
      if (el) el.classList.toggle('on', s === id);
    });
  }
  function err(msg) {
    var e = document.getElementById('orderErr');
    e.textContent = msg; e.style.display = 'block';
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var name = (document.getElementById('name').value || '').trim();
    var phone = (document.getElementById('phone').value || '').trim();
    document.getElementById('orderErr').style.display = 'none';
    if (!window.MLK.api.ready()) { err('الحجز مش متاح دلوقتي — كلّمنا على واتساب.'); return; }
    var btn = document.getElementById('orderBtn');
    btn.disabled = true; btn.textContent = 'بنجهّز طلبك…';
    window.MLK.api.get({ action: 'order', product: pid, name: name, phone: phone }).then(function (d) {
      btn.disabled = false; btn.textContent = 'كمّل — هطلعلك مبلغ التحويل';
      if (!d || !d.ok) {
        if (d && d.error === 'price_pending') err('السعر لسه بيتحدد — كلّمنا على واتساب ونقولك السعر.');
        else if (d && d.error === 'missing_fields') err('اكتب الاسم ورقم موبايل صحيح.');
        else err('حصلت مشكلة، جرّب تاني أو كلّمنا على واتساب.');
        return;
      }
      order.id = d.order_id; order.amount = d.amount;
      document.getElementById('orderId').textContent = d.order_id;
      document.getElementById('amount').textContent = window.MLK.fmt(Number(d.amount).toFixed(2)) + ' جنيه';
      document.getElementById('orderRef').textContent = 'رقم طلبك: ' + d.order_id;
      show('s2');
    }).catch(function () {
      btn.disabled = false; btn.textContent = 'كمّل — هطلعلك مبلغ التحويل';
      err('مش عارفين نوصل للسيرفر. جرّب تاني، أو كلّمنا على واتساب.');
    });
  });

  document.getElementById('paidBtn').addEventListener('click', function () { show('s3'); });

  document.getElementById('proofBtn').addEventListener('click', function () {
    var file = document.getElementById('shot').files[0];
    var txn = (document.getElementById('txn').value || '').trim();
    var btn = document.getElementById('proofBtn');
    if (!file && !txn) { alert('ارفع صورة التحويل أو اكتب رقم العملية.'); return; }
    btn.disabled = true; btn.textContent = 'بنبعت…';
    function send(dataUrl) {
      var payload = { action: 'proof', order_id: order.id, txn: txn };
      if (dataUrl) {
        var parts = dataUrl.split(',');
        payload.mime = (parts[0].match(/data:(.*?);/) || [])[1] || 'image/jpeg';
        payload.data = parts[1];
        payload.filename = (file.name || 'proof.jpg');
      }
      window.MLK.api.post(payload).then(function () {
        btn.textContent = 'اتبعت ✓';
        show('s4'); watch();
      }).catch(function () {
        btn.disabled = false; btn.textContent = 'ابعت الإثبات';
        alert('الإرسال ماحصلش. جرّب تاني.');
      });
    }
    if (file) {
      if (file.size > 4 * 1024 * 1024) { alert('الصورة كبيرة — خد سكرين شوت أصغر.'); btn.disabled = false; return; }
      var r = new FileReader();
      r.onload = function () { send(r.result); };
      r.readAsDataURL(file);
    } else send(null);
  });

  var timer = null, tries = 0;
  function watch() {
    if (timer) return;
    timer = setInterval(function () {
      tries++;
      window.MLK.api.get({ action: 'status', order_id: order.id }).then(function (d) {
        if (!d || !d.ok) return;
        if (d.status === 'paid' && d.code) {
          clearInterval(timer); timer = null;
          document.getElementById('statusPill').textContent = 'تم التأكيد ✓';
          document.getElementById('statusPill').className = 'pill ok';
          document.getElementById('statusText').textContent = 'التحويل اتأكد. الكود جاهز تحت.';
          document.getElementById('codeOut').textContent = d.code;
          document.getElementById('codeBox').style.display = 'block';
          document.getElementById('openLink').href = 'molakha-open.html#code=' + encodeURIComponent(d.code);
        }
      }).catch(function () {});
    }, 10000);
  }
})();
