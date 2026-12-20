// Builds docs/dashboard/index.html and docs/DASHBOARD.md from docs/dashboard/data.json
// and docs/prospects.csv. Run: node scripts/build-dashboard.mjs
import { readFileSync, writeFileSync } from 'node:fs'

const d = JSON.parse(readFileSync('docs/dashboard/data.json', 'utf8'))
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function parseCsv(text) {
  const rows = []; let row = [], cell = '', q = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++ } else if (c === '"') q = false; else cell += c }
    else if (c === '"') q = true
    else if (c === ',') { row.push(cell); cell = '' }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = '' }
    else if (c !== '\r') cell += c
  }
  if (cell || row.length) { row.push(cell); rows.push(row) }
  return rows
}
const csv = parseCsv(readFileSync('docs/prospects.csv', 'utf8'))
const head = csv[0], prospects = csv.slice(1).filter((r) => r.length > 1)
const col = (name) => head.indexOf(name)
const pCols = ['id', '기관', '도시', '세그먼트', '유형', '공개 연락 경로', '적합도와 이유', '상태', '다음 행동']

const scored = d.sessions.filter((s) => typeof s.score === 'number')
const best = scored.reduce((a, b) => (b.score > (a?.score ?? -1) ? b : a), null)
const statusClass = { 진행: 'ok', 시작: 'new', 주의: 'warn', 막힘: 'bad' }
const maxCount = Math.max(1, ...d.pipeline.map((p) => p.count))

