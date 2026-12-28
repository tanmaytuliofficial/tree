import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { BuddyNote } from '@/components/ui/BuddyNote'

export function ArenaPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Hackathon Arena</h1>
        <Badge tone="neutral">Phase 5</Badge>
      </div>
      <Card>
        <BuddyNote
          label="Scheduled for Phase 5"
          message="Solo guided sprints (6h, 24h, 48h), 6 problem statements, pitch builder, and rubric submission will be built in Phase 5."
        />
      </Card>
    </div>
  )
}

export function ProfilePage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
        <Badge tone="neutral">Phase 5</Badge>
      </div>
      <Card>
        <BuddyNote
          label="Scheduled for Phase 5"
          message="Finished projects with public share links and verified skills will appear here once Accounts and Arena are wired."
        />
      </Card>
    </div>
  )
}

export function LoginPage() {
  return (
    <div className="max-w-md mx-auto py-8 space-y-4">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Sign in to TREE</h1>
        <Badge tone="neutral">Phase 3</Badge>
      </div>
      <Card>
        <BuddyNote
          label="Scheduled for Phase 3"
          message="HackLab SSO (/sso?app=TREE&redirect=...) and Supabase Email/Password sign-in with Row Level Security will be wired in Phase 3."
        />
      </Card>
    </div>
  )
}
