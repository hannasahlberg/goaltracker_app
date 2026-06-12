import { getUniqueUser } from "../actions/get-users";
import Image from "next/image";

type UserProfileProps = {
  userId: number;
};

export default async function UserProfile({
  userId,
}: UserProfileProps) {
  const user = await getUniqueUser(userId);

  if (!user) {
    return <p>User not found</p>;
  }

  return (
    <div className="flex flex-row gap-5 pb-7 border-b
    ">
    <Image
    src={user.imageUrl || "/default-avatar.png"}
    alt={user.name}
    width={80}
    height={80}
    className="rounded-2xl"

    />
    <div>
      <h1>{user.name}</h1>
      <p className="text-[11px]">{user.email}</p>
      </div>
    </div>
  );
}