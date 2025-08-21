import { redirect } from "next/navigation";
import React from "react";

function Page() {
  redirect("/services/brand-reg");
  return (
    <div className="flex-1 flex justify-center items-center">Home Page</div>
  );
}

export default Page;
