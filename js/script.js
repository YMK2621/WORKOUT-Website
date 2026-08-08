// メイン（左のでかい）画像と小さな六つの画像のdocumentを取得する
const mainImage = document.getElementById("main-image");
const thumbnails = document.querySelectorAll(".placeholder-thumb img");

// 選択された画像の切り替えとかかる時間設定
for(let i = 0; i < thumbnails.length;i++){
  thumbnails[i].addEventListener("mouseover",(event) =>{
    mainImage.src = event.target.src;
    mainImage.animate({opacity:[0,1]},500);
  });
}


// 「WorkOutってなんなの？」のタブ切り替えコード

// 全てのtab-contentを取得し、activeクラスを外す。そして非表示にする
function openTab(evt, tabId){
  const tabContents = document.querySelectorAll(".tab-content");
  tabContents.forEach(content => {
    content.classList.remove("active");
  });

// 全てのtab-buttonを取得し、activeクラスを外す
const tabButtons = document.querySelectorAll(".tab-button");
tabButtons.forEach(button => {
  button.classList.remove("active");
})

// 選択された.tab-buttonと対応する.tab-contentにactiveをつける
document.getElementById(tabId).classList.add("active");
evt.currentTarget.classList.add("active")

}

// 利用ルールの<ul class="dynamic-rule-list">

// 配列を定義する
const WorkOutRules = [
  "利用者は公立諏訪東京理科大学に属する者のみ",
  "利用者は利用したい時間までに予約をする必要がある。<br>予約はWorkOutのオープンチャットで行うことができる（期限あり）。<br>また、財務課にて予約の取り消しなどもできる",
  "ダンベル・バーベル（棒状の物）など使った器具は、<br>所定の場所に片付けてください。",
  "バーベルを利用した後は、<br>プレートを必ず外して、所定の場所に片づけてください。",
  "可変式のベンチを使用した後は、<br>フラット（ベンチがまっすぐな状態）にしてから終了してください。",
  "ベンチ台でベンチプレスをするときや、パワーラックでスクワットをするときは、<br>必ず、安全バーをつけるようにしてください。",
  "スミスマシンを使用するときは、それぞれの種目に合わせた<br>適切な位置に、安全バーを設置するようにしてください。",
  "トレーニングルーム使用後は、電気・エアコン・窓の施錠を確認してください。"
]

{/* <ul>をこちらで取得する */}
const ruleListContainer = document.getElementById("dynamic-rule-list");

// index4.htmlのみで処理を実行する
if(ruleListContainer){
  console.log("利用ルールの生成を開始");

  // 配列を一つずつ取り出して、<li>タグを作る。
  WorkOutRules.forEach(function(ruleText){
    const liElement = document.createElement("li");/* <li>要素を生成する */
    liElement.innerHTML = ruleText;/*  中身のテキストを<li>内にセットする */
    ruleListContainer.appendChild(liElement);/* <ul>の中に<li>を追加する */
  });

  console.log("利用ルールの生成を完了しました");
}

// ダークモードの切り替え
const DarkModeBtn = document.getElementById("darkmode-btn");

if (DarkModeBtn) {
  DarkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");/* bodyタグに 'dark-theme' クラスを付け外しする */
    
    // ボタンのテキストを切り替える
    if (document.body.classList.contains("dark-theme")) {
      DarkModeBtn.textContent = "☀️ ライトモード";
      console.log("ダークモードに変更しました");
    } else {
      DarkModeBtn.textContent = "🌙 ダークモード";
      console.log("ライトモードに戻しました");
    }
  });
}

// 送信完了メッセージを表示する
const SubmitBtn = document.getElementById("submit-btn");
const SubmitMessage = document.getElementById("submit-message");

if (SubmitBtn) {
  SubmitBtn.addEventListener("click", () => {
    SubmitMessage.textContent = "送信が完了しました！お問い合わせありがとうございます。";/* メッセージを表示 */
    // ボタンの色をグレーにして、押した感じを出す
    SubmitBtn.style.backgroundColor = "#ccc";
    SubmitBtn.style.boxShadow = "none";
    SubmitBtn.style.transform = "translateY(4px)";
    
    console.log("お問い合わせフォームが送信されました");
  });
}
