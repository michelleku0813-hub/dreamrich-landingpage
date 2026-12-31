// 需求表寄到 Gmail。貼到 script.google.com，部署成「網頁應用程式」（執行身分：我；存取權：所有人）。
// 信會寄到部署這支程式的 Google 帳號，所以這裡不用寫信箱。

function doPost(e) {
  let result = true, message = '';
  try {
    sendLead(JSON.parse(e.postData.contents));
  } catch (err) {
    console.error(err);
    result = false;
    message = String(err.message || err);
  }
  return ContentService.createTextOutput(JSON.stringify({ result, message }))
    .setMimeType(ContentService.MimeType.JSON);
}

function sendLead(d) {
  const f = (key, max) => String(d[key] || '').trim().slice(0, max);
  const line = (key, max) => f(key, max).replace(/\s+/g, ' '); // 單行欄位，不讓換行混進主旨
  const name = line('name', 50), unit = line('unit', 100), email = line('email', 200);
  const service = line('service', 20), content = f('content', 5000);
  if (!name || !unit || !content || !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email)) throw new Error('資料不完整');

  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    replyTo: email, // 直接按「回覆」就會寄給客戶
    name: '顧問服務頁需求表',
    subject: `【需求表】${service || '未選服務'}｜${unit}｜${name}`,
    body: [
      `想了解：${service || '未選'}`,
      `指定顧問：${line('consultant', 50) || '不指定'}`,
      `姓名：${name}`,
      `公司：${unit}`,
      `Email：${email}`,
      `電話：${line('phone', 30) || '未填'}`,
      '',
      '想解決的問題：',
      content
    ].join('\n')
  });
}

// 部署前先執行這個：會要求授權，並寄一封測試信給自己
function testMail() {
  sendLead({
    service: '企業內訓', name: '測試', unit: '測試公司', email: 'test@example.com',
    phone: '0912345678', content: '這是測試信，收到代表設定成功。'
  });
}
