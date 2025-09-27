type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
  accent?: "sky" | "emerald" | "violet" | "amber";
};

const accentMap: Record<NonNullable<FeatureCardProps["accent"]>, string> = {
  sky: "linear-gradient(135deg, rgba(56, 189, 248, 0.35), rgba(14, 116, 144, 0.15))",
  emerald:
    "linear-gradient(135deg, rgba(16, 185, 129, 0.35), rgba(6, 95, 70, 0.15))",
  violet:
    "linear-gradient(135deg, rgba(168, 85, 247, 0.35), rgba(109, 40, 217, 0.15))",
  amber:
    "linear-gradient(135deg, rgba(245, 158, 11, 0.35), rgba(217, 119, 6, 0.12))",
};

const FeatureCard = ({
  icon,
  title,
  description,
  accent = "sky",
}: FeatureCardProps) => (
  <div
    className="glass-card h-100 p-4 p-lg-5 text-white d-flex flex-column gap-3"
    style={{ backgroundImage: accentMap[accent] }}
  >
    <div
      className="d-flex align-items-center justify-content-center rounded-circle bg-white/10"
      style={{ width: "64px", height: "64px" }}
    >
      <span className="fs-2" role="img" aria-label={title}>
        {icon}
      </span>
    </div>
    <h3 className="h4 fw-semibold mb-0">{title}</h3>
    <p className="mb-0 text-white/70">{description}</p>
  </div>
);

export default FeatureCard;
