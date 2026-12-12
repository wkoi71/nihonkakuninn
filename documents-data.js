/* =========================================================================
   documents-data.js — all downloadable forms, grouped.
   Kept separate so the later Next.js/Supabase port can swap this for a query.

   - url:  ダウンロード／表示先（Google Drive など）
   - type: ファイル種別を明示。省略時は URL の拡張子から自動判定（無ければ "LINK"）
   ========================================================================= */
const DOC_GROUPS = [
  {
    label: "申請関係", icon: "clipDl", tint: "blue",
    items: [
      { name: "確認申請書（建築物）R8.11.1〜", type: "DOCX", url: "/document/appli/appli_kenchiku_261101.docx" },
      { name: "確認申請書 別紙", type: "DOC", url: "/document/appli/appli_kenchiku_bessi.doc" },
      { name: "確認申請書（工作物）", type: "DOCX", url: "/document/appli/appli_kosaku_250401.docx" },
      { name: "確認申請書（昇降機）", type: "DOC", url: "/document/appli/appli_syokoki_250401.doc" },
      { name: "計画通知書（建築物）R8.11.1〜", type: "DOC", url: "/document/appli/appli_kktt_kenchiku_261101.doc" },
      { name: "計画通知書（工作物）", type: "DOCX", url: "/document/appli/appli_kktt_kosaku_250401.docx" },
      { name: "計画通知書（昇降機）", type: "DOC", url: "/document/appli/appli_kktt_syokoki_250401.doc" },
      { name: "概要書 R8.4.1〜", type: "DOCX", url: "/document/appli/appli_gaiyo_260401.docx" },
      { name: "築造計画概要書", type: "DOC", url: "/document/appli/appli_chikuzou_250401.doc" },
      { name: "工事届", type: "XLSX", url: "/document/appli/appli_koujitodoke_250101.xlsx" },
      { name: "関係法令チェックリスト", type: "XLS", url: "/document/appli/appli_checkList.xls" },
      { name: "委任状", type: "XLSX", url: "/document/appli/appli_inin_2025.xlsx" },
    ],
  },
  {
    label: "計画変更関係", icon: "edit", tint: "teal",
    items: [
      { name: "計画変更申請書（建築物）R8.11.1〜", type: "DOCX", url: "/document/change/261101_change_kenchiku.docx" },
      { name: "計画変更申請書（工作物・第1項）", type: "DOC", url: "/document/change/250401_change_kosaku.doc" },
      { name: "計画変更申請書（昇降機）", type: "DOCX", url: "/document/change/250401_change_syokoki.docx" },
      { name: "計画変更通知書（建築物）R8.11.1〜", type: "DOCX", url: "/document/change/261101_kktt_change_kenchiku.docx" },
      { name: "計画変更通知書（工作物）", type: "DOC", url: "/document/change/250401_kktt_change_kosaku.doc" },
      { name: "計画変更通知書（昇降機）", type: "DOCX", url: "/document/change/250401_kktt_change_syokoki.docx" },
    ],
  },
  {
    label: "検査関係", icon: "search", tint: "green",
    items: [
      { name: "中間検査申請書", type: "DOC", url: "/document/exam/exam_chukan_250401.doc" },
      { name: "完了検査申請書", type: "DOCX", url: "/document/exam/exam_kanryo_250401.docx" },
      { name: "特定工程工事終了通知書", type: "DOC", url: "/document/exam/exam_kktt_tokuteikoutei_250401.doc" },
      { name: "工事完了通知書", type: "DOC", url: "/document/exam/exam_kktt_kanryo_250401.doc" },
      { name: "委任状", type: "XLSX", url: "/document/exam/exam_inin_2025.xlsx" },
      { name: "東京都建築基準法施行細則様式一覧", url: "https://www.toshiseibi.metro.tokyo.lg.jp/kenchiku_kaihatsu/kenchiku_gyosei/gyosei/kijun/kn/k8" },
      { name: "中間・完了検査時の提出書類及び提示書類一覧", type: "PDF", url: "/document/exam/kensasyorui1.pdf" },
      { name: "建築工事施工計画等提出書類一覧（東京都の場合）", type: "PDF", url: "/document/exam/kensasyorui2.pdf" },
    ],
  },
  {
    label: "仮使用認定関係", icon: "lock", tint: "leaf",
    items: [
      { name: "仮使用申請書", type: "DOC", url: "/document/karishiyou/karisiyou_sinsei_250401.doc" },
      { name: "仮使用申請書 別紙", type: "DOCX", url: "/document/karishiyou/bessi.docx" },
      { name: "仮使用申請書（計画通知物件）", type: "DOC", url: "/document/karishiyou/kktt_karisiyou_sinsei_250401.doc" },
      { name: "安全計画書", type: "XLSX", url: "/document/karishiyou/anzenkeikaku_2015_01.xlsx" },
      { name: "安全（工事）計画書", type: "XLSX", url: "/document/karishiyou/kouzikeikaku_2015_02.xlsx" },
      { name: "委任状", type: "XLSX", url: "/document/karishiyou/inin_2025.xlsx" },
    ],
  },
  {
    label: "届出関係", icon: "send", tint: "violet",
    items: [
      { name: "建築主等変更届", type: "XLSX", url: "/document/report/report_change_kenchiku_nushi_201225.xlsx" },
      { name: "工事監理者届", type: "XLSX", url: "/document/report/report_kanri_201225.xlsx" },
      { name: "工事施工者届", type: "XLSX", url: "/document/report/report_seko_201225.xlsx" },
      { name: "軽微な変更説明書", type: "XLSX", url: "/document/report/report_light_201225.xlsx" },
      { name: "記載事項変更届", type: "XLSX", url: "/document/report/report_kisaihenko_201225.xlsx" },
      { name: "建築確認等記載事項証明願", type: "XLS", url: "/document/report/report_kisai_syomei_220105.xls" },
      { name: "取下げ届", type: "XLSX", url: "/document/report/report_torisage_201225.xlsx" },
      { name: "取りやめ届", type: "XLSX", url: "/document/report/report_toriyame_201225.xlsx" },
      { name: "追加説明書（確認）", type: "DOC", url: "/document/report/report_tuika_kakunin_220105.doc" },
      { name: "追加説明書（完了）", type: "XLSX", url: "/document/report/report_tuika_kanryo_201225.xlsx" },
      { name: "既存不適格調書", type: "XLS", url: "/document/report/kizonfuteki_04.xls" },
    ],
  },
  {
    label: "フラット35適合証明関係", icon: "building", tint: "sky",
    items: [
      { name: "各種ダウンロードはこちら（住宅金融支援機構サイト）", url: "https://www.flat35.com/business/inspect/download/index.html" },
    ],
  },
];
