// JavaScriptの基本構文

// ①変数定義
// let 定数名 = 定数に代入したい値（再代入可能）;
// const 定数名 = 定数に代入したい値（再代入不可）;

// 定数名は自由につけてOK（基本英語）
// ※予約後(let,const等)は不可
// 代入したい値は文字列や数字など代入可能
// ※文字列の場合は""or''で囲う。詳細はサンプルコード参照

// サンプルコード
let foo = 1;
console.log(foo); //出力結果:1
foo = 2;
console.log(foo); //出力結果:2

const bar = 3;
console.log(bar); //出力結果:3
// bar = 1;
// console.log(bar); //エラーになる
const foobar = "フリオニール";
console.log(foobar);//出力結果:フリオニール



// ②配列
// 複数のデータをまとめて並列に管理
// const 配列の名前 = [ 配列の値1つ目, 配列の値２つ目, 配列の値３つ目,];

const array = [1, 2, 3];
console.log(array);//出力結果:(3) [1, 2, 3]

const arrayString = ["クラウド", "セフィロス"];
console.log(arrayString);//出力結果:(2) ['クラウド', 'セフィロス']

const numberAndString = ["ファイナルファンタジー", 14];
console.log(numberAndString);//出力結果:(2) ['ファイナルファンタジー', 14]
console.log(numberAndString[0]);
//出力結果:ファイナルファンタジー
//  (配列の一部を呼び出したい時は配列名[配列にインデックス番号（配列の入っている順番0からスタート）]
// で呼び出せる)

// ③オブジェクト
// 様々なデータをまとめて管理する。
// イメージ：名前のついた配列

// const オブジェクト名 = {
//   プロパティ名: 値,
//   プロパティ名②: 値,
// };

const obj = {
  id: "FF9",
  name: "ジタン",
  age:16
}
console.log(obj); //出力結果:{id: FF9, name: 'ジタン', age: 16}
console.log(obj.name);//出力結果:ジタン

// ④ループ文
// for文
// 基本形
// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
    
// }
// ()内処理
// ①let index = 0;
// 初期値
// ②index < array.length;
// 条件式
// ③index++
// 増減式
// {}
// 繰り返し行う文

// サンプルコード
for (let i = 0; i < 5; i++) {
  console.log(i);
};
// 出力結果:0,1,2,3,4

// ⑤条件分岐 if文
// 基本形
// if (条件式) {
//     処理内容
// }
// サンプルコード
const score = 85;
if (score >= 80) {
  console.log("合格！");
} else {
  console.log("不合格…");
}
// 出力結果:合格

const score1 = 80;
if (score1 >80 ) {
  console.log("合格");
} else if (score1 === 80 ){
  console.log("惜しい");
} else {
  console.log("不合格");
}



// ⑥関数
// 基本形
// function 関数名(引数) {
//     引数を伴った処理
// }

// サンプルコード
// 引数なし

function sayHello() {
  console.log("こんにちは！");
}
sayHello();

// 引数あり
function greet(name) {
  return "こんにちは、" + name + "さん！";
}
console.log(greet("太郎"));

// 引数ありのリターン関数
function add(a, b) {
  return a + b;
}
const result = add(3, 5);
console.log(result); // 8

// 引数なしのリターン関数
function getNumber() {
  return 42;
}
const result2 = getNumber();  
console.log(result2); // 42

const getNumber2 = () => {
  return 56;
}
const result3 = getNumber2();
console.log(result3);

