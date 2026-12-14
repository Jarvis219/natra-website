// A Vercel Schedule (vercel.json "schedules") runs this private function every morning. It triggers a production
// rebuild through the deploy hook, so scheduled news posts go live on their day even when GitHub drops the scheduled
// run of .github/workflows/daily-publish.yml (it dropped every run on 13 and 14 Dec 2026).
// Env (Vercel project natra, Production): DEPLOY_HOOK_URL, the URL of the "daily-publish" deploy hook.
import { handleSchedule } from '@vercel/schedules';

export const POST = handleSchedule(async (metadata) => {
  const res = await fetch(process.env.DEPLOY_HOOK_URL, { method: 'POST' });
  if (!res.ok) throw new Error(`deploy hook failed: ${res.status}`);
  console.log(`${metadata.name} ${metadata.executionId}: rebuild triggered for ${metadata.scheduledAt.toISOString()}`);
});
