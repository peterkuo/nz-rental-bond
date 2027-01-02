'use strict';

const messages = {
  en: {
    title: 'NZ Rental Bond & Pet Bond Cap (2026)',
    skipToMain: 'Skip to calculator',
    appName: 'NZ Rental Bond & Pet Bond 2026',
    appSub: '4-Wk Bond · 2-Wk Pet Bond (Assist Dog $0) · 2-Wk Advance · 23 Working Days',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone single-file HTML',
    about: 'About',
    close: 'Close',
    lawBadge: 'NZ Residential Tenancies Act 2026 (4-Wk General Bond · 2-Wk Pet Bond · Disability Assist Dog $0 Exempt · 23 Working Days Lodgement)',
    msMaxBond: 'Max Bond',
    msExcess: 'Bond Excess',
    msUpfront: 'Max Upfront',
    inputsHeading: 'Tenancy Rent, Pet & Bond Quote (2026)',
    resetBtn: 'Reset',
    presetStd600: '$600 Standard',
    presetPet600: '$600 + Pet',
    presetAssist600: 'Assist Dog ($0)',
    presetOvercap750: '$750 Over Cap',
    lblWeeklyRent: 'Weekly Rent (NZD)',
    hintWeeklyRent: 'Contractual weekly rent (NZ$1.00–50,000.00, ungrouped). Sets 4-wk bond & 2-wk advance caps.',
    lblProposedBond: 'Proposed Bond Asked (NZD)',
    hintProposedBond: 'Total bond requested by landlord (general + pet) to audit against statutory cap.',
    lblHasPet: 'Consented Pet (s 18A RTA)',
    petNo: 'No pet',
    petYes: 'Consented pet (+2 wks)',
    hintHasPet: 'Landlord-consented pets may incur up to 2 extra weeks\' rent as pet bond (unless exempt).',
    lblAssistDog: 'Disability Assist Dog?',
    assistNo: 'No (standard pet)',
    assistYes: 'Yes — Assist dog ($0)',
    hintAssistDog: 'Certified disability assist dogs are statutorily exempt from pet bond ($0 pet bond).',
    lblProposedAdvance: 'Rent in Advance Asked (NZD)',
    hintProposedAdvance: 'Upfront rent in advance requested (s 23 RTA statutory maximum is 2 weeks\' rent).',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'NZ Statutory Bond Cap & Compliance Audit',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiMaxBond: 'Max Total Legal Bond',
    kpiExcess: 'Unlawful Bond Excess',
    kpiMaxUpfront: 'Max Upfront Move-In',
    kpiLodgement: 'Bond Lodgement Limit',
    breakdownHeading: 'Itemized 2026 NZ RTA Cap Breakdown',
    rowGeneralBond: 'General Bond Cap (4 weeks, s 18)',
    rowPetBond: 'Pet Bond Cap (2 weeks, s 18A)',
    rowTotalBond: 'Maximum Legal Total Bond',
    rowProposedBond: 'Proposed Bond Asked (Weeks Eq.)',
    rowBondExcess: 'Unlawful Bond Excess',
    rowMaxAdvance: 'Rent in Advance Cap (2 weeks, s 23)',
    rowAdvanceExcess: 'Unlawful Advance Excess',
    rowMaxUpfront: 'Max Legal Upfront Move-In Total',
    rowProposedUpfront: 'Total Proposed Upfront Quote',
    rowTotalExcess: 'Total Unlawful Overcharge',
    rowLodgement: 'Mandatory Lodgement Deadline (s 19)',
    petNoteNone: 'No pet bond',
    petNoteApplies: 'Consented pet (max 2 wks)',
    petNoteExempt: 'Exempt — Disability assist dog ($0)',
    workingDaysUnit: 'working days from receipt',
    workingDaysShort: 'working days',
    weeksUnit: 'wks',
    stCompliant: 'Compliant — requested bond and rent in advance are within 2026 NZ RTA statutory caps.',
    stCompliantAssist: 'Compliant — disability assist dog is statutorily exempt from pet bond ($0); quote is within 4-week general cap.',
    stOverBond: 'Unlawful bond excess detected — requested bond exceeds the NZ RTA statutory maximum.',
    stOverBondAssist: 'Unlawful pet bond charge — disability assist dogs are exempt ($0 pet bond); requested bond exceeds the 4-week cap.',
    stOverAdvance: 'Unlawful rent in advance — s 23 RTA caps upfront rent in advance at 2 weeks\' rent.',
    stOverBoth: 'Unlawful bond AND rent in advance — both amounts exceed 2026 NZ RTA statutory caps.',
    errInvalidInput: 'Check highlighted input — enter valid ungrouped NZD amounts (≤2 decimals).',
    sourcesHeading: 'Legal Basis (2026) & Scope Limits',
    caveatText: 'Audits New Zealand Residential Tenancies Act 1986 (as amended 2025/2026) bond and rent-in-advance caps offline. Excludes regional anniversary public-holiday adjustments for the 23 working days lodgement count and commercial/flatmate agreements. Not formal legal advice.',
    aboutBody: '100% offline New Zealand tenancy bond calculator powered by 2026 MBIE Tenancy Services rules: 4-week general bond cap (s 18), 2-week pet bond cap (s 18A) with disability assist dog $0 exemption, 2-week rent in advance cap (s 23), and 23 working days mandatory bond lodgement (s 19). Zero network tracking.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking for updates…',
    latest: 'Already on the latest version.',
    updated: 'Updated — reload to use the new version.',
    updateFailed: 'Update check failed (offline).',
    fixedVersion: 'Standalone offline HTML snapshot (no automatic updates).',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean app link copied to clipboard.',
    csvDone: 'CSV exported.',
    copyFailed: 'Clipboard blocked — copy manually below.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs updated.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was modified in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite saved',
    corruptNotice: 'Saved browser data is unreadable or corrupted.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear data & reset inputs',
    clearFailedNotice: 'Could not clear browser storage — retry below.',
    retryClear: 'Retry clear'
  },
  'zh-TW': {
    title: '紐西蘭租屋押金與寵物押金上限（2026）',
    skipToMain: '跳至試算表',
    appName: '紐西蘭租屋押金與寵物押金 2026',
    appSub: '一般押金 4 週 · 寵物押金 2 週（輔助犬 $0）· 預付 2 週 · 23 工作日繳存',
    langLabel: '語言',
    offlineSave: '離線單檔',
    offlineTitle: '下載可完全離線使用的單一 HTML 檔案',
    about: '關於',
    close: '關閉',
    lawBadge: '紐西蘭住宅租賃法 2026（一般押金上限 4 週 · 寵物押金上限 2 週 · 身心障礙輔助犬 $0 豁免 · 23 工作日繳存）',
    msMaxBond: '最高押金上限',
    msExcess: '押金違法超收',
    msUpfront: '最高入住總額',
    inputsHeading: '租約週租、寵物與房東報價（2026）',
    resetBtn: '重設',
    presetStd600: '$600 一般租約',
    presetPet600: '$600 + 寵物',
    presetAssist600: '輔助犬（$0）',
    presetOvercap750: '$750 超收查核',
    lblWeeklyRent: '每週租金（NZD）',
    hintWeeklyRent: '租約約定每週租金（NZ$1.00–50,000.00，勿加千分位），決定 4 週押金與 2 週預付上限。',
    lblProposedBond: '房東要求押金總額（NZD）',
    hintProposedBond: '房東要求之一般押金＋寵物押金總額，用來核對是否超過法定上限。',
    lblHasPet: '房東同意飼養寵物（RTA s 18A）',
    petNo: '無寵物',
    petYes: '同意養寵物（+2 週）',
    hintHasPet: '經房東同意飼養寵物可另收最高 2 週寵物押金（身心障礙輔助犬除外）。',
    lblAssistDog: '是否為身心障礙輔助犬？',
    assistNo: '否（一般寵物）',
    assistYes: '是 — 輔助犬（$0 豁免）',
    hintAssistDog: '依法認證之身心障礙輔助犬完全免收寵物押金（法定 $0）。',
    lblProposedAdvance: '房東要求預付租金（NZD）',
    hintProposedAdvance: '入住時要求預繳之租金（RTA s 23 法定上限為 2 週租金）。',
    saveToggle: '在此瀏覽器保存輸入',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: '紐西蘭法定押金上限與合規查核',
    copyBtn: '複製',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiMaxBond: '最高法定押金上限',
    kpiExcess: '押金違法超收金額',
    kpiMaxUpfront: '最高合法入住總額',
    kpiLodgement: '法定押金繳存期限',
    breakdownHeading: '2026 紐西蘭 RTA 法定上限明細',
    rowGeneralBond: '一般押金上限（4 週，s 18）',
    rowPetBond: '寵物押金上限（2 週，s 18A）',
    rowTotalBond: '最高法定押金合計',
    rowProposedBond: '房東要求押金（折合週數）',
    rowBondExcess: '押金違法超收金額',
    rowMaxAdvance: '預付租金上限（2 週，s 23）',
    rowAdvanceExcess: '預付租金違法超收',
    rowMaxUpfront: '最高合法入住總額（押金＋預付）',
    rowProposedUpfront: '房東要求入住總報價',
    rowTotalExcess: '總計違法超收金額',
    rowLodgement: '強制繳存期限（s 19）',
    petNoteNone: '無寵物押金',
    petNoteApplies: '同意寵物（最高 2 週）',
    petNoteExempt: '法定豁免 — 身心障礙輔助犬（$0）',
    workingDaysUnit: '個工作日內須向 Tenancy Services 繳存',
    workingDaysShort: '個工作日',
    weeksUnit: '週',
    stCompliant: '合規 — 房東要求之押金與預付租金皆未超過 2026 紐西蘭 RTA 法定上限。',
    stCompliantAssist: '合規 — 身心障礙輔助犬依法豁免寵物押金（$0），目前報價符合 4 週一般押金上限。',
    stOverBond: '偵測到押金違法超收 — 房東要求之押金已超過紐西蘭 RTA 法定上限。',
    stOverBondAssist: '違法加收寵物押金 — 身心障礙輔助犬依法免收寵物押金（$0），報價已超過 4 週一般上限。',
    stOverAdvance: '預付租金超收 — 依 RTA s 23 規定，預付租金上限為 2 週。',
    stOverBoth: '押金與預付租金雙雙超收 — 兩項金額皆已超過 2026 紐西蘭 RTA 法定上限。',
    errInvalidInput: '請檢查標記欄位 — 請輸入不含千分位逗號的有效紐幣金額（最多 2 位小數）。',
    sourcesHeading: '法規依據（2026）與適用範圍限制',
    caveatText: '本工具於本機離線查核紐西蘭《1986 年住宅租賃法》（含 2025/2026 寵物押金修正案）之押金與預付租金上限。23 個工作日繳存期限不含紐西蘭各區週年假日調整，且不適用商業租賃或室友分租協議。本結果僅供參考，非正式法律意見。',
    aboutBody: '100% 離線執行的紐西蘭租屋押金核對工具，依據 2026 MBIE Tenancy Services 官方規定：一般押金上限 4 週（s 18）、寵物押金上限 2 週（s 18A，身心障礙輔助犬 $0 豁免）、預付租金上限 2 週（s 23）與 23 個工作日強制繳存期限（s 19）。零網路追蹤。',
    browserUpdates: '自動線上更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '目前已是最新版本。',
    updated: '已更新 — 重新載入即可使用新版。',
    updateFailed: '檢查更新失敗（離線）。',
    fixedVersion: '離線單檔快照版（不自動更新）。',
    copied: '已複製試算摘要。',
    shared: '已複製乾淨分享連結。',
    csvDone: '已匯出 CSV。',
    copyFailed: '剪貼簿遭封鎖 — 請由下方手動複製。',
    manualCopyLabel: '剪貼簿遭封鎖 — 請選取並複製以下文字：',
    undoNotice: '已更新輸入數值。',
    undoBtn: '復原',
    conflictNotice: '其他分頁修改了已保存的資料。',
    reloadLatest: '載入最新資料',
    overwriteSaved: '覆蓋已存資料',
    corruptNotice: '瀏覽器保存的資料無法讀取或已損毀。',
    recoverDefaults: '還原',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除資料並重設輸入',
    clearFailedNotice: '無法清除瀏覽器儲存空間 — 請點下方重試。',
    retryClear: '重試清除'
  }
};


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { messages };
}
