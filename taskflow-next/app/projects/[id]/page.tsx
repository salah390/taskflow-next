interface Props {
  params: { id: string };
}

export default function ProjectPage({ params }: Props) {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">
        Projet {params.id}
      </h1>
    </div>
  );
}