const html = `<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sockel 운영 대시보드</title>
<meta name="claude:search" content="Sockel 합판 전시가구 사업 시뮬레이션의 운영 대시보드. 현재 단계, 핵심 지표, 가상 영업 파이프라인, 업무별 상태, 결정 필요 사항, 세션별 방향과 성과, 잠재 고객 목록을 한 화면에서 본다. 상태판, 진행 현황, status board.">
<style>
:root{--bg:#f7f6f3;--card:#fff;--ink:#1d1c1a;--mute:#6d6a64;--line:#e4e1da;--acc:#8a5a2b;--ok:#2f7d4f;--warn:#b7791f;--bad:#b23b3b;--new:#3b6ea8}
@media (prefers-color-scheme:dark){:root{--bg:#161513;--card:#201f1c;--ink:#f0ede6;--mute:#a09c93;--line:#34322d;--acc:#d9a56b;--ok:#6fc08f;--warn:#e0b05a;--bad:#e57f7f;--new:#8db4e2}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.55 system-ui,-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif}
main{max-width:1080px;margin:0 auto;padding:24px 16px 64px}h1{font-size:22px;margin:0}h2{font-size:15px;margin:32px 0 10px;color:var(--mute);font-weight:600;letter-spacing:.02em}
.card{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:14px 16px}.mute{color:var(--mute);font-size:13px}
.grid{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}.big{font-size:20px;font-weight:650;margin:2px 0}
.tag{display:inline-block;font-size:12px;padding:1px 8px;border-radius:99px;border:1px solid currentColor}.ok{color:var(--ok)}.warn{color:var(--warn)}.bad{color:var(--bad)}.new{color:var(--new)}
.sim{font-size:12px;color:var(--warn);border:1px solid var(--warn);border-radius:6px;padding:2px 8px;margin-left:8px;vertical-align:middle}
table{width:100%;border-collapse:collapse;font-size:13.5px}th,td{text-align:left;padding:7px 8px;border-bottom:1px solid var(--line);vertical-align:top}th{color:var(--mute);font-weight:600}
.scroll{overflow-x:auto}.bar{height:8px;background:var(--acc);border-radius:4px;min-width:4px}ul{margin:0;padding-left:18px}li{margin:3px 0}
.tl{display:grid;gap:10px}.tl .card{display:grid;grid-template-columns:64px 1fr auto;gap:12px;align-items:start}.num{font-size:22px;font-weight:700;color:var(--acc)}.score{font-size:18px;font-weight:650;white-space:nowrap}
</style></head><body><main>
<h1>Sockel 운영 대시보드 <span class="sim">시뮬레이션</span></h1>
<p class="mute">갱신 ${esc(d.updated)} · 6시간마다 운영 세션이 갱신 · 고객·주문·목공소 관련 숫자는 가정이며 실제 거래가 아님</p>

<h2>현재 시점</h2>
<div class="card"><div class="mute">${esc(d.now.phase)}</div><div class="big">${esc(d.now.headline)}</div><div><b>이번 방향</b> ${esc(d.now.direction)}</div></div>

<h2>핵심 지표</h2>
<div class="grid">${d.kpis.map((k) => `<div class="card"><div class="mute">${esc(k.label)}</div><div class="big">${esc(k.value)}</div><div class="mute">${esc(k.note)}</div></div>`).join('')}</div>

<h2>가상 영업 파이프라인 (참고, 18차에서 멈춤)</h2>
<div class="card scroll"><table><tr><th>단계</th><th>건수</th><th style="width:30%"></th><th>내용</th></tr>${d.pipeline.map((p) => `<tr><td>${esc(p.stage)}</td><td>${p.count}</td><td>${p.count ? `<div class="bar" style="width:${(p.count / maxCount) * 100}%"></div>` : ''}</td><td>${esc(p.note)}</td></tr>`).join('')}</table></div>

<h2>업무별 상태</h2>
<div class="card scroll"><table><tr><th>업무</th><th>상태</th><th>지금</th><th>다음</th></tr>${d.workstreams.map((w) => `<tr><td><b>${esc(w.name)}</b></td><td><span class="tag ${statusClass[w.status] || 'new'}">${esc(w.status)}</span></td><td>${esc(w.now)}</td><td>${esc(w.next)}</td></tr>`).join('')}</table></div>

<h2>YJ의 결정이 필요한 것 (${d.decisions.length})</h2>
<div class="card"><ul>${d.decisions.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>

<h2>막힌 것 (${d.blocked.length})</h2>
<div class="card"><ul>${d.blocked.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>

<h2>세션별 방향과 성과 (최신순, 점수는 다음 세션이 채점 · 25점 만점)</h2>
<div class="tl">${[...d.sessions].reverse().map((s) => `<div class="card"><div><div class="num">${s.n}차</div><div class="mute">${esc(s.time)}</div></div><div><b>${esc(s.direction)}</b><ul>${s.wins.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></div><div class="score">${typeof s.score === 'number' ? `${s.score}${best && best.n === s.n ? ' ★' : ''}` : '<span class="mute">미채점</span>'}</div></div>`).join('')}</div>

<h2>잠재 고객 (${prospects.length}곳)</h2>
<div class="card scroll"><table><tr>${pCols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${prospects.map((r) => `<tr>${pCols.map((c) => `<td>${esc(r[col(c)])}</td>`).join('')}</tr>`).join('')}</table></div>
<p class="mute">연락 경로는 기관의 공개 대표 주소만 기재. 구매 담당 역할은 추정. 상세와 출처는 저장소 docs/prospects.csv.</p>
</main></body></html>
`
writeFileSync('docs/dashboard/index.html', html)

const md = `# Sockel 운영 대시보드 (시뮬레이션)

갱신 ${d.updated}. 고객·주문·목공소 관련 숫자는 가정이며 실제 거래가 아니다.

## 현재 시점
- 단계: ${d.now.phase}
- ${d.now.headline}
- 이번 방향: ${d.now.direction}

## 핵심 지표
| 지표 | 값 | 비고 |
| --- | --- | --- |
${d.kpis.map((k) => `| ${k.label} | ${k.value} | ${k.note} |`).join('\n')}

## 가상 영업 파이프라인 (참고, 18차에서 멈춤)
| 단계 | 건수 | 내용 |
| --- | --- | --- |
${d.pipeline.map((p) => `| ${p.stage} | ${p.count} | ${p.note} |`).join('\n')}

## 업무별 상태
| 업무 | 상태 | 지금 | 다음 |
| --- | --- | --- | --- |
${d.workstreams.map((w) => `| ${w.name} | ${w.status} | ${w.now} | ${w.next} |`).join('\n')}

## YJ의 결정이 필요한 것
${d.decisions.map((x) => `- ${x}`).join('\n')}

## 막힌 것
${d.blocked.map((x) => `- ${x}`).join('\n')}

## 세션별 방향과 성과 (최신순, 25점 만점, 다음 세션이 채점)
| 세션 | 시각(UTC) | 방향 | 성과 | 점수 |
| --- | --- | --- | --- | --- |
${[...d.sessions].reverse().map((s) => `| ${s.n}차 | ${s.time} | ${s.direction} | ${s.wins.join(' / ')} | ${typeof s.score === 'number' ? s.score : '미채점'} |`).join('\n')}

## 잠재 고객 (${prospects.length}곳)
| ${pCols.join(' | ')} |
| ${pCols.map(() => '---').join(' | ')} |
${prospects.map((r) => `| ${pCols.map((c) => String(r[col(c)] ?? '').replace(/\|/g, '/')).join(' | ')} |`).join('\n')}
`
writeFileSync('docs/DASHBOARD.md', md)
console.log('dashboard built:', d.sessions.length, 'sessions,', prospects.length, 'prospects')
