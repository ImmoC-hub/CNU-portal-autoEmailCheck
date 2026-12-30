const API = 'https://gmail.googleapis.com/gmail/v1/users/me/';
const SENDER = 'cnuportal@cnu.ac.kr';
const SUBJECT = '임시 OTP';

// code: 'login'(연결 필요) | 'denied'(권한 없음 또는 API 꺼짐) | 'network'
class GmailError extends Error {
  constructor(code) { super(code); this.code = code; }
}

async function getToken(interactive) {
  try {
    const { token } = await chrome.identity.getAuthToken({ interactive });
    if (token) return token;
  } catch (e) {
    console.warn('Gmail 인증 실패:', e.message);
  }
  throw new GmailError('login');
}

async function request(path, params = {}, interactive = false) {
  const url = `${API}${path}?${new URLSearchParams(params)}`;
  for (let attempt = 0; attempt < 2; attempt++) {
    const token = await getToken(interactive);
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
    if (res.ok) return res.json();
    if (res.status === 403) throw new GmailError('denied');
    if (res.status !== 401) throw new GmailError('network');
    // 만료되거나 취소된 토큰은 버리고 한 번만 다시 받는다.
    await chrome.identity.removeCachedAuthToken({ token });
  }
  throw new GmailError('login');
}

// 연결된 Gmail 주소를 돌려준다. interactive면 필요할 때 Google 동의 창을 띄운다.
export const getAddress = async (interactive) =>
  (await request('profile', {}, interactive)).emailAddress;

export const disconnect = () => chrome.identity.clearAllCachedAuthTokens();

const header = (mail, name) =>
  mail.payload?.headers?.find((h) => h.name.toLowerCase() === name)?.value ?? '';

// since(ms) 이후에 도착했고 아직 쓰지 않은 가장 최근 OTP 메일을 찾는다.
// 본문은 내려받지 않고 메일별 미리보기(snippet)만 읽는다.
export async function findOtp(since, usedIds = []) {
  const { messages = [] } = await request('messages', {
    q: `from:${SENDER} subject:"${SUBJECT}" newer_than:1d`,
    maxResults: 5,
  });
  const mails = await Promise.all(
    messages
      .filter((m) => !usedIds.includes(m.id))
      .map((m) => request(`messages/${m.id}`, {
        format: 'metadata',
        fields: 'id,internalDate,snippet,payload/headers',
      })),
  );
  return mails
    .map((m) => ({
      id: m.id,
      time: Number(m.internalDate),
      sender: header(m, 'from').match(/<([^<>]+)>\s*$/)?.[1] ?? header(m, 'from').trim(),
      subject: header(m, 'subject').trim(),
      // 앞에 나오는 학번과 섞이지 않도록 'OTP :' 바로 뒤의 6자리만 읽는다.
      code: m.snippet?.match(/OTP\s*:\s*(\d{6})(?!\d)/)?.[1],
    }))
    .filter((m) => m.code && m.sender.toLowerCase() === SENDER && m.subject === SUBJECT)
    .filter((m) => m.time >= since)
    .sort((a, b) => b.time - a.time)[0] ?? null;
}
