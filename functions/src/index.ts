import * as admin from 'firebase-admin';
import { defineSecret } from 'firebase-functions/params';
import { onDocumentCreated } from 'firebase-functions/v2/firestore';
import * as sgMail from '@sendgrid/mail';

admin.initializeApp();

const sendgridApiKey = defineSecret('SENDGRID_API_KEY');

interface SalonOwnerProfile {
  email?: string;
  ownername?: string;
  name?: string;
}

export const welcomeEmail = onDocumentCreated(
  {
    document: 'SalonOwnerProfile/{uid}',
    secrets: [sendgridApiKey]
  },
  async (event) => {
    const profile = event.data?.data() as SalonOwnerProfile | undefined;

    if (!profile?.email) {
      console.warn('Skipping welcome email because profile email is missing.', {
        uid: event.params.uid
      });
      return;
    }

    sgMail.setApiKey(sendgridApiKey.value());

    await sgMail.send({
      to: profile.email,
      from: 'hello@angularfirebase.com',
      subject: 'Welcome to AirSkedge',
      templateId: 'd-f7bdfb34e2ec4921b679469f125b77ea',
      dynamicTemplateData: {
        subject: 'Welcome to AirSkedge',
        name: profile.ownername ?? profile.name ?? 'there'
      }
    });

    console.log('Welcome email sent.', { uid: event.params.uid, email: profile.email });
  }
);
