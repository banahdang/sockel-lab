# Sockel(시뮬레이션) 리서치 62, 확인일 2026-12-31

## 요약
- A: 새 잠재 고객 7곳 (P-540 ~ P-546), `prospects-62.csv`.
- B: referensränta 2027 상반기(2027-01-01부터) **2,00 %**. Riksbank 공식 쪽에서 읽음(도구 요약).
- C: 벤치마크 **없음(미확인)**. 웹 호출 한도 때문에 후보 검색만 하고 어떤 쪽도 열지 못함.
- 웹 호출 30 / 30.

## A 잠재 고객
### 검색한 것
KKV Malmö, 스코네의 ateljéförening·공동작업장, KKV Göteborg·Bohuslän·Halmstad, 각 작업장 자체 사이트, 예테보리 ateljéförening, Kalmar·Blekinge·Småland·Halland의 작업장. 출발점: Region Skåne의 자원센터 보고서(2021), Malmö stad의 자원센터 쪽.

### 넣은 것
| id | 기관 | 읽은 것 |
| --- | --- | --- |
| P-540 | KKV Textiltryck Malmö | 자체 쪽 요약 |
| P-541 | KKV Grafik Malmö | 자체 쪽 요약 |
| P-542 | KKV Monumental Malmö | 자체 쪽 요약 |
| P-543 | KKV Nordvästra Skåne | 2021 보고서 요약 + 자체 링크 쪽 요약 |
| P-544 | KKAM Höganäs, Ateljén | 자체 쪽 요약 (P-44와 겹칠 수 있음) |
| P-545 | KKV Bohuslän | 제3자 목록 요약 |
| P-546 | Konstepidemin | 자체 쪽 요약 |

중복 확인: prospects.csv를 이름으로 grep(대소문자 무시). KKV·Textiltryck·Konstepidemin은 없었음. KKAM은 이름으로는 없으나 P-44 Höganäs Museum och Konsthall과 같은 조직·장소일 가능성이 큼 (추정).

### 넣지 않은 것
- Ifö Center (Bromölla): 이미 P-323.
- Formargruppen(P-64), Skånes konstförening(P-51): 이미 있음.
- Mediaverkstaden Skåne: 디지털 장비 작업장, 전시 개최를 확인하지 못함.
- ADDO, STPLN (Malmö): Malmö stad 쪽의 한 줄 설명만 있고 전시·연락 경로를 확인하지 못함. 호출 한도.

### 2027 날짜
- Textiltryck Malmö: 2027-02-13~14 blocktryck 강좌(전시 아님). https://www.textiltryckmalmo.se/galleri-textilkoll/
- Konstepidemin: Galleri Konstepidemin의 2027년 전시(공모 접수 2026-01-15~02-15, 개별 전시 날짜 없음). https://konstepidemin.se/en/galleri-konstepidemin-eng/save-the-date-open-call-2027 (저장본 요약)
- Textiltryck Julbazaar 2026-12-05~06 → 2027 추정. 같은 갤러리 쪽.
- KKAM: HDK-Valand 2026-10-03~11-08, Novembersalong 2026-11-14~12-30 → 2027 추정. https://kkam.nu/kalender/konsthallen-2026-2/
- 게시된 2027 open studio / konstrunda 날짜는 찾지 못함.

## B referensränta
출처: https://www.riksbank.se/sv/statistik/rantor-och-valutakurser/referensranta/ (Sveriges Riksbank, 가져오기 도구가 쪽의 뒷부분에서 옮긴 것)

| Datum | Referensränta (procent) |
| --- | --- |
| 2027-01-01 | 2,00 |
| 2026-07-01 | 2,00 |
| 2026-01-01 | 2,00 |

- 문장: "Gäller för perioden 1 januari – 30 juni 2027"
- 쪽 갱신 표시: "Uppdaterad 2026-12-30"
- 2027 상반기 2,00 %, 2026 하반기 2,00 %. 이전 회차의 "미게시"는 이제 해소됨.

## C 벤치마크
이번에는 **없음**. 마지막 호출 1회로 "hire exhibition plinths for students degree show plinth hire student discount"를 검색해 제목과 URL만 받음. 구성기·값 표시·주문 방법·선택지·학생 조건은 모두 미확인.

다음 회차에 열어 볼 후보(제외 목록에 없음, 미열람):
- https://cityfurniturehireltd.com/1100mm-white-exhibition-plinth-hire
- https://www.plinthsandpedestals.co.uk/
- https://www.dressityourself.co.uk/hire/venue-decoration/pedestal-plinth-hire/art-exhibition-display-plinths/

## 열람 실패 목록
오류로 실패한 열람은 없음. 온전히 받지 못한 것:
- https://keramisktcenter.se/ : "REDIRECT DETECTED: The URL redirects to a location that was not fetched automatically." (302 Found, https://kkam.nu/). 그 주소를 바로 열지 않고 검색 결과에 나온 kkam.nu 쪽을 열었음.
- https://www.riksbank.se/sv/statistik/rantor-och-valutakurser/referensranta/ : 첫 호출은 표 앞에서 잘림("the final 26954 were not read"). 도구가 안내한 offset 호출로 나머지를 읽음.

## 웹 호출 수
30 / 30 (검색과 열람 합계. A 26, B 3(검색 1 + 열람 2), C 검색 1).

## 찾지 못한 것
- C 벤치마크 전체.
- KKV Monumental, KKV Nordvästra Skåne의 대표 메일.
- Göteborg의 다른 KKV(판화·섬유 등), Halmstad·Borås, Småland·Blekinge·Kalmar의 공동작업장: 검색에서 후보 쪽이 나오지 않았거나 확인하지 못함.
- keramik-/glas-kollektivverkstad, Konsthantverkscentrum의 지역 사무소, 공예 길드 갤러리의 새 후보.
- 2027년 open studio / konstrunda / 봄 살롱의 게시 날짜.
