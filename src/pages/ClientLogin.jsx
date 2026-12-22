import AuthLayout from '../components/AuthLayout.jsx'
import LoginCard from '../components/LoginCard.jsx'
import { clientPortalServices, clientBenefits } from '../data/site.js'

export default function ClientLogin() {
  return (
    <AuthLayout
      eyebrow="CLIENT PORTAL"
      title="Welcome to"
      highlight="Dharshini Tax"
      tagline="Your Trusted Tax & Financial Partner"
      items={clientPortalServices}
    >
      <LoginCard
        role="client"
        title="Client Login"
        subtitle="Access your documents, invoices, payments and more"
        idLabel="Email ID / Registered Mobile Number"
        registerTo="/client/register"
        registerTitle="New Client Registration"
        registerText="Create your account to access our services"
        tilesTitle="Client Benefits"
        tiles={clientBenefits}
      />
    </AuthLayout>
  )
}
