window.quizData = window.quizData || {};

window.quizData.terraformAssociate = [
  {
    "q": "Terraformの設定言語として一般的に使うものは？",
    "c": [
      "Markdown only",
      "Bash only",
      "HCL",
      "SPL"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？",
    "c": [
      "terraform push",
      "terraform grep",
      "terraform fork",
      "terraform plan"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？",
    "c": [
      "terraform blame",
      "terraform apply",
      "terraform scan",
      "terraform clone"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？",
    "c": [
      "terraform init",
      "terraform login-only",
      "terraform issue",
      "terraform start"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？",
    "c": [
      "dashboard",
      "runner log",
      "state file",
      "README"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？",
    "c": [
      "issue",
      "sourcetype",
      "module",
      "artifact"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？",
    "c": [
      "output only",
      "variable",
      "provider lock",
      "runner"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？",
    "c": [
      "locals only",
      "event",
      "output",
      "secret scanning"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？",
    "c": [
      "pull request",
      "provider",
      "indexer",
      "workflow"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？",
    "c": [
      "terraform import",
      "terraform fork",
      "terraform dedup",
      "terraform stats"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  },
  {
    "q": "Terraformの設定言語として一般的に使うものは？（演習11）",
    "c": [
      "SPL",
      "Bash only",
      "Markdown only",
      "HCL"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？（演習12）",
    "c": [
      "terraform grep",
      "terraform fork",
      "terraform push",
      "terraform plan"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？（演習13）",
    "c": [
      "terraform clone",
      "terraform apply",
      "terraform scan",
      "terraform blame"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？（演習14）",
    "c": [
      "terraform login-only",
      "terraform issue",
      "terraform start",
      "terraform init"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？（演習15）",
    "c": [
      "README",
      "runner log",
      "dashboard",
      "state file"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？（演習16）",
    "c": [
      "sourcetype",
      "module",
      "artifact",
      "issue"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？（演習17）",
    "c": [
      "output only",
      "variable",
      "runner",
      "provider lock"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？（演習18）",
    "c": [
      "secret scanning",
      "locals only",
      "output",
      "event"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？（演習19）",
    "c": [
      "workflow",
      "pull request",
      "provider",
      "indexer"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？（演習20）",
    "c": [
      "terraform fork",
      "terraform stats",
      "terraform dedup",
      "terraform import"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  },
  {
    "q": "Terraformの設定言語として一般的に使うものは？（演習21）",
    "c": [
      "Markdown only",
      "HCL",
      "SPL",
      "Bash only"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？（演習22）",
    "c": [
      "terraform plan",
      "terraform fork",
      "terraform grep",
      "terraform push"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？（演習23）",
    "c": [
      "terraform clone",
      "terraform apply",
      "terraform blame",
      "terraform scan"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？（演習24）",
    "c": [
      "terraform login-only",
      "terraform init",
      "terraform start",
      "terraform issue"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？（演習25）",
    "c": [
      "runner log",
      "README",
      "dashboard",
      "state file"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？（演習26）",
    "c": [
      "artifact",
      "sourcetype",
      "issue",
      "module"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？（演習27）",
    "c": [
      "output only",
      "variable",
      "provider lock",
      "runner"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？（演習28）",
    "c": [
      "output",
      "secret scanning",
      "locals only",
      "event"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？（演習29）",
    "c": [
      "indexer",
      "pull request",
      "workflow",
      "provider"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？（演習30）",
    "c": [
      "terraform stats",
      "terraform fork",
      "terraform import",
      "terraform dedup"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  },
  {
    "q": "Terraformの設定言語として一般的に使うものは？（演習31）",
    "c": [
      "Bash only",
      "SPL",
      "HCL",
      "Markdown only"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？（演習32）",
    "c": [
      "terraform grep",
      "terraform fork",
      "terraform push",
      "terraform plan"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？（演習33）",
    "c": [
      "terraform apply",
      "terraform blame",
      "terraform clone",
      "terraform scan"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？（演習34）",
    "c": [
      "terraform issue",
      "terraform init",
      "terraform login-only",
      "terraform start"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？（演習35）",
    "c": [
      "dashboard",
      "README",
      "state file",
      "runner log"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？（演習36）",
    "c": [
      "module",
      "artifact",
      "sourcetype",
      "issue"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？（演習37）",
    "c": [
      "variable",
      "provider lock",
      "runner",
      "output only"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？（演習38）",
    "c": [
      "locals only",
      "event",
      "secret scanning",
      "output"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？（演習39）",
    "c": [
      "pull request",
      "indexer",
      "workflow",
      "provider"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？（演習40）",
    "c": [
      "terraform dedup",
      "terraform stats",
      "terraform fork",
      "terraform import"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  },
  {
    "q": "Terraformの設定言語として一般的に使うものは？（演習41）",
    "c": [
      "Bash only",
      "Markdown only",
      "HCL",
      "SPL"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？（演習42）",
    "c": [
      "terraform fork",
      "terraform grep",
      "terraform plan",
      "terraform push"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？（演習43）",
    "c": [
      "terraform scan",
      "terraform apply",
      "terraform clone",
      "terraform blame"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？（演習44）",
    "c": [
      "terraform start",
      "terraform login-only",
      "terraform init",
      "terraform issue"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？（演習45）",
    "c": [
      "dashboard",
      "runner log",
      "state file",
      "README"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？（演習46）",
    "c": [
      "module",
      "artifact",
      "issue",
      "sourcetype"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？（演習47）",
    "c": [
      "provider lock",
      "output only",
      "variable",
      "runner"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？（演習48）",
    "c": [
      "output",
      "event",
      "locals only",
      "secret scanning"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？（演習49）",
    "c": [
      "pull request",
      "indexer",
      "workflow",
      "provider"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？（演習50）",
    "c": [
      "terraform dedup",
      "terraform fork",
      "terraform stats",
      "terraform import"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  },
  {
    "q": "Terraformの設定言語として一般的に使うものは？（演習51）",
    "c": [
      "SPL",
      "HCL",
      "Markdown only",
      "Bash only"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？（演習52）",
    "c": [
      "terraform push",
      "terraform fork",
      "terraform grep",
      "terraform plan"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？（演習53）",
    "c": [
      "terraform scan",
      "terraform blame",
      "terraform clone",
      "terraform apply"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？（演習54）",
    "c": [
      "terraform start",
      "terraform init",
      "terraform issue",
      "terraform login-only"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？（演習55）",
    "c": [
      "README",
      "dashboard",
      "runner log",
      "state file"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？（演習56）",
    "c": [
      "sourcetype",
      "issue",
      "module",
      "artifact"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？（演習57）",
    "c": [
      "provider lock",
      "runner",
      "output only",
      "variable"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？（演習58）",
    "c": [
      "output",
      "locals only",
      "event",
      "secret scanning"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？（演習59）",
    "c": [
      "provider",
      "pull request",
      "workflow",
      "indexer"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？（演習60）",
    "c": [
      "terraform stats",
      "terraform import",
      "terraform fork",
      "terraform dedup"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  },
  {
    "q": "Terraformの設定言語として一般的に使うものは？（演習61）",
    "c": [
      "Markdown only",
      "Bash only",
      "HCL",
      "SPL"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？（演習62）",
    "c": [
      "terraform plan",
      "terraform fork",
      "terraform grep",
      "terraform push"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？（演習63）",
    "c": [
      "terraform apply",
      "terraform scan",
      "terraform clone",
      "terraform blame"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？（演習64）",
    "c": [
      "terraform init",
      "terraform login-only",
      "terraform start",
      "terraform issue"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？（演習65）",
    "c": [
      "state file",
      "runner log",
      "dashboard",
      "README"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？（演習66）",
    "c": [
      "artifact",
      "module",
      "issue",
      "sourcetype"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？（演習67）",
    "c": [
      "runner",
      "output only",
      "variable",
      "provider lock"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？（演習68）",
    "c": [
      "secret scanning",
      "output",
      "event",
      "locals only"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？（演習69）",
    "c": [
      "pull request",
      "workflow",
      "indexer",
      "provider"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？（演習70）",
    "c": [
      "terraform stats",
      "terraform import",
      "terraform dedup",
      "terraform fork"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  },
  {
    "q": "Terraformの設定言語として一般的に使うものは？（演習71）",
    "c": [
      "Markdown only",
      "SPL",
      "HCL",
      "Bash only"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？（演習72）",
    "c": [
      "terraform grep",
      "terraform push",
      "terraform fork",
      "terraform plan"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？（演習73）",
    "c": [
      "terraform scan",
      "terraform apply",
      "terraform blame",
      "terraform clone"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？（演習74）",
    "c": [
      "terraform start",
      "terraform issue",
      "terraform login-only",
      "terraform init"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？（演習75）",
    "c": [
      "state file",
      "README",
      "runner log",
      "dashboard"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？（演習76）",
    "c": [
      "module",
      "issue",
      "artifact",
      "sourcetype"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？（演習77）",
    "c": [
      "provider lock",
      "runner",
      "variable",
      "output only"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？（演習78）",
    "c": [
      "event",
      "output",
      "secret scanning",
      "locals only"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？（演習79）",
    "c": [
      "provider",
      "pull request",
      "workflow",
      "indexer"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？（演習80）",
    "c": [
      "terraform import",
      "terraform dedup",
      "terraform stats",
      "terraform fork"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  },
  {
    "q": "Terraformの設定言語として一般的に使うものは？（演習81）",
    "c": [
      "SPL",
      "HCL",
      "Bash only",
      "Markdown only"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？（演習82）",
    "c": [
      "terraform fork",
      "terraform plan",
      "terraform push",
      "terraform grep"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？（演習83）",
    "c": [
      "terraform apply",
      "terraform blame",
      "terraform scan",
      "terraform clone"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？（演習84）",
    "c": [
      "terraform init",
      "terraform issue",
      "terraform login-only",
      "terraform start"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？（演習85）",
    "c": [
      "state file",
      "dashboard",
      "runner log",
      "README"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？（演習86）",
    "c": [
      "issue",
      "module",
      "artifact",
      "sourcetype"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？（演習87）",
    "c": [
      "output only",
      "provider lock",
      "runner",
      "variable"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？（演習88）",
    "c": [
      "locals only",
      "output",
      "secret scanning",
      "event"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？（演習89）",
    "c": [
      "indexer",
      "workflow",
      "provider",
      "pull request"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？（演習90）",
    "c": [
      "terraform import",
      "terraform stats",
      "terraform dedup",
      "terraform fork"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  },
  {
    "q": "Terraformの設定言語として一般的に使うものは？（演習91）",
    "c": [
      "Bash only",
      "HCL",
      "Markdown only",
      "SPL"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？（演習92）",
    "c": [
      "terraform grep",
      "terraform push",
      "terraform plan",
      "terraform fork"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？（演習93）",
    "c": [
      "terraform clone",
      "terraform apply",
      "terraform blame",
      "terraform scan"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？（演習94）",
    "c": [
      "terraform init",
      "terraform login-only",
      "terraform issue",
      "terraform start"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？（演習95）",
    "c": [
      "state file",
      "README",
      "runner log",
      "dashboard"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？（演習96）",
    "c": [
      "sourcetype",
      "issue",
      "artifact",
      "module"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？（演習97）",
    "c": [
      "runner",
      "variable",
      "provider lock",
      "output only"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？（演習98）",
    "c": [
      "locals only",
      "secret scanning",
      "output",
      "event"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？（演習99）",
    "c": [
      "workflow",
      "pull request",
      "provider",
      "indexer"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？（演習100）",
    "c": [
      "terraform stats",
      "terraform dedup",
      "terraform import",
      "terraform fork"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  },
  {
    "q": "Terraformの設定言語として一般的に使うものは？（演習101）",
    "c": [
      "Markdown only",
      "HCL",
      "Bash only",
      "SPL"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？（演習102）",
    "c": [
      "terraform grep",
      "terraform push",
      "terraform plan",
      "terraform fork"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？（演習103）",
    "c": [
      "terraform blame",
      "terraform scan",
      "terraform apply",
      "terraform clone"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？（演習104）",
    "c": [
      "terraform login-only",
      "terraform start",
      "terraform issue",
      "terraform init"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？（演習105）",
    "c": [
      "state file",
      "dashboard",
      "runner log",
      "README"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？（演習106）",
    "c": [
      "artifact",
      "sourcetype",
      "issue",
      "module"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？（演習107）",
    "c": [
      "output only",
      "variable",
      "runner",
      "provider lock"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？（演習108）",
    "c": [
      "event",
      "secret scanning",
      "output",
      "locals only"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？（演習109）",
    "c": [
      "pull request",
      "workflow",
      "indexer",
      "provider"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？（演習110）",
    "c": [
      "terraform fork",
      "terraform stats",
      "terraform dedup",
      "terraform import"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  },
  {
    "q": "Terraformの設定言語として一般的に使うものは？（演習111）",
    "c": [
      "HCL",
      "Markdown only",
      "Bash only",
      "SPL"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？（演習112）",
    "c": [
      "terraform grep",
      "terraform push",
      "terraform plan",
      "terraform fork"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？（演習113）",
    "c": [
      "terraform apply",
      "terraform blame",
      "terraform clone",
      "terraform scan"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？（演習114）",
    "c": [
      "terraform issue",
      "terraform init",
      "terraform start",
      "terraform login-only"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？（演習115）",
    "c": [
      "runner log",
      "README",
      "state file",
      "dashboard"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？（演習116）",
    "c": [
      "module",
      "artifact",
      "issue",
      "sourcetype"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？（演習117）",
    "c": [
      "output only",
      "variable",
      "provider lock",
      "runner"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？（演習118）",
    "c": [
      "output",
      "locals only",
      "secret scanning",
      "event"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？（演習119）",
    "c": [
      "workflow",
      "provider",
      "indexer",
      "pull request"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？（演習120）",
    "c": [
      "terraform dedup",
      "terraform fork",
      "terraform stats",
      "terraform import"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  },
  {
    "q": "Terraformの設定言語として一般的に使うものは？（演習121）",
    "c": [
      "HCL",
      "Markdown only",
      "Bash only",
      "SPL"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？（演習122）",
    "c": [
      "terraform grep",
      "terraform push",
      "terraform fork",
      "terraform plan"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？（演習123）",
    "c": [
      "terraform blame",
      "terraform clone",
      "terraform scan",
      "terraform apply"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？（演習124）",
    "c": [
      "terraform issue",
      "terraform start",
      "terraform login-only",
      "terraform init"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？（演習125）",
    "c": [
      "runner log",
      "README",
      "state file",
      "dashboard"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？（演習126）",
    "c": [
      "sourcetype",
      "artifact",
      "module",
      "issue"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？（演習127）",
    "c": [
      "provider lock",
      "output only",
      "variable",
      "runner"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？（演習128）",
    "c": [
      "locals only",
      "output",
      "event",
      "secret scanning"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？（演習129）",
    "c": [
      "indexer",
      "pull request",
      "provider",
      "workflow"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？（演習130）",
    "c": [
      "terraform import",
      "terraform dedup",
      "terraform stats",
      "terraform fork"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  },
  {
    "q": "Terraformの設定言語として一般的に使うものは？（演習131）",
    "c": [
      "SPL",
      "HCL",
      "Markdown only",
      "Bash only"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？（演習132）",
    "c": [
      "terraform fork",
      "terraform push",
      "terraform grep",
      "terraform plan"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？（演習133）",
    "c": [
      "terraform scan",
      "terraform apply",
      "terraform clone",
      "terraform blame"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？（演習134）",
    "c": [
      "terraform start",
      "terraform init",
      "terraform login-only",
      "terraform issue"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？（演習135）",
    "c": [
      "README",
      "state file",
      "runner log",
      "dashboard"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？（演習136）",
    "c": [
      "issue",
      "artifact",
      "module",
      "sourcetype"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？（演習137）",
    "c": [
      "variable",
      "provider lock",
      "runner",
      "output only"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？（演習138）",
    "c": [
      "output",
      "locals only",
      "secret scanning",
      "event"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？（演習139）",
    "c": [
      "indexer",
      "provider",
      "workflow",
      "pull request"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？（演習140）",
    "c": [
      "terraform fork",
      "terraform dedup",
      "terraform import",
      "terraform stats"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  },
  {
    "q": "Terraformの設定言語として一般的に使うものは？（演習141）",
    "c": [
      "Bash only",
      "Markdown only",
      "HCL",
      "SPL"
    ],
    "a": "HCL",
    "e": "TerraformはHCLで宣言的に設定します。"
  },
  {
    "q": "Terraformで実行計画を確認するコマンドは？（演習142）",
    "c": [
      "terraform fork",
      "terraform push",
      "terraform plan",
      "terraform grep"
    ],
    "a": "terraform plan",
    "e": "planで変更予定を確認します。"
  },
  {
    "q": "実際にインフラ変更を適用するコマンドは？（演習143）",
    "c": [
      "terraform scan",
      "terraform clone",
      "terraform blame",
      "terraform apply"
    ],
    "a": "terraform apply",
    "e": "applyで計画に基づく変更を適用します。"
  },
  {
    "q": "プロバイダーやバックエンド初期化のコマンドは？（演習144）",
    "c": [
      "terraform issue",
      "terraform init",
      "terraform login-only",
      "terraform start"
    ],
    "a": "terraform init",
    "e": "initで必要なプラグイン等を準備します。"
  },
  {
    "q": "Terraformが管理対象の状態を記録するファイルは？（演習145）",
    "c": [
      "README",
      "dashboard",
      "runner log",
      "state file"
    ],
    "a": "state file",
    "e": "stateは実リソースと設定の対応を保持します。"
  },
  {
    "q": "再利用可能な設定部品は？（演習146）",
    "c": [
      "issue",
      "module",
      "artifact",
      "sourcetype"
    ],
    "a": "module",
    "e": "moduleで構成を再利用できます。"
  },
  {
    "q": "入力値を定義するブロックは？（演習147）",
    "c": [
      "runner",
      "output only",
      "provider lock",
      "variable"
    ],
    "a": "variable",
    "e": "variableで入力変数を定義します。"
  },
  {
    "q": "作成後の値を表示・連携するブロックは？（演習148）",
    "c": [
      "event",
      "locals only",
      "secret scanning",
      "output"
    ],
    "a": "output",
    "e": "outputはリソースIDなどを出力します。"
  },
  {
    "q": "クラウドAPIと連携するプラグインは？（演習149）",
    "c": [
      "provider",
      "pull request",
      "indexer",
      "workflow"
    ],
    "a": "provider",
    "e": "providerがAWSなどのAPI操作を担当します。"
  },
  {
    "q": "既存リソースをTerraform管理へ取り込むコマンドは？（演習150）",
    "c": [
      "terraform dedup",
      "terraform stats",
      "terraform import",
      "terraform fork"
    ],
    "a": "terraform import",
    "e": "importで既存リソースをstateへ関連付けます。"
  }
];
