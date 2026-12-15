import { Overview, SectionEditor } from "@/admin/Pages";

export default async function Page({ params }) {
  const { section } = await params;
  return section?.[0] ? <SectionEditor key={section[0]} id={section[0]} /> : <Overview />;
}
