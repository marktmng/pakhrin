"use client";

export default function SyncUserPage() {
  async function syncUser() {
    const response = await fetch(
      "/api/users/sync",
      {
        method: "POST",
      }
    );

    const data =
      await response.json();

    console.log(data);

    alert("User synced");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#191814]">
      <button
        onClick={syncUser}
        className="bg-[#B5892D] px-8 py-4 rounded-xl text-black font-bold"
      >
        Sync User
      </button>
    </div>
  );
}
