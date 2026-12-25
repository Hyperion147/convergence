export default function SectionHeading({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-12 flex flex-col items-center space-y-2 text-center">
      <h2 className="font-serif text-3xl font-bold tracking-tight">{title}</h2>
      <p className="max-w-2xl text-muted-foreground">{children}</p>
    </div>
  );
}
