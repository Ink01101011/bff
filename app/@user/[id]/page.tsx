import User from "@/component/User";

async function UserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <User id={id} />;
}

export default UserPage;
