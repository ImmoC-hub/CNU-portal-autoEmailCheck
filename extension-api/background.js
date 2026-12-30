import { disconnect, findOtp, getAddress } from './gmail.js';

async function getOtp(since) {
  // 인증번호가 아니라 메일 ID만, 브라우저를 끄면 사라지는 저장소에 둔다.
  const { usedIds = [] } = await chrome.storage.session.get('usedIds');
  const mail = await findOtp(since, usedIds);
  if (!mail) return {};
  await chrome.storage.session.set({ usedIds: [...usedIds, mail.id].slice(-20) });
  return { code: mail.code };
}

const handlers = {
  getOtp: ({ since }) => getOtp(since),
  status: async () => ({ address: await getAddress(false) }),
  connect: async () => ({ address: await getAddress(true) }),
  disconnect: async () => { await disconnect(); return {}; },
};

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  const handler = handlers[msg?.type];
  if (!handler) return;
  handler(msg).then(sendResponse, (e) => sendResponse({ error: e.code ?? 'network' }));
  return true; // 비동기 응답
});

// 처음 설치하면 Gmail 연결 화면을 연다.
chrome.runtime.onInstalled.addListener(({ reason }) => {
  if (reason === 'install') chrome.tabs.create({ url: 'popup.html' });
});
