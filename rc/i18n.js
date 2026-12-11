/* Shared UI localisation. CAD identifiers, filenames and geometry are never translated. */
(() => {
  'use strict';
  const languages = ['en', 'zh-CN', 'ja', 'ko'];
  const dictionary = new Map();
  const add = (en, zh, ja, ko) => dictionary.set(en, [en, zh, ja, ko]);
  const rows = `
Language|语言|言語|언어
Skip to content|跳至内容|コンテンツへ移動|본문으로 이동
Main navigation|主导航|メインナビゲーション|주 탐색
Model|模型|モデル|모델
Concepts|设计概念|コンセプト|콘셉트
Exterior files|外壳文件|外装ファイル|외장 파일
Files|文件|ファイル|파일
Download exterior|下载外壳|外装をダウンロード|외장 다운로드
Download STEP|下载 STEP|STEP をダウンロード|STEP 다운로드
Website appearance|网站外观|サイトの外観|웹사이트 테마
Light theme|浅色主题|ライトテーマ|밝은 테마
Dark theme|深色主题|ダークテーマ|어두운 테마
System theme|跟随系统|システム設定|시스템 테마
Light|浅色|ライト|밝게
Dark|深色|ダーク|어둡게
System|系统|システム|시스템
3D models|3D 模型|3D モデル|3D 모델
Small scale.|小巧比例。|小さなスケール。|작은 크기.
Sharp lines.|利落线条。|シャープなライン。|날렵한 라인.
attitude.|鲜明个性。|際立つ個性。|뚜렷한 개성.
character.|独特风格。|独自のスタイル。|독특한 스타일.
spirit.|竞速精神。|走りの精神。|레이싱 정신.
Body paint colors|车身颜色|ボディカラー|차체 색상
Selected body color|当前车身颜色|選択したボディカラー|선택한 차체 색상
Grey|灰色|グレー|회색
Klein blue|克莱因蓝|クラインブルー|클라인 블루
Green|绿色|グリーン|초록색
Red|红色|レッド|빨간색
Yellow|黄色|イエロー|노란색
Black|黑色|ブラック|검은색
Silver|银色|シルバー|은색
White|白色|ホワイト|흰색
Explore the model|查看模型|モデルを見る|모델 살펴보기
Parts & assembly|零件与装配|パーツと組み立て|부품 및 조립
Adjust dimensions|调整尺寸|寸法を調整|치수 조정
TRACK / BLUE FINISH|TRACK / 蓝色涂装|TRACK / ブルー仕上げ|TRACK / 파란색 마감
Preview mode|预览模式|プレビューモード|미리보기 모드
Full car|整车|車体全体|전체 차량
Shell only|仅外壳|外装のみ|외장만
Inside only|仅内部|内部のみ|내부만
Loading 3D model…|正在加载 3D 模型…|3D モデルを読み込み中…|3D 모델 불러오는 중…
Loading internal assembly…|正在加载内部总成…|内部アセンブリを読み込み中…|내부 조립체 불러오는 중…
Loading full car preview…|正在加载整车预览…|車体全体を読み込み中…|전체 차량 불러오는 중…
Loading shell preview…|正在加载外壳预览…|外装を読み込み中…|외장 불러오는 중…
Loading inside-only preview…|正在加载内部预览…|内部を読み込み中…|내부 불러오는 중…
Camera controls|视角控制|カメラ操作|카메라 제어
View|视角|表示|보기
Camera view|相机视角|カメラの視点|카메라 시점
Front|前视图|前面|정면
Rear|后视图|後面|후면
Side|侧视图|側面|측면
Top|俯视图|上面|윗면
Reset view|重置视角|視点をリセット|시점 초기화
Hide bodywork|隐藏车身|ボディを非表示|차체 숨기기
Show bodywork|显示车身|ボディを表示|차체 표시
Exploded view animation|爆炸图动画|分解アニメーション|분해도 애니메이션
Explode|展开|分解|분해
Assemble|合拢|組み立て|조립
Pause|暂停|一時停止|일시정지
Exploded view|爆炸图|分解図|분해도
Exploded view progress|展开程度|分解の進行度|분해 진행도
Drag to orbit|拖动以旋转|ドラッグで回転|드래그하여 회전
Scroll to zoom|滚动以缩放|スクロールで拡大・縮小|스크롤하여 확대·축소
Drag to orbit · Scroll to zoom|拖动以旋转 · 滚动以缩放|ドラッグで回転 · スクロールで拡大・縮小|드래그하여 회전 · 스크롤하여 확대·축소
Bodywork hidden · Drag to inspect chassis|车身已隐藏 · 拖动查看底盘|ボディ非表示 · ドラッグしてシャーシを確認|차체 숨김 · 드래그하여 섀시 확인
Exterior + wheels separate · Chassis fixed|外壳与车轮分离 · 底盘固定|外装とホイールを分解 · シャーシ固定|외장과 바퀴 분리 · 섀시 고정
Shell + original internals separate|外壳与原装内部零件分离|外装と元の内部パーツを分解|외장과 기존 내부 부품 분리
Shell, lamps and separate inserts|外壳、灯具及独立嵌件|外装・ライト・独立インサート|외장, 조명 및 별도 삽입 부품
Inside only · Drag to inspect chassis|仅内部 · 拖动查看底盘|内部のみ · ドラッグしてシャーシを確認|내부만 · 드래그하여 섀시 확인
3D unavailable — showing CAD previews|3D 无法加载 — 显示 CAD 预览|3D を表示できません — CAD プレビューを表示|3D 사용 불가 — CAD 미리보기 표시
Use the buttons to explore each view|使用按钮切换视角|ボタンで各視点を確認|버튼으로 시점 전환
Appearance concepts|外观概念|外観コンセプト|외관 콘셉트
The original|原始设计|オリジナル|오리지널
The Track|Track 设计|Track の|Track의
The Rally|Rally 设计|Rally の|Rally의
The Retro GT|Retro GT 设计|Retro GT の|Retro GT의
A Formula|Formula 设计|Formula の|Formula의
direction.|设计方向。|デザインの方向性。|디자인 방향.
silhouette.|车身轮廓。|シルエット。|실루엣.
Open full-size board|打开完整展示图|フルサイズのボードを開く|전체 크기 보드 열기
Open full-size CAD board|打开完整 CAD 展示图|フルサイズの CAD ボードを開く|전체 크기 CAD 보드 열기
Open CAD board|打开 CAD 展示图|CAD ボードを開く|CAD 보드 열기
Separate windows, concealed glue seats|独立车窗，隐藏式粘接面|独立した窓と隠れた接着面|별도 창문과 숨겨진 접착면
Separate headlights, fitted inside|独立前灯，从内部安装|内側から取り付ける独立ヘッドライト|안쪽에서 장착하는 별도 전조등
Explore the refined original|查看优化的原始设计|改良したオリジナルを見る|개선된 오리지널 보기
Explore the fitted Track CAD|查看 Track 装配 CAD|Track の組み付け CAD を見る|Track 조립 CAD 보기
Explore the Formula CAD|查看 Formula CAD|Formula の CAD を見る|Formula CAD 보기
Explore the Rally CAD|查看 Rally CAD|Rally の CAD を見る|Rally CAD 보기
Explore the Retro GT CAD|查看 Retro GT CAD|Retro GT の CAD を見る|Retro GT CAD 보기
View approved styling reference|查看已确认的造型参考|承認済みの参考デザインを見る|승인된 스타일 참고 보기
Approved Rally styling study|已确认的 Rally 造型研究|承認済み Rally デザイン案|승인된 Rally 스타일 연구
Approved Retro GT styling study|已确认的 Retro GT 造型研究|承認済み Retro GT デザイン案|승인된 Retro GT 스타일 연구
Cybertruck inspired.|灵感源自 Cybertruck。|Cybertruck から着想。|Cybertruck에서 영감을 받은 디자인.
Built around your chassis|围绕您的底盘设计|シャーシに合わせた設計|섀시에 맞춘 설계
Explore the Cybertruck-inspired model|查看 Cybertruck 风格模型|Cybertruck 風モデルを見る|Cybertruck 스타일 모델 보기
Exterior parts.|外壳零件。|外装パーツ。|외장 부품.
Ready for your mounting design.|为您的安装方案做好准备。|取り付け設計に対応。|장착 설계를 위한 준비.
EXTERIOR ONLY|仅外壳|外装のみ|외장 전용
Exterior design|外壳设计|外装デザイン|외장 디자인
Download exterior files|下载外壳文件|外装ファイルをダウンロード|외장 파일 다운로드
All designs|所有设计|すべてのデザイン|모든 디자인
Exterior print pieces|外壳打印零件|外装の印刷パーツ|외장 출력 부품
Largest part span|最大零件跨度|最大パーツ寸法|가장 큰 부품 길이
Shell and lamp pieces|外壳与灯具零件|外装とライトのパーツ|외장 및 조명 부품
Exterior part sizes and files|外壳零件尺寸与文件|外装パーツの寸法とファイル|외장 부품 치수 및 파일
Part|零件|パーツ|부품
Mounting left to you.|安装方案由您设计。|取り付け方法は自由に設計。|장착 방법은 직접 설계하세요.
Take the|继续探索|さらに|디자인을
design further.|设计可能。|デザインを発展。|발전시켜 보세요.
SIX SOPHIRC DESIGNS|六款 SOPHIRC 设计|6 種の SOPHIRC デザイン|SOPHIRC 디자인 6종
All exterior-only kits|全部外壳套件|すべての外装キット|모든 외장 키트
Supplied CAD and color-only finish|原始 CAD 与仅改色版本|元の CAD と色のみ変更した仕上げ|제공된 CAD 및 색상만 변경한 마감
Original supplied assembly|原始总成|元のアセンブリ|기존 제공 조립체
Your original STEP, unchanged.|原始 STEP，未经修改。|元の STEP を変更せず収録。|원본 STEP, 변경 없음.
Original with SophiRC finish|SophiRC 配色的原始设计|SophiRC 仕上げのオリジナル|SophiRC 마감 오리지널
Color-only finish; original geometry and positions.|仅更改颜色，保留原始几何与位置。|色のみ変更。形状と位置は元のまま。|색상만 변경. 형상과 위치는 원본 유지.
Original concept board|原始概念展示图|オリジナルのコンセプトボード|오리지널 콘셉트 보드
Three views of the original geometry.|原始几何的三视图。|元の形状の三面図。|원본 형상의 3면도.
Source verification|源文件验证|ソース検証|원본 검증
Original file hash and baseline checks.|原始文件哈希与基准检查。|元ファイルのハッシュと基準検査。|원본 파일 해시 및 기준 검사.
Exterior panels and visible lamps · mounts omitted|外壳面板与可见灯具 · 不含安装件|外装パネルとライト · マウントなし|외장 패널과 조명 · 마운트 제외
Exterior-only STEP + STL files|外壳 STEP + STL 文件|外装専用 STEP + STL ファイル|외장 전용 STEP + STL 파일
Individual STEP parts|独立 STEP 零件|個別 STEP パーツ|개별 STEP 부품
Modular print kit|模块化打印套件|モジュール式印刷キット|모듈식 출력 키트
Assembly instructions|装配说明|組み立て説明書|조립 설명서
CAD verification|CAD 验证|CAD 検証|CAD 검증
Two body sections and separate inserts|两段车身与独立嵌件|2 分割ボディと独立インサート|2분할 차체 및 별도 삽입 부품
Cybertruck-inspired exterior STEP + STL|Cybertruck 风格外壳 STEP + STL|Cybertruck 風外装 STEP + STL|Cybertruck 스타일 외장 STEP + STL
Illustrated assembly guidebook|图解装配手册|図解組み立てガイド|그림 조립 가이드
Open Track design lab — adjust length, width and height|打开 Track 设计工具 — 调整长宽高|Track 設計ツールを開く — 長さ・幅・高さを調整|Track 설계 도구 열기 — 길이·너비·높이 조정
Where the project stands|项目当前状态|プロジェクトの現状|프로젝트 현황
Wheelbase|轴距|ホイールベース|축간거리
Printed exterior parts|外壳打印零件|外装の印刷パーツ|외장 출력 부품
Original exterior components|原始外壳零件|元の外装部品|기존 외장 부품
Original components|原始零件|元の部品|기존 부품
Chassis & mounts|底盘与安装件|シャーシとマウント|섀시 및 마운트
Omitted|不包含|含まれません|제외됨
Preserved components|保留零件|保持した部品|유지된 부품
CAD format|CAD 格式|CAD 形式|CAD 형식
Modular PLA prototype|模块化 PLA 原型|モジュール式 PLA 試作|모듈식 PLA 시제품
Physical fit tests required|需要实物装配测试|実物での適合確認が必要|실물 장착 테스트 필요
Original geometry · Refined finish|原始几何 · 优化配色|元の形状 · 改良した仕上げ|원본 형상 · 개선된 마감
Exterior-only CAD · Mounting left to you|仅外壳 CAD · 自行设计安装方案|外装専用 CAD · 取り付けは自由設計|외장 전용 CAD · 장착은 직접 설계
Appearance Concepts|外观概念|外観コンセプト|외관 콘셉트
Assembly|装配|組み立て|조립
Design Files|设计文件|設計ファイル|설계 파일
← Back to car|← 返回车辆|← 車両へ戻る|← 차량으로 돌아가기
Live proportions · prototype|实时比例 · 原型|リアルタイム寸法 · 試作|실시간 비율 · 시제품
Adjust the exterior in millimetres. The chassis and wheels stay fixed.|以毫米调整外壳尺寸。底盘与车轮保持固定。|外装をミリ単位で調整します。シャーシとホイールは固定です。|외장 치수를 밀리미터 단위로 조정합니다. 섀시와 바퀴는 고정됩니다.
Design|设计|デザイン|디자인
Reset dimensions|重置尺寸|寸法をリセット|치수 초기화
Preview|预览|プレビュー|미리보기
Loading current model…|正在加载当前模型…|現在のモデルを読み込み中…|현재 모델 불러오는 중…
Live preview only.|仅实时预览。|リアルタイムプレビューのみ。|실시간 미리보기 전용.
Download base design|下载基础设计|基本デザインをダウンロード|기본 디자인 다운로드
Load STEP size: 411 x 206 x 129 mm|载入 STEP 尺寸：411 x 206 x 129 mm|STEP 寸法を読み込む：411 x 206 x 129 mm|STEP 치수 불러오기: 411 x 206 x 129 mm
Download adjusted STEP - 411 x 206 x 129 mm|下载调整后的 STEP - 411 x 206 x 129 mm|調整済み STEP をダウンロード - 411 x 206 x 129 mm|조정된 STEP 다운로드 - 411 x 206 x 129 mm
Live dimension preview|实时尺寸预览|リアルタイム寸法プレビュー|실시간 치수 미리보기
Loading dimensions…|正在加载尺寸…|寸法を読み込み中…|치수 불러오는 중…
Length × width × height · exterior only|长 × 宽 × 高 · 仅外壳|長さ × 幅 × 高さ · 外装のみ|길이 × 너비 × 높이 · 외장만
Length|长度|長さ|길이
Width|宽度|幅|너비
Height|高度|高さ|높이
Updating proportions…|正在更新比例…|寸法比を更新中…|비율 업데이트 중…
This size has a matching CAD STEP export.|此尺寸有匹配的 CAD STEP 导出文件。|この寸法に対応する CAD STEP ファイルがあります。|이 치수에 맞는 CAD STEP 파일이 있습니다.
Adjusted STEP available for 411 x 206 x 129 mm only. Other sizes are live previews.|仅 411 x 206 x 129 mm 可下载调整后的 STEP。其他尺寸仅供实时预览。|調整済み STEP は 411 x 206 x 129 mm のみです。他の寸法はプレビュー専用です。|조정된 STEP은 411 x 206 x 129 mm만 제공됩니다. 다른 치수는 미리보기 전용입니다.
Downloads use base dimensions.|下载文件使用基础尺寸。|ダウンロードは基本寸法です。|다운로드 파일은 기본 치수를 사용합니다.
Preview ready - wheel-opening position/profile and four post holes preserved|预览就绪 - 轮拱位置、轮廓及四个柱孔均已保留|プレビュー完了 - ホイール開口の位置・輪郭と 4 つのポスト穴を保持|미리보기 준비 완료 - 휠 개구부 위치·형상 및 포스트 구멍 4개 유지
Preview ready - chassis unchanged - downloads use base dimensions|预览就绪 - 底盘不变 - 下载文件使用基础尺寸|プレビュー完了 - シャーシ変更なし - ダウンロードは基本寸法|미리보기 준비 완료 - 섀시 변경 없음 - 다운로드는 기본 치수
The preview could not load. Reload to retry.|预览加载失败，请刷新重试。|プレビューを読み込めません。再読み込みしてください。|미리보기를 불러오지 못했습니다. 새로고침하세요.
The exterior file list could not load. Reload the page or use the ZIP download.|外壳文件列表加载失败。请刷新页面或下载 ZIP。|外装ファイル一覧を読み込めません。再読み込みするか ZIP をダウンロードしてください。|외장 파일 목록을 불러오지 못했습니다. 새로고침하거나 ZIP을 다운로드하세요.
`;
  rows.trim().split('\n').forEach(row => add(...row.split('|')));
  // Longer copy is kept separately so it can be reviewed without touching viewer code.
  window.SophiRCTranslations?.forEach(row => add(...row));
  let lang = 'en';
  try { const saved = localStorage.getItem('sophirc-language'); if (languages.includes(saved)) lang = saved; } catch {}
  const textRecords = new WeakMap(), attrRecords = new WeakMap();
  const translate = source => {
    const index = languages.indexOf(lang);
    if (!index) return source;
    const key = source.trim();
    let value = dictionary.get(key)?.[index];
    if (!value) {
      const patterns = [
        [/^Paint (.+)$/, m => [null, `涂装：${translate(m[1])}`, `塗装：${translate(m[1])}`, `색상: ${translate(m[1])}`][index]],
        [/^(.+) design lab$/, m => [null, `${m[1]} 设计工具`, `${m[1]} 設計ツール`, `${m[1]} 설계 도구`][index]],
        [/^(Length|Width|Height) in millimetres$/, m => [null, `${translate(m[1])}（毫米）`, `${translate(m[1])}（ミリ）`, `${translate(m[1])}(밀리미터)`][index]],
        [/^(Length|Width|Height) slider$/, m => [null, `${translate(m[1])}滑块`, `${translate(m[1])}スライダー`, `${translate(m[1])} 슬라이더`][index]],
        [/^Download (.+) exterior-only files$/, m => [null, `下载 ${m[1]} 外壳文件`, `${m[1]} 外装ファイルをダウンロード`, `${m[1]} 외장 파일 다운로드`][index]],
        [/^(.+) live exterior dimension preview$/, m => [null, `${m[1]} 外壳实时尺寸预览`, `${m[1]} 外装寸法プレビュー`, `${m[1]} 외장 실시간 치수 미리보기`][index]],
        [/^SophiRC — (.+)$/, m => `SophiRC — ${translate(m[1])}`],
        [/^(.+) CAD model$/, m => [null, `${m[1]} CAD 模型`, `${m[1]} CAD モデル`, `${m[1]} CAD 모델`][index]],
      ];
      for (const [pattern, render] of patterns) { const match = key.match(pattern); if (match) { value = render(match); break; } }
    }
    return value ? source.replace(key, value) : source;
  };
  const ignored = 'script,style,svg,code,pre,[data-no-translate],.language-control';
  function updateText(node) {
    if (!node.nodeValue.trim() || node.parentElement?.closest(ignored)) return;
    let record = textRecords.get(node);
    if (!record || node.nodeValue !== record.rendered) record = {source: node.nodeValue};
    record.rendered = translate(record.source);
    if (node.nodeValue !== record.rendered) node.nodeValue = record.rendered;
    textRecords.set(node, record);
  }
  function updateAttributes(element) {
    if (element.closest(ignored)) return;
    const records = attrRecords.get(element) || {};
    for (const name of ['aria-label', 'title', 'alt', 'placeholder']) {
      if (!element.hasAttribute(name)) continue;
      const current = element.getAttribute(name);
      let record = records[name];
      if (!record || current !== record.rendered) record = {source: current};
      record.rendered = translate(record.source);
      if (current !== record.rendered) element.setAttribute(name, record.rendered);
      records[name] = record;
    }
    attrRecords.set(element, records);
  }
  let observer, scheduled = false;
  const dirty = new Set();
  function refresh(full = true) {
    scheduled = false;
    observer?.disconnect();
    const roots = full ? [document.documentElement] : [...dirty];
    dirty.clear();
    for (const root of roots) {
      if (!root.isConnected) continue;
      if (root.nodeType === Node.TEXT_NODE) { updateText(root); continue; }
      if (root.nodeType !== Node.ELEMENT_NODE || root.closest(ignored)) continue;
      updateAttributes(root);
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) updateText(walker.currentNode);
      root.querySelectorAll('[aria-label],[title],[alt],[placeholder]').forEach(updateAttributes);
    }
    document.documentElement.lang = lang;
    document.querySelectorAll('#site-language').forEach(el => { el.value = lang; el.setAttribute('aria-label', translate('Language')); });
    observer.observe(document.documentElement, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:['aria-label','title','alt','placeholder']});
  }
  function init() {
    const control = document.createElement('label');
    control.className = 'language-control';
    control.innerHTML = '<span aria-hidden="true">◎</span><select id="site-language" aria-label="Language"><option value="en" lang="en">English</option><option value="zh-CN" lang="zh-CN">简体中文</option><option value="ja" lang="ja">日本語</option><option value="ko" lang="ko">한국어</option></select>';
    const header = document.querySelector('.site-header');
    if (header) header.insertBefore(control, header.querySelector('.theme-control'));
    else document.querySelector('aside').prepend(control);
    control.querySelector('select').addEventListener('change', event => {
      lang = event.target.value;
      try { localStorage.setItem('sophirc-language', lang); } catch {}
      refresh();
    });
    observer = new MutationObserver(mutations => {
      for (const mutation of mutations) {
        if (mutation.type === 'childList') mutation.addedNodes.forEach(node => dirty.add(node));
        else dirty.add(mutation.target);
      }
      if (!scheduled && dirty.size) { scheduled = true; requestAnimationFrame(() => refresh(false)); }
    });
    refresh();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true}); else init();
})();
