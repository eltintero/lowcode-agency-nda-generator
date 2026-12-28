import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { generateNDAPDF, getJesusSignatureBase64 } from '@/lib/pdf';
import { SignNDARequest } from '@/lib/types';
import { verifyTurnstile } from '@/lib/turnstile';

const SLACK_WEBHOOK_URL = process.env.SLACK_WEBHOOK_URL!;
const TEAM_EMAILS = ['ang@lowcode.agency', 'hey@lowcode.agency', 'valeria@lowcode.agency'];

const escapeHtml = (value: unknown) =>
  String(value ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(request: NextRequest) {
  try {
    const body: SignNDARequest | null = await request.json().catch(() => null);
    const verificationError = await verifyTurnstile(body?.turnstileToken);
    if (verificationError) {
      return NextResponse.json(
        { success: false, error: verificationError.error },
        { status: verificationError.status }
      );
    }
    if (!body) return NextResponse.json({ success: false, error: 'Invalid signing request' }, { status: 400 });
    const { clientData, signature } = body;

    // Validate required fields
    if (!clientData?.fullName || !clientData.email || !clientData.companyName || !signature) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const effectiveDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    // Get Jesus's signature as base64
    const jesusSignatureBase64 = getJesusSignatureBase64();

    // Generate PDF
    console.log('[NDA] Generating PDF...');
    const pdfBuffer = await generateNDAPDF({
      clientData,
      signature,
      jesusSignatureBase64,
      effectiveDate,
    });

    const pdfBase64 = pdfBuffer.toString('base64');
    const pdfFilename = `NDA_LowCodeAgency_${clientData.companyName.replace(/[^a-zA-Z0-9]/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`;

    // Send emails
    console.log('[NDA] Sending emails...');
    const allRecipients = [clientData.email, ...TEAM_EMAILS];

    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: 'LowCode Agency NDA <nda@notifications.lowcodeagency.com>',
        to: allRecipients,
        subject: `Signed NDA: ${clientData.companyName} & LowCode Agency`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2563eb;">NDA Agreement Signed</h2>
            <p>A Mutual Non-Disclosure Agreement has been signed between <strong>${escapeHtml(clientData.companyName)}</strong> and <strong>LowCode Agency, LLC</strong>.</p>

            <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #334155;">Signatory Details</h3>
              <p><strong>Name:</strong> ${escapeHtml(clientData.fullName)}</p>
              <p><strong>Company:</strong> ${escapeHtml(clientData.companyName)}</p>
              <p><strong>Title:</strong> ${escapeHtml(clientData.jobTitle)}</p>
              <p><strong>Email:</strong> ${escapeHtml(clientData.email)}</p>
              <p><strong>Date Signed:</strong> ${effectiveDate}</p>
            </div>

            <p>The signed NDA document is attached to this email for your records.</p>

            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;" />

            <p style="color: #64748b; font-size: 12px;">
              This is an automated message from LowCode Agency's NDA Generator.<br/>
              If you have any questions, please contact us at hey@lowcode.agency
            </p>
          </div>
        `,
        attachments: [
          {
            filename: pdfFilename,
            content: pdfBase64,
          },
        ],
      });
      console.log('[NDA] Emails sent successfully');
    } catch (emailError) {
      console.error('[NDA] Email sending failed:', emailError);
      // Continue even if email fails - we'll still try Slack
    }

    // Send Slack notification with PDF
    console.log('[NDA] Sending Slack notification...');
    try {
      // First, send the text notification
      const slackMessage = {
        text: `📄 New NDA Signed: ${clientData.companyName}`,
        blocks: [
          {
            type: 'header',
            text: {
              type: 'plain_text',
              text: '✍️ New NDA Agreement Signed',
              emoji: true,
            },
          },
          {
            type: 'section',
            fields: [
              { type: 'mrkdwn', text: `*Client Name:*\n${clientData.fullName}` },
              { type: 'mrkdwn', text: `*Company:*\n${clientData.companyName}` },
              { type: 'mrkdwn', text: `*Email:*\n${clientData.email}` },
              { type: 'mrkdwn', text: `*Title:*\n${clientData.jobTitle}` },
            ],
          },
          {
            type: 'section',
            fields: [
              { type: 'mrkdwn', text: `*Address:*\n${clientData.address}` },
              { type: 'mrkdwn', text: `*Signed On:*\n${effectiveDate}` },
            ],
          },
          {
            type: 'context',
            elements: [
              {
                type: 'mrkdwn',
                text: `📎 PDF sent to: ${clientData.email} and team`,
              },
            ],
          },
        ],
      };

      await fetch(SLACK_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(slackMessage),
      });
      console.log('[NDA] Slack notification sent');
    } catch (slackError) {
      console.error('[NDA] Slack notification failed:', slackError);
      // Continue even if Slack fails
    }

    return NextResponse.json({
      success: true,
      message: 'NDA signed and sent successfully',
    });
  } catch (error) {
    console.error('[NDA] Error processing signature:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to process NDA',
      },
      { status: 500 }
    );
  }
}
