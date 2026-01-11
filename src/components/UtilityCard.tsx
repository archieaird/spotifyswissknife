interface UtilityCardProps {
  title: string;
  description: string;
  icon: string;
  onClick: () => void;
}

export default function UtilityCard({ title, description, icon, onClick }: UtilityCardProps) {
  return (
    <div
      className="bg-bg-secondary rounded-lg p-6 cursor-pointer hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700"
      onClick={onClick}
    >
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-text-secondary">{description}</p>
    </div>
  );
}