import Link from "next/link";

type Props = {
  readonly href: string;
  readonly icon: string;
  readonly title: string;
  readonly description: string;
  readonly badge?: string;
};

export default function FeatureCard({ href, icon, title, description, badge }: Props) {
  return (
    <Link
      href={href}
      className="block bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-primary/30 transition-all no-underline"
    >
      <div className="text-3xl mb-3">{icon}</div>
      <div className="flex items-center gap-2 mb-2">
        <h3 className="font-bold text-lg text-gray-900">{title}</h3>
        {badge && (
          <span className="text-xs bg-accent/20 text-amber-700 px-2 py-0.5 rounded-full font-medium">
            {badge}
          </span>
        )}
      </div>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </Link>
  );
}
