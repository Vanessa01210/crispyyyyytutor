/* =========================================================
   酥酥老師網站：內容設定檔
   之後新增資源、修改商品或匯款資訊，只要改這個檔案就好。
   ========================================================= */

const SITE = {
  // Google 試算表訂單程式的網址（照「設定說明」部署後貼上）
  // 還沒設定前，網站會用「示範模式」，訂單不會真的送出。
  ORDER_API_URL: "https://script.google.com/macros/s/AKfycbyc6wAWFVuCntItYwjmH7xUFT5L9PLsgcNoASBwjVzBUy7XkUxTkdXhJr6C3Sd1Kfx4/exec",

  // 匯款資訊（請改成你的帳戶）
  bank: {
    bankName: "連線商業銀行 LINE Bank",
    bankCode: "824",
    branch: "總行（6880）",
    account: "111006103716",
    holder: "",   // 戶名（選填，填了會顯示在匯款資訊）
    note: "匯款後請填寫下方表單，確認入帳後 1～2 天內寄出檔案至您的 Email。",
  },

  // 優惠活動（台灣日期，含頭尾兩天）。活動結束後自動恢復原價；不辦活動時可整段刪除
  // 有優惠的品項在商品或選項上加 sale: 優惠價（紙本不適用）
  promo: { name: "早鳥優惠", start: "2026-12-01", end: "2026-12-30" },

  // 紙本寄送設定
  shipping: { method: "7-11 店到店", fee: 60 },

  contact: {
    instagram: "https://www.instagram.com/crispyyyyy0121/",
    threads: "https://www.threads.net/@crispyyyyy0121",
    handle: "@crispyyyyy0121",
  },
};

/* ---------------------------------------------------------
   免費資源（檔案放在 Google 雲端，網站直接下載）
   新增方式：在雲端檔案按「共用 → 複製連結」，
   連結中 /d/ 和 /view 中間那串就是檔案 ID。
   欄位：grade 年級（2～6、7＝國一，或 "all" 不分年級）、sem 學期（"上"/"下"/""）、
        subject 科目、type 類型、title 標題、version 版本（可留空）、
        files 檔案清單：["顯示名稱", "雲端檔案ID"]，多個檔案會合併成一張卡片
   --------------------------------------------------------- */
