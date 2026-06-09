window.quizData = window.quizData || {};

window.quizData.githubAdvancedSecurity = [
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？",
    "c": [
      "Discussions",
      "GitHub Pages",
      "CodeQL code scanning",
      "Git LFS"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？",
    "c": [
      "Issue forms",
      "Projects",
      "Secret scanning",
      "Releases"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？",
    "c": [
      "Git blame",
      "Dependabot alerts",
      "Git stash",
      "Git notes"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？",
    "c": [
      "Code owners",
      "GitHub Pages",
      "Dependabot version updates",
      "Wiki sync"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？",
    "c": [
      "SECURITY.mdだけ",
      "CODEOWNERS",
      "LICENSE",
      "README.md"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？",
    "c": [
      "SECURITY.md",
      "CONTRIBUTING.md",
      "package.json",
      "Dockerfile"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？",
    "c": [
      "branch rename",
      "release draft",
      "wiki lock",
      "push protection"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？",
    "c": [
      "PPTX",
      "XLSX",
      "CSV",
      "YAML"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？",
    "c": [
      "milestone",
      "code scanning alert",
      "sponsor tier",
      "gist"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？",
    "c": [
      "Discussions",
      "Stars",
      "GitHub Pages",
      "Dependency graph"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  },
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？（演習11）",
    "c": [
      "Git LFS",
      "GitHub Pages",
      "Discussions",
      "CodeQL code scanning"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？（演習12）",
    "c": [
      "Projects",
      "Secret scanning",
      "Releases",
      "Issue forms"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？（演習13）",
    "c": [
      "Git blame",
      "Dependabot alerts",
      "Git notes",
      "Git stash"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？（演習14）",
    "c": [
      "Wiki sync",
      "Code owners",
      "Dependabot version updates",
      "GitHub Pages"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？（演習15）",
    "c": [
      "README.md",
      "SECURITY.mdだけ",
      "CODEOWNERS",
      "LICENSE"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？（演習16）",
    "c": [
      "CONTRIBUTING.md",
      "Dockerfile",
      "package.json",
      "SECURITY.md"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？（演習17）",
    "c": [
      "wiki lock",
      "push protection",
      "branch rename",
      "release draft"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？（演習18）",
    "c": [
      "YAML",
      "XLSX",
      "PPTX",
      "CSV"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？（演習19）",
    "c": [
      "milestone",
      "code scanning alert",
      "gist",
      "sponsor tier"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？（演習20）",
    "c": [
      "Discussions",
      "Dependency graph",
      "GitHub Pages",
      "Stars"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  },
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？（演習21）",
    "c": [
      "GitHub Pages",
      "Git LFS",
      "Discussions",
      "CodeQL code scanning"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？（演習22）",
    "c": [
      "Releases",
      "Projects",
      "Issue forms",
      "Secret scanning"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？（演習23）",
    "c": [
      "Git blame",
      "Dependabot alerts",
      "Git stash",
      "Git notes"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？（演習24）",
    "c": [
      "Dependabot version updates",
      "Wiki sync",
      "Code owners",
      "GitHub Pages"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？（演習25）",
    "c": [
      "LICENSE",
      "SECURITY.mdだけ",
      "README.md",
      "CODEOWNERS"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？（演習26）",
    "c": [
      "Dockerfile",
      "CONTRIBUTING.md",
      "SECURITY.md",
      "package.json"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？（演習27）",
    "c": [
      "release draft",
      "branch rename",
      "push protection",
      "wiki lock"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？（演習28）",
    "c": [
      "PPTX",
      "XLSX",
      "CSV",
      "YAML"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？（演習29）",
    "c": [
      "code scanning alert",
      "gist",
      "milestone",
      "sponsor tier"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？（演習30）",
    "c": [
      "Stars",
      "Dependency graph",
      "Discussions",
      "GitHub Pages"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  },
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？（演習31）",
    "c": [
      "Discussions",
      "Git LFS",
      "CodeQL code scanning",
      "GitHub Pages"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？（演習32）",
    "c": [
      "Secret scanning",
      "Releases",
      "Projects",
      "Issue forms"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？（演習33）",
    "c": [
      "Dependabot alerts",
      "Git stash",
      "Git notes",
      "Git blame"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？（演習34）",
    "c": [
      "Code owners",
      "GitHub Pages",
      "Wiki sync",
      "Dependabot version updates"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？（演習35）",
    "c": [
      "SECURITY.mdだけ",
      "LICENSE",
      "README.md",
      "CODEOWNERS"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？（演習36）",
    "c": [
      "package.json",
      "Dockerfile",
      "CONTRIBUTING.md",
      "SECURITY.md"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？（演習37）",
    "c": [
      "release draft",
      "wiki lock",
      "push protection",
      "branch rename"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？（演習38）",
    "c": [
      "XLSX",
      "PPTX",
      "YAML",
      "CSV"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？（演習39）",
    "c": [
      "sponsor tier",
      "code scanning alert",
      "milestone",
      "gist"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？（演習40）",
    "c": [
      "GitHub Pages",
      "Discussions",
      "Dependency graph",
      "Stars"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  },
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？（演習41）",
    "c": [
      "Discussions",
      "GitHub Pages",
      "CodeQL code scanning",
      "Git LFS"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？（演習42）",
    "c": [
      "Secret scanning",
      "Releases",
      "Issue forms",
      "Projects"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？（演習43）",
    "c": [
      "Git stash",
      "Git blame",
      "Dependabot alerts",
      "Git notes"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？（演習44）",
    "c": [
      "Dependabot version updates",
      "GitHub Pages",
      "Code owners",
      "Wiki sync"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？（演習45）",
    "c": [
      "SECURITY.mdだけ",
      "LICENSE",
      "README.md",
      "CODEOWNERS"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？（演習46）",
    "c": [
      "package.json",
      "CONTRIBUTING.md",
      "Dockerfile",
      "SECURITY.md"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？（演習47）",
    "c": [
      "branch rename",
      "push protection",
      "wiki lock",
      "release draft"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？（演習48）",
    "c": [
      "CSV",
      "XLSX",
      "PPTX",
      "YAML"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？（演習49）",
    "c": [
      "sponsor tier",
      "gist",
      "milestone",
      "code scanning alert"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？（演習50）",
    "c": [
      "GitHub Pages",
      "Dependency graph",
      "Stars",
      "Discussions"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  },
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？（演習51）",
    "c": [
      "Git LFS",
      "Discussions",
      "GitHub Pages",
      "CodeQL code scanning"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？（演習52）",
    "c": [
      "Projects",
      "Issue forms",
      "Secret scanning",
      "Releases"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？（演習53）",
    "c": [
      "Git stash",
      "Git notes",
      "Git blame",
      "Dependabot alerts"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？（演習54）",
    "c": [
      "Dependabot version updates",
      "Code owners",
      "GitHub Pages",
      "Wiki sync"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？（演習55）",
    "c": [
      "CODEOWNERS",
      "SECURITY.mdだけ",
      "README.md",
      "LICENSE"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？（演習56）",
    "c": [
      "Dockerfile",
      "SECURITY.md",
      "CONTRIBUTING.md",
      "package.json"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？（演習57）",
    "c": [
      "wiki lock",
      "release draft",
      "push protection",
      "branch rename"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？（演習58）",
    "c": [
      "YAML",
      "XLSX",
      "PPTX",
      "CSV"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？（演習59）",
    "c": [
      "code scanning alert",
      "sponsor tier",
      "milestone",
      "gist"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？（演習60）",
    "c": [
      "Dependency graph",
      "Discussions",
      "GitHub Pages",
      "Stars"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  },
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？（演習61）",
    "c": [
      "CodeQL code scanning",
      "GitHub Pages",
      "Discussions",
      "Git LFS"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？（演習62）",
    "c": [
      "Releases",
      "Secret scanning",
      "Issue forms",
      "Projects"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？（演習63）",
    "c": [
      "Git notes",
      "Git blame",
      "Dependabot alerts",
      "Git stash"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？（演習64）",
    "c": [
      "Wiki sync",
      "Dependabot version updates",
      "GitHub Pages",
      "Code owners"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？（演習65）",
    "c": [
      "SECURITY.mdだけ",
      "README.md",
      "LICENSE",
      "CODEOWNERS"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？（演習66）",
    "c": [
      "Dockerfile",
      "SECURITY.md",
      "package.json",
      "CONTRIBUTING.md"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？（演習67）",
    "c": [
      "wiki lock",
      "branch rename",
      "push protection",
      "release draft"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？（演習68）",
    "c": [
      "PPTX",
      "CSV",
      "XLSX",
      "YAML"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？（演習69）",
    "c": [
      "sponsor tier",
      "code scanning alert",
      "gist",
      "milestone"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？（演習70）",
    "c": [
      "GitHub Pages",
      "Stars",
      "Discussions",
      "Dependency graph"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  },
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？（演習71）",
    "c": [
      "CodeQL code scanning",
      "Git LFS",
      "GitHub Pages",
      "Discussions"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？（演習72）",
    "c": [
      "Secret scanning",
      "Issue forms",
      "Releases",
      "Projects"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？（演習73）",
    "c": [
      "Git stash",
      "Git notes",
      "Dependabot alerts",
      "Git blame"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？（演習74）",
    "c": [
      "GitHub Pages",
      "Dependabot version updates",
      "Wiki sync",
      "Code owners"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？（演習75）",
    "c": [
      "CODEOWNERS",
      "SECURITY.mdだけ",
      "README.md",
      "LICENSE"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？（演習76）",
    "c": [
      "SECURITY.md",
      "package.json",
      "Dockerfile",
      "CONTRIBUTING.md"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？（演習77）",
    "c": [
      "branch rename",
      "push protection",
      "release draft",
      "wiki lock"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？（演習78）",
    "c": [
      "XLSX",
      "YAML",
      "CSV",
      "PPTX"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？（演習79）",
    "c": [
      "code scanning alert",
      "gist",
      "sponsor tier",
      "milestone"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？（演習80）",
    "c": [
      "Dependency graph",
      "Stars",
      "Discussions",
      "GitHub Pages"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  },
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？（演習81）",
    "c": [
      "CodeQL code scanning",
      "Discussions",
      "GitHub Pages",
      "Git LFS"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？（演習82）",
    "c": [
      "Issue forms",
      "Secret scanning",
      "Releases",
      "Projects"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？（演習83）",
    "c": [
      "Git blame",
      "Git stash",
      "Git notes",
      "Dependabot alerts"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？（演習84）",
    "c": [
      "Code owners",
      "Dependabot version updates",
      "Wiki sync",
      "GitHub Pages"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？（演習85）",
    "c": [
      "LICENSE",
      "README.md",
      "CODEOWNERS",
      "SECURITY.mdだけ"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？（演習86）",
    "c": [
      "SECURITY.md",
      "Dockerfile",
      "package.json",
      "CONTRIBUTING.md"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？（演習87）",
    "c": [
      "release draft",
      "push protection",
      "wiki lock",
      "branch rename"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？（演習88）",
    "c": [
      "PPTX",
      "CSV",
      "YAML",
      "XLSX"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？（演習89）",
    "c": [
      "milestone",
      "code scanning alert",
      "gist",
      "sponsor tier"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？（演習90）",
    "c": [
      "Dependency graph",
      "Discussions",
      "Stars",
      "GitHub Pages"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  },
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？（演習91）",
    "c": [
      "CodeQL code scanning",
      "Git LFS",
      "GitHub Pages",
      "Discussions"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？（演習92）",
    "c": [
      "Projects",
      "Issue forms",
      "Releases",
      "Secret scanning"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？（演習93）",
    "c": [
      "Git notes",
      "Dependabot alerts",
      "Git stash",
      "Git blame"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？（演習94）",
    "c": [
      "Code owners",
      "Wiki sync",
      "Dependabot version updates",
      "GitHub Pages"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？（演習95）",
    "c": [
      "README.md",
      "SECURITY.mdだけ",
      "CODEOWNERS",
      "LICENSE"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？（演習96）",
    "c": [
      "Dockerfile",
      "package.json",
      "SECURITY.md",
      "CONTRIBUTING.md"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？（演習97）",
    "c": [
      "wiki lock",
      "push protection",
      "release draft",
      "branch rename"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？（演習98）",
    "c": [
      "PPTX",
      "CSV",
      "YAML",
      "XLSX"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？（演習99）",
    "c": [
      "gist",
      "sponsor tier",
      "code scanning alert",
      "milestone"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？（演習100）",
    "c": [
      "Discussions",
      "GitHub Pages",
      "Stars",
      "Dependency graph"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  },
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？（演習101）",
    "c": [
      "CodeQL code scanning",
      "Discussions",
      "GitHub Pages",
      "Git LFS"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？（演習102）",
    "c": [
      "Releases",
      "Projects",
      "Issue forms",
      "Secret scanning"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？（演習103）",
    "c": [
      "Git blame",
      "Dependabot alerts",
      "Git notes",
      "Git stash"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？（演習104）",
    "c": [
      "GitHub Pages",
      "Wiki sync",
      "Dependabot version updates",
      "Code owners"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？（演習105）",
    "c": [
      "SECURITY.mdだけ",
      "README.md",
      "LICENSE",
      "CODEOWNERS"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？（演習106）",
    "c": [
      "CONTRIBUTING.md",
      "Dockerfile",
      "package.json",
      "SECURITY.md"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？（演習107）",
    "c": [
      "push protection",
      "wiki lock",
      "release draft",
      "branch rename"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？（演習108）",
    "c": [
      "PPTX",
      "CSV",
      "YAML",
      "XLSX"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？（演習109）",
    "c": [
      "code scanning alert",
      "gist",
      "milestone",
      "sponsor tier"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？（演習110）",
    "c": [
      "Stars",
      "Dependency graph",
      "GitHub Pages",
      "Discussions"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  },
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？（演習111）",
    "c": [
      "GitHub Pages",
      "Git LFS",
      "CodeQL code scanning",
      "Discussions"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？（演習112）",
    "c": [
      "Secret scanning",
      "Releases",
      "Issue forms",
      "Projects"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？（演習113）",
    "c": [
      "Git blame",
      "Dependabot alerts",
      "Git stash",
      "Git notes"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？（演習114）",
    "c": [
      "Dependabot version updates",
      "Code owners",
      "Wiki sync",
      "GitHub Pages"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？（演習115）",
    "c": [
      "README.md",
      "CODEOWNERS",
      "LICENSE",
      "SECURITY.mdだけ"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？（演習116）",
    "c": [
      "package.json",
      "CONTRIBUTING.md",
      "Dockerfile",
      "SECURITY.md"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？（演習117）",
    "c": [
      "push protection",
      "wiki lock",
      "release draft",
      "branch rename"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？（演習118）",
    "c": [
      "PPTX",
      "CSV",
      "XLSX",
      "YAML"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？（演習119）",
    "c": [
      "gist",
      "milestone",
      "sponsor tier",
      "code scanning alert"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？（演習120）",
    "c": [
      "Stars",
      "GitHub Pages",
      "Discussions",
      "Dependency graph"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  },
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？（演習121）",
    "c": [
      "GitHub Pages",
      "Git LFS",
      "CodeQL code scanning",
      "Discussions"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？（演習122）",
    "c": [
      "Projects",
      "Releases",
      "Secret scanning",
      "Issue forms"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？（演習123）",
    "c": [
      "Git stash",
      "Git blame",
      "Dependabot alerts",
      "Git notes"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？（演習124）",
    "c": [
      "Code owners",
      "Dependabot version updates",
      "GitHub Pages",
      "Wiki sync"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？（演習125）",
    "c": [
      "LICENSE",
      "SECURITY.mdだけ",
      "CODEOWNERS",
      "README.md"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？（演習126）",
    "c": [
      "SECURITY.md",
      "package.json",
      "Dockerfile",
      "CONTRIBUTING.md"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？（演習127）",
    "c": [
      "branch rename",
      "push protection",
      "wiki lock",
      "release draft"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？（演習128）",
    "c": [
      "XLSX",
      "CSV",
      "PPTX",
      "YAML"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？（演習129）",
    "c": [
      "sponsor tier",
      "code scanning alert",
      "milestone",
      "gist"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？（演習130）",
    "c": [
      "GitHub Pages",
      "Dependency graph",
      "Discussions",
      "Stars"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  },
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？（演習131）",
    "c": [
      "Git LFS",
      "CodeQL code scanning",
      "GitHub Pages",
      "Discussions"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？（演習132）",
    "c": [
      "Issue forms",
      "Releases",
      "Secret scanning",
      "Projects"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？（演習133）",
    "c": [
      "Dependabot alerts",
      "Git stash",
      "Git notes",
      "Git blame"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？（演習134）",
    "c": [
      "Dependabot version updates",
      "Code owners",
      "Wiki sync",
      "GitHub Pages"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？（演習135）",
    "c": [
      "LICENSE",
      "CODEOWNERS",
      "README.md",
      "SECURITY.mdだけ"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？（演習136）",
    "c": [
      "CONTRIBUTING.md",
      "package.json",
      "SECURITY.md",
      "Dockerfile"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？（演習137）",
    "c": [
      "release draft",
      "wiki lock",
      "push protection",
      "branch rename"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？（演習138）",
    "c": [
      "XLSX",
      "CSV",
      "YAML",
      "PPTX"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？（演習139）",
    "c": [
      "sponsor tier",
      "milestone",
      "gist",
      "code scanning alert"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？（演習140）",
    "c": [
      "Stars",
      "Dependency graph",
      "Discussions",
      "GitHub Pages"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  },
  {
    "q": "GitHub Advanced Securityでコードの脆弱性解析に使われる代表機能は？（演習141）",
    "c": [
      "Git LFS",
      "Discussions",
      "GitHub Pages",
      "CodeQL code scanning"
    ],
    "a": "CodeQL code scanning",
    "e": "CodeQLは静的解析によるcode scanningに使われます。"
  },
  {
    "q": "誤ってコミットされたトークン検出に使う機能は？（演習142）",
    "c": [
      "Issue forms",
      "Secret scanning",
      "Releases",
      "Projects"
    ],
    "a": "Secret scanning",
    "e": "Secret scanningは漏えいした秘密情報の検出に使います。"
  },
  {
    "q": "依存関係の脆弱性通知に関係する機能は？（演習143）",
    "c": [
      "Git notes",
      "Git blame",
      "Git stash",
      "Dependabot alerts"
    ],
    "a": "Dependabot alerts",
    "e": "Dependabot alertsは依存パッケージの脆弱性を知らせます。"
  },
  {
    "q": "依存関係更新PRを自動作成する機能は？（演習144）",
    "c": [
      "GitHub Pages",
      "Code owners",
      "Wiki sync",
      "Dependabot version updates"
    ],
    "a": "Dependabot version updates",
    "e": "Dependabot version updatesは更新PRを作成できます。"
  },
  {
    "q": "リポジトリの所有者レビューを自動要求するファイルは？（演習145）",
    "c": [
      "CODEOWNERS",
      "SECURITY.mdだけ",
      "LICENSE",
      "README.md"
    ],
    "a": "CODEOWNERS",
    "e": "CODEOWNERSで該当パスのレビュー担当を定義できます。"
  },
  {
    "q": "セキュリティポリシーを案内する標準的なファイルは？（演習146）",
    "c": [
      "package.json",
      "Dockerfile",
      "SECURITY.md",
      "CONTRIBUTING.md"
    ],
    "a": "SECURITY.md",
    "e": "SECURITY.mdは脆弱性報告方法などを示します。"
  },
  {
    "q": "プッシュ時に秘密情報混入を防ぐ機能は？（演習147）",
    "c": [
      "release draft",
      "branch rename",
      "wiki lock",
      "push protection"
    ],
    "a": "push protection",
    "e": "push protectionはsecret scanningの検出に基づきブロックできます。"
  },
  {
    "q": "CodeQL解析設定でよく使うファイル形式は？（演習148）",
    "c": [
      "CSV",
      "YAML",
      "PPTX",
      "XLSX"
    ],
    "a": "YAML",
    "e": "CodeQLワークフローや設定はYAMLを使うことが多いです。"
  },
  {
    "q": "PRでセキュリティ解析結果を確認する対象は？（演習149）",
    "c": [
      "code scanning alert",
      "milestone",
      "sponsor tier",
      "gist"
    ],
    "a": "code scanning alert",
    "e": "code scanning alertで脆弱性候補を確認します。"
  },
  {
    "q": "サプライチェーンリスク対策として依存関係を可視化する機能は？（演習150）",
    "c": [
      "Discussions",
      "Dependency graph",
      "GitHub Pages",
      "Stars"
    ],
    "a": "Dependency graph",
    "e": "Dependency graphは利用ライブラリ関係を可視化します。"
  }
];
