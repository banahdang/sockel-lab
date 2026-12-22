# Sockel: page for architects, exhibition designers and studios (draft, session 28)

Status: draft copy. Nothing here is published.

## Before using this copy: three things found in the site code

| # | Finding | Effect on the copy |
| --- | --- | --- |
| 1 | **Sizes snap to 10 mm, not 1 mm.** Every product has `step: 10`, and `normalise()` in `src/core/quote.ts` rounds typed values too: 403 becomes 400, 407 becomes 410. The site says "to the millimetre" in `src/i18n.tsx` lines 22, 170, 562 and 710. | This copy does not say "to the millimetre". A designer who types 403 would notice. Either change the step to 1 or correct those four lines. |
| 2 | **The order link carries pieces, sizes, thickness, finish and quantities only.** Edges, flat-pack or assembled, delivery or pickup, dates and notes are not in it (`src/core/cart.ts`, `orderToLink`). | The copy says what the link holds, and that the rest is chosen on the order page by whoever sends the request. It never says "the whole order". |
| 3 | **The public site may be behind.** The project log (session 27) says the live version is still session 24. DXF came in session 25, the spec sheet in 26, the order sheet and quantity in 27. | Publish this copy only together with, or after, that deployment. |

## 1. Page structure

Button targets are relative to the site root. Add `&lang=sv` to links used outside the site in Swedish.

### Block 1: Opening

| | English | Svenska |
| --- | --- | --- |
| Heading | You design. Your client orders. | Du ritar. Kunden beställer. |
| Body | Plinths, benches, cabinets and tables in birch plywood, made to your dimensions. Set the sizes and see the price at once. When the list is ready, send it to your client as a link. | Podier, bänkar, skåp och bord i björkplywood, tillverkade efter dina mått. Ange måtten och se priset direkt. När listan är klar skickar du den till kunden som en länk. |
| Button 1 | Start with a plinth → `/?p=podium` | Börja med ett podium → `/?p=podium` |
| Button 2 | Start with a model table → `/?p=table&w=1200&d=1000&h=450&t=18&f=raw` | Börja med ett modellbord → samma adress |

### Block 2: From your screen to your client's request

| | English | Svenska |
| --- | --- | --- |
| Heading | One link, no retyping | En länk, inget att skriva av |
| Body | Add the pieces to an order and choose "Copy link to this order". Your client opens the same pieces, sizes, finishes and quantities, checks them, fills in their own invoicing details and sends the request. Edges, flat-pack or assembled, and delivery or pickup are chosen on the order page, so tell your client what you have in mind. | Lägg möblerna i en beställning och välj "Kopiera länk till beställningen". Kunden får upp samma möbler, mått, ytbehandling och antal, kontrollerar dem, fyller i sina egna fakturauppgifter och skickar förfrågan. Kanter, platt paket eller monterat samt leverans eller hämtning väljs på beställningssidan, så berätta för kunden hur du har tänkt. |
| Button | Build an order → `/?p=podium` | Sätt ihop en beställning → `/?p=podium` |

### Block 3: Drawings and documents

| | English | Svenska |
| --- | --- | --- |
| Heading | Drawings for your own files | Ritningar till ditt eget underlag |
| Body | Download each piece as SVG or DXF, with front, side and top views in millimetres. There is a one-page specification for each piece and a one-page order sheet with quantities, totals and drawings. No login. | Ladda ner varje möbel som SVG eller DXF, med vyer framifrån, från sidan och uppifrån i millimeter. Det finns en specifikation på en sida för varje möbel och ett beställningsblad på en sida med antal, summor och ritningar. Du behöver inte logga in. |
| Button | Open a model table and its drawings → `/?p=table&w=1200&d=1000&h=450&t=18&f=raw` | Öppna ett modellbord med ritningar → samma adress |

### Block 4: Two places to start

