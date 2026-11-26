import AppointmentForm from "./AppointmentForm";

export default async function AppointmentPage({
  searchParams,
}: {
  searchParams: Promise<{ doctor?: string }>;
}) {
  // Next.js 15 mein searchParams ek Promise hota hai
  const resolvedParams = await searchParams;
  const doctorName = resolvedParams.doctor;

  return <AppointmentForm doctorName={doctorName} />;
}