import { findMailId, readOtp } from './feed.js';

const FEED_URL = 'https://mail.google.com/mail/feed/atom';
// 메일 한 통만 보여주는 Gmail 인쇄용 보기
const MAIL_URL = 'https://mail.google.com/mail/?view=pt&search=all&permmsgid=msg-f:';

const get = (url) => fetch(url, { credentials: 'include', cache: 'no-store' });

async function getOtp(since) {
  const res = await get(FEED_URL);
  const xml = await res.text();
  if (res.status === 401 || (res.ok && !xml.includes('<feed'))) return { error: 'login' };
  if (!res.ok) return { error: 'network' };

  // 인증번호가 아니라 메일 ID만, 브라우저를 끄면 사라지는 저장소에 둔다.
  const { usedIds = [] } = await chrome.storage.session.get('usedIds');
  const id = findMailId(xml, since, usedIds);
  if (!id) return {};

  const mail = await get(MAIL_URL + id);
  const code = mail.ok ? readOtp(await mail.text()) : null;
  if (!code) return {};
  await chrome.storage.session.set({ usedIds: [...usedIds, id].slice(-20) });
  return { code };
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type !== 'getOtp') return;
  getOtp(msg.since).then(sendResponse, () => sendResponse({ error: 'network' }));
  return true; // 비동기 응답
});
