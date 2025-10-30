import { DonationForm } from "@/components/donate/donation-form"
import { DonationHistory } from "@/components/donate/donation-history"
import { ImpactTracker } from "@/components/donate/impact-tracker"
import { VerificationStatus } from "@/components/donate/verification-status"

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Track Your Donations</h1>
          <p className="text-xl text-muted-foreground text-balance">
            Log your donations with GPS coordinates and photos for complete transparency. Every contribution is verified
            and tracked on the blockchain.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main donation form */}
          <div className="lg:col-span-2 space-y-8">
            <DonationForm />
            <DonationHistory />
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <ImpactTracker />
            <VerificationStatus />
          </div>
        </div>
      </div>
    </div>
  )
}