const RESOURCES = [
  // ===== 不分年級 =====
  { grade: "all", sem: "", subject: "學習工具", type: "計畫表", title: "我的打卡日計畫", files: [
    ["注音版", "1m9RcLUThx9ePVebKf71QO6sZbZS1ZoNC"],
    ["無注音版", "1KtBO5zS2KvzTbVxsJkvvgBgCxtcam3PZ"],
    ["空白版", "1W2_8hQsF3gDLGERmb0fufwZ6mur5Bfns"],
    ["集點卡（圖片）", "1uq5FdlGXpSDk8H9doHPmQXiQGvWf3a9N"],
  ]},

  { grade: "all", sem: "", subject: "國語", type: "讀報", folder: true, title: "每日讀報列印版（PDF）", files: [["雲端資料夾（持續更新）", "https://drive.google.com/drive/folders/1uXrY6R2GtxNSfExVVGcMiRmNSq7PEqus"]] },

  // ===== 二年級 =====
  { grade: 2, sem: "上", subject: "國語", type: "簡報", title: "二上國語各課簡報", files: [
    ["第 1 課　新學年新希望", "1PCFf1U9mEwnFHe_6RU4GiYiRaNxsYYqz"],
    ["第 2 課　一起做早餐", "1VmDTJnChTIhBYGIwIAPzg515zyj0zyGX"],
    ["第 3 課　走過小巷", "1DyIiPkQImLq3mExen6uqKHXxHLUu24tS"],
    ["第 4 課　運動會", "1Pc4yg9aB7O5hYIoJPg2qRJjrAaORq40e"],
    ["第 5 課　坐竹籃船", "1RQM_EQpYTkiOaOiYjZLI54-JaeumdqYE"],
    ["第 6 課　小鎮的柿餅節", "1mM2qhMdl68kvAckXDKZGggKhPuNIXYTd"],
  ]},

  // ===== 三年級 =====
  { grade: 3, sem: "上", subject: "國語", type: "簡報", version: "南一", title: "三上國語各課簡報", files: [
    ["第 1 課　你好，新朋友", "1hkj4CytmONWOgQJXZpzQBm-J0m5iVobW"],
    ["第 2 課　我們的約定", "1N0LHdkQ3IBLAkO41ZbSQk_xavvYWq69x"],
    ["第 3 課　下課十分鐘", "1SaeXg-0SE7XjaUj1zBX-0FXyQNP1Dgn0"],
    ["第 4 課　一顆黑點", "1LCOyTaQ2vsRx_vhifsWJZHC88BgOy_Uz"],
    ["第 5 課　火大了", "1nMUWN5H44WI9QbQwJaBBkcQJHlBtq1G3"],
    ["第 6 課　我該怎麼辦", "1bz20V2w42znOwz-mudyiRws6eIuAAOhc"],
    ["第 7 課　最年輕的奶奶", "1cL8Yr9HTJdzDllNltsDz0mjrL3OIn7Ha"],
    ["第 8 課　魔「髮」哥哥", "1UnVvHJcIuLxccoGo0zgks60BG_PuIAv0"],
    ["第 9 課　穿白袍的醫生伯伯", "1Mk9_ch-Y13PwFQfEv4rXz6eNnnfE71MK"],
    ["第 10 課　唉呀！誤會大了", "117P8E6ZcFPTL21RpqyZMmqWMAa0k76NE"],
    ["第 11 課　石虎的告白", "1pcu4aDtj6BTdzeTg3uWPmYWqCx1_zwh8"],
    ["第 12 課　昆蟲的保命妙招", "1ACR_uBV9lN4TazklGHqe39mHXm2uIFPE"],
  ]},
  { grade: 3, sem: "上", subject: "數學", type: "練習卷", title: "三上數學第一次期中練習題", files: [
    ["練習題", "1fDn1RsCl8ZjaTrXdBY6WiTx9k1NoYJEN"],
    ["詳解", "1OkUxC7y07tzz6ol64jH5n6Gn_JEwhASK"],
  ]},
  { grade: 3, sem: "上", subject: "數學", type: "練習卷", title: "三上數學練習卷（1～8 單元，附解答）", files: [["PDF 檔", "1_a8KOziuuUQee6KfMZxZseTbo6ZwzATZ"]] },
  { grade: 3, sem: "下", subject: "數學", type: "簡報", title: "三下數學期末複習簡報", files: [["PDF 檔", "1LL6CLUDM34UPYyk6VJ0W9VmVl1AYesX3"]] },
  { grade: 3, sem: "下", subject: "數學", type: "複習圖", title: "三下數學期末複習圖", files: [["PDF 檔", "1S4y5W_C-_DI4k8c4qEoAr5rTWqV9hD3s"]] },
  { grade: 3, sem: "下", subject: "數學", type: "練習卷", title: "三下數學期中考複習卷", files: [["PDF 檔", "1hzhFhBVQXByCJ2rsCuSbqgI4AOV9ru_K"]] },
  { grade: 3, sem: "下", subject: "數學", type: "學習單", title: "三下數學單元學習單", files: [
    ["除法", "1eXf8jSTZflV1yHNCGu01hGDfaKitZeNv"],
    ["二位數除法", "1P62ilL09EwxML4XbG18sJJNhhWRw3Xm_"],
    ["分數加減", "1gAsHZpVXiCKp1tUkS-08gIK3NKd5u3j5"],
    ["公斤與公克", "1kFgg1oH1MfzxCmFwuFG3tWAMKS4snWpY"],
    ["尋找規律", "1gT_79KOgixXuNlX-QCONi5Dz8Y7fQCLb"],
    ["期末衝刺學習單", "1aXroYTQkS5G6KY_oTeLiWA6co8sM0Ezw"],
  ]},
  { grade: 3, sem: "下", subject: "自然", type: "簡報", title: "三下自然複習簡報", files: [
    ["期中複習簡報", "1oJFySp1csCkAswq2XFeKttumPhBOvg68"],
    ["期末複習簡報", "1yO9_u2Nz4t9Y4ntHxg1jK3Nxq_515Our"],
  ]},
  { grade: 3, sem: "下", subject: "自然", type: "講義", title: "三下自然期中複習講義＋學習單", files: [
    ["期中複習講義", "106LX5_wIwfXIX1PstoisH92eLCoc2S16"],
    ["期中總複習學習單", "1ExvHcXxbTQAsITWo6SYD0G-eOK1KZW7-"],
  ]},
  { grade: 3, sem: "下", subject: "自然", type: "複習圖", title: "三下自然複習圖", files: [["圖片", "1wPMHxEXNidqI7MXFcy9AG9LYAh9DaLis"]] },
  { grade: 3, sem: "", subject: "自然", type: "練習卷", version: "南一", title: "三年級自然期中考 B 卷", files: [["PDF 檔", "1Qfd5pDfKVCJWohdVU7FUyH_Ogsl2vK6z"]] },

  // ===== 四年級 =====
  { grade: 4, sem: "上", subject: "國語", type: "簡報", version: "康軒", title: "四上國語各課簡報", files: [
    ["第 1 課　窗口邊的臺灣欒樹", "1y4OQ41S5YO2G_iIFopfe8fVoxRnMuFfF"],
    ["第 2 課　奶奶的排骨粥", "1aiUlGOxBWDgVBOvPO9MBot0egAFxgE9x"],
    ["第 3 課　充滿希望的五味屋", "1ygBVxboWPJdTraQMj9jzTvGDqdgbi5A3"],
    ["第 4 課　玉山之歌", "1Cn1DJUEBNNxd_uQ_n7I-he-wh3zl5DOy"],
    ["第 5 課　高舉臺灣之光", "1ai2KQFaklrgnEUNPiTUoITlXgPdQS67y"],
    ["第 6 課　臺灣的驕傲", "1SWt5K-w_eiSYJW13GxRWiwTlUAAKMlj4"],
    ["第 7 課　到此「藝」遊", "1Hj6AnpcNWXBKrmmDrl86Ts1Ace_GEyHD"],
    ["第 8 課　四季的頭髮", "1eykoC2Dl8qfZ1dPbMkl8XafqxNEZQbcA"],
    ["第 9 課　阿白觀察記", "1BjJKuHkNDdE6qeaBLsMjy8v4kEro8b-H"],
    ["第 10 課　老鼠嫁女兒", "1LG6rqnDcdGSOULh_0_w0rwB_77fPpf9k"],
    ["第 11 課　豆粥婆婆", "1Zw6mybwjgsdhbzrtcLf_wH7zNaRKh9mb"],
    ["第 12 課　戴斗笠的地藏", "1FFMNGB8nUuXEgdwCqMvrJ_xlGf9w39cY"],
  ]},
  { grade: 4, sem: "下", subject: "國語", type: "學習單", title: "四下期末成語複習學習單", files: [["PDF 檔", "1PJ-zQaU0eChhWeP1I1ib1euwBzH0n9bp"]] },
  { grade: 4, sem: "上", subject: "數學", type: "練習卷", title: "四上數學第一次期中練習題", files: [
    ["練習題", "1G9qda6UKCZT7cSyGZeREqpRoUV3Rdemh"],
    ["詳解", "1F9K8_KMTzO3VNhTs2hzPykJ2dvdOkaqL"],
  ]},
  { grade: 4, sem: "上", subject: "數學", type: "練習卷", title: "四上數學單元應用題練習 100 題", files: [["PDF 檔", "1fqCZdA6BfEHnaWv3DfNWhNpnKWV0ikC6"]] },
  { grade: 4, sem: "上", subject: "數學", type: "學習單", title: "四上大數的加減學習單", files: [
    ["大數的加減 1", "1_vRGZ5BWUWw3IlwtLwJFdaJeT9zlpZAP"],
    ["大數的加減 2", "188kRI_uk92Rp_YNdM5SytAPxk8vDRX36"],
  ]},
  { grade: 4, sem: "下", subject: "數學", type: "練習卷", title: "四下數學期中複習卷＋挑戰卷", files: [
    ["期中複習卷", "17gUlyFDNIfLKxVaHfe_R6H875QqGC9_p"],
    ["期中評量挑戰卷", "1tRdOu7uZIUBsklhzISMclJRoq1I1mxg7"],
  ]},
  { grade: 4, sem: "下", subject: "數學", type: "簡報", title: "四下數學期末複習簡報", files: [["PDF 檔", "1bt0cjcm-NNxCxGF1qTnVFe511rlgMbL9"]] },
  { grade: 4, sem: "下", subject: "數學", type: "複習圖", title: "四下數學期末複習圖", files: [
    ["複習圖（PDF）", "1x6Ez720DI_vy73Bmk3C5uZKdEA-jcGIr"],
    ["總複習圖（圖片）", "19mvKkxiWCJz2rU8zw44jp0hSL5PZjAI3"],
  ]},
  { grade: 4, sem: "下", subject: "數學", type: "學習單", title: "四下立方公分學習單", files: [["PDF 檔", "1ZNJ8muSWAgoNID-D5I-5eSb1pGzOSJ0P"]] },
  { grade: 4, sem: "上", subject: "社會", type: "講義", title: "四上社會期末總複習講義", files: [
    ["講義 1", "1pKYCSWWHihsyQCi9mxx3N81VyniBXJmm"],
    ["講義 2", "1cWp3eViutTH4lOS-rPn1hF1j0_pysI6r"],
  ]},
  { grade: 4, sem: "下", subject: "社會", type: "講義", title: "四下社會總複習講義", files: [
    ["期中總複習講義", "1DJmaWEKVfmDrdtbmHFxI5L8_tnSMpJE-"],
    ["期末總複習講義", "1bdKIh6tS-hjZHtNfcqxkr9qOwQokryg1"],
  ]},
  { grade: 4, sem: "下", subject: "社會", type: "簡報", title: "四下社會複習簡報", files: [
    ["期中複習簡報", "1fLbAgzY96_AI1ckxmK5M5y-NeXUGk6dd"],
    ["總複習簡報", "19XwC5rdGYQG-Rp_roIhi8TdRxmS8gz7l"],
  ]},
  { grade: 4, sem: "下", subject: "社會", type: "複習圖", title: "四下探索家鄉複習圖", files: [["PDF 檔", "1smwbEKQPHNn7izseqpNAQ04w-YwXk63f"]] },
  { grade: 4, sem: "下", subject: "自然", type: "簡報", title: "四下自然複習簡報", files: [
    ["期中複習簡報", "1d5pwn6dxPxDQousEywBkUL0fwVDWzMzR"],
    ["總複習簡報", "1ejDa4nGdE4lcZg8Mpuxk0u1TR5s0wiKL"],
  ]},
  { grade: 4, sem: "下", subject: "自然", type: "講義", title: "四下自然複習講義", files: [
    ["期中複習講義", "1FmFNOaytmOnFpqKPnx5g70oiHGusV6jW"],
    ["期末複習講義", "1haNJ9bVkkkLkINiFzh4NQ_OBaa5ZJ6Ie"],
  ]},
  { grade: 4, sem: "下", subject: "自然", type: "複習圖", title: "四下自然複習圖", files: [
    ["期末總複習圖", "1EoHrHrruhT4qcQxmrv1eQsn6jrJNzb1g"],
    ["昆蟲大解密（圖片）", "124zA6IqBX3HaJeb__omyqWh3KCq9Y1tR"],
  ]},

  // ===== 五年級 =====
  { grade: 5, sem: "上", subject: "國語", type: "簡報", version: "康軒", title: "五上國語各課簡報", files: [
    ["第 1 課　蚊帳大使", "1x-PcbpqN-av2-3ixfDoqigHJPutswIH8"],
    ["第 2 課　從空中看台灣", "1WhynXCpe5sk8Z8gUu8QIJJzHyAbPBzU0"],
    ["第 3 課　攀岩高手", "1y_LNvTtzQHdHJrq07Nm2gHmbhSi6ZhF6"],
    ["第 4 課　恆久的美", "1YTeO6EQucSxfocpGDL_QOsVAcMOLUHD2"],
    ["第 5 課　它抓得住你", "1RJyvZpS3C0jZ3bS9Yyxp5k3VfITr8f5V"],
    ["第 6 課　故事動起來", "1v32ctnYELtao8UggKv3YO3KlC55NeLoB"],
    ["第 7 課　為生命找到出口", "1LTfDNZHCwTG8Yt1ryQeFDFszGKOTfsOR"],
    ["第 8 課　最勇敢的女孩", "1UVthvmPG0x9xnOQq_iojsaIn4MuKZX8s"],
    ["第 9 課　勇者的試煉", "1qreuGHO2uGYik9JQ-j48cUba4AVKr-_f"],
    ["第 10 課　山中寄情", "1x71Fszta4v-BUf6kLRQKAVPwqeqXOl86"],
    ["第 11 課　與達駭黑熊走入山林", "1bd354bjuZcx9nuwrGZbWeVB3UKpmjOYZ"],
    ["第 12 課　荒島上的國王", "14sciUfzVwYPULsN2lgU5fXMEDKMsAqfm"],
  ]},
  { grade: 5, sem: "上", subject: "數學", type: "練習卷", title: "五上數學第一次期中練習題", files: [
    ["練習題", "1naHNVlpLoUhEBusbnaIQ2QMzrwD60ze2"],
    ["詳解", "18nHENsU6-DPgBiHuxQXxLjbxDHWoc-3O"],
  ]},
  { grade: 5, sem: "上", subject: "數學", type: "學習單", title: "五上複合圖形的面積學習單", files: [["PDF 檔", "1E_sUWgzqmR8aRYLObfdXbYGtbab_Sj5h"]] },
  { grade: 5, sem: "上", subject: "數學", type: "練習卷", title: "五上異分母分數加減與整數四則練習卷", files: [["PDF 檔", "1377LkOi4exH04nM7s74KnO0fxS9rAUVI"]] },
  { grade: 5, sem: "下", subject: "數學", type: "簡報", title: "五下數學期末複習簡報", files: [["PDF 檔", "1s2njozRXpKUd9Cr-f4NUdTExqHzB-lEA"]] },
  { grade: 5, sem: "上", subject: "社會", type: "簡報", version: "康軒", title: "五上社會單元複習", files: [
    ["第一單元", "1EgBbXK_LZc3HAaAyWzUen1riuOju6F-J"],
    ["第二單元", "16vIt7HBE_uBwVDH5NN1gemM-sYgTBypC"],
    ["第三單元", "1Dp9tOIp61f_JiehIdvIHiQC_w8LuCKhw"],
    ["第四單元", "1gb7VPzxNvcQWqJmo06N_Jt-xY6i1Ocpo"],
  ]},

  // ===== 六年級 =====
  { grade: 6, sem: "上", subject: "國語", type: "複習簡報", version: "康軒", title: "六上國語複習簡報", files: [
    ["第 1 課　跑道", "1ojeJNt5Guge2SACrvsqZt4Les2uPqzCp"],
    ["第 2 課　朱子治家格言選", "121tGcnZMF9ykEXD-1EoQBW5tmXIwKBry"],
    ["第 3 課　談遇見更好的自己", "1c1_c4iqkslie9a46IfPOgXZj7NktptPN"],
    ["第 4 課　臺灣美食詩選", "1IqFysODW2RXZMfFYWi9LEmCKXt2ESc3X"],
    ["第 5 課　最好的味覺禮物", "1E18miP_zwzTECSQRPLEUVuPcRj180LoJ"],
    ["第 6 課　珍珠奶茶", "1IoATV8iP6kbqc5K7Q4CmgIOcdGAlkvbM"],
    ["第 7 課　大小剛好的鞋子", "1U-cRWMw2dJLj1YkeAIZXwiIlm-xysP_j"],
    ["第 8 課　狐假虎威", "1wDYMw-ovWHn6ib0GUkBQ8L1hIMTmseIv"],
    ["第 9 課　空城計", "1mGqNZRvilUIeYCUO_65kYEK_Cvnada0H"],
    ["第 10 課　耶誕節", "1a4ysQXEilC_PtBadCoaGdrZWlcQq7FB-"],
    ["第 11 課　下午茶風波", "1xqErHgG3yuIMhvT39acmvky5_5DNRNw-"],
    ["第 12 課　橘子", "1Fx_bq-U8FBq-gJ-athQy_uMcZJemI0GR"],
  ]},
  { grade: 6, sem: "上", subject: "社會", type: "複習簡報", version: "康軒", title: "六上社會複習簡報", files: [
    ["1-1", "1wj4WSKIR33Dd8r1g08vtfK2Xjx6ccd2m"],
    ["1-2", "1py7XSpT1DOA0YGxxPzn6xYJj5a9C56f_"],
    ["1-3", "1mEGErFhC7k4P8mU0RBccrCdm6GmDzvMs"],
    ["2-1", "1cfNUODar9kaLFkUjHoERM4Cl3skXpV__"],
    ["2-2", "13F25MPIPdhe_z_fr-mYaXRmY-dlznmrV"],
    ["第三單元", "1J6lZkfiFJTsnB6L8PjG5CrWtNHEFo05S"],
    ["第四單元", "1uodUuYw94yL_B7r7LQJ5GIfeEH09eoJ4"],
  ]},
  { grade: 6, sem: "上", subject: "數學", type: "練習卷", title: "六上數學第一次期中練習題", files: [
    ["練習題", "1SbSxL1MSrhvZHIbGaMYiyC-mjcEZmZ9J"],
    ["詳解", "1iuMdO8dYxGUYNMLFhAi3niPJHxs_HRMY"],
  ]},
  { grade: 6, sem: "", subject: "數學", type: "學習單", title: "容積急救站", files: [["PDF 檔", "1ehQemNqlijn9Xel5ZcZ1Lus0aEWLi0WJ"]] },
  { grade: 6, sem: "下", subject: "數學", type: "簡報", title: "六下數學期末總複習簡報", files: [["PDF 檔", "10Gf0r2Z0T74RnJL4Mh50fQSjn6boCrfd"]] },
  { grade: 6, sem: "下", subject: "數學", type: "複習圖", title: "六下數學期末複習圖", files: [["PDF 檔", "1HHM45T5Qhr0AmK-hJSPQxqPoHbgI9ONh"]] },

  // ===== 不分年級：英語、自然實驗 =====
  // ===== 國中（七年級） =====
  { grade: 7, sem: "上", subject: "數學", type: "練習卷", title: "七上數學第一冊分節練習 550 題", files: [["PDF 檔", "196F-gzzUAV3eaM4sJOEZYoK5Luff0are"]] },
  { grade: 7, sem: "上", subject: "數學", type: "練習卷", title: "七上數學第二章練習", files: [
    ["2-2 最大公因數與最小公倍數 50 題", "1GfPPQ5jEtkAQlUskWvEtp0ZI9OhxSx50"],
    ["2-3 分數四則運算、2-4 指數律 綜合練習", "1THn5C8-9yen09luZ0O94WoW_0npKDdfE"],
  ]},

  { grade: "all", sem: "", subject: "英語", type: "繪本教材", title: "英文繪本教材", files: [
    ["The Farmer and the Hat", "1SC6STbUAPM2ycki3RI8bqffq6pcM-ZGX"],
    ["The Hundred Pacer 百步蛇（檔案較大）", "10_o59bIxXk-qmrfBw4ltsywtISz2PsNr"],
    ["The Eagle and the Snake", "1rLj3mCNZkjXk0s0cgWo3jnwIZjHGmGHc"],
    ["Koala", "1q4_9imVslm8XWXc7j_qBuB-BCM8yuqYE"],
    ["Happy Little Helper", "1oG0CIZMxscyVh_mELhyHr3C7AFsQo0G8"],
  ]},
  { grade: "all", sem: "", subject: "英語", type: "主題教材", title: "英文主題探索教材", files: [
    ["Why Do Mosquitoes Bite?", "1g5nIS8pihaN0dMo5TtdhDdMaY6WAPwc8"],
    ["Taiwan's Indigenous Cultures 教材包", "1cBBZPs6H2Eg_xfa_L7ARgD--r3rZ--i5"],
    ["Playing Music Is Fun! 認識樂器", "1c8MBT5ro0E1PzljfhhVagLBTqUeE-04J"],
    ["電影《食破天驚》英文教材", "1jW734BlPyJXX3VES45Z6BWjflJ_3BPvQ"],
    ["Fruits or Vegetables 分類活動", "10nXfhm6w05KMr5smxTu8UXy6QLJTE6z7"],
  ]},
  { grade: "all", sem: "", subject: "英語", type: "學習單", title: "節慶英文學習單", files: [
    ["Christmas 聖誕節學習單", "1x5xZuUdfwJFuAqUL7MD7Pt1sKfLAcZtZ"],
    ["父親節學習單（中英版）", "1fhNM3TVNDDFraTh6LRde0wPdTJKozcXZ"],
  ]},
  { grade: "all", sem: "", subject: "英語", type: "學習單", title: "自然發音 c、k、ck", files: [["PDF 檔", "1YXCcE5-KTEm77AdvDRpL1zkQeVKYCbLR"]] },
  { grade: "all", sem: "", subject: "自然", type: "實驗手作", title: "自然實驗手作", files: [
    ["冰冰砰砰", "1Ao7RPImo88Vjn7higD_YyjED-HoLaPIC"],
    ["許願彩色鹽", "1gcveE1_wTjUQdAeKwDrNDTPH664vcXcv"],
    ["顏色層層疊", "1VLHU7pndS4zaE1m2FqPYWArAChmHjzaO"],
    ["造紙術", "1h1MwUD2_hulhVAlI1G74UsKFiNEenoqW"],
  ]},

];

