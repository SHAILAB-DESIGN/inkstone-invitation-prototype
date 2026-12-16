/* =========================================================
   机构专属礼遇 · 邀请页交互
   ---------------------------------------------------------
  三个版本：
    code    需邀请码（输入框 + 验证）
    direct  免邀请码（一键领取专属墨点）
    account 登录态（确认当前账号并直接领取）
  原方案状态：normal / soldout（席位抢光）/ expired（活动到期）
  登录态流程：normal（直接领取）/ email（机构邮箱验证后领取）/ emailFailed（邮箱验证未通过弹窗）
  流程：未登录领取 → 登录浮层（手机号）→ 墨点到账；登录态直接到账
   演示数据全部为前端模拟，不含任何真实接口
   ========================================================= */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* 机构专属链接映射：支持 ?org=sjtu 或直接传中文机构名 ?org=上海交通大学 */
  var DEFAULT_ORG = '上海交通大学';
  var ORG_PRESETS = {
    sjtu: '上海交通大学',
    tsinghua: '清华大学',
    fudan: '复旦大学',
    pku: '北京大学',
    zju: '浙江大学'
  };

  var DATA = {
    org: '',             // 空字符串表示非专属通用链接
    resolvedOrg: '上海交通大学', // 通用链接校验邀请码后解析出的机构名
    seat: '专属体验席位',
    points: 100000,
    tokens: 5000,
    source: 'DY-2-000000',
    account: {
      name: '书生小李',
      phone: '13800138001',
      uid: '512300772'
    }
  };

  /* 演示用：登录态进入邮箱验证时预填机构邮箱与验证码，省去每次手输 */
  var DEMO_EMAIL = 'xiaoshu@sjtu.edu.cn';
  var DEMO_EMAIL_OTP = '246810';

  /* 演示用：邀请码默认预置，进入「需邀请码」即可直接验证 */
  var DEMO_CODE = 'SJTU6R28';

  var state = {
    phase: 'entry',      // entry | success
    ver: 'code',         // code | direct | account
    ex: 'normal',        // normal | soldout | expired | email | emailFailed（后两者仅登录态）
    /* 需邀请码方案：席位抢光 / 活动到期不再先走「输入码 → 验证」，
       和免邀请码一样直接给结论；codeForm = true 表示点过「返回」、
       现在要显示邀请码输入框（校验完再回到结论） */
    codeForm: false,
    orgVerified: false,
    busy: false,
    emailStep: 1,
    emailVerified: false,
    emailAddress: '',
    emailBusy: false,
    emailAction: '',
    emailChoice: '',
    emailPrefilled: false,
    lastFocus: null,
    timer: null
  };

  // 主题：默认暗色，可切换并在本地记住；?theme=light|dark 可强制指定
  var THEME = {
    name: 'dark',
    dotColor: '#717171',
    dotGlowColor: '#76A1DA',
    redrawDots: null
  };

  var els = {
    stage: $('.stage'),
    paneEntry: $('#paneEntry'),
    paneSuccess: $('#paneSuccess'),
    orgName: $('#orgName'),
    offer: $('#paneEntry .offer'),
    inviteCaption: $('#inviteCaption'),
    actCode: $('#actCode'),
    actDirect: $('#actDirect'),
    accountInfo: $('#accountInfo'),
    changePhoneBtn: $('#changePhoneBtn'),
    standardStates: $('#standardStates'),
    accountStates: $('#accountStates'),
    orgStates: $('#orgStates'),
    emailVerify: $('#emailVerify'),
    emailVerifyTitle: $('#emailVerifyTitle'),
    emailBackBtn: $('#emailBackBtn'),
    emailStep1: $('#emailStep1'),
    emailStep2: $('#emailStep2'),
    orgEmail: $('#orgEmail'),
    emailOtp: $('#emailOtp'),
    emailError: $('#emailError'),
    emailSendBtn: $('#emailSendBtn'),
    actHalt: $('#actHalt'),
    actHaltText: $('#actHaltText'),
    haltBackBtn: $('#haltBackBtn'),
    actNote: $('#actNote'),
    code: $('#code'),
    verifyBtn: $('#verifyBtn'),
    claimBtn: $('#claimBtn'),
    claimLabel: $('#claimLabel'),
    modalRoot: $('#modalRoot'),
    modal: $('.modal'),
    phone: $('#phone'),
    otp: $('#otp'),
    sendBtn: $('#sendBtn'),
    submitBtn: $('#submitBtn'),
    agree: $('#agree'),
    otpErr: $('#otpErr'),
    phoneErr: $('#phoneErr'),
    conflictRoot: $('#conflictRoot'),
    conflictPanel: $('#conflictPanel'),
    conflictClose: $('#conflictClose'),
    conflictCancel: $('#conflictCancel'),
    conflictConfirm: $('#conflictConfirm'),
    conflictChoices: $('#conflictChoices'),
    conflictUid: $('#conflictUid'),
    certPoints: $('#certPoints'),
    certAccount: $('#certAccount'),
    certTime: $('#certTime'),
    toasts: $('#toasts')
  };

  /* ---------------------------------------------------------
     工具
     --------------------------------------------------------- */
  function fmt(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function nowText() {
    var d = new Date();
    return d.getFullYear() + '/' + pad(d.getMonth() + 1) + '/' + pad(d.getDate()) +
      ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function maskPhone(v) {
    var digits = (v || '').replace(/\D/g, '');
    if (digits.length === 11) return digits.slice(0, 3) + '****' + digits.slice(-4);
    return '188****7355';
  }

  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    els.toasts.appendChild(t);
    setTimeout(function () {
      t.classList.add('is-out');
      setTimeout(function () { t.remove(); }, 200);
    }, 2600);
  }

  /* 输入框报错态
     - 红边挂在包装层 .input 上（CSS 规则是 .input.is-err），不能挂在 <input> 本身，
       否则选择器匹配不到，界面上看不到任何变化
     - <input> 自己只带 aria-invalid，供读屏识别；错误文案由各自的 hint / toast 承担 */
  function setFieldError(input, on) {
    var box = input.closest ? input.closest('.input') : input.parentNode;
    if (box && box.classList) box.classList.toggle('is-err', !!on);
    if (on) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }

  /* ---------------------------------------------------------
     主题
     --------------------------------------------------------- */
  function readDottedGlowColors() {
    var styles = getComputedStyle(document.documentElement);
    THEME.dotColor = styles.getPropertyValue('--dot-color').trim() || '#717171';
    THEME.dotGlowColor = styles.getPropertyValue('--dot-glow-color').trim() || '#76A1DA';
    if (THEME.redrawDots) THEME.redrawDots();
  }

  function setTheme(name, persist) {
    var dark = name !== 'light';
    THEME.name = dark ? 'dark' : 'light';

    document.documentElement.dataset.theme = THEME.name;

    var btn = $('#themeBtn');
    if (btn) {
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      btn.setAttribute('aria-label', dark ? '切换到浅色模式' : '切换到深色模式');
      btn.title = dark ? '切换到浅色模式' : '切换到深色模式';
    }

    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute('content', dark ? 'dark light' : 'light dark');

    readDottedGlowColors();

    if (persist !== false) {
      try { localStorage.setItem('inkstone-theme', THEME.name); } catch (err) {}
    }
  }

  function toggleTheme() {
    setTheme(THEME.name === 'dark' ? 'light' : 'dark');
  }

  /* ---------------------------------------------------------
     Dotted Glow Background
     稳定交错点阵 + 独立相位呼吸 + 高亮点辉光
     原生 Canvas 实现，无新增依赖；配色来自语义 Token
     --------------------------------------------------------- */
  function initDottedGlow() {
    var canvas = $('#dottedGlow');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    var reduce = motionQuery.matches;
    var gap = 22;
    var radius = 1.1;
    var opacity = 0.42;
    var speedMin = 0.28;
    var speedMax = 0.72;
    var dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 2);
    var w = 0, h = 0, dots = [], raf = null, resizeTimer = null;
    var suspended = false, destroyed = false;

    function regenDots() {
      dots = [];
      var cols = Math.ceil(w / gap) + 2;
      var rows = Math.ceil(h / gap) + 2;
      for (var i = -1; i < cols; i++) {
        for (var j = -1; j < rows; j++) {
          dots.push({
            x: i * gap + (j % 2 === 0 ? 0 : gap * 0.5),
            y: j * gap,
            phase: Math.random() * Math.PI * 2,
            speed: speedMin + Math.random() * (speedMax - speedMin)
          });
        }
      }
    }

    function resize() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      regenDots();
      draw(performance.now());
    }

    function draw(now) {
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.fillStyle = THEME.dotColor;
      var time = now / 1000;

      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        var mod = (time * d.speed + d.phase) % 2;
        var lin = mod < 1 ? mod : 2 - mod;
        var alpha = 0.25 + 0.55 * lin;

        if (alpha > 0.6 && !reduce) {
          var glow = (alpha - 0.6) / 0.4;
          ctx.shadowColor = THEME.dotGlowColor;
          ctx.shadowBlur = 6 * glow;
        } else {
          ctx.shadowColor = 'transparent';
          ctx.shadowBlur = 0;
        }

        ctx.globalAlpha = alpha * opacity;
        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function tick(now) {
      draw(now);
      raf = window.requestAnimationFrame(tick);
    }

    function start() {
      if (reduce || suspended || destroyed || raf !== null || document.hidden) return;
      raf = window.requestAnimationFrame(tick);
    }

    function stop() {
      if (raf !== null) window.cancelAnimationFrame(raf);
      raf = null;
    }

    THEME.redrawDots = function () {
      if (reduce && !suspended && !destroyed) draw(performance.now());
    };

    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (!suspended && !destroyed) resize();
      }, 180);
    }

    function onVisibilityChange() {
      if (document.hidden) stop();
      else start();
    }

    function onMotionChange(event) {
      reduce = event.matches;
      if (reduce) {
        stop();
        if (!suspended && !destroyed) draw(performance.now());
      } else {
        start();
      }
    }

    // Drift 首帧就绪后暂停兜底；加载失败或 Drift 销毁时恢复。
    window.InkstoneDottedGlow = {
      pause: function () {
        suspended = true;
        stop();
        canvas.style.opacity = '0';
      },
      resume: function () {
        if (destroyed) return;
        suspended = false;
        canvas.style.opacity = '1';
        resize();
        start();
      },
      destroy: function () {
        destroyed = true;
        stop();
        clearTimeout(resizeTimer);
        window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        if (motionQuery.removeEventListener) motionQuery.removeEventListener('change', onMotionChange);
        THEME.redrawDots = null;
      },
      isActive: function () { return !suspended && !destroyed; }
    };

    resize();
    start();

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibilityChange);
    if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotionChange);
  }

  /* ---------------------------------------------------------
     浮层：打开 / 关闭 / 焦点
     --------------------------------------------------------- */
  /* 页面里有两个模态（手机号登录、邮箱冲突），共用一套焦点管理：
     打开时记住触发元素，关闭时把焦点还回去，Esc 与 Tab 只在当前浮层内循环 */
  var dialog = null;

  function openDialog(root, panel, opt) {
    opt = opt || {};
    if (dialog) closeDialog(true);
    dialog = {
      root: root,
      panel: panel,
      lastFocus: document.activeElement,
      onClose: opt.onClose || null
    };
    state.lastFocus = dialog.lastFocus;
    root.hidden = false;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeydown, true);
    var target = opt.initialFocus || panel;
    setTimeout(function () {
      if (dialog && dialog.root === root) target.focus({ preventScroll: true });
    }, window.innerWidth < 640 ? 260 : 120);
  }

  function closeDialog(silent) {
    if (!dialog) return;
    var current = dialog;
    dialog = null;
    current.root.hidden = true;
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKeydown, true);
    if (!silent && current.lastFocus && current.lastFocus.focus) {
      current.lastFocus.focus({ preventScroll: true });
    }
    if (current.onClose) current.onClose();
  }

  function openModal() {
    openDialog(els.modalRoot, els.modal, { initialFocus: els.phone });
  }

  function closeModal() {
    closeDialog();
  }

  function onKeydown(e) {
    if (!dialog) return;
    if (e.key === 'Escape') { e.preventDefault(); closeDialog(); return; }
    if (e.key !== 'Tab') return;
    var items = $$('button, [href], input, select, textarea', dialog.panel)
      .filter(function (el) { return !el.disabled && el.offsetParent !== null; });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------------------------------------------------------
     邮箱冲突：该地址已绑定其他账号
     --------------------------------------------------------- */
  var BOUND_UID = '285700222';
  /* 演示用：conflict@ / bound@ 开头的机构邮箱视为「已绑定其他账号」 */
  function isBoundEmail(email) {
    return /^(conflict|bound)@/i.test(email);
  }

  function renderConflict() {
    var chosen = state.emailChoice;
    els.conflictConfirm.disabled = !chosen;
    $$('.choice__card', els.conflictChoices).forEach(function (card) {
      var input = $('input', card);
      card.classList.toggle('is-on', input.value === chosen);
    });
  }

  function openEmailConflict() {
    state.emailChoice = '';
    $$('input[name="conflictChoice"]', els.conflictRoot).forEach(function (i) { i.checked = false; });
    els.conflictUid.textContent = BOUND_UID;
    renderConflict();
    /* 破坏性选项就在旁边，默认焦点落在「取消」，不落在「确认」 */
    openDialog(els.conflictRoot, els.conflictPanel, { initialFocus: els.conflictCancel });
  }

  function resolveConflict() {
    if (!state.emailChoice) return;
    var choice = state.emailChoice;
    closeDialog();

    if (choice === 'change') {
      els.orgEmail.value = '';
      state.emailAddress = '';
      state.emailStep = 1;
      state.ex = 'email';
      clearEmailError();
      render();
      els.orgEmail.focus();
      toast('请输入其他机构邮箱');
      return;
    }

    /* 注销需要回原账号确认，演示只给出反馈，不改动当前验证状态 */
    toast('演示原型：已提交注销申请，请前往原账号确认');
  }

  /* ---------------------------------------------------------
     登录态：机构邮箱分步验证
     --------------------------------------------------------- */
  function emailPending() {
    return state.ver === 'account' && (state.ex === 'email' || state.ex === 'emailFailed') && !state.emailVerified;
  }

  /* 第一步仍禁用主 CTA；验证码满 6 位后，主 CTA 直接承担校验 */
  function claimDisabled() {
    if (els.claimBtn.classList.contains('is-busy')) return true;
    if (!emailPending()) return false;
    return state.emailBusy || state.emailStep !== 2 ||
      (els.emailOtp.value || '').replace(/\D/g, '').length !== 6;
  }

  function clearEmailError() {
    els.emailError.hidden = true;
    els.emailError.textContent = '';
    els.orgEmail.setAttribute('aria-invalid', 'false');
    els.emailOtp.setAttribute('aria-invalid', 'false');
    els.orgEmail.parentNode.classList.remove('is-err');
    els.emailOtp.parentNode.classList.remove('is-err');
  }

  function showEmailError(message, input) {
    els.emailError.textContent = message;
    els.emailError.hidden = false;
    input.setAttribute('aria-invalid', 'true');
    input.parentNode.classList.add('is-err');
    input.focus();
  }

  function validOrgEmail(value) {
    return /^[^\s@]+@(sjtu\.edu\.cn|stu\.sjtu\.edu\.cn)$/i.test(value);
  }

  function renderEmailVerification() {
    var active = state.ver === 'account' && (state.ex === 'email' || state.ex === 'emailFailed');
    els.emailVerify.hidden = !active;
    if (!active) return;

    /* 首次进入邮箱验证时填入演示邮箱；用户改过或清空后不再覆盖 */
    if (!state.emailPrefilled && !state.emailVerified) {
      if (!els.orgEmail.value) els.orgEmail.value = DEMO_EMAIL;
      state.emailPrefilled = true;
    }

    var verified = state.emailVerified;
    els.emailVerifyTitle.textContent = verified ? '机构邮箱已验证' : '验证机构邮箱';
    els.emailStep1.hidden = verified || state.emailStep !== 1;
    els.emailStep2.hidden = verified || state.emailStep !== 2;
    els.emailBackBtn.hidden = verified || state.emailStep !== 2;
    els.emailSendBtn.hidden = verified || state.emailStep !== 1;

    els.orgEmail.disabled = state.emailBusy;
    els.emailOtp.disabled = state.emailBusy;
    els.emailBackBtn.disabled = state.emailBusy;
    els.emailSendBtn.disabled = state.emailBusy;
    els.emailSendBtn.setAttribute('aria-label', state.emailAction === 'send'
      ? '正在获取邮箱验证码'
      : '下一步：获取邮箱验证码');

    if (verified) clearEmailError();
  }

  function backToEmailStep() {
    if (state.emailBusy || state.emailStep !== 2) return;
    state.emailStep = 1;
    state.emailAction = '';
    clearEmailError();
    render();
    els.orgEmail.focus();
  }

  function sendEmailCode() {
    if (state.emailBusy) return;
    var email = (els.orgEmail.value || '').trim().toLowerCase();
    clearEmailError();

    if (!validOrgEmail(email)) {
      showEmailError('请输入认可后缀的机构邮箱', els.orgEmail);
      return;
    }

    /* 该地址已绑定其他账号：先让用户决定注销原账号还是换一个邮箱 */
    if (isBoundEmail(email)) {
      state.emailAddress = email;
      openEmailConflict();
      return;
    }

    state.emailBusy = true;
    state.emailAction = 'send';
    renderEmailVerification();

    setTimeout(function () {
      state.emailAddress = email;
      state.emailStep = 2;
      state.emailBusy = false;
      state.emailAction = '';
      if (!els.emailOtp.value) els.emailOtp.value = DEMO_EMAIL_OTP;
      render();
      if (state.ver === 'account' && (state.ex === 'email' || state.ex === 'emailFailed')) els.emailOtp.focus();
    }, 350);
  }

  function verifyEmail() {
    if (state.emailBusy) return;
    var otp = (els.emailOtp.value || '').replace(/\D/g, '');
    clearEmailError();

    if (otp.length !== 6) {
      showEmailError('请输入 6 位邮箱验证码', els.emailOtp);
      return;
    }
    if (otp !== '246810') {
      showEmailError('验证码有误，请重新输入', els.emailOtp);
      return;
    }

    state.emailBusy = true;
    state.emailAction = 'verify';
    setBusy(els.claimBtn, true, '验证中');
    renderEmailVerification();

    setTimeout(function () {
      state.emailBusy = false;
      state.emailAction = '';
      state.emailVerified = true;
      setBusy(els.claimBtn, false);
      render();
      enterSuccess({ animate: true, phone: DATA.account.phone });
    }, 420);
  }

  /* ---------------------------------------------------------
     版本 / 异常状态
     --------------------------------------------------------- */
  function resolveOrgFromParam(raw) {
    if (!raw) return '';
    var trimmed = decodeURIComponent(String(raw)).trim();
    if (!trimmed) return '';
    var key = trimmed.toLowerCase();
    return ORG_PRESETS[key] || trimmed;
  }

  function resolveOrgFromCode(codeStr) {
    var c = (codeStr || '').trim().toUpperCase();
    if (c.indexOf('SJTU') === 0) return '上海交通大学';
    if (c.indexOf('THU') === 0) return '清华大学';
    if (c.indexOf('FDU') === 0) return '复旦大学';
    return DATA.resolvedOrg || DEFAULT_ORG;
  }

  function currentOrgMode() {
    if (!DATA.org) return 'generic';
    if (DATA.org === ORG_PRESETS.sjtu) return 'sjtu';
    return 'custom';
  }

  /* 通用邀请码说明仅出现在：
     需邀请码页 + 非专属通用链接 + 尚未通过校验 + 未进入机构异常结论页 */
  function shouldShowGenericPrompt() {
    if (state.phase !== 'entry') return false;
    if (state.ver !== 'code') return false;
    if (DATA.org) return false;
    if (state.orgVerified) return false;
    var halted = state.ex === 'soldout' || state.ex === 'expired';
    if (halted && !state.codeForm) return false;
    return true;
  }

  function renderOrg() {
    var showGeneric = shouldShowGenericPrompt();
    var displayOrg = DATA.org || DATA.resolvedOrg || DEFAULT_ORG;
    els.inviteCaption.hidden = !showGeneric;
    els.offer.hidden = showGeneric;
    els.orgName.textContent = displayOrg;
    $$('.offer__points, .offer__equiv').forEach(function (el) {
      el.hidden = !DATA.org;
    });
    var certOrgEl = $('#certOrg');
    if (certOrgEl) {
      certOrgEl.textContent = displayOrg + ' · ' + DATA.seat;
    }
    if (els.orgStates) {
      els.orgStates.hidden = state.ver !== 'code';
    }
    var mode = currentOrgMode();
    $$('#orgStates .dot').forEach(function (b) {
      var on = b.dataset.orgMode === mode;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function setOrgMode(mode) {
    if (state.phase === 'success') backToEntry();
    state.orgVerified = false;
    if (mode === 'generic') {
      DATA.org = '';
    } else if (ORG_PRESETS[mode]) {
      DATA.org = ORG_PRESETS[mode];
      DATA.resolvedOrg = DATA.org;
    }
    // 同步地址栏参数（仅在 http/https 下，避免 Canvas/file 环境报错）
    try {
      if (location.protocol === 'http:' || location.protocol === 'https:') {
        var u = new URL(location.href);
        if (DATA.org) u.searchParams.set('org', mode);
        else u.searchParams.delete('org');
        history.replaceState(null, '', u.toString());
      }
    } catch (err) {}
    renderOrg();
  }

  function render() {
    var halted = state.ex === 'soldout' || state.ex === 'expired';
    /* 异常态两个方案表现一致：直接给「席位抢光 / 活动到期」的结论。
       需邀请码方案另有 state.codeForm：点过「返回」就重新摆出输入框，
       验证完（无论成功与否）再回到结论 —— 这样它既是独立状态，
       也保留原来那条「先验证、后给结论」的路径 */
    var codeForm = state.ver === 'code' && (!halted || state.codeForm);
    var showHalt = halted && !codeForm;

    els.actCode.hidden = !codeForm;
    els.actDirect.hidden = halted || (state.ver !== 'direct' && state.ver !== 'account');
    els.accountInfo.hidden = halted || state.ver !== 'account';
    els.actHalt.hidden = !showHalt;
    /* 「返回」只属于需邀请码方案：免邀请码没有上一步可回 */
    els.haltBackBtn.hidden = !showHalt || state.ver !== 'code';
    /* 有返回时把 100px 的结论区收窄，提示条和返回才是一组 */
    els.actHalt.classList.toggle('act__halt--back', !els.haltBackBtn.hidden);
    els.standardStates.hidden = state.ver === 'account';
    els.accountStates.hidden = state.ver !== 'account';
    renderEmailVerification();

    els.claimBtn.disabled = claimDisabled();

    if (!els.claimBtn.classList.contains('is-busy')) {
      els.claimLabel.textContent = state.ver === 'account' ? '激活并领取到当前账号' : '领取专属墨点';
    }

    if (state.ex === 'soldout') {
      els.actHaltText.textContent = '当前专属席位已被抢光，尽请期待后续活动';
    } else if (state.ex === 'expired') {
      els.actHaltText.textContent = '当前专属邀请活动已到期，尽请期待后续活动';
    }

    /* 说明行在异常态只隐藏可见性、保留占位，
       否则整块高度变化会让垂直居中的页面整体上跳；
       需邀请码方案的结论态例外：那一格让给「返回」，直接撤掉行盒，
       整块才和免邀请码方案等高（差 2px） */
    els.actNote.hidden = false;
    els.actNote.style.visibility = showHalt ? 'hidden' : '';
    els.actNote.style.display = showHalt && state.ver === 'code' ? 'none' : '';
    els.actNote.textContent = state.ver === 'code'
      ? '验证后使用手机号注册或登录，礼遇自动发放至账户'
      : state.ver === 'account'
        ? emailPending()
          ? '完成机构邮箱验证后即可领取'
          : state.ex === 'email' && state.emailVerified
            ? '机构邮箱已验证，可领取至当前账号'
            : '当前账号已登录，无需输入邀请码'
        : '使用手机号注册或登录，礼遇自动发放至账户';

    setFieldError(els.code, false);
    renderOrg();
    syncSwitch();
  }

  function syncSwitch() {
    $$('.switch__seg .seg').forEach(function (b) {
      var on = b.dataset.ver === state.ver;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('#standardStates .dot').forEach(function (b) {
      var on = b.dataset.ex === state.ex;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('#accountStates .dot').forEach(function (b) {
      var on = b.dataset.accountState === state.ex;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function backToEntry() {
    state.phase = 'entry';
    els.paneEntry.hidden = false;
    els.paneSuccess.hidden = true;
    document.title = '机构专属礼遇 · 书生·端砚';
    els.stage.classList.remove('is-ready');
    void els.stage.offsetWidth;
    els.stage.classList.add('is-ready');
  }

  function setVersion(v) {
    if (['code', 'direct', 'account'].indexOf(v) < 0) return;
    if (state.phase === 'success') backToEntry();
    state.ver = v;
    if (v === 'account' && ['normal', 'email', 'emailFailed'].indexOf(state.ex) < 0) state.ex = 'normal';
    if (v !== 'account' && (state.ex === 'email' || state.ex === 'emailFailed')) state.ex = 'normal';
    state.codeForm = false;   /* 换版本回到「直接给结论 / 直接领取」的初始形态 */
    state.orgVerified = false;
    prefillDemoCode();
    render();
    if (v === 'account' && state.ex === 'emailFailed') openEmailConflict();
  }

  function prefillDemoCode() {
    if (state.ver !== 'code') return;
    if (!els.code.value) els.code.value = DEMO_CODE;
  }

  function setException(e) {
    var allowed = state.ver === 'account' ? ['normal', 'email', 'emailFailed'] : ['normal', 'soldout', 'expired'];
    if (allowed.indexOf(e) < 0) return;
    if (state.phase === 'success') backToEntry();
    state.ex = e;
    state.codeForm = false;   /* 切异常态一律先给结论，要改邀请码再点「返回」 */
    state.orgVerified = false;
    prefillDemoCode();
    if (e === 'emailFailed') {
      /* 独立演示态始终从未通过验证的第一步开始，避免沿用已验证状态 */
      state.emailVerified = false;
      state.emailStep = 1;
      state.emailBusy = false;
      state.emailAction = '';
      clearEmailError();
    }
    render();
    if (e === 'emailFailed') openEmailConflict();
  }

  /* ---------------------------------------------------------
     领取动作
     --------------------------------------------------------- */
  function verify() {
    var v = (els.code.value || '').trim();

    if (!v) {
      setFieldError(els.code, true);
      els.code.focus();
      toast('请先输入机构邀请码');
      return;
    }
    if (v.replace(/\s/g, '').length < 4) {
      setFieldError(els.code, true);
      els.code.focus();
      toast('邀请码格式不正确，请核对后重试');
      return;
    }

    setFieldError(els.code, false);
    setBusy(els.verifyBtn, true, '验证中');

    setTimeout(function () {
      setBusy(els.verifyBtn, false);
      /* 无论码对不对，校验完都回到结论：席位抢光 / 活动到期这一屏没有
         "验证通过"的分支可走，输入框只是「换个码再试」的入口 */
      if (state.ex === 'soldout' || state.ex === 'expired') {
        if (!DATA.org) DATA.resolvedOrg = resolveOrgFromCode(v);
        state.codeForm = false;
        render();
        revealHalt();
        return;
      }
      if (!DATA.org) {
        DATA.resolvedOrg = resolveOrgFromCode(v);
        state.orgVerified = true;
        renderOrg();
      }
      openModal();
    }, 620);
  }

  /* 提示胶囊若落在吸底页脚下面（矮屏 / 小笔电），把它顶到页脚上方 */
  function revealHalt() {
    var r = els.actHalt.getBoundingClientRect();
    var foot = $('.foot').getBoundingClientRect().height;
    var safe = window.innerHeight - foot - 40 - 8;   /* 40 = 页脚上沿渐隐带 */
    var need = r.bottom - safe;
    if (need <= 0) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollBy({ top: need, behavior: reduce ? 'auto' : 'smooth' });
  }

  function claim() {
    if (emailPending()) {
      if (state.emailStep === 2) {
        verifyEmail();
      } else {
        toast('请先获取邮箱验证码');
        els.orgEmail.focus();
      }
      return;
    }
    var useCurrentAccount = state.ver === 'account';
    setBusy(els.claimBtn, true, '处理中');
    setTimeout(function () {
      setBusy(els.claimBtn, false);
      if (useCurrentAccount) {
        enterSuccess({ animate: true, phone: DATA.account.phone });
      } else {
        openModal();
      }
    }, 420);
  }

  function setBusy(btn, busy, label) {
    var span = btn.querySelector('span');
    if (busy) {
      btn.dataset.label = span.textContent;
      btn.disabled = true;
      btn.classList.add('is-busy');
      if (label) span.textContent = label;
    } else {
      btn.disabled = btn === els.claimBtn && claimDisabled();
      btn.classList.remove('is-busy');
      if (btn.dataset.label) span.textContent = btn.dataset.label;
    }
  }

  /* ---------------------------------------------------------
     登录浮层内交互
     --------------------------------------------------------- */
  /* 登录方式只有手机号 + 验证码一种，无需分栏切换 */
  function refreshSubmit() {
    els.submitBtn.disabled = !(els.agree.checked && !state.busy);
  }

  function sendCode() {
    var p = (els.phone.value || '').replace(/\D/g, '');
    if (p.length !== 11) {
      setFieldError(els.phone, true);
      els.phoneErr.textContent = p.length ? '手机号应为 11 位数字' : '请输入手机号';
      els.phoneErr.hidden = false;
      toast('请输入 11 位手机号');
      els.phone.focus();
      return;
    }
    setFieldError(els.phone, false);
    els.phoneErr.hidden = true;

    var left = 60;
    els.sendBtn.disabled = true;
    els.sendBtn.textContent = left + 's';
    toast('验证码已发送至 ' + maskPhone(p));

    clearInterval(state.timer);
    state.timer = setInterval(function () {
      left -= 1;
      if (left <= 0) {
        clearInterval(state.timer);
        els.sendBtn.disabled = false;
        els.sendBtn.textContent = '重新获取';
        return;
      }
      els.sendBtn.textContent = left + 's';
    }, 1000);
  }

  function submit() {
    var otp = (els.otp.value || '').replace(/\D/g, '');
    els.otpErr.hidden = true;
    setFieldError(els.otp, false);

    if (otp.length !== 6) {
      els.otpErr.textContent = '请输入 6 位验证码';
      els.otpErr.hidden = false;
      setFieldError(els.otp, true);
      els.otp.focus();
      return;
    }
    if (otp === '000000') {
      els.otpErr.textContent = '验证码有误，请重新获取';
      els.otpErr.hidden = false;
      setFieldError(els.otp, true);
      toast('验证码有误，请重新获取');
      return;
    }

    state.busy = true;
    els.submitBtn.disabled = true;
    els.submitBtn.textContent = '领取中…';

    setTimeout(function () {
      state.busy = false;
      els.submitBtn.textContent = '登录并领取';
      closeModal();
      enterSuccess({ animate: true, phone: els.phone.value });
    }, 900);
  }

  /* ---------------------------------------------------------
     到账页
     --------------------------------------------------------- */
  function enterSuccess(opt) {
    opt = opt || {};
    state.phase = 'success';
    document.title = '礼遇已领取 · 书生·端砚';

    els.certAccount.textContent = maskPhone(opt.phone);
    els.certTime.textContent = nowText();
    $('#certOrg').textContent = (DATA.org || DATA.resolvedOrg || '上海交通大学') + ' · ' + DATA.seat;

    els.paneEntry.hidden = true;
    els.paneSuccess.hidden = false;
    els.stage.classList.remove('is-ready');
    void els.stage.offsetWidth;
    els.stage.classList.add('is-ready');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (window.InkstoneBayerGlobe && window.InkstoneBayerGlobe.onUnlock) {
      window.InkstoneBayerGlobe.onUnlock();
    }
    if (opt.animate !== false && window.InkstoneWaveFX && window.InkstoneWaveFX.playClaim) {
      window.InkstoneWaveFX.playClaim();
    }
    countUp(els.certPoints, DATA.points, opt.animate === false ? 0 : 1080);
  }

  function countUp(el, target, dur) {
    if (!dur || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = fmt(target);
      return;
    }
    var start = performance.now();
    var lastFrame = 0;
    function step(t) {
      var p = Math.min((t - start) / dur, 1);
      if (p < 1 && t - lastFrame < 36) {
        window.requestAnimationFrame(step);
        return;
      }
      lastFrame = t;
      var e = 1 - Math.pow(1 - p, 3.6);
      var cur = Math.round(target * e);
      if (p < 0.84 && cur > 100) {
        cur = Math.min(target, Math.floor(cur / 100) * 100 + (Math.floor(Math.random() * 89) + 10));
      }
      el.textContent = fmt(cur);
      if (p < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = fmt(target);
        if (window.InkstoneWaveFX && window.InkstoneWaveFX.onCountDone) window.InkstoneWaveFX.onCountDone();
      }
    }
    el.textContent = '0';
    window.requestAnimationFrame(step);
  }

  /* ---------------------------------------------------------
     绑定
     --------------------------------------------------------- */
  function bind() {
    // 主题切换
    var themeBtn = $('#themeBtn');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    // 顶栏活动说明
    var rulesBtn = $('#rulesBtn'), rulesPop = $('#rulesPop');
    rulesBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = rulesPop.hidden;
      rulesPop.hidden = !open;
      rulesBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!rulesPop.hidden && !rulesPop.contains(e.target) && e.target !== rulesBtn) {
        rulesPop.hidden = true;
        rulesBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // 邀请码 / 一键领取
    els.verifyBtn.addEventListener('click', verify);
    els.claimBtn.addEventListener('click', claim);
    els.changePhoneBtn.addEventListener('click', openModal);

    /* 异常结论下方的「返回」：回到邀请码输入。
       焦点交给输入框并全选，换码就是直接覆写，不用先删原有内容 */
    els.haltBackBtn.addEventListener('click', function () {
      state.codeForm = true;
      state.orgVerified = false;
      render();
      els.code.focus({ preventScroll: true });
      els.code.select();
    });

    // 机构邮箱：右箭头获取验证码，左箭头返回，主按钮校验验证码
    els.emailSendBtn.addEventListener('click', sendEmailCode);
    els.emailBackBtn.addEventListener('click', backToEmailStep);
    els.orgEmail.addEventListener('input', clearEmailError);
    els.emailOtp.addEventListener('input', function () {
      els.emailOtp.value = els.emailOtp.value.replace(/\D/g, '').slice(0, 6);
      clearEmailError();
      els.claimBtn.disabled = claimDisabled();
    });
    els.orgEmail.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); sendEmailCode(); }
    });
    els.emailOtp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); verifyEmail(); }
    });

    els.code.addEventListener('input', function () { setFieldError(els.code, false); if (state.orgVerified) { state.orgVerified = false; renderOrg(); } });
    els.code.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); verify(); }
    });
    $('#pasteBtn').addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.readText) {
        navigator.clipboard.readText().then(function (txt) {
          if (txt) { els.code.value = txt.trim(); els.code.focus(); }
          else toast('剪贴板为空');
        }).catch(function () { els.code.focus(); });
      } else {
        els.code.focus();
      }
    });

    // 浮层
    $('#modalClose').addEventListener('click', closeModal);
    $$('[data-close]', els.modalRoot).forEach(function (el) {
      el.addEventListener('click', closeModal);
    });

    // 邮箱冲突浮层：关闭与取消同义，确认在未选时不放行
    els.conflictClose.addEventListener('click', function () { closeDialog(); });
    els.conflictCancel.addEventListener('click', function () { closeDialog(); });
    $$('[data-close]', els.conflictRoot).forEach(function (el) {
      el.addEventListener('click', function () { closeDialog(); });
    });
    els.conflictChoices.addEventListener('change', function (e) {
      if (!e.target || e.target.name !== 'conflictChoice') return;
      state.emailChoice = e.target.value;
      renderConflict();
    });
    els.conflictConfirm.addEventListener('click', resolveConflict);

    els.phone.addEventListener('input', function () {
      els.phone.value = els.phone.value.replace(/\D/g, '').slice(0, 11);
      /* 一开始重新输入就撤掉报错，不等下一次提交 */
      setFieldError(els.phone, false);
      els.phoneErr.hidden = true;
    });
    els.otp.addEventListener('input', function () {
      els.otp.value = els.otp.value.replace(/\D/g, '').slice(0, 6);
      els.otpErr.hidden = true;
      setFieldError(els.otp, false);
    });
    els.sendBtn.addEventListener('click', sendCode);
    els.agree.addEventListener('change', refreshSubmit);
    els.submitBtn.addEventListener('click', submit);

    // 到账页
    $('#exploreBtn').addEventListener('click', function () {
      toast('演示原型：此处跳转至平台工作台');
    });

    // 右下角切换：版本
    $$('.switch__seg .seg').forEach(function (b) {
      b.addEventListener('click', function () { setVersion(b.dataset.ver); });
    });
    // 右下角切换：原方案异常 / 登录态流程
    $$('#standardStates .dot').forEach(function (b) {
      b.addEventListener('click', function () { setException(b.dataset.ex); });
    });
    $$('#accountStates .dot').forEach(function (b) {
      b.addEventListener('click', function () { setException(b.dataset.accountState); });
    });
    // 右下角切换：链接类型（通用链接 vs 机构专属链接）
    $$('#orgStates .dot').forEach(function (b) {
      b.addEventListener('click', function () { setOrgMode(b.dataset.orgMode); });
    });
  }

  /* ---------------------------------------------------------
     启动
     --------------------------------------------------------- */
  function boot() {
    var params = new URLSearchParams(location.search);

    // 主题：?theme= 优先，其次上次选择，默认暗色
    var want = params.get('theme');
    if (want !== 'light' && want !== 'dark') {
      try { want = localStorage.getItem('inkstone-theme'); } catch (err) { want = null; }
    }
    setTheme(want === 'light' ? 'light' : 'dark', false);

    // 机构专属 URL 识别：支持 ?org=sjtu / ?org=shlab / ?org=上海交通大学，或路径/hash 中的 org 参数
    var orgRaw = params.get('org');
    if (!orgRaw && location.hash) {
      var hm = location.hash.match(/(?:^|[#&?])org=([^&]+)/i);
      if (hm) orgRaw = hm[1];
    }
    var resolved = resolveOrgFromParam(orgRaw);
    if (resolved) {
      DATA.org = resolved;
      DATA.resolvedOrg = resolved;
    } else {
      DATA.org = '';
    }

    // 版本：?v=code|direct|account
    var ver = params.get('v');
    if (['code', 'direct', 'account'].indexOf(ver) > -1) state.ver = ver;

    // 状态：原方案 normal|soldout|expired；登录态 normal|email|emailFailed
    var ex = params.get('ex') || params.get('state');
    if (['normal', 'soldout', 'expired', 'email', 'emailFailed'].indexOf(ex) > -1) state.ex = ex;
    if (state.ver === 'account' && ['normal', 'email', 'emailFailed'].indexOf(state.ex) < 0) state.ex = 'normal';
    if (state.ver !== 'account' && (state.ex === 'email' || state.ex === 'emailFailed')) state.ex = 'normal';

    // 邀请码预填：?code=LABBN6R2
    var code = params.get('code');
    if (code) els.code.value = decodeURIComponent(code).trim();

    prefillDemoCode();
    bind();
    render();
    initDottedGlow();
    refreshSubmit();

    // 直达浮层 / 到账页
    if (params.get('state') === 'login') {
      setTimeout(openModal, 420);
    } else if (params.get('state') === 'success') {
      setTimeout(function () { enterSuccess({ animate: true }); }, 420);
    } else if (state.ver === 'account' && state.ex === 'emailFailed') {
      /* 独立状态直达：?v=account&ex=emailFailed */
      setTimeout(openEmailConflict, 520);
    } else if (params.get('dialog') === 'conflict' && state.ver === 'account' && state.ex === 'email') {
      /* 保留原验收入口：?v=account&ex=email&dialog=conflict */
      setTimeout(openEmailConflict, 520);
    } else if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // 只在首次进入邀请页时播放，切换方案或从到账页返回时不重播。
      var ink = $('.headline__ink', els.paneEntry);
      function finishIntro() {
        els.paneEntry.classList.remove('is-opening');
        ink.removeEventListener('animationend', finishIntro);
        ink.removeEventListener('animationcancel', finishIntro);
      }
      ink.addEventListener('animationend', finishIntro);
      ink.addEventListener('animationcancel', finishIntro);
      els.paneEntry.classList.add('is-opening');
    }

    requestAnimationFrame(function () {
      els.stage.classList.add('is-ready');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
