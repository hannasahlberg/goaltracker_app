
import Link from "next/link";
import { Card } from "@/components/ui/Card";

import type { User } from "@/features/users/types";

type UserProps = {
  users: User[];
};


export const UserList = ({ users }: UserProps) => {
  return (
    <>
      {users.map((user) => (
        <Link key={user.id} href={`/dashboard/${user.id}`} className="w-200 ">
          <Card
            title={user.name}
            description={user.email}
            className="w-full hover:bg-[#40072F]"
          />
        </Link>
      ))}
    </>
  );
};