/* ---------------------------------------------------------
   付費商品
   每個商品可以有多個「選項」（年級、版本…），
   每個選項的 code 要和 Google 試算表「商品連結」分頁的代碼一樣。
   試閱：preview 填雲端試閱檔 ID（可放在商品或選項上）。
   下架：在商品或選項裡加上 hidden: true（例如 { id: "math", hidden: true, ...}），
        想重新上架時刪掉這段即可。
   --------------------------------------------------------- */
const PRODUCTS = [
  {
    id: "member",
    name: "點心會員 1 個月",
    hidden: true,      // 不放進教材購買清單，從「點心會員」區加入
    single: true,      // 會員單獨結帳，不和教材放同一張訂單
    tag: "", desc: "",
    options: [
      { label: "三年級", code: "member-g3", price: 99 },
      { label: "四年級", code: "member-g4", price: 99 },
      { label: "五年級", code: "member-g5", price: 99 },
      { label: "六年級", code: "member-g6", price: 99 },
    ],
  },
  {
    // 《文章讀心術》：只賣紙本，國小版、國中版各四本，同版本三本、四本有合購價
    id: "mind",
    name: "《文章讀心術》",
    books: true,        // 用封面點選的商品卡
    hidden: true,       // 不放進一般商品清單，由商店裡的選書卡顯示；要暫停販售就把整段的 books 改成 false
    tag: "紙本閱讀講義・國小版／國中版",
    desc: "用真實的新聞，教孩子讀懂作者在想什麼。每篇都有文章、方法、題目和寫作，書末有每一題的解答和說明。",
    preorder: { open: true, end: "", ship: "" },   // 預購：end 截止日、ship 預計寄出日（例 "1/12"，留空就不顯示）；結束預購改成 open: false
    versions: [
      { key: "e", name: "國小版", fit: "四～六年級", grades: ["四","五","六"], trial: "reading-book/#elementary", info: "整本 62 頁（含封面）。文章較短，生詞附注音，每篇 6 頁。", bundle: { 3: 500, 4: 680 } },
      { key: "j", name: "國中版", fit: "國中", grades: ["國中"], trial: "reading-book/#junior", info: "整本 72 頁（含封面）。多了圖表題和古今對讀，每篇再加一頁成語、國學和進階題。", bundle: { 3: 560, 4: 760 } },
    ],
    freeShipAt: 4,      // 同版本買滿四本（全套）免運
    options: [
      { label: "國小版　自然與動物", ver: "e", topic: "自然與動物", hint: "黑面琵鷺、狐蝠、台灣古鱷魚", code: "mind-e-nat", price: 180, paperPrice: 180 },
      { label: "國小版　公民與平等", ver: "e", topic: "公民與平等", hint: "投票、無障礙、飛鏢女將", code: "mind-e-civ", price: 180, paperPrice: 180 },
      { label: "國小版　生活與文化", ver: "e", topic: "生活與文化", hint: "短影音、營養午餐、省電晶片", code: "mind-e-lif", price: 180, paperPrice: 180 },
      { label: "國小版　科學與環境", ver: "e", topic: "科學與環境", hint: "超級月亮、流星雨、聖嬰現象", code: "mind-e-sci", price: 180, paperPrice: 180 },
      { label: "國中版　自然與動物", ver: "j", topic: "自然與動物", hint: "黑面琵鷺、狐蝠、台灣古鱷魚", code: "mind-j-nat", price: 200, paperPrice: 200 },
      { label: "國中版　公民與平等", ver: "j", topic: "公民與平等", hint: "投票、無障礙、飛鏢女將", code: "mind-j-civ", price: 200, paperPrice: 200 },
      { label: "國中版　生活與文化", ver: "j", topic: "生活與文化", hint: "短影音、剩食、省電晶片", code: "mind-j-lif", price: 200, paperPrice: 200 },
      { label: "國中版　科學與環境", ver: "j", topic: "科學與環境", hint: "超級月亮、流星雨、聖嬰現象", code: "mind-j-sci", price: 200, paperPrice: 200 },
    ],
  },
  {
    id: "math",
    name: "《加點心　酥學點心鋪》",
    tag: "數學自編講義・三～六年級・第二版",
    paperPrice: 180,   // 紙本價格（有填就會出現「電子檔／紙本」選項）
    desc: "加點心、減壓力、乘信心、除煩惱。依課綱整理的數學複習講義，重點觀念、例題與練習題，讓孩子考前複習有方向。",
    options: [
      { label: "三年級上學期", code: "math-3a", price: 150, short: "三上", preview: "trial/#math-3a" },
      { label: "三年級下學期", code: "math-3b", price: 150, sale: 110, short: "三下", preview: "trial/#math-3b" },
      { label: "四年級上學期", code: "math-4a", price: 150, short: "四上", preview: "trial/#math-4a" },
      { label: "四年級下學期", code: "math-4b", price: 150, sale: 110, short: "四下", preview: "trial/#math-4b" },
      { label: "五年級上學期", code: "math-5a", price: 150, short: "五上", preview: "trial/#math-5a" },
      { label: "五年級下學期", code: "math-5b", price: 150, sale: 110, short: "五下", preview: "trial/#math-5b" },
      { label: "六年級上學期", code: "math-6a", price: 150, short: "六上", preview: "trial/#math-6a" },
      { label: "六年級下學期", code: "math-6b", price: 150, sale: 110, short: "六下", preview: "trial/#math-6b" },
    ],
  },
  {
    id: "grammar",
    name: "《國三上英文文法》",
    tag: "紙本英文講義・國三",
    paperOnly: true,    // 只賣紙本，不出現電子檔按鈕
    paperPrice: 150,
    desc: "現在完成式、被動語態、名詞子句、關係子句，一本整理好。每課都有重點、小試身手、進階題、會考和基測歷屆試題，書末附解析。整本 82 頁（含封面封底）。",
    options: [
      { label: "國三上學期　L1～L6", code: "eng-9a", price: 150, preview: "trial/#eng-9a" },
    ],
  },
  {
    id: "reading",
    name: "國語閱讀講義",
    tag: "中、高年級",
    desc: "循序練習閱讀理解策略，培養孩子抓重點、統整與表達的能力。",
    options: [
      { label: "中年級（三、四年級）", code: "reading-mid", price: 120, preview: "trial/#reading-mid" },
      { label: "高年級（五、六年級）", code: "reading-high", price: 120, preview: "trial/#reading-high" },
    ],
  },
  {
    id: "review",
    name: "國語、社會、自然考前複習包",
    tag: "二～六年級・分版本",
    desc: "段考前的重點整理與練習，依年級與教科書版本選購。",
    sale: 79,   // 早鳥優惠價（SITE.promo 期間內，所有選項適用）
    steps: ["選考試範圍", "選年級", "選科目與版本"],   // 分步驟點選（依選項名稱的「｜」和空白分段）
    stepNote: "請確認版本和孩子的課本一樣",
    options: [
      { label: "上學期第二次段考（期末考）｜二年級 國語（康軒）", code: "mid2-2-ch-k", price: 99, range: "第 7～12 課", preview: "trial/#mid2-2-ch-k" },
      { label: "上學期第二次段考（期末考）｜三年級 國語（南一）", code: "mid2-3-ch-n", price: 99, range: "第 7～12 課", preview: "trial/#mid2-3-ch-n" },
      { label: "上學期第二次段考（期末考）｜四年級 國語（南一）", code: "mid2-4-ch-n", price: 99, range: "第 7～12 課", preview: "trial/#mid2-4-ch-n" },
      { label: "上學期第二次段考（期末考）｜五年級 國語（康軒）", code: "mid2-5-ch-k", price: 99, range: "第 7～12 課", preview: "trial/#mid2-5-ch-k" },
      { label: "上學期第二次段考（期末考）｜五年級 社會（康軒）", code: "mid2-5-so-k", price: 99, range: "第三、四單元", preview: "trial/#mid2-5-so-k" },
      { label: "上學期第二次段考（期末考）｜六年級 國語（康軒）", code: "final-6-ch-k", price: 99, range: "第 7～12 課", preview: "trial/#final-6-ch-k" },
      { label: "上學期第二次段考（期末考）｜六年級 社會（康軒）", code: "mid2-6-so-k", price: 99, range: "第三、四單元", preview: "trial/#mid2-6-so-k" },
      { label: "上學期第二次段考（期末考）｜三年級 自然（康軒）", code: "sci-3-final-k", price: 99, range: "第三、四單元", preview: "trial/#sci-3-final-k" },
      { label: "上學期第二次段考（期末考）｜四年級 自然（康軒）", code: "sci-4-final-k", price: 99, range: "第三、四單元", preview: "trial/#sci-4-final-k" },
      { label: "上學期第二次段考（期末考）｜三年級 社會（翰林）", code: "so-3-final-h", price: 99, range: "第三、四單元", preview: "trial/#so-3-final-h" },
      { label: "上學期第一次段考（期中考）｜三年級 國語（南一）", code: "review-3-ch-n", price: 99, range: "第 1～6 課", preview: "trial/#review-3-ch-n" },
      { label: "上學期第一次段考（期中考）｜四年級 國語（南一）", code: "review-4-ch-n", price: 99, range: "第 1～6 課", preview: "trial/#review-4-ch-n" },
      { label: "上學期第一次段考（期中考）｜五年級 國語（康軒）", code: "review-5-ch-k", price: 99, range: "第 1～6 課", preview: "trial/#review-5-ch-k" },
      { label: "上學期第一次段考（期中考）｜五年級 社會（康軒）", code: "review-5-so-k", price: 99, range: "第一、二單元", preview: "trial/#review-5-so-k" },
      { label: "上學期第一次段考（期中考）｜六年級 國語（康軒）", code: "review-6-ch-k", price: 99, range: "第 1～6 課", preview: "trial/#review-6-ch-k" },
      { label: "上學期第一次段考（期中考）｜六年級 社會（康軒）", code: "review-6-so-k", price: 99, range: "第一、二單元", preview: "trial/#review-6-so-k" },
      { label: "上學期第一次段考（期中考）｜三年級 自然（康軒）", code: "sci-3-mid-k", price: 99, range: "第一、二單元", preview: "trial/#sci-3-mid-k" },
      { label: "上學期第一次段考（期中考）｜四年級 自然（康軒）", code: "sci-4-mid-k", price: 99, range: "第一、二單元", preview: "trial/#sci-4-mid-k" },
      { label: "上學期第一次段考（期中考）｜三年級 社會（翰林）", code: "so-3-mid-h", price: 99, range: "第一、二單元", preview: "trial/#so-3-mid-h" },
    ],
  },
];
