import newNumber from './assets/new-number.png'
import businessApp from './assets/business-app.png'
import anotherPlatform from './assets/another-platform.png'

export const connectionOptions = [
  {
    id: 'new-number',
    title: 'I have a new number',
    description: "A number that hasn't been used on WhatsApp before. Best for a fresh setup.",
    illustration: newNumber,
    nextStep: 'Have the new phone number handy for verification.',
  },
  {
    id: 'business-app',
    title: 'I use WhatsApp Business on my phone',
    description: 'You manage customer messages directly from the WhatsApp Business app and want to connect the same number to Spur.',
    illustration: businessApp,
    nextStep: 'Have the phone with your WhatsApp Business app handy so you can verify the same number.',
  },
  {
    id: 'another-platform',
    title: 'I use WhatsApp with another platform',
    description: 'Your number is already connected to another messaging tool, such as Twilio or another WhatsApp service.',
    illustration: anotherPlatform,
    nextStep: 'Have your current messaging provider and WhatsApp number handy for the transfer.',
  },
]
