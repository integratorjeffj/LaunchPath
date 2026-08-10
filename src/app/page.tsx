import { LaunchPathDashboard } from "@/components/launchpath-dashboard";
import { onboardingCases } from "@/domain/fixtures";
import { selectAdminCases, selectEmployeeCase } from "@/domain/selectors";

const demoNow = new Date("2026-08-10T15:00:00Z");

export default function Home() {
  const adminCases = selectAdminCases(onboardingCases, demoNow);
  const employeeCase = selectEmployeeCase(onboardingCases[0], demoNow);

  return (
    <LaunchPathDashboard adminCases={adminCases} employeeCase={employeeCase} />
  );
}
