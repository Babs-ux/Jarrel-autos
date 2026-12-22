
'use server';

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

//preventing html injections
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

export async function sendAppointmentEmail(formData) {
  const firstName = formData.get('firstName') || '';
  const lastName = formData.get('lastName') || '';

  // Also supports the Full Name field from the floating appointment form
  const name =
    formData.get('name') ||
    `${firstName} ${lastName}`.trim();

  const email = formData.get('email');
  const phone = formData.get('phone');
  const vehicle = formData.get('vehicle');
  const service = formData.get('service');
  const date = formData.get('date');
  const notes = formData.get('notes');
  const message = formData.get('message');

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeVehicle = escapeHtml(vehicle);
  const safeService = escapeHtml(service);
  const safeDate = escapeHtml(date);
  const safeNotes = escapeHtml(notes);
  const safeMessage = escapeHtml(message);

  try {
    await resend.emails.send({
      from: 'Jarrell Auto <onboarding@resend.dev>',
      to: ['babarilegbara@gmail.com'],
      subject: `New Booking: ${String(name ?? '').replace(/[\r\n]/g, ' ')}`,

      html: `
        <h2>New Appointment / Contact Request</h2>

        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Phone:</strong> ${safePhone}</p>

        ${vehicle ? `<p><strong>Vehicle:</strong> ${safeVehicle}</p>` : ''}
        ${service ? `<p><strong>Service:</strong> ${safeService}</p>` : ''}
        ${date ? `<p><strong>Preferred Date:</strong> ${safeDate}</p>` : ''}
        ${notes ? `<p><strong>Additional Notes:</strong> ${safeNotes}</p>` : ''}
        ${message ? `<p><strong>Message:</strong> ${safeMessage}</p>` : ''}
      `,
    });

    return { success: true };

  } catch (error) {
    console.error('Appointment email error:', error);

    return {
      success: false,
      error: 'Unable to send your request. Please try again.',
    };
  }
}
