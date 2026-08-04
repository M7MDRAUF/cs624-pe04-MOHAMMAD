// PE04 Part 2 - The six profiles rendered in the gallery.
//
// Keeping the data separate from the layout is what lets App.js render the
// gallery with a single .map() instead of six hand-written cards.
const profiles = [
  {
    id: 'john-doe',
    name: 'John Doe',
    occupation: 'React Native Developer',
    description:
      'John is a really great JavaScript developer. He loves using JS to ' +
      'build React Native applications for iOS and Android.'
  },
  {
    id: 'amina-hassan',
    name: 'Amina Hassan',
    occupation: 'Mobile UI Designer',
    description:
      'Amina turns rough product ideas into clean, accessible mobile ' +
      'interfaces that feel native on every screen size.'
  },
  {
    id: 'marco-silva',
    name: 'Marco Silva',
    occupation: 'Backend Engineer',
    description:
      'Marco builds the REST and GraphQL services these apps talk to, and ' +
      'keeps them fast under heavy load.'
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    occupation: 'QA Automation Lead',
    description:
      'Priya writes the end-to-end tests that catch regressions before a ' +
      'release ever reaches a real device.'
  },
  {
    id: 'daniel-osei',
    name: 'Daniel Osei',
    occupation: 'DevOps Engineer',
    description:
      'Daniel automates the build and release pipeline so a merged pull ' +
      'request ships without anyone touching a console.'
  },
  {
    id: 'sara-lindqvist',
    name: 'Sara Lindqvist',
    occupation: 'Product Manager',
    description:
      'Sara keeps the roadmap honest, turning user research into the ' +
      'features the team actually builds next.'
  }
];

export default profiles;
