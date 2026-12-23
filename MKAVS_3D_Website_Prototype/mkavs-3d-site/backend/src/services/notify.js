import { Resend } from 'resend';
import { env } from '../config/env.js';

const resend = env.resendApiKey ? new Resend(env.resendApiKey) : null;

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function notifyNewLead(lead) {
  const tasks = [];

  if (resend && env.notifyEmailTo) {
    tasks.push(
      resend.emails.send({
        from: env.notifyEmailFrom,
        to: env.notifyEmailTo,
        replyTo: lead.email,
        subject: `[${lead.refCode}] New ${lead.mode === 'project' ? 'Project Brief' : 'General Enquiry'} from ${lead.name}`,
        html: `
          <div style="font-family:system-ui,sans-serif;color:#11122E;line-height:1.5;max-width:600px">
            <h2 style="margin:0 0 8px;color:#D90D29">New ${lead.mode === 'project' ? 'Project Brief' : 'General Enquiry'}</h2>
            <p style="margin:0 0 16px;color:#50556D">Reference: <strong>${escapeHtml(lead.refCode)}</strong></p>
            <table style="border-collapse:collapse;width:100%">
              <tr><td style="padding:6px 0;font-weight:600;width:140px">Name</td><td>${escapeHtml(lead.name)}</td></tr>
              <tr><td style="padding:6px 0;font-weight:600">Company</td><td>${escapeHtml(lead.company || '—')}</td></tr>
              <tr><td style="padding:6px 0;font-weight:600">Email</td><td>${escapeHtml(lead.email)}</td></tr>
              <tr><td style="padding:6px 0;font-weight:600">Phone</td><td>${escapeHtml(lead.phone || '—')}</td></tr>
              <tr><td style="padding:6px 0;font-weight:600">Discord</td><td>${lead.hasDiscord === null ? '—' : lead.hasDiscord ? 'Yes' : 'No'}</td></tr>
              <tr><td style="padding:6px 0;font-weight:600">Project Type</td><td>${escapeHtml(lead.projectType || '—')}</td></tr>
              <tr><td style="padding:6px 0;font-weight:600">Budget Tier</td><td>${escapeHtml(lead.budgetTier || '—')}</td></tr>
              <tr><td style="padding:6px 0;font-weight:600">Timeline</td><td>${escapeHtml(lead.timeline || '—')}</td></tr>
              <tr><td style="padding:6px 0;font-weight:600">Referral</td><td>${escapeHtml(lead.referral || '—')}</td></tr>
            </table>
            <hr style="border:none;border-top:1px solid #D1D8DE;margin:16px 0" />
            <p style="white-space:pre-wrap;margin:0">${escapeHtml(lead.description)}</p>
          </div>
        `,
      })
    );
  }

  if (env.discordWebhookUrl) {
    tasks.push(
      fetch(env.discordWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          embeds: [
            {
              title: `[${lead.refCode}] New ${lead.mode === 'project' ? 'Project Brief' : 'General Enquiry'}`,
              color: 0xd90d29,
              fields: [
                { name: 'Name', value: lead.name, inline: true },
                { name: 'Company', value: lead.company || '—', inline: true },
                { name: 'Email', value: lead.email, inline: true },
                { name: 'Phone / WhatsApp', value: lead.phone || '—', inline: true },
                { name: 'Project Type', value: lead.projectType || '—', inline: true },
                { name: 'Budget Tier', value: lead.budgetTier || '—', inline: true },
                { name: 'Timeline', value: lead.timeline || '—', inline: true },
                { name: 'Uses Discord', value: lead.hasDiscord === null ? '—' : lead.hasDiscord ? 'Yes' : 'No', inline: true },
                { name: 'Brief', value: (lead.description || '—').slice(0, 1024) },
              ],
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      }).then((res) => {
        if (!res.ok) {
          throw new Error(`Discord webhook responded with ${res.status}`);
        }
      })
    );
  }

  if (tasks.length === 0) {
    if (env.nodeEnv !== 'production') {
      console.log(`[notify] Lead ${lead.refCode} saved (no email/Discord configured yet).`);
    }
    return;
  }

  const results = await Promise.allSettled(tasks);
  for (const r of results) {
    if (r.status === 'rejected') {
      console.error('[notify] Notification failed:', r.reason);
    }
  }
}
