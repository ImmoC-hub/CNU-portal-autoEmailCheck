# 크롬 웹스토어 입력 문구

## 스토어 등록정보

**설명**

충남대학교 포털의 이메일 2차 인증번호를 Gmail에서 찾아 자동으로 입력합니다.

※ 개인이 만든 비공식 확장프로그램이며, 충남대학교와 관련이 없습니다.

■ 사용 방법
1. 설치 후 'Gmail 연결'을 누르고 인증 메일을 받는 계정을 연결합니다.
2. 포털에서 E-Mail 인증으로 로그인합니다.
3. 인증번호가 도착하면 자동으로 입력하고 확인을 누릅니다. (자동 확인은 끌 수 있습니다.)

■ 필요한 조건
- 포털 2차 인증 이메일이 Gmail로 등록되어 있어야 합니다.

■ 개인정보
- 포털 인증 메일만 검색하며, 메일과 인증번호를 저장하지 않습니다.
- 별도 서버가 없고, 개발자에게 어떤 정보도 전송되지 않습니다.

■ 주의
- 내 크롬을 쓸 수 있는 사람은 2차 인증도 통과할 수 있습니다. 화면 잠금을 켜고, 공용 PC에는 설치하지 마세요.

**카테고리**: 도구 / **언어**: 한국어

## 개인정보 보호 관행

**단일 목적**

충남대학교 포털의 이메일 2차 인증 화면에서, 사용자의 Gmail로 온 일회용 인증번호를 찾아 입력칸에 입력합니다.

**identity 사용 이유**

사용자가 직접 연결한 Google 계정으로 Gmail API를 읽기 전용으로 호출하기 위해 필요합니다. 포털이 보낸 인증 메일을 찾는 데만 사용합니다.

**storage 사용 이유**

'입력 후 확인 버튼까지 누르기' 설정과, 같은 인증번호를 다시 쓰지 않기 위한 메일 ID를 사용자의 브라우저에 저장합니다. 인증번호는 저장하지 않습니다.

**호스트 권한 사용 이유** (portal.cnu.ac.kr 콘텐츠 스크립트)

포털의 2차 인증 페이지(/proc/Login.eps)에서 인증번호 입력칸을 찾아 번호를 입력하고 확인 버튼을 누르기 위해 필요합니다. 다른 페이지에서는 실행되지 않습니다.

**원격 코드**: 사용하지 않음

**데이터 사용 체크**: 개인 식별 정보(이메일 주소), 인증 정보(인증번호), 개인 커뮤니케이션(이메일)

**개인정보처리방침 URL**: https://github.com/ImmoC-hub/CNU-portal-autoEmailCheck/blob/main/PRIVACY.md

## 심사용 테스트 안내

이 확장프로그램은 충남대학교 구성원의 포털 계정이 있어야 전체 기능을 확인할 수 있어 테스트 계정을 제공할 수 없습니다. 아이콘을 눌러 Gmail 연결과 연결 해제를 확인할 수 있습니다. 전체 소스 코드: https://github.com/ImmoC-hub/CNU-portal-autoEmailCheck

This extension fills in the one-time code emailed by Chungnam National University's portal (portal.cnu.ac.kr). A university account is required to reach the verification page, so we cannot provide test credentials. Gmail connect/disconnect can be tested from the toolbar popup.
