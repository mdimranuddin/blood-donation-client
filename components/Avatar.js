"use client";

import { useEffect, useState } from "react";

export default function Avatar({ user }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [user?.image]);

  if (!user?.image || failed) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-primary/20 text-primary font-bold">
        {user?.name?.charAt(0).toUpperCase() || "U"}
      </div>
    );
  }

  return (
    <img
      src={user.image}
      alt={user.name}
      onError={() => setFailed(true)}
      className="w-full h-full object-cover"
    />
  );
}
