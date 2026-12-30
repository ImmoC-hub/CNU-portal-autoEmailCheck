(async () => {
  const POLL_MS = 2000;
  const TIMEOUT_MS = 2 * 60 * 1000;
  const CLOCK_SKEW_MS = 30 * 1000;

  const input = document.querySelector('#otpNum');
  // 구글 OTP 등 다른 인증 화면에서는 동작하지 않는다.
  if (!input?.offsetParent || !document.body.innerText.includes('등록된 Email')) return;

  const status = document.createElement('div');
  status.id = 'otp-autofill-status';
  status.setAttribute('role', 'status');
  status.style.cssText = 'margin-top:6px;font-size:13px;color:#fff';
  input.insertAdjacentElement('afterend', status);
  const show = (text) => { status.textContent = text; };

  // 메일은 이 페이지를 요청한 뒤에 발송되므로, 그 이전 메일은 무시한다.
  const since = performance.timeOrigin - CLOCK_SKEW_MS;
  const deadline = Date.now() + TIMEOUT_MS;
  show('Gmail에서 인증번호를 찾는 중…');

  while (Date.now() < deadline) {
    if (input.value) return show('직접 입력 중이라 자동 입력을 멈췄어요.');

    let reply;
    try {
      reply = await chrome.runtime.sendMessage({ type: 'getOtp', since });
    } catch {
      return show('확장프로그램이 업데이트됐어요. 다시 로그인해 주세요.');
    }
    if (reply?.error === 'login') {
      return show('Gmail 연결이 필요해요. 확장프로그램 아이콘을 눌러 연결한 뒤 다시 로그인해 주세요.');
    }
    if (reply?.error === 'denied') {
      return show('Gmail 읽기 권한이 없어요. 확장프로그램 아이콘을 눌러 다시 연결해 주세요.');
    }
    if (reply?.code) {
      if (input.value) return show('직접 입력 중이라 자동 입력을 멈췄어요.');
      input.value = reply.code;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));

      const { autoSubmit = true } = await chrome.storage.local.get('autoSubmit');
      const button = document.querySelector('button[onclick*="callVerifyTotp"]');
      if (!autoSubmit || !button) return show('인증번호를 입력했어요. 확인을 눌러 주세요.');
      show('인증번호를 입력하고 확인을 눌렀어요.');
      button.click();
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, POLL_MS));
  }
  show('인증 메일을 찾지 못했어요. 메일을 확인해 직접 입력해 주세요.');
})();
