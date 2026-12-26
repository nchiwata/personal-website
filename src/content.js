// All of the site words and links live in this one file.
// Edit text here, push, and the site rebuilds. Nothing else needs changing.

export const content = {
  name: 'nobuki chiwata',

  bio: 'i am currently on staff with awakening tokyo. i sometimes translate, preach, have a mullet, or have dyed hair. this is a really basic website for you to just get the basics. you probably got here from my instagram, so i dont think i need much explaining.',

  readMore: [
    'what do i do at the ministry? i am involved in sunday services, the tech dept, aasm (awakening asia school of ministry), and building the community by overseeing the homegroups.',
    'my day off is monday, which i like to spend at the gym for about 2 hrs max, and the rest doing bible related research in my room.',
  ],

  linkGroups: [
    {
      heading: 'ministry',
      links: [
        { label: 'website', url: 'https://awakeningasia.org' },
        { label: 'youtube', url: 'https://www.youtube.com/@AwakeningAsiaTV' },
        { label: 'instagram', url: 'https://www.instagram.com/awakeningasia/' },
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
    'youre telling me that youre tired of my silly little videos and youre interested in a more in depth view of what its like for me to be doing ministry in asia? this might be the place then.',
  // Beehiiv embedded subscribe form, styled in beehiiv to match this page:
  // slim, inline, no header, Helvetica, placeholder email, button enter,
  // square corners, no padding. Signup finishes on this page.
  beehiivFormUrl:
    'https://subscribe-forms.beehiiv.com/a59f3fe0-88dc-4450-9891-2028ef8c0230',

  contactHeading: 'contact',
  contactText:
    'want me to come speak or teach? want to get connected and do things together in asia? maybe you want to give me a prophetic word? drop me a line!',
  // TODO nobuki: paste the Formspree form ID here. It is public and safe
  // to commit. Spam layers live in App.jsx and in Formspree settings:
  // honeypot, time trap, Formshield filter, reCAPTCHA, domain restriction.
  formspreeFormId: 'xpproveq',
}
