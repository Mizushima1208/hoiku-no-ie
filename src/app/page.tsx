import FeatureCard from "@/components/FeatureCard";

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Hero */}
      <section className="text-center py-12 md:py-20">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
          保育士資格があれば、
          <br />
          <span className="text-primary">自宅が保育園になる。</span>
        </h1>
        <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          開業申請から経営管理まで、全部ひとつで。
          <br />
          保育ママとして独立する、あなたの最初の一歩を支援します。
        </p>
        <a
          href="/navigator"
          className="inline-block bg-primary text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-primary-dark transition-colors no-underline shadow-lg shadow-primary/20"
        >
          無料で開業ナビを始める
        </a>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-16">
        <div className="text-center">
          <div className="text-2xl md:text-3xl font-bold text-primary">103万人</div>
          <div className="text-xs text-gray-500 mt-1">潜在保育士</div>
        </div>
        <div className="text-center">
          <div className="text-2xl md:text-3xl font-bold text-primary">60%</div>
          <div className="text-xs text-gray-500 mt-1">復帰希望者</div>
        </div>
        <div className="text-center">
          <div className="text-2xl md:text-3xl font-bold text-primary">3,345人</div>
          <div className="text-xs text-gray-500 mt-1">現在の保育ママ</div>
        </div>
      </section>

      {/* Features */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-center mb-8">
          4つの機能で開業をサポート
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          <FeatureCard
            href="/navigator"
            icon="📋"
            title="開業ナビゲーター"
            description="自治体を選ぶだけで、申請に必要な全ステップが順番に表示されます。迷わず進められるチェックリスト付き。"
            badge="MVP"
          />
          <FeatureCard
            href="/simulator"
            icon="💰"
            title="収入シミュレーター"
            description="預かる子どもの人数と自治体を選ぶだけで、月収の見込みを計算。家族への説明資料もPDF出力。"
            badge="MVP"
          />
          <FeatureCard
            href="/self-check"
            icon="🏠"
            title="自宅基準セルフチェック"
            description="あなたの自宅が保育ママの認定基準を満たしているか、質問に答えるだけで自己診断できます。"
            badge="MVP"
          />
          <FeatureCard
            href="/templates"
            icon="📝"
            title="書類テンプレート"
            description="申請に必要な書類の下書きを自動生成。プロフィール情報を入力するだけで書類が完成します。"
            badge="MVP"
          />
        </div>
      </section>

      {/* Personas */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-center mb-8">こんな方に</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="text-sm text-primary font-medium mb-2">育休中・30代</div>
            <p className="font-bold mb-2">さくらさんタイプ</p>
            <p className="text-sm text-gray-500">
              子育てと両立しながら保育士として収入を得たい。
              施設に戻らなくても、保育士でいられる道を探している。
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-primary/30 shadow-sm">
            <div className="text-sm text-primary font-medium mb-2">
              施設離職・40代 ← Primary
            </div>
            <p className="font-bold mb-2">恵子さんタイプ</p>
            <p className="text-sm text-gray-500">
              豊富な経験を活かし、自分の保育哲学を実践したい。
              独立して安定収入を得る道を求めている。
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="text-sm text-primary font-medium mb-2">セカンドキャリア・50代</div>
            <p className="font-bold mb-2">久美子さんタイプ</p>
            <p className="text-sm text-gray-500">
              地域に貢献する保育の専門家として、再び社会で活躍したい。
              ブランクがあっても大丈夫。
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-12 bg-primary/5 rounded-3xl mb-8">
        <h2 className="text-2xl font-bold mb-4">
          あなたの19年は、あなたのものだ。
        </h2>
        <p className="text-gray-500 mb-6">
          まずは開業ナビで、あなたの自治体の申請手順を確認してみましょう。
        </p>
        <a
          href="/navigator"
          className="inline-block bg-primary text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-primary-dark transition-colors no-underline"
        >
          開業ナビを始める
        </a>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-sm text-gray-400">
        <p>&copy; 2026 ほいくのいえ</p>
        <p className="mt-1">
          ※ 本サービスは参考情報を提供するものであり、法的助言を構成するものではありません。
        </p>
      </footer>
    </div>
  );
}
