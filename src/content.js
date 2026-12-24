// All of the site words and links live in this one file.
// Edit text here, push, and the site rebuilds. Nothing else needs changing.

export const content = {
  name: 'nobuki chiwata',

  // TODO nobuki: replace with your own bio lines.
  bio: 'being in tokyo doing ministry with awakening asia',

  // Draft only. Edit or delete freely.
  readMore: [
    'i serve with awakening asia in tokyo, helping with the church and the awakening asia school of ministry.',
    'i am not trying to sound like a typical minister. if you want me to come speak or teach, reach out on instagram.',
  ],

  linkGroups: [
    {
      heading: 'ministry',
      links: [
        { label: 'website', url: 'https://awakeningasia.org' },
        { label: 'youtube', url: 'https://www.youtube.com/@AwakeningAsiaTV' },
        {
          label: 'awakening asia school of ministry',
          url: 'https://awakeningasia.org/school',
        },
      ],
    },
    {
      heading: 'personal',
      links: [
        { label: 'instagram', url: 'https://www.instagram.com/not_nobuki/' },
      ],
    },
  ],

  newsletterHeading: 'newsletter',
  newsletterText:
    "you're telling me that you're tired of my silly little videos and you're actually dying to find out about whats going on in asia?",
  // Until the beehiiv embed code is pasted in, the form sends people to
  // the beehiiv subscribe page, where beehiiv adds them automatically.
  beehiivSubscribeUrl: 'https://nobukichiwata.beehiiv.com/subscribe',

  contactHeading: 'contact',
  contactText:
    "you want me to rate your travel plans to japan? or maybe you want to give me a prophetic word? or if you for some reason don't have instagram and want to write me through here, this is your chance",
  // TODO nobuki: paste the Formspree form ID here. It is public and safe
  // to commit. Spam layers live in App.jsx and in Formspree settings:
  // honeypot, time trap, Formshield filter, reCAPTCHA, domain restriction.
  formspreeFormId: 'xpproveq',
}
