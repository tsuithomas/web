/**
 * Central profile configuration.
 * Edit this file to update your bio, navigation links, scripture, or social profiles.
 */

export const profile = {
  fullName: 'Ho Yin (Thomas) Tsui',
  shortName: 'Thomas Tsui',
  monogram: 'H.Y. Tsui',
  location: 'Hong Kong',
  tagline: 'Risk Management Science · Hong Kong · Faith & Purpose',
  heroHeadline: "Hi, I'm Thomas.",
  heroLead:
    'A devoted Christian, a proud HongKonger, and a Risk Management Science student at CUHK — striving to learn deeply, bring joy to others, and live a purposeful life.',
  introParagraph:
    'My name is Thomas, and I am delighted to share a bit about myself on this personal website. As a devoted Christian, a proud HongKonger, and a dedicated university student, I am grateful to the Lord for showering His blessings upon me each day. Over the years, I have grown from an often frustrated teenager into a more mature individual, learning the importance of bringing joy to others and living a purposeful life.',
  highlights: [
    { label: 'Home', value: 'Hong Kong' },
    { label: 'University', value: 'CUHK · B.Sc. RMSC' },
    { label: 'Focus', value: 'Risk, Stats & Tech' },
    { label: 'Faith', value: '1 John 4:19' },
  ],
  chapters: [
    {
      id: 'home',
      eyebrow: '01 · Roots',
      title: 'My Home',
      body: 'Having been born and raised in the vibrant city of Hong Kong, I have witnessed the tremendous changes that have taken place in recent years. Regardless of whether these changes have been positive or negative, this city holds a special place in my heart. Its breathtaking landscapes and remarkable people make it a truly remarkable place to call home.',
    },
    {
      id: 'academics',
      eyebrow: '02 · Education',
      title: 'Academic Background',
      body: "My educational journey revolves around pursuing a Bachelor's degree in Risk Management Science at The Chinese University of Hong Kong (CUHK). Although this field of study may not be widely known, it encompasses a rich blend of mathematics, statistics, computer science, and finance — spanning from foundational theory to spring 2025 graduation.",
      link: {
        label: 'CUHK Risk Management Science',
        href: 'http://www2.sta.cuhk.edu.hk/rmsc/',
      },
    },
    {
      id: 'future',
      eyebrow: '03 · Looking Ahead',
      title: 'The Future',
      body: 'As for the future, I have numerous plans, but I firmly believe that the Lord will guide my path. Whether it involves relocating to other cities or remaining in Hong Kong for an extended period, I am eager to embrace the adventures that lie ahead.',
    },
  ],
  scripture: {
    verse: 'We love him, because he first loved us.',
    reference: '1 John 4:19',
  },
  contact: {
    heading: "Let's stay in touch.",
    subheading:
      'Whether you want to talk about risk management, technology, life in Hong Kong, or simply say hello — my inbox is always open.',
    email: 'hoyintsui268@gmail.com',
    socials: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'thomas-tsui-554455252',
        description: 'Connect with me for professional networking and career updates.',
        href: 'https://www.linkedin.com/in/thomas-tsui-554455252/',
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: '@tsuithomas',
        description: 'Explore my code, personal projects, and open-source experiments.',
        href: 'https://github.com/tsuithomas',
      },
      // Uncomment and add your real Instagram URL when ready:
      // {
      //   id: 'instagram',
      //   label: 'Instagram',
      //   handle: '@your_handle',
      //   description: 'Follow along for everyday snapshots and life updates.',
      //   href: 'https://www.instagram.com/your_handle/',
      // },
    ],
  },
  navigation: [
    { label: 'About', to: '/' },
    { label: 'School', to: '/school' },
    { label: 'Journey', to: '/journey' },
    { label: 'Contact', to: '/contact' },
  ],
};
