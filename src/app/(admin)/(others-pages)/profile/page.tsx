
import React, { useEffect } from "react";
import UserAddressCard from "@/app/components/user-profile/UserAddressCard";
import UserInfoCard from "@/app/components/user-profile/UserInfoCard";
import UserMetaCard from "@/app/components/user-profile/UserMetaCard";
import PageBreadcrumb from "@/app/components/common/PageBreadCrumb";
import { requireAuth } from "@/actions/requireAuth";



export default async function Profile() {

  const currentuser =  await requireAuth();

  // Si la session est encore en cours de chargement, on peut afficher un loader
  if (currentuser === undefined || currentuser === null || Object.keys(currentuser).length === 0) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Chargement du profil...</p>
      </div>
    );
  }

  // À ce stade, la session est active (status === "authenticated")
  return (
    <div>
      <PageBreadcrumb pageTitle="User" />

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
          Profile of {currentuser.user_firstName || currentuser.user_email}
        </h3>
        <div className="space-y-6">
          <UserMetaCard />
          <UserInfoCard />
          <UserAddressCard />
        </div>
      </div>
    </div>
  );
}