| | English | Svenska |
| --- | --- | --- |
| Heading | A model table, or three plinths in three heights | Ett modellbord, eller tre podier i tre höjder |
| Body | The model table opens at 1200 × 1000 mm and 450 mm high, and you change it from there. On the plinth page, a set adds three heights to the order in one step. | Modellbordet öppnas i måtten 1200 × 1000 mm med höjden 450 mm, och du ändrar därifrån. På sidan för podier lägger du till tre höjder i beställningen på en gång. |
| Button 1 | Set up a model table → `/?p=table&w=1200&d=1000&h=450&t=18&f=raw` | Måttsätt ett modellbord → samma adress |
| Button 2 | See plinth sets → `/?p=podium` | Se set med podier → `/?p=podium` |

### Block 5: Material and finish

| | English | Svenska |
| --- | --- | --- |
| Heading | Birch plywood, visible edge | Björkplywood med synlig kant |
| Body | The material is birch plywood, grade BB/BB. Small knots, repairs in the veneer and some colour variation can show. Choose a factory finish, or order it unfinished and paint or oil it yourself. | Materialet är björkplywood i sortering BB/BB. Små kvistar, lagningar i faneret och viss färgvariation kan synas. Välj en färdig ytbehandling, eller beställ obehandlat och måla eller olja själv. |
| Button | Compare finishes on a plinth → `/?p=podium` | Jämför ytbehandlingar på ett podium → `/?p=podium` |

### Block 6: What the quote settles

| | English | Svenska |
| --- | --- | --- |
| Heading | An indicative price now, a quote before anything is agreed | Preliminärt pris nu, offert innan något bestäms |
| Body | Prices are shown ex VAT, and you can switch to incl. 25% VAT. The quote confirms the price, the lead time and the cost of delivery, or you can collect in the Malmö region. Delivery on a fixed day or a faster schedule can be requested, and is priced in the quote. | Priserna visas exkl. moms och kan växlas till inkl. 25 % moms. Offerten bekräftar pris, leveranstid och fraktkostnad, eller så hämtar ni själva i Malmöområdet. Leverans på en bestämd dag eller snabbare tillverkning går att önska och prissätts i offerten. |
| Button | Start a design → `/?p=podium` | Börja rita → `/?p=podium` |

Imagery: the site's own three-view drawing of the 1200 × 1000 × 450 table in block 3, and line drawings of the three plinths in block 4. No photos.

## 2. Headlines

| | English | Svenska | Rationale |
| --- | --- | --- | --- |
| **A (pick)** | You design. Your client orders. | Du ritar. Kunden beställer. | Names the two people and who does what. |
| B | Display furniture to your dimensions, with drawings for CAD | Utställningsmöbler i dina mått, med ritningar för CAD | Clearest for search and for someone who has never heard of Sockel, but leaves out the client. |
| C | One link from your design to your client's order | En länk från din design till kundens beställning | Describes the feature exactly, but "link" means little before the reader knows what is sold. |

Pick: A. It says why a designer would use the site instead of sending an e-mail, and the Swedish is the shorter and stronger of the two. It does not name the product, so the first body sentence must follow directly. Use B as the page title for search engines.

## 3. Compact block for the home page

| | English | Svenska |
| --- | --- | --- |
| Title | You design. Your client orders. | Du ritar. Kunden beställer. |
| Sentence | Set the sizes, see the price, download drawings for CAD, then send your client one link to the pieces and quantities, ready to check and request. | Ange måtten, se priset, ladda ner ritningar för CAD och skicka en länk till kunden, som kontrollerar möblerna och antalen och själv skickar förfrågan. |
| Link | Start with a model table | Börja med ett modellbord |
| Target | `/?p=table&w=1200&d=1000&h=450&t=18&f=raw` | same |

## 4. Search phrases (suggestions, not measured volumes)

