// Discordの招待リンクは変わるので、mashiro3.com に置いてそこへ案内する。
export const DISCORD = "https://mashiro3.com";

export type Server = {
  id: string;
  name: string;
  host: string;
  status: "open" | "soon";
  tags: string[];
  lead: string;
  // ここを書き換えると、サイトのスペック欄・ルール欄に反映されます。
  specs: [string, string][];
  rules: string[];
};

export const servers: Server[] = [
  {
    id: "mc1",
    name: "メインサーバー",
    host: "mc1.mashiro3.com",
    status: "soon",
    tags: ["準備中"],
    lead: "いま準備しています。もうすこし待っててね。",
    specs: [
      ["バージョン", "未定"],
      ["種類", "未定"],
      ["定員", "未定"],
    ],
    rules: [],
  },
  {
    id: "mc2",
    name: "バニラ・ハードコア",
    host: "mc2.mashiro3.com",
    status: "open",
    tags: ["バニラ", "ハードコア", "臨時サーバー"],
    lead: "プラグインなしのバニラ。やられたらおしまいのハードコアで、臨時に開くサーバーです。",
    specs: [
      ["バージョン", "ここに書く"],
      ["種類", "バニラ / ハードコア"],
      ["定員", "ここに書く"],
      ["開く日", "臨時（Discordでお知らせ）"],
    ],
    rules: [],
  },
];
