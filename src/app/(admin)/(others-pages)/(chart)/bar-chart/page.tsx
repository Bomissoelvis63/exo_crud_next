import BarChartOne from "@/app/components/charts/bar/BarChartOne";
import ComponentCard from "@/app/components/common/ComponentCard";
import PageBreadcrumb from "@/app/components/common/PageBreadCrumb";
import { Metadata } from "next";
import React from "react";
import { requireAuth } from "@/actions/requireAuth";


export const metadata: Metadata = {
  title: "Next.js Bar Chart | TailAdmin - Next.js Dashboard Template",
  description:
    "This is Next.js Bar Chart page for TailAdmin - Next.js Tailwind CSS Admin Dashboard Template",
};

export default async function page() {

  const currentuser = await requireAuth();

  return (
    <div>
      <PageBreadcrumb pageTitle="Bar Chart" />
      <div className="space-y-6">
        <ComponentCard title="Bar Chart 1">
          <BarChartOne />
        </ComponentCard>
      </div>
    </div>
  );
}