| # | Phrase | Language | Block that answers it |
| --- | --- | --- | --- |
| 1 | modellbord arkitekt | SV | 4 |
| 2 | bord för arkitekturmodell | SV | 4 |
| 3 | podium efter mått björkplywood | SV | 1, 5 |
| 4 | utställningspodium ritning dxf | SV | 3 |
| 5 | utställningsmöbler efter mått pris | SV | 1, 6 |
| 6 | architectural model table plywood | EN | 4 |
| 7 | custom plywood plinth price | EN | 1, 6 |
| 8 | exhibition plinth dxf drawing | EN | 3 |
| 9 | made to measure display plinth sweden | EN | 1, 6 |

## 5. Social drafts (Swedish, not to be published by Claude)

**LinkedIn**

> Till dig som ritar utställningar eller behöver ett bord till en arkitekturmodell.
>
> På Sockel anger du måtten på podier, bänkar, skåp och bord i björkplywood och ser ett preliminärt pris direkt. Ritningarna laddar du ner som SVG eller DXF, utan att logga in.
>
> När listan är klar skickar du en länk till kunden, som kontrollerar möblerna, fyller i sina fakturauppgifter och skickar förfrågan. Pris och leveranstid bekräftas i offerten.
>
> [länk]

**Instagram**

> Modellbord i björkplywood, 1200 × 1000 × 450 mm. Ändra måtten, se ett preliminärt pris och ladda ner ritningen som DXF. Skicka sedan länken till kunden. Bilden är en ritning, inte ett foto. Länk i profilen.

## 6. Self-critique

| Weakness | What would fix it |
| --- | --- |
| **Nothing shows that a piece has been built.** The copy describes a tool, and a designer who puts their name on a specification will want to see joints, edges and surface. | Photos of one finished plinth and one model table: whole piece, a corner close up, and raw next to finished plywood. |
| **It is silent on weight.** An architect asks what the table carries before asking about DXF, and the page gives no answer. | A documented load test of the 1200 × 1000 table and one plinth, with method, load and measured deflection. Until then, a line inviting the reader to state the object's weight in the request. |
| **The main promise is unproven.** "Your client orders" assumes that clients accept a link from their designer. We have not seen it happen. | One real order made this way, with permission to name the studio and client and to state the pieces, quantity and actual lead time. |

## 7. 사장님께 드리는 메모

- **제목**: "Du ritar. Kunden beställer."(당신이 그리고, 고객이 주문합니다)를 골랐습니다. 설계자는 보통 돈을 내는 사람이 아니므로, 누가 무엇을 하는지를 먼저 말합니다.
- **밀리미터**: 사이트는 "밀리미터 단위로 조절"이라고 말하지만 실제로는 10 mm 단위로 맞춰집니다(403을 넣으면 400). 그래서 이 글에는 그 말을 쓰지 않았습니다. 단위를 1 mm로 바꾸거나 사이트 문구를 고쳐야 합니다.
- **링크에 담기는 것**: 품목, 치수, 두께, 마감, 수량만 담깁니다. 모서리, 포장, 배송은 고객이 주문 화면에서 고르므로 "주문 전체"라고 쓰지 않았습니다.
- **공개 시점**: 기록에 따르면 공개된 사이트는 아직 24차 버전이라 DXF, 사양서, 주문서가 없습니다. 배포가 된 뒤에 이 글을 올려야 합니다.
- **스웨덴어**: 영어를 옮기지 않고 따로 썼습니다. 설계자는 "du"로 부르고, 용어는 사이트와 맞췄습니다(podium, beställningsblad, förfrågan). 공개 전에 스웨덴어 원어민이 한 번 읽어 보는 것이 좋습니다.
- **넣지 않은 것**: 하중 수치, 납품 사례, 납기 주수, 할인, 회사 정보. 납기는 "견적에서 확정"으로만 썼습니다.
- **먼저 할 일**: 첫 화면에는 3번의 짧은 블록만 넣고, 전체 페이지는 실물 사진이 생긴 뒤에 만드는 것을 권합니다.
- LinkedIn과 Instagram 글은 초안이며 게시하지 않았습니다.
