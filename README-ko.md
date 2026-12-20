# dumberize-quote-notion

노션에서 dumb quote(`'`, `"`)를 입력하면 smart quote(`‘’`, `“”`)로 자동 변환되는 것을 방지합니다.  

## Getting Started

```sh
git clone "<저장소-URL>" dumberize-notion-quote
cd dumberize-notion-quote
```

### 브라우저

1. `chrome://extensions`, `edge://extensions` 혹은 그에 상응하는 익스텐션 설정 페이지를 엽니다.
2. **개발자 모드**를 켜고 **압축해제된 확장 프로그램을 로드합니다**를 선택합니다.
3. 클론한 저장소의 [extension](extension) 폴더를 선택합니다. 설치 직후 확장이 활성화되므로 이미 열려 있는 노션 탭을 새로고침합니다.

#### 활성화 · 비활성화 · 삭제

| 작업 | 방법 |
| --- | --- |
| 활성화 | 확장 관리 페이지에서 **Straight Quotes for Notion** 스위치를 켜고 열려 있는 노션 탭을 새로고침합니다. |
| 비활성화 | 같은 스위치를 끄고 열려 있는 노션 탭을 새로고침합니다. 설치 항목은 유지되어 나중에 다시 켤 수 있습니다. |
| 재활성화 | 스위치를 다시 켜고 노션 탭을 새로고침합니다. |
| 삭제 | 확장 카드에서 **삭제**를 선택하고 확인한 뒤 열려 있는 노션 탭을 새로고침합니다. Chrome과 Edge에 각각 설치했다면 각 브라우저에서 삭제합니다. |

클론한 소스를 업데이트한 경우 확장 카드의 **새로고침**을 누른 뒤 노션 탭도 새로고침합니다. 확장은 [매니페스트](./extension/manifest.json)에 등록된 Notion 도메인에서 동작합니다.

### Windows용 Notion 앱

1. Notion 앱에서 **보기 → 개발자 도구 토글**을 선택하거나 **Ctrl+Shift+I**를 누릅니다. 
2. DevTools에서 **Sources → Snippets → New snippet**을 선택합니다.  
3. 스니펫 이름을 적절히(예: Straight Quotes for Notion) 지정합니다. 클론한 [straight-quotes.js](./extension/straight-quotes.js)를 복사하고 전체 내용을 스니펫 편집기에 붙여넣은 뒤 **Ctrl+S**로 저장합니다.  

### 활성화 · 비활성화 · 삭제

| 작업 | 방법 |
| --- | --- |
| 활성화 | 저장한 스니펫을 열고 **Ctrl+Enter**로 실행합니다. DevTools 콘솔에 `Straight Quotes for Notion: on`이 표시됩니다. |
| 비활성화 | 같은 Notion 창의 스니펫을 다시 **Ctrl+Enter**로 실행합니다. 콘솔에 `Straight Quotes for Notion: off`가 표시됩니다. 현재 상태를 모를 때는 Notion 페이지를 **Ctrl+Shift+R**로 새로고침하면 비활성 상태가 됩니다. |
| 재활성화 | 비활성 상태에서 저장한 스니펫을 **Ctrl+Enter**로 실행합니다. 콘솔에서 `Straight Quotes for Notion: on`을 확인하고 Notion 본문으로 돌아갑니다. |
| 삭제 | 실행 중이면 먼저 비활성화합니다. **Sources → Snippets**에서 저장한 스니펫을 우클릭하고 **Remove**(삭제)를 선택합니다. 여러 Notion 창에 적용했다면 나머지 창도 새로고침해 실행 중인 코드를 종료합니다. |

스니펫의 실행 상태는 실행한 Notion 창의 현재 페이지에 적용됩니다. DevTools를 닫아도 계속 동작하지만, 페이지를 새로고침하거나 앱을 재시작하면 다시 실행해야 합니다. 이전 버전을 이미 설치한 경우 Notion 창을 새로고침한 뒤 저장한 스니펫의 코드를 새 파일 내용으로 교체하고 저장합니다.
