window.quizData = window.quizData || {};

window.quizData.splunkEnterpriseAdmin = [
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？",
    "c": [
      "Indexer",
      "Git runner",
      "Terraform provider",
      "Forwarderのみ"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？",
    "c": [
      "Code owner",
      "License file",
      "Search head",
      "Heavy forwarder only"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？",
    "c": [
      "GitHub Runner",
      "CodeQL DB",
      "Universal Forwarder",
      "Terraform Cloud Agent"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？",
    "c": [
      ".tf",
      ".conf",
      ".splx",
      ".git"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？",
    "c": [
      "outputs.tf",
      "README.md",
      "inputs.conf",
      "CODEOWNERS"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？",
    "c": [
      "package-lock.json",
      "outputs.conf",
      "security.md",
      "variables.tf"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？",
    "c": [
      "props.conf",
      "main.tf",
      "actions.yml",
      "license.md"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？",
    "c": [
      "GitHubスター数",
      "PRコメント数",
      "Terraform resource数",
      "取り込みデータ量"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？",
    "c": [
      "Local state only",
      "Fork network",
      "Single README",
      "Indexer cluster"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？",
    "c": [
      "Pull request",
      "Deployment server",
      "Release note",
      "Dependabot"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  },
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？（演習11）",
    "c": [
      "Git runner",
      "Terraform provider",
      "Forwarderのみ",
      "Indexer"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？（演習12）",
    "c": [
      "Heavy forwarder only",
      "License file",
      "Code owner",
      "Search head"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？（演習13）",
    "c": [
      "CodeQL DB",
      "Universal Forwarder",
      "Terraform Cloud Agent",
      "GitHub Runner"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？（演習14）",
    "c": [
      ".tf",
      ".conf",
      ".git",
      ".splx"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？（演習15）",
    "c": [
      "CODEOWNERS",
      "outputs.tf",
      "inputs.conf",
      "README.md"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？（演習16）",
    "c": [
      "variables.tf",
      "package-lock.json",
      "outputs.conf",
      "security.md"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？（演習17）",
    "c": [
      "main.tf",
      "license.md",
      "actions.yml",
      "props.conf"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？（演習18）",
    "c": [
      "Terraform resource数",
      "取り込みデータ量",
      "GitHubスター数",
      "PRコメント数"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？（演習19）",
    "c": [
      "Indexer cluster",
      "Fork network",
      "Local state only",
      "Single README"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？（演習20）",
    "c": [
      "Pull request",
      "Deployment server",
      "Dependabot",
      "Release note"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  },
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？（演習21）",
    "c": [
      "Git runner",
      "Indexer",
      "Forwarderのみ",
      "Terraform provider"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？（演習22）",
    "c": [
      "License file",
      "Heavy forwarder only",
      "Code owner",
      "Search head"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？（演習23）",
    "c": [
      "Terraform Cloud Agent",
      "CodeQL DB",
      "GitHub Runner",
      "Universal Forwarder"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？（演習24）",
    "c": [
      ".tf",
      ".conf",
      ".splx",
      ".git"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？（演習25）",
    "c": [
      "inputs.conf",
      "CODEOWNERS",
      "outputs.tf",
      "README.md"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？（演習26）",
    "c": [
      "security.md",
      "package-lock.json",
      "variables.tf",
      "outputs.conf"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？（演習27）",
    "c": [
      "license.md",
      "main.tf",
      "props.conf",
      "actions.yml"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？（演習28）",
    "c": [
      "PRコメント数",
      "GitHubスター数",
      "取り込みデータ量",
      "Terraform resource数"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？（演習29）",
    "c": [
      "Local state only",
      "Fork network",
      "Single README",
      "Indexer cluster"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？（演習30）",
    "c": [
      "Deployment server",
      "Dependabot",
      "Pull request",
      "Release note"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  },
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？（演習31）",
    "c": [
      "Terraform provider",
      "Indexer",
      "Git runner",
      "Forwarderのみ"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？（演習32）",
    "c": [
      "Code owner",
      "Heavy forwarder only",
      "Search head",
      "License file"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？（演習33）",
    "c": [
      "Universal Forwarder",
      "Terraform Cloud Agent",
      "CodeQL DB",
      "GitHub Runner"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？（演習34）",
    "c": [
      ".conf",
      ".splx",
      ".git",
      ".tf"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？（演習35）",
    "c": [
      "outputs.tf",
      "README.md",
      "CODEOWNERS",
      "inputs.conf"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？（演習36）",
    "c": [
      "package-lock.json",
      "security.md",
      "variables.tf",
      "outputs.conf"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？（演習37）",
    "c": [
      "actions.yml",
      "license.md",
      "main.tf",
      "props.conf"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？（演習38）",
    "c": [
      "PRコメント数",
      "Terraform resource数",
      "取り込みデータ量",
      "GitHubスター数"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？（演習39）",
    "c": [
      "Fork network",
      "Local state only",
      "Indexer cluster",
      "Single README"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？（演習40）",
    "c": [
      "Release note",
      "Deployment server",
      "Pull request",
      "Dependabot"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  },
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？（演習41）",
    "c": [
      "Forwarderのみ",
      "Git runner",
      "Indexer",
      "Terraform provider"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？（演習42）",
    "c": [
      "Code owner",
      "License file",
      "Search head",
      "Heavy forwarder only"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？（演習43）",
    "c": [
      "Universal Forwarder",
      "Terraform Cloud Agent",
      "GitHub Runner",
      "CodeQL DB"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？（演習44）",
    "c": [
      ".splx",
      ".tf",
      ".conf",
      ".git"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？（演習45）",
    "c": [
      "inputs.conf",
      "README.md",
      "outputs.tf",
      "CODEOWNERS"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？（演習46）",
    "c": [
      "package-lock.json",
      "security.md",
      "variables.tf",
      "outputs.conf"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？（演習47）",
    "c": [
      "actions.yml",
      "main.tf",
      "license.md",
      "props.conf"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？（演習48）",
    "c": [
      "GitHubスター数",
      "取り込みデータ量",
      "Terraform resource数",
      "PRコメント数"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？（演習49）",
    "c": [
      "Single README",
      "Fork network",
      "Local state only",
      "Indexer cluster"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？（演習50）",
    "c": [
      "Release note",
      "Dependabot",
      "Pull request",
      "Deployment server"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  },
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？（演習51）",
    "c": [
      "Forwarderのみ",
      "Indexer",
      "Terraform provider",
      "Git runner"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？（演習52）",
    "c": [
      "Heavy forwarder only",
      "Code owner",
      "License file",
      "Search head"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？（演習53）",
    "c": [
      "CodeQL DB",
      "GitHub Runner",
      "Universal Forwarder",
      "Terraform Cloud Agent"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？（演習54）",
    "c": [
      ".splx",
      ".git",
      ".tf",
      ".conf"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？（演習55）",
    "c": [
      "inputs.conf",
      "outputs.tf",
      "README.md",
      "CODEOWNERS"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？（演習56）",
    "c": [
      "outputs.conf",
      "package-lock.json",
      "variables.tf",
      "security.md"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？（演習57）",
    "c": [
      "license.md",
      "props.conf",
      "main.tf",
      "actions.yml"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？（演習58）",
    "c": [
      "Terraform resource数",
      "PRコメント数",
      "取り込みデータ量",
      "GitHubスター数"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？（演習59）",
    "c": [
      "Indexer cluster",
      "Fork network",
      "Local state only",
      "Single README"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？（演習60）",
    "c": [
      "Deployment server",
      "Release note",
      "Pull request",
      "Dependabot"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  },
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？（演習61）",
    "c": [
      "Indexer",
      "Git runner",
      "Forwarderのみ",
      "Terraform provider"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？（演習62）",
    "c": [
      "Search head",
      "License file",
      "Code owner",
      "Heavy forwarder only"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？（演習63）",
    "c": [
      "Terraform Cloud Agent",
      "Universal Forwarder",
      "GitHub Runner",
      "CodeQL DB"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？（演習64）",
    "c": [
      ".git",
      ".tf",
      ".conf",
      ".splx"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？（演習65）",
    "c": [
      "CODEOWNERS",
      "inputs.conf",
      "README.md",
      "outputs.tf"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？（演習66）",
    "c": [
      "package-lock.json",
      "variables.tf",
      "security.md",
      "outputs.conf"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？（演習67）",
    "c": [
      "license.md",
      "props.conf",
      "actions.yml",
      "main.tf"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？（演習68）",
    "c": [
      "Terraform resource数",
      "GitHubスター数",
      "取り込みデータ量",
      "PRコメント数"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？（演習69）",
    "c": [
      "Local state only",
      "Single README",
      "Fork network",
      "Indexer cluster"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？（演習70）",
    "c": [
      "Release note",
      "Deployment server",
      "Dependabot",
      "Pull request"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  },
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？（演習71）",
    "c": [
      "Forwarderのみ",
      "Terraform provider",
      "Git runner",
      "Indexer"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？（演習72）",
    "c": [
      "Search head",
      "Heavy forwarder only",
      "License file",
      "Code owner"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？（演習73）",
    "c": [
      "Universal Forwarder",
      "GitHub Runner",
      "Terraform Cloud Agent",
      "CodeQL DB"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？（演習74）",
    "c": [
      ".splx",
      ".git",
      ".conf",
      ".tf"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？（演習75）",
    "c": [
      "README.md",
      "inputs.conf",
      "CODEOWNERS",
      "outputs.tf"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？（演習76）",
    "c": [
      "outputs.conf",
      "package-lock.json",
      "variables.tf",
      "security.md"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？（演習77）",
    "c": [
      "props.conf",
      "actions.yml",
      "license.md",
      "main.tf"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？（演習78）",
    "c": [
      "GitHubスター数",
      "取り込みデータ量",
      "PRコメント数",
      "Terraform resource数"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？（演習79）",
    "c": [
      "Fork network",
      "Indexer cluster",
      "Single README",
      "Local state only"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？（演習80）",
    "c": [
      "Deployment server",
      "Dependabot",
      "Release note",
      "Pull request"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  },
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？（演習81）",
    "c": [
      "Indexer",
      "Terraform provider",
      "Git runner",
      "Forwarderのみ"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？（演習82）",
    "c": [
      "Search head",
      "Code owner",
      "License file",
      "Heavy forwarder only"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？（演習83）",
    "c": [
      "GitHub Runner",
      "Universal Forwarder",
      "Terraform Cloud Agent",
      "CodeQL DB"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？（演習84）",
    "c": [
      ".tf",
      ".splx",
      ".git",
      ".conf"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？（演習85）",
    "c": [
      "outputs.tf",
      "inputs.conf",
      "CODEOWNERS",
      "README.md"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？（演習86）",
    "c": [
      "security.md",
      "variables.tf",
      "outputs.conf",
      "package-lock.json"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？（演習87）",
    "c": [
      "props.conf",
      "license.md",
      "actions.yml",
      "main.tf"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？（演習88）",
    "c": [
      "PRコメント数",
      "取り込みデータ量",
      "Terraform resource数",
      "GitHubスター数"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？（演習89）",
    "c": [
      "Local state only",
      "Single README",
      "Indexer cluster",
      "Fork network"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？（演習90）",
    "c": [
      "Pull request",
      "Deployment server",
      "Dependabot",
      "Release note"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  },
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？（演習91）",
    "c": [
      "Indexer",
      "Git runner",
      "Terraform provider",
      "Forwarderのみ"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？（演習92）",
    "c": [
      "Search head",
      "Heavy forwarder only",
      "License file",
      "Code owner"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？（演習93）",
    "c": [
      "CodeQL DB",
      "GitHub Runner",
      "Terraform Cloud Agent",
      "Universal Forwarder"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？（演習94）",
    "c": [
      ".git",
      ".conf",
      ".splx",
      ".tf"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？（演習95）",
    "c": [
      "outputs.tf",
      "CODEOWNERS",
      "inputs.conf",
      "README.md"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？（演習96）",
    "c": [
      "variables.tf",
      "package-lock.json",
      "outputs.conf",
      "security.md"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？（演習97）",
    "c": [
      "license.md",
      "actions.yml",
      "props.conf",
      "main.tf"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？（演習98）",
    "c": [
      "Terraform resource数",
      "取り込みデータ量",
      "PRコメント数",
      "GitHubスター数"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？（演習99）",
    "c": [
      "Local state only",
      "Single README",
      "Indexer cluster",
      "Fork network"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？（演習100）",
    "c": [
      "Dependabot",
      "Release note",
      "Deployment server",
      "Pull request"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  },
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？（演習101）",
    "c": [
      "Git runner",
      "Forwarderのみ",
      "Terraform provider",
      "Indexer"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？（演習102）",
    "c": [
      "Search head",
      "Code owner",
      "License file",
      "Heavy forwarder only"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？（演習103）",
    "c": [
      "Terraform Cloud Agent",
      "CodeQL DB",
      "GitHub Runner",
      "Universal Forwarder"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？（演習104）",
    "c": [
      ".tf",
      ".conf",
      ".git",
      ".splx"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？（演習105）",
    "c": [
      "README.md",
      "CODEOWNERS",
      "inputs.conf",
      "outputs.tf"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？（演習106）",
    "c": [
      "package-lock.json",
      "variables.tf",
      "security.md",
      "outputs.conf"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？（演習107）",
    "c": [
      "main.tf",
      "license.md",
      "actions.yml",
      "props.conf"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？（演習108）",
    "c": [
      "取り込みデータ量",
      "Terraform resource数",
      "PRコメント数",
      "GitHubスター数"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？（演習109）",
    "c": [
      "Local state only",
      "Single README",
      "Indexer cluster",
      "Fork network"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？（演習110）",
    "c": [
      "Deployment server",
      "Dependabot",
      "Pull request",
      "Release note"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  },
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？（演習111）",
    "c": [
      "Terraform provider",
      "Indexer",
      "Forwarderのみ",
      "Git runner"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？（演習112）",
    "c": [
      "License file",
      "Heavy forwarder only",
      "Search head",
      "Code owner"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？（演習113）",
    "c": [
      "Universal Forwarder",
      "Terraform Cloud Agent",
      "GitHub Runner",
      "CodeQL DB"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？（演習114）",
    "c": [
      ".tf",
      ".conf",
      ".splx",
      ".git"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？（演習115）",
    "c": [
      "inputs.conf",
      "outputs.tf",
      "CODEOWNERS",
      "README.md"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？（演習116）",
    "c": [
      "variables.tf",
      "outputs.conf",
      "security.md",
      "package-lock.json"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？（演習117）",
    "c": [
      "actions.yml",
      "main.tf",
      "license.md",
      "props.conf"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？（演習118）",
    "c": [
      "取り込みデータ量",
      "Terraform resource数",
      "PRコメント数",
      "GitHubスター数"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？（演習119）",
    "c": [
      "Local state only",
      "Single README",
      "Fork network",
      "Indexer cluster"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？（演習120）",
    "c": [
      "Dependabot",
      "Pull request",
      "Release note",
      "Deployment server"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  },
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？（演習121）",
    "c": [
      "Terraform provider",
      "Forwarderのみ",
      "Git runner",
      "Indexer"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？（演習122）",
    "c": [
      "License file",
      "Heavy forwarder only",
      "Search head",
      "Code owner"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？（演習123）",
    "c": [
      "CodeQL DB",
      "Terraform Cloud Agent",
      "Universal Forwarder",
      "GitHub Runner"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？（演習124）",
    "c": [
      ".splx",
      ".tf",
      ".conf",
      ".git"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？（演習125）",
    "c": [
      "outputs.tf",
      "inputs.conf",
      "README.md",
      "CODEOWNERS"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？（演習126）",
    "c": [
      "security.md",
      "package-lock.json",
      "outputs.conf",
      "variables.tf"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？（演習127）",
    "c": [
      "props.conf",
      "actions.yml",
      "license.md",
      "main.tf"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？（演習128）",
    "c": [
      "GitHubスター数",
      "取り込みデータ量",
      "Terraform resource数",
      "PRコメント数"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？（演習129）",
    "c": [
      "Fork network",
      "Single README",
      "Local state only",
      "Indexer cluster"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？（演習130）",
    "c": [
      "Release note",
      "Deployment server",
      "Pull request",
      "Dependabot"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  },
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？（演習131）",
    "c": [
      "Forwarderのみ",
      "Indexer",
      "Git runner",
      "Terraform provider"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？（演習132）",
    "c": [
      "Heavy forwarder only",
      "Search head",
      "License file",
      "Code owner"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？（演習133）",
    "c": [
      "GitHub Runner",
      "Terraform Cloud Agent",
      "Universal Forwarder",
      "CodeQL DB"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？（演習134）",
    "c": [
      ".conf",
      ".splx",
      ".git",
      ".tf"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？（演習135）",
    "c": [
      "inputs.conf",
      "outputs.tf",
      "CODEOWNERS",
      "README.md"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？（演習136）",
    "c": [
      "security.md",
      "outputs.conf",
      "variables.tf",
      "package-lock.json"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？（演習137）",
    "c": [
      "main.tf",
      "actions.yml",
      "props.conf",
      "license.md"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？（演習138）",
    "c": [
      "PRコメント数",
      "Terraform resource数",
      "取り込みデータ量",
      "GitHubスター数"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？（演習139）",
    "c": [
      "Fork network",
      "Single README",
      "Indexer cluster",
      "Local state only"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？（演習140）",
    "c": [
      "Release note",
      "Pull request",
      "Dependabot",
      "Deployment server"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  },
  {
    "q": "Splunkでデータを検索・保管する主要コンポーネントは？（演習141）",
    "c": [
      "Terraform provider",
      "Indexer",
      "Git runner",
      "Forwarderのみ"
    ],
    "a": "Indexer",
    "e": "Indexerはデータの索引化と検索を担います。"
  },
  {
    "q": "ユーザーが検索画面を利用するコンポーネントは？（演習142）",
    "c": [
      "Heavy forwarder only",
      "Code owner",
      "License file",
      "Search head"
    ],
    "a": "Search head",
    "e": "Search headは検索UIや検索処理の入口です。"
  },
  {
    "q": "ログ転送に使う軽量コンポーネントは？（演習143）",
    "c": [
      "GitHub Runner",
      "Universal Forwarder",
      "Terraform Cloud Agent",
      "CodeQL DB"
    ],
    "a": "Universal Forwarder",
    "e": "Universal Forwarderはログ収集・転送に使われます。"
  },
  {
    "q": "Splunkの設定ファイルでよく使われる拡張子は？（演習144）",
    "c": [
      ".git",
      ".tf",
      ".splx",
      ".conf"
    ],
    "a": ".conf",
    "e": "inputs.confやprops.confなど.confファイルを使います。"
  },
  {
    "q": "データ入力設定で代表的なファイルは？（演習145）",
    "c": [
      "README.md",
      "outputs.tf",
      "CODEOWNERS",
      "inputs.conf"
    ],
    "a": "inputs.conf",
    "e": "inputs.confで監視対象や入力を設定します。"
  },
  {
    "q": "転送先Indexerを指定する代表的なファイルは？（演習146）",
    "c": [
      "outputs.conf",
      "package-lock.json",
      "security.md",
      "variables.tf"
    ],
    "a": "outputs.conf",
    "e": "outputs.confでフォワーダーの送信先を設定します。"
  },
  {
    "q": "フィールド抽出やsourcetype処理に関係するファイルは？（演習147）",
    "c": [
      "actions.yml",
      "license.md",
      "props.conf",
      "main.tf"
    ],
    "a": "props.conf",
    "e": "props.confはデータ加工やフィールド抽出前提に関係します。"
  },
  {
    "q": "Splunkのライセンス使用量で主に見るものは？（演習148）",
    "c": [
      "PRコメント数",
      "GitHubスター数",
      "Terraform resource数",
      "取り込みデータ量"
    ],
    "a": "取り込みデータ量",
    "e": "Splunkライセンスは主に1日の取り込み量が重要です。"
  },
  {
    "q": "複数Indexerで可用性を高める構成は？（演習149）",
    "c": [
      "Single README",
      "Indexer cluster",
      "Local state only",
      "Fork network"
    ],
    "a": "Indexer cluster",
    "e": "Indexer clusterで複製や可用性を高めます。"
  },
  {
    "q": "アプリや設定を複数インスタンスに配布する仕組みは？（演習150）",
    "c": [
      "Deployment server",
      "Pull request",
      "Release note",
      "Dependabot"
    ],
    "a": "Deployment server",
    "e": "Deployment serverはForwarder等へ設定配布できます。"
  }
];
