# Netlify Forms: 알림 메일 · CSV · 제출 JSON

확인일 2026-12-30. 인용문은 WebFetch가 옮긴 것(저장본)임.

## 1. 알림 메일의 모양: **미확인**
- 알림 설정 문서 https://docs.netlify.com/manage/forms/notifications 는 **열람하지 못함**(아래 열람 실패). "name: value" 줄인지, 라벨 대문자 표기, 제목 형식 모두 미확인.
- 제출 문서 https://docs.netlify.com/manage/forms/submissions/ 에는 메일 형식 설명이 없음. 알림은 "To do so, visit our [form notifications] page." 로 넘김. 첨부 파일 링크는 "accessible in the Netlify app, in email notifications, in CSV exports, and from our API."
- 참고(포럼의 사용자 경험, 공식 문서 아님): https://answers.netlify.com/t/fields-missing-from-forms-notification-email/45585
  - 알림 메일이 "stopped including most of the fields in the email body"
  - 관리 화면에서 "the values are captured but not the field names"
  - 해결: 각 입력칸을 글자가 있는 label로 감쌈. "Netlify doesn't fall back to using the input name attribute. It just kinda fails." (사용자의 관찰)
  - Netlify 직원이 다른 글을 인용: "Basically wrapping the label element around your input field indicates which input field that label is for."
  - 작성 시점 미확인. 지금도 그런지는 미확인. 다만 폼의 input마다 label을 연결해 두었는지 점검할 만함.

## 2. CSV 내보내기
- 공식(https://docs.netlify.com/manage/forms/submissions/): "You can export verified form submissions to a CSV file. From the **Forms** tab, select the form you want to export, then select **Download as CSV** near the top of the form detail page."
- 확인(verified)된 제출만 내보냄(위 문장 기준). 스팸은 목록에서 따로 전환해 봄.
- **열 이름·순서·날짜 형식: 미확인**

## 3. 제출 JSON (API / webhook)
- 공식: "You can use the [API](https://docs.netlify.com/api-and-cli-guides/api-guides/get-started-with-api#forms) to get verified/spam submissions, delete submissions, delete forms, and more." (API 안내 쪽 자체는 열람하지 않음)
- 포럼의 사용자가 올린 submission-created 예(직원 글 아님, 값은 지워짐): https://answers.netlify.com/t/submission-created-payload-example/30054
  - 최상위 키: `number`, `title`, `email`, `name`, `first_name`, `last_name`, `company`, `summary`, `body`, `data`, `created_at`, `human_fields`, `ordered_human_fields`, `id`, `form_id`, `site_url`, `form_name`
  - `data`, `human_fields`, `ordered_human_fields` 의 **내부 구조는 미확인**(접힌 자리표시)
  - 게시 시점 미확인: 현행 payload와 같은지 미확인

## 확인하는 방법 (제안)
자기 사이트의 폼에 시험 제출을 한 번 해서 받은 메일·CSV·JSON을 보는 것이 가장 확실함(이번 조사에서는 하지 않음: 읽기 전용).

## 열람 실패
- https://docs.netlify.com/manage/forms/notifications
  - `{"error_type":"PROVENANCE_REQUIRED","source":"target","message":"The user did not answer an earlier permission request in time, so the request for this URL was not sent to them. Do not retry. Continue without this page and report the blocked URL in your findings."}`
