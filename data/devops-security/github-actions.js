window.quizData = window.quizData || {};

window.quizData.githubActions = [
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？",
    "c": [
      "workflow.ymlだけをルート直下",
      ".github/workflows",
      ".github/issues",
      "actions/config"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？",
    "c": [
      "run",
      "needs",
      "uses",
      "on"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？",
    "c": [
      "label",
      "secret",
      "runner",
      "artifact"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？",
    "c": [
      "job",
      "cache",
      "event",
      "branch"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？",
    "c": [
      "uses",
      "with-only",
      "run",
      "env-only"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？",
    "c": [
      "needs",
      "permissions",
      "run",
      "uses"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？",
    "c": [
      "if",
      "id",
      "name",
      "needs"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？",
    "c": [
      "Labels",
      "Secrets",
      "Milestones",
      "Artifacts"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？",
    "c": [
      "artifact",
      "runner group",
      "branch protection",
      "issue"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？",
    "c": [
      "wiki template",
      "tag protection",
      "matrix strategy",
      "single runner"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  },
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？（演習11）",
    "c": [
      ".github/issues",
      "workflow.ymlだけをルート直下",
      ".github/workflows",
      "actions/config"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？（演習12）",
    "c": [
      "run",
      "on",
      "uses",
      "needs"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？（演習13）",
    "c": [
      "artifact",
      "secret",
      "runner",
      "label"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？（演習14）",
    "c": [
      "cache",
      "job",
      "branch",
      "event"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？（演習15）",
    "c": [
      "uses",
      "run",
      "with-only",
      "env-only"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？（演習16）",
    "c": [
      "uses",
      "permissions",
      "needs",
      "run"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？（演習17）",
    "c": [
      "id",
      "name",
      "if",
      "needs"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？（演習18）",
    "c": [
      "Artifacts",
      "Secrets",
      "Milestones",
      "Labels"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？（演習19）",
    "c": [
      "runner group",
      "branch protection",
      "issue",
      "artifact"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？（演習20）",
    "c": [
      "single runner",
      "tag protection",
      "wiki template",
      "matrix strategy"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  },
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？（演習21）",
    "c": [
      "workflow.ymlだけをルート直下",
      ".github/workflows",
      "actions/config",
      ".github/issues"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？（演習22）",
    "c": [
      "run",
      "on",
      "needs",
      "uses"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？（演習23）",
    "c": [
      "label",
      "artifact",
      "runner",
      "secret"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？（演習24）",
    "c": [
      "event",
      "cache",
      "job",
      "branch"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？（演習25）",
    "c": [
      "run",
      "env-only",
      "with-only",
      "uses"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？（演習26）",
    "c": [
      "needs",
      "run",
      "uses",
      "permissions"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？（演習27）",
    "c": [
      "needs",
      "name",
      "id",
      "if"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？（演習28）",
    "c": [
      "Artifacts",
      "Secrets",
      "Labels",
      "Milestones"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？（演習29）",
    "c": [
      "runner group",
      "artifact",
      "issue",
      "branch protection"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？（演習30）",
    "c": [
      "tag protection",
      "single runner",
      "wiki template",
      "matrix strategy"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  },
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？（演習31）",
    "c": [
      "actions/config",
      "workflow.ymlだけをルート直下",
      ".github/issues",
      ".github/workflows"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？（演習32）",
    "c": [
      "run",
      "on",
      "uses",
      "needs"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？（演習33）",
    "c": [
      "runner",
      "label",
      "artifact",
      "secret"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？（演習34）",
    "c": [
      "branch",
      "cache",
      "event",
      "job"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？（演習35）",
    "c": [
      "env-only",
      "run",
      "uses",
      "with-only"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？（演習36）",
    "c": [
      "permissions",
      "uses",
      "run",
      "needs"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？（演習37）",
    "c": [
      "id",
      "name",
      "if",
      "needs"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？（演習38）",
    "c": [
      "Secrets",
      "Labels",
      "Artifacts",
      "Milestones"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？（演習39）",
    "c": [
      "branch protection",
      "artifact",
      "runner group",
      "issue"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？（演習40）",
    "c": [
      "wiki template",
      "single runner",
      "matrix strategy",
      "tag protection"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  },
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？（演習41）",
    "c": [
      ".github/workflows",
      "actions/config",
      "workflow.ymlだけをルート直下",
      ".github/issues"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？（演習42）",
    "c": [
      "on",
      "uses",
      "needs",
      "run"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？（演習43）",
    "c": [
      "artifact",
      "secret",
      "label",
      "runner"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？（演習44）",
    "c": [
      "cache",
      "branch",
      "event",
      "job"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？（演習45）",
    "c": [
      "with-only",
      "env-only",
      "run",
      "uses"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？（演習46）",
    "c": [
      "permissions",
      "needs",
      "run",
      "uses"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？（演習47）",
    "c": [
      "name",
      "id",
      "needs",
      "if"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？（演習48）",
    "c": [
      "Milestones",
      "Secrets",
      "Artifacts",
      "Labels"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？（演習49）",
    "c": [
      "issue",
      "runner group",
      "artifact",
      "branch protection"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？（演習50）",
    "c": [
      "wiki template",
      "tag protection",
      "matrix strategy",
      "single runner"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  },
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？（演習51）",
    "c": [
      ".github/workflows",
      "actions/config",
      ".github/issues",
      "workflow.ymlだけをルート直下"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？（演習52）",
    "c": [
      "uses",
      "run",
      "on",
      "needs"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？（演習53）",
    "c": [
      "runner",
      "secret",
      "artifact",
      "label"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？（演習54）",
    "c": [
      "cache",
      "branch",
      "event",
      "job"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？（演習55）",
    "c": [
      "with-only",
      "run",
      "env-only",
      "uses"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？（演習56）",
    "c": [
      "uses",
      "run",
      "needs",
      "permissions"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？（演習57）",
    "c": [
      "if",
      "name",
      "id",
      "needs"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？（演習58）",
    "c": [
      "Milestones",
      "Labels",
      "Artifacts",
      "Secrets"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？（演習59）",
    "c": [
      "issue",
      "artifact",
      "branch protection",
      "runner group"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？（演習60）",
    "c": [
      "single runner",
      "wiki template",
      "tag protection",
      "matrix strategy"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  },
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？（演習61）",
    "c": [
      "workflow.ymlだけをルート直下",
      ".github/issues",
      ".github/workflows",
      "actions/config"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？（演習62）",
    "c": [
      "uses",
      "needs",
      "run",
      "on"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？（演習63）",
    "c": [
      "runner",
      "artifact",
      "secret",
      "label"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？（演習64）",
    "c": [
      "job",
      "cache",
      "event",
      "branch"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？（演習65）",
    "c": [
      "env-only",
      "uses",
      "run",
      "with-only"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？（演習66）",
    "c": [
      "needs",
      "permissions",
      "run",
      "uses"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？（演習67）",
    "c": [
      "needs",
      "name",
      "id",
      "if"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？（演習68）",
    "c": [
      "Secrets",
      "Milestones",
      "Artifacts",
      "Labels"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？（演習69）",
    "c": [
      "artifact",
      "runner group",
      "issue",
      "branch protection"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？（演習70）",
    "c": [
      "matrix strategy",
      "tag protection",
      "wiki template",
      "single runner"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  },
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？（演習71）",
    "c": [
      "actions/config",
      ".github/workflows",
      ".github/issues",
      "workflow.ymlだけをルート直下"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？（演習72）",
    "c": [
      "needs",
      "run",
      "on",
      "uses"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？（演習73）",
    "c": [
      "label",
      "runner",
      "secret",
      "artifact"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？（演習74）",
    "c": [
      "cache",
      "event",
      "branch",
      "job"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？（演習75）",
    "c": [
      "env-only",
      "uses",
      "with-only",
      "run"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？（演習76）",
    "c": [
      "needs",
      "uses",
      "run",
      "permissions"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？（演習77）",
    "c": [
      "id",
      "if",
      "name",
      "needs"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？（演習78）",
    "c": [
      "Milestones",
      "Secrets",
      "Labels",
      "Artifacts"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？（演習79）",
    "c": [
      "issue",
      "branch protection",
      "runner group",
      "artifact"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？（演習80）",
    "c": [
      "matrix strategy",
      "single runner",
      "tag protection",
      "wiki template"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  },
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？（演習81）",
    "c": [
      ".github/workflows",
      ".github/issues",
      "actions/config",
      "workflow.ymlだけをルート直下"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？（演習82）",
    "c": [
      "uses",
      "needs",
      "on",
      "run"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？（演習83）",
    "c": [
      "secret",
      "runner",
      "label",
      "artifact"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？（演習84）",
    "c": [
      "job",
      "cache",
      "event",
      "branch"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？（演習85）",
    "c": [
      "uses",
      "with-only",
      "env-only",
      "run"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？（演習86）",
    "c": [
      "uses",
      "run",
      "permissions",
      "needs"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？（演習87）",
    "c": [
      "name",
      "needs",
      "if",
      "id"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？（演習88）",
    "c": [
      "Secrets",
      "Labels",
      "Milestones",
      "Artifacts"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？（演習89）",
    "c": [
      "artifact",
      "branch protection",
      "runner group",
      "issue"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？（演習90）",
    "c": [
      "matrix strategy",
      "wiki template",
      "tag protection",
      "single runner"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  },
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？（演習91）",
    "c": [
      ".github/issues",
      ".github/workflows",
      "actions/config",
      "workflow.ymlだけをルート直下"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？（演習92）",
    "c": [
      "run",
      "uses",
      "needs",
      "on"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？（演習93）",
    "c": [
      "artifact",
      "runner",
      "label",
      "secret"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？（演習94）",
    "c": [
      "branch",
      "event",
      "job",
      "cache"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？（演習95）",
    "c": [
      "uses",
      "env-only",
      "with-only",
      "run"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？（演習96）",
    "c": [
      "permissions",
      "run",
      "needs",
      "uses"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？（演習97）",
    "c": [
      "id",
      "if",
      "needs",
      "name"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？（演習98）",
    "c": [
      "Artifacts",
      "Secrets",
      "Labels",
      "Milestones"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？（演習99）",
    "c": [
      "artifact",
      "runner group",
      "branch protection",
      "issue"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？（演習100）",
    "c": [
      "matrix strategy",
      "single runner",
      "tag protection",
      "wiki template"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  },
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？（演習101）",
    "c": [
      "workflow.ymlだけをルート直下",
      ".github/issues",
      "actions/config",
      ".github/workflows"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？（演習102）",
    "c": [
      "needs",
      "on",
      "uses",
      "run"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？（演習103）",
    "c": [
      "artifact",
      "label",
      "runner",
      "secret"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？（演習104）",
    "c": [
      "event",
      "cache",
      "job",
      "branch"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？（演習105）",
    "c": [
      "env-only",
      "with-only",
      "uses",
      "run"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？（演習106）",
    "c": [
      "needs",
      "run",
      "permissions",
      "uses"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？（演習107）",
    "c": [
      "id",
      "if",
      "needs",
      "name"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？（演習108）",
    "c": [
      "Labels",
      "Milestones",
      "Secrets",
      "Artifacts"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？（演習109）",
    "c": [
      "runner group",
      "issue",
      "branch protection",
      "artifact"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？（演習110）",
    "c": [
      "matrix strategy",
      "wiki template",
      "tag protection",
      "single runner"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  },
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？（演習111）",
    "c": [
      "actions/config",
      "workflow.ymlだけをルート直下",
      ".github/issues",
      ".github/workflows"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？（演習112）",
    "c": [
      "run",
      "on",
      "needs",
      "uses"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？（演習113）",
    "c": [
      "secret",
      "label",
      "runner",
      "artifact"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？（演習114）",
    "c": [
      "cache",
      "event",
      "branch",
      "job"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？（演習115）",
    "c": [
      "run",
      "env-only",
      "with-only",
      "uses"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？（演習116）",
    "c": [
      "run",
      "needs",
      "permissions",
      "uses"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？（演習117）",
    "c": [
      "id",
      "if",
      "needs",
      "name"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？（演習118）",
    "c": [
      "Secrets",
      "Labels",
      "Artifacts",
      "Milestones"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？（演習119）",
    "c": [
      "branch protection",
      "artifact",
      "issue",
      "runner group"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？（演習120）",
    "c": [
      "tag protection",
      "single runner",
      "matrix strategy",
      "wiki template"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  },
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？（演習121）",
    "c": [
      ".github/workflows",
      "actions/config",
      ".github/issues",
      "workflow.ymlだけをルート直下"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？（演習122）",
    "c": [
      "run",
      "on",
      "uses",
      "needs"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？（演習123）",
    "c": [
      "runner",
      "artifact",
      "label",
      "secret"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？（演習124）",
    "c": [
      "event",
      "job",
      "branch",
      "cache"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？（演習125）",
    "c": [
      "with-only",
      "run",
      "env-only",
      "uses"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？（演習126）",
    "c": [
      "run",
      "needs",
      "permissions",
      "uses"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？（演習127）",
    "c": [
      "id",
      "if",
      "name",
      "needs"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？（演習128）",
    "c": [
      "Labels",
      "Artifacts",
      "Milestones",
      "Secrets"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？（演習129）",
    "c": [
      "branch protection",
      "issue",
      "runner group",
      "artifact"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？（演習130）",
    "c": [
      "tag protection",
      "single runner",
      "matrix strategy",
      "wiki template"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  },
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？（演習131）",
    "c": [
      "workflow.ymlだけをルート直下",
      "actions/config",
      ".github/workflows",
      ".github/issues"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？（演習132）",
    "c": [
      "uses",
      "run",
      "on",
      "needs"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？（演習133）",
    "c": [
      "artifact",
      "runner",
      "secret",
      "label"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？（演習134）",
    "c": [
      "branch",
      "cache",
      "job",
      "event"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？（演習135）",
    "c": [
      "uses",
      "with-only",
      "env-only",
      "run"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？（演習136）",
    "c": [
      "uses",
      "run",
      "needs",
      "permissions"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？（演習137）",
    "c": [
      "name",
      "if",
      "id",
      "needs"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？（演習138）",
    "c": [
      "Milestones",
      "Secrets",
      "Artifacts",
      "Labels"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？（演習139）",
    "c": [
      "issue",
      "artifact",
      "runner group",
      "branch protection"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？（演習140）",
    "c": [
      "single runner",
      "matrix strategy",
      "tag protection",
      "wiki template"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  },
  {
    "q": "GitHub Actionsの設定ファイルを置く代表的な場所は？（演習141）",
    "c": [
      ".github/issues",
      "actions/config",
      ".github/workflows",
      "workflow.ymlだけをルート直下"
    ],
    "a": ".github/workflows",
    "e": "workflow YAMLは通常.github/workflows配下に置きます。"
  },
  {
    "q": "ワークフローを起動するきっかけを表すキーは？（演習142）",
    "c": [
      "on",
      "uses",
      "needs",
      "run"
    ],
    "a": "on",
    "e": "onでpushやpull_requestなどのイベントを指定します。"
  },
  {
    "q": "GitHub Actionsで実行環境を提供するものは？（演習143）",
    "c": [
      "runner",
      "artifact",
      "label",
      "secret"
    ],
    "a": "runner",
    "e": "runnerがジョブを実行します。"
  },
  {
    "q": "複数ステップをまとめた実行単位は？（演習144）",
    "c": [
      "branch",
      "job",
      "event",
      "cache"
    ],
    "a": "job",
    "e": "jobはrunner上で実行される処理単位です。"
  },
  {
    "q": "Marketplace等のActionを呼び出すキーは？（演習145）",
    "c": [
      "run",
      "with-only",
      "uses",
      "env-only"
    ],
    "a": "uses",
    "e": "usesで既存Actionを利用します。"
  },
  {
    "q": "シェルコマンドを実行するキーは？（演習146）",
    "c": [
      "permissions",
      "needs",
      "run",
      "uses"
    ],
    "a": "run",
    "e": "runにコマンドを書きます。"
  },
  {
    "q": "ジョブ間の依存関係を指定するキーは？（演習147）",
    "c": [
      "name",
      "if",
      "needs",
      "id"
    ],
    "a": "needs",
    "e": "needsで先に完了すべきジョブを指定できます。"
  },
  {
    "q": "機密値を保存して参照する仕組みは？（演習148）",
    "c": [
      "Milestones",
      "Artifacts",
      "Labels",
      "Secrets"
    ],
    "a": "Secrets",
    "e": "Secretsはトークンなどの秘匿情報に使います。"
  },
  {
    "q": "ビルド成果物を保存・共有する機能は？（演習149）",
    "c": [
      "branch protection",
      "artifact",
      "runner group",
      "issue"
    ],
    "a": "artifact",
    "e": "artifactはジョブ結果のファイル保存に使えます。"
  },
  {
    "q": "同じ処理を複数条件で実行する仕組みは？（演習150）",
    "c": [
      "single runner",
      "wiki template",
      "tag protection",
      "matrix strategy"
    ],
    "a": "matrix strategy",
    "e": "matrixでOSやバージョン違いの組合せ実行ができます。"
  }
];
