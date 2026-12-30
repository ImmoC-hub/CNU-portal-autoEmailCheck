# 개인정보처리방침

**충남대 포털 OTP 자동 입력 (비공식)** 크롬 확장프로그램에 적용됩니다. (시행일: 2026년 12월 30일)

## 요약

개발자는 사용자의 개인정보를 수집하거나 저장하지 않습니다. 별도 서버가 없으며, 모든 처리는 사용자의 크롬 안에서 이루어집니다.

## 처리하는 정보

| 정보 | 목적 | 보관 |
|---|---|---|
| 포털 인증 메일의 발신자, 제목, 받은 시각, 미리보기(인증번호 포함) | 인증번호를 찾아 포털 입력칸에 입력 | 저장하지 않음 |
| 이미 사용한 메일의 ID | 같은 인증번호를 다시 쓰지 않기 위함 | 사용자의 크롬에만 저장, 크롬을 끄면 삭제 |
| 연결된 Gmail 주소 | 확장프로그램 화면에 표시 | 저장하지 않음 |
| 자동 클릭 설정 | 사용자 설정 유지 | 사용자의 크롬에만 저장, 확장프로그램을 삭제하면 삭제 |

Gmail 접근 토큰은 크롬이 관리하며, Gmail API를 호출할 때만 사용합니다.

## Gmail 권한

Gmail 읽기 권한(`gmail.readonly`)을 요청합니다. 이 권한은 메일함 전체를 읽을 수 있지만, 확장프로그램은 `cnuportal@cnu.ac.kr`이 보낸 `임시 OTP` 메일만 검색합니다. 메일을 보내거나 수정하거나 삭제하지 않습니다.

## 제3자 제공

인증번호는 사용자가 로그인 중인 충남대학교 포털 페이지에만 입력됩니다. 그 밖의 제3자에게 정보를 판매하거나 전송하지 않으며, 광고나 신용 평가, 인공지능 학습에 사용하지 않습니다.

이 확장프로그램이 Google API에서 받은 정보를 사용하고 다른 앱으로 전송하는 것은 제한적 사용 요건을 포함한 [Google API 서비스 사용자 데이터 정책](https://developers.google.com/terms/api-services-user-data-policy)을 준수합니다.

The use of information received from Google APIs will adhere to the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), including the Limited Use requirements.

## 연결 해제와 삭제

확장프로그램 아이콘의 **연결 해제** 또는 [Google 계정의 연결된 앱](https://myaccount.google.com/connections)에서 언제든 접근을 끊을 수 있습니다. 확장프로그램을 삭제하면 저장된 설정도 삭제됩니다.

## 문의

[GitHub Issues](https://github.com/ImmoC-hub/CNU-portal-autoEmailCheck/issues)로 문의해 주세요. 공개 게시판이므로 개인정보는 적지 마세요.
