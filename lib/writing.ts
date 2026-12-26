export interface Post {
  /** Opening line of the post, quoted as published. */
  title: string
  date: string
  displayDate: string
  href: string
}

/** Recent LinkedIn posts, newest first. */
export const posts: Post[] = [
  {
    title:
      'A patch reboot took out the CFO’s laptop 10 minutes into the board meeting.',
    date: '2026-12-25',
    displayDate: 'Dec 25, 2026',
    href: 'https://www.linkedin.com/posts/itamarmizrahi_a-patch-reboot-took-out-the-cfos-laptop-activity-7542209033089228800-14mm',
  },
  {
    title:
      'Being a CISO right now is brutal. The hardest part is deciding what to ignore.',
    date: '2026-12-21',
    displayDate: 'Dec 21, 2026',
    href: 'https://www.linkedin.com/posts/itamarmizrahi_being-a-ciso-right-now-is-brutal-the-hardest-activity-7540755505661517825-RU4B',
  },
  {
    title: 'Tel Aviv is the Silicon Valley of cybersecurity.',
    date: '2026-12-16',
    displayDate: 'Dec 16, 2026',
    href: 'https://www.linkedin.com/posts/itamarmizrahi_tel-aviv-is-the-silicon-valley-of-cybersecurity-activity-7538943528836497409-uOTR',
  },
]
