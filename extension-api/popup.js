const $ = (id) => document.getElementById(id);
const ERRORS = {
  login: '인증 메일을 받는 Gmail 계정을 연결해 주세요.',
  denied: 'Gmail 읽기 권한이 없어요. 다시 연결하면서 권한을 허용해 주세요.',
  network: 'Gmail에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.',
};
let next;

function render({ address, error }) {
  $('status').textContent = address ? `연결됨: ${address}` : ERRORS[error] ?? ERRORS.login;
  next = address || error === 'denied' ? 'disconnect' : 'connect';
  $('toggle').textContent = next === 'connect' ? 'Gmail 연결' : '연결 해제';
  $('toggle').hidden = false;
}

const send = async (type) => {
  $('toggle').disabled = true;
  render(await chrome.runtime.sendMessage({ type }));
  $('toggle').disabled = false;
};

$('toggle').addEventListener('click', () => send(next));
send('status');

chrome.storage.local.get('autoSubmit').then(({ autoSubmit = true }) => { $('autoSubmit').checked = autoSubmit; });
$('autoSubmit').addEventListener('change', (e) => chrome.storage.local.set({ autoSubmit: e.target.checked }));
