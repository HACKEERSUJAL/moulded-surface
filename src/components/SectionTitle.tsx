export default function SectionTitle({
  eyebrow,
  title,
  text,
  center = false,
  inverted = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
  inverted?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2
        className={`text-3xl leading-tight sm:text-4xl lg:text-5xl ${
          inverted ? "text-white" : "text-zinc-900"
        }`}
      >
        {title}
      </h2>
      {text && (
        <p
          className={`mt-5 text-base leading-7 sm:text-lg ${
            inverted ? "text-zinc-300" : "text-zinc-600"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
