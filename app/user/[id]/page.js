export default async function UserProfile({ params }) {
  const { id } = await params;
  return (
    <div className="p-4">
      <h1>User Profile: {id}</h1>
    </div>
  );
}