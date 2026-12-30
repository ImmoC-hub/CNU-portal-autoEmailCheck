// Gmail '안 읽은 메일' 피드에서 포털 OTP 메일을 찾는다.
// 서비스 워커에는 DOMParser가 없어 정규식으로 읽는다.
const SENDER = 'cnuportal@cnu.ac.kr';
const TITLE = '임시 OTP';

const tag = (xml, name) =>
  xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1].trim() ?? '';

// since(ms) 이후에 도착했고 아직 쓰지 않은 메일 중 가장 최근 것의 ID를 돌려준다.
// 주의: 같은 제목의 메일이 한 대화로 묶이면 피드의 ID와 시각은 새 메일 것이지만
// summary에는 예전 메일의 OTP가 나온다. 그래서 여기서는 번호를 읽지 않는다.
export function findMailId(xml, since, usedIds = []) {
  return (xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [])
    .map((entry) => ({
      id: tag(entry, 'id').match(/:(\d+)$/)?.[1],
      sender: tag(entry, 'email').toLowerCase(),
      title: tag(entry, 'title'),
      time: Date.parse(tag(entry, 'issued')),
    }))
    .filter((m) => m.id && m.sender === SENDER && m.title === TITLE)
    .filter((m) => m.time >= since && !usedIds.includes(m.id))
    .sort((a, b) => b.time - a.time)[0]?.id ?? null;
}

// 메일 한 통의 본문에서 OTP를 읽는다. 학번과 섞이지 않도록 'OTP :' 바로 뒤만 보고,
// 서로 다른 번호가 여러 개면 어느 것이 맞는지 알 수 없으므로 읽지 않는다.
export function readOtp(html) {
  const codes = new Set([...html.matchAll(/OTP\s*:\s*(\d{6})(?!\d)/g)].map((m) => m[1]));
  return codes.size === 1 ? [...codes][0] : null;
}
