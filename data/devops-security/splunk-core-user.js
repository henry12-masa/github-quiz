window.quizData = window.quizData || {};

window.quizData.splunkCoreUser = [
  {
    "q": "Splunkで検索に使う基本言語は？",
    "c": [
      "SQL only",
      "Rego",
      "HCL",
      "SPL"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？",
    "c": [
      "deployment app",
      "license pool",
      "time range picker",
      "indexer cluster"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？",
    "c": [
      "index",
      "provider",
      "bucket_id only",
      "workspace"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？",
    "c": [
      "sourcetype",
      "namespace",
      "branch",
      "role_arn"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？",
    "c": [
      "git merge",
      "kubectl apply",
      "stats count",
      "terraform plan"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？",
    "c": [
      "dedup-only",
      "init",
      "checkout",
      "timechart"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？",
    "c": [
      "merge",
      "dedup",
      "taint",
      "sortonly"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？",
    "c": [
      "table",
      "provider",
      "branch",
      "artifact"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？",
    "c": [
      "backend",
      "fork",
      "where",
      "runner"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？",
    "c": [
      "fork",
      "pull request",
      "dashboard",
      "state file"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  },
  {
    "q": "Splunkで検索に使う基本言語は？（演習11）",
    "c": [
      "SQL only",
      "SPL",
      "HCL",
      "Rego"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？（演習12）",
    "c": [
      "indexer cluster",
      "license pool",
      "time range picker",
      "deployment app"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？（演習13）",
    "c": [
      "provider",
      "index",
      "workspace",
      "bucket_id only"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？（演習14）",
    "c": [
      "sourcetype",
      "branch",
      "namespace",
      "role_arn"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？（演習15）",
    "c": [
      "terraform plan",
      "kubectl apply",
      "git merge",
      "stats count"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？（演習16）",
    "c": [
      "init",
      "checkout",
      "dedup-only",
      "timechart"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？（演習17）",
    "c": [
      "sortonly",
      "dedup",
      "taint",
      "merge"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？（演習18）",
    "c": [
      "provider",
      "branch",
      "artifact",
      "table"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？（演習19）",
    "c": [
      "runner",
      "fork",
      "backend",
      "where"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？（演習20）",
    "c": [
      "pull request",
      "dashboard",
      "state file",
      "fork"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  },
  {
    "q": "Splunkで検索に使う基本言語は？（演習21）",
    "c": [
      "SQL only",
      "SPL",
      "Rego",
      "HCL"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？（演習22）",
    "c": [
      "deployment app",
      "indexer cluster",
      "time range picker",
      "license pool"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？（演習23）",
    "c": [
      "bucket_id only",
      "provider",
      "index",
      "workspace"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？（演習24）",
    "c": [
      "branch",
      "role_arn",
      "namespace",
      "sourcetype"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？（演習25）",
    "c": [
      "git merge",
      "stats count",
      "terraform plan",
      "kubectl apply"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？（演習26）",
    "c": [
      "timechart",
      "checkout",
      "init",
      "dedup-only"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？（演習27）",
    "c": [
      "sortonly",
      "dedup",
      "merge",
      "taint"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？（演習28）",
    "c": [
      "provider",
      "table",
      "artifact",
      "branch"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？（演習29）",
    "c": [
      "fork",
      "runner",
      "backend",
      "where"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？（演習30）",
    "c": [
      "state file",
      "pull request",
      "fork",
      "dashboard"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  },
  {
    "q": "Splunkで検索に使う基本言語は？（演習31）",
    "c": [
      "SQL only",
      "SPL",
      "HCL",
      "Rego"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？（演習32）",
    "c": [
      "time range picker",
      "deployment app",
      "indexer cluster",
      "license pool"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？（演習33）",
    "c": [
      "workspace",
      "provider",
      "bucket_id only",
      "index"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？（演習34）",
    "c": [
      "role_arn",
      "branch",
      "sourcetype",
      "namespace"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？（演習35）",
    "c": [
      "kubectl apply",
      "terraform plan",
      "stats count",
      "git merge"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？（演習36）",
    "c": [
      "init",
      "checkout",
      "dedup-only",
      "timechart"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？（演習37）",
    "c": [
      "dedup",
      "merge",
      "sortonly",
      "taint"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？（演習38）",
    "c": [
      "branch",
      "table",
      "provider",
      "artifact"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？（演習39）",
    "c": [
      "backend",
      "runner",
      "where",
      "fork"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？（演習40）",
    "c": [
      "dashboard",
      "state file",
      "pull request",
      "fork"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  },
  {
    "q": "Splunkで検索に使う基本言語は？（演習41）",
    "c": [
      "SPL",
      "HCL",
      "Rego",
      "SQL only"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？（演習42）",
    "c": [
      "indexer cluster",
      "license pool",
      "deployment app",
      "time range picker"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？（演習43）",
    "c": [
      "provider",
      "workspace",
      "bucket_id only",
      "index"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？（演習44）",
    "c": [
      "namespace",
      "role_arn",
      "branch",
      "sourcetype"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？（演習45）",
    "c": [
      "kubectl apply",
      "git merge",
      "stats count",
      "terraform plan"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？（演習46）",
    "c": [
      "checkout",
      "init",
      "timechart",
      "dedup-only"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？（演習47）",
    "c": [
      "taint",
      "dedup",
      "sortonly",
      "merge"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？（演習48）",
    "c": [
      "artifact",
      "provider",
      "table",
      "branch"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？（演習49）",
    "c": [
      "backend",
      "fork",
      "where",
      "runner"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？（演習50）",
    "c": [
      "dashboard",
      "state file",
      "fork",
      "pull request"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  },
  {
    "q": "Splunkで検索に使う基本言語は？（演習51）",
    "c": [
      "HCL",
      "SQL only",
      "SPL",
      "Rego"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？（演習52）",
    "c": [
      "time range picker",
      "license pool",
      "indexer cluster",
      "deployment app"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？（演習53）",
    "c": [
      "provider",
      "workspace",
      "bucket_id only",
      "index"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？（演習54）",
    "c": [
      "namespace",
      "branch",
      "role_arn",
      "sourcetype"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？（演習55）",
    "c": [
      "terraform plan",
      "stats count",
      "git merge",
      "kubectl apply"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？（演習56）",
    "c": [
      "dedup-only",
      "checkout",
      "init",
      "timechart"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？（演習57）",
    "c": [
      "taint",
      "merge",
      "sortonly",
      "dedup"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？（演習58）",
    "c": [
      "artifact",
      "table",
      "branch",
      "provider"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？（演習59）",
    "c": [
      "runner",
      "backend",
      "fork",
      "where"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？（演習60）",
    "c": [
      "pull request",
      "fork",
      "dashboard",
      "state file"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  },
  {
    "q": "Splunkで検索に使う基本言語は？（演習61）",
    "c": [
      "HCL",
      "Rego",
      "SQL only",
      "SPL"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？（演習62）",
    "c": [
      "time range picker",
      "indexer cluster",
      "license pool",
      "deployment app"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？（演習63）",
    "c": [
      "index",
      "provider",
      "bucket_id only",
      "workspace"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？（演習64）",
    "c": [
      "role_arn",
      "sourcetype",
      "branch",
      "namespace"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？（演習65）",
    "c": [
      "git merge",
      "kubectl apply",
      "stats count",
      "terraform plan"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？（演習66）",
    "c": [
      "timechart",
      "checkout",
      "init",
      "dedup-only"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？（演習67）",
    "c": [
      "dedup",
      "taint",
      "sortonly",
      "merge"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？（演習68）",
    "c": [
      "table",
      "provider",
      "artifact",
      "branch"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？（演習69）",
    "c": [
      "where",
      "fork",
      "backend",
      "runner"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？（演習70）",
    "c": [
      "state file",
      "dashboard",
      "fork",
      "pull request"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  },
  {
    "q": "Splunkで検索に使う基本言語は？（演習71）",
    "c": [
      "Rego",
      "SQL only",
      "SPL",
      "HCL"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？（演習72）",
    "c": [
      "deployment app",
      "time range picker",
      "license pool",
      "indexer cluster"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？（演習73）",
    "c": [
      "provider",
      "bucket_id only",
      "workspace",
      "index"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？（演習74）",
    "c": [
      "role_arn",
      "sourcetype",
      "namespace",
      "branch"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？（演習75）",
    "c": [
      "git merge",
      "terraform plan",
      "stats count",
      "kubectl apply"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？（演習76）",
    "c": [
      "init",
      "dedup-only",
      "checkout",
      "timechart"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？（演習77）",
    "c": [
      "taint",
      "dedup",
      "merge",
      "sortonly"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？（演習78）",
    "c": [
      "artifact",
      "branch",
      "provider",
      "table"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？（演習79）",
    "c": [
      "where",
      "runner",
      "fork",
      "backend"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？（演習80）",
    "c": [
      "dashboard",
      "fork",
      "state file",
      "pull request"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  },
  {
    "q": "Splunkで検索に使う基本言語は？（演習81）",
    "c": [
      "HCL",
      "Rego",
      "SPL",
      "SQL only"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？（演習82）",
    "c": [
      "license pool",
      "time range picker",
      "deployment app",
      "indexer cluster"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？（演習83）",
    "c": [
      "index",
      "provider",
      "bucket_id only",
      "workspace"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？（演習84）",
    "c": [
      "sourcetype",
      "namespace",
      "role_arn",
      "branch"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？（演習85）",
    "c": [
      "terraform plan",
      "stats count",
      "kubectl apply",
      "git merge"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？（演習86）",
    "c": [
      "checkout",
      "timechart",
      "dedup-only",
      "init"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？（演習87）",
    "c": [
      "dedup",
      "merge",
      "taint",
      "sortonly"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？（演習88）",
    "c": [
      "table",
      "branch",
      "provider",
      "artifact"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？（演習89）",
    "c": [
      "where",
      "backend",
      "fork",
      "runner"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？（演習90）",
    "c": [
      "fork",
      "dashboard",
      "state file",
      "pull request"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  },
  {
    "q": "Splunkで検索に使う基本言語は？（演習91）",
    "c": [
      "SQL only",
      "HCL",
      "Rego",
      "SPL"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？（演習92）",
    "c": [
      "indexer cluster",
      "time range picker",
      "deployment app",
      "license pool"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？（演習93）",
    "c": [
      "workspace",
      "bucket_id only",
      "index",
      "provider"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？（演習94）",
    "c": [
      "sourcetype",
      "role_arn",
      "namespace",
      "branch"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？（演習95）",
    "c": [
      "kubectl apply",
      "stats count",
      "git merge",
      "terraform plan"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？（演習96）",
    "c": [
      "init",
      "dedup-only",
      "timechart",
      "checkout"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？（演習97）",
    "c": [
      "sortonly",
      "dedup",
      "merge",
      "taint"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？（演習98）",
    "c": [
      "table",
      "provider",
      "branch",
      "artifact"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？（演習99）",
    "c": [
      "where",
      "runner",
      "fork",
      "backend"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？（演習100）",
    "c": [
      "pull request",
      "fork",
      "state file",
      "dashboard"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  },
  {
    "q": "Splunkで検索に使う基本言語は？（演習101）",
    "c": [
      "Rego",
      "SPL",
      "HCL",
      "SQL only"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？（演習102）",
    "c": [
      "indexer cluster",
      "deployment app",
      "time range picker",
      "license pool"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？（演習103）",
    "c": [
      "bucket_id only",
      "provider",
      "index",
      "workspace"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？（演習104）",
    "c": [
      "role_arn",
      "namespace",
      "sourcetype",
      "branch"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？（演習105）",
    "c": [
      "git merge",
      "stats count",
      "kubectl apply",
      "terraform plan"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？（演習106）",
    "c": [
      "init",
      "dedup-only",
      "timechart",
      "checkout"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？（演習107）",
    "c": [
      "merge",
      "taint",
      "dedup",
      "sortonly"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？（演習108）",
    "c": [
      "provider",
      "artifact",
      "branch",
      "table"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？（演習109）",
    "c": [
      "where",
      "backend",
      "fork",
      "runner"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？（演習110）",
    "c": [
      "state file",
      "pull request",
      "fork",
      "dashboard"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  },
  {
    "q": "Splunkで検索に使う基本言語は？（演習111）",
    "c": [
      "SQL only",
      "SPL",
      "Rego",
      "HCL"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？（演習112）",
    "c": [
      "license pool",
      "deployment app",
      "time range picker",
      "indexer cluster"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？（演習113）",
    "c": [
      "provider",
      "bucket_id only",
      "workspace",
      "index"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？（演習114）",
    "c": [
      "branch",
      "role_arn",
      "namespace",
      "sourcetype"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？（演習115）",
    "c": [
      "stats count",
      "git merge",
      "kubectl apply",
      "terraform plan"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？（演習116）",
    "c": [
      "init",
      "dedup-only",
      "timechart",
      "checkout"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？（演習117）",
    "c": [
      "dedup",
      "merge",
      "sortonly",
      "taint"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？（演習118）",
    "c": [
      "branch",
      "table",
      "artifact",
      "provider"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？（演習119）",
    "c": [
      "fork",
      "runner",
      "where",
      "backend"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？（演習120）",
    "c": [
      "dashboard",
      "state file",
      "fork",
      "pull request"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  },
  {
    "q": "Splunkで検索に使う基本言語は？（演習121）",
    "c": [
      "SQL only",
      "SPL",
      "HCL",
      "Rego"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？（演習122）",
    "c": [
      "time range picker",
      "indexer cluster",
      "deployment app",
      "license pool"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？（演習123）",
    "c": [
      "bucket_id only",
      "index",
      "workspace",
      "provider"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？（演習124）",
    "c": [
      "namespace",
      "branch",
      "role_arn",
      "sourcetype"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？（演習125）",
    "c": [
      "stats count",
      "git merge",
      "kubectl apply",
      "terraform plan"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？（演習126）",
    "c": [
      "init",
      "dedup-only",
      "checkout",
      "timechart"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？（演習127）",
    "c": [
      "merge",
      "sortonly",
      "taint",
      "dedup"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？（演習128）",
    "c": [
      "branch",
      "artifact",
      "provider",
      "table"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？（演習129）",
    "c": [
      "fork",
      "runner",
      "where",
      "backend"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？（演習130）",
    "c": [
      "pull request",
      "state file",
      "dashboard",
      "fork"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  },
  {
    "q": "Splunkで検索に使う基本言語は？（演習131）",
    "c": [
      "HCL",
      "SQL only",
      "SPL",
      "Rego"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？（演習132）",
    "c": [
      "indexer cluster",
      "time range picker",
      "license pool",
      "deployment app"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？（演習133）",
    "c": [
      "workspace",
      "provider",
      "index",
      "bucket_id only"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？（演習134）",
    "c": [
      "sourcetype",
      "namespace",
      "role_arn",
      "branch"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？（演習135）",
    "c": [
      "terraform plan",
      "stats count",
      "git merge",
      "kubectl apply"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？（演習136）",
    "c": [
      "checkout",
      "dedup-only",
      "init",
      "timechart"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？（演習137）",
    "c": [
      "taint",
      "dedup",
      "sortonly",
      "merge"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？（演習138）",
    "c": [
      "artifact",
      "table",
      "provider",
      "branch"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？（演習139）",
    "c": [
      "runner",
      "where",
      "fork",
      "backend"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？（演習140）",
    "c": [
      "fork",
      "state file",
      "dashboard",
      "pull request"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  },
  {
    "q": "Splunkで検索に使う基本言語は？（演習141）",
    "c": [
      "SPL",
      "HCL",
      "Rego",
      "SQL only"
    ],
    "a": "SPL",
    "e": "SPLはSplunk Search Processing Languageです。"
  },
  {
    "q": "検索対象期間を絞る指定は？（演習142）",
    "c": [
      "time range picker",
      "indexer cluster",
      "deployment app",
      "license pool"
    ],
    "a": "time range picker",
    "e": "時間範囲で検索対象イベントを制限します。"
  },
  {
    "q": "イベントの格納先を指定する基本フィールドは？（演習143）",
    "c": [
      "workspace",
      "index",
      "bucket_id only",
      "provider"
    ],
    "a": "index",
    "e": "indexで検索対象のデータ領域を指定できます。"
  },
  {
    "q": "データ種別を表すSplunkの重要フィールドは？（演習144）",
    "c": [
      "branch",
      "namespace",
      "sourcetype",
      "role_arn"
    ],
    "a": "sourcetype",
    "e": "sourcetypeはデータ形式や種類を示します。"
  },
  {
    "q": "件数集計によく使うSPLコマンドは？（演習145）",
    "c": [
      "kubectl apply",
      "git merge",
      "stats count",
      "terraform plan"
    ],
    "a": "stats count",
    "e": "stats countでイベント数を集計できます。"
  },
  {
    "q": "時系列グラフ作成によく使うコマンドは？（演習146）",
    "c": [
      "checkout",
      "dedup-only",
      "timechart",
      "init"
    ],
    "a": "timechart",
    "e": "timechartは時間軸の集計に使います。"
  },
  {
    "q": "重複イベントを除外するコマンドは？（演習147）",
    "c": [
      "taint",
      "sortonly",
      "merge",
      "dedup"
    ],
    "a": "dedup",
    "e": "dedupは指定フィールドの重複を除外します。"
  },
  {
    "q": "結果を表形式で表示するコマンドは？（演習148）",
    "c": [
      "branch",
      "table",
      "provider",
      "artifact"
    ],
    "a": "table",
    "e": "tableは指定フィールドを表で表示します。"
  },
  {
    "q": "条件に合うイベントだけ残すコマンドは？（演習149）",
    "c": [
      "runner",
      "backend",
      "fork",
      "where"
    ],
    "a": "where",
    "e": "whereは評価式で絞り込みます。"
  },
  {
    "q": "可視化や検索を保存して共有するものは？（演習150）",
    "c": [
      "fork",
      "dashboard",
      "state file",
      "pull request"
    ],
    "a": "dashboard",
    "e": "dashboardで検索結果を可視化・共有できます。"
  }
];
