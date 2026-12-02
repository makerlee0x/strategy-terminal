// /disciple: mission briefing for Disciple. Static page; the client view only runs the countdown and video feeds.
import View from './View';
export const metadata = {
  title: 'Disciple · Launch sequence',
  description: 'Mission briefing: what Disciple is, how its flywheel feeds $STRATEGY, and the launch footage.',
  alternates: { canonical: '/disciple' },
  openGraph: {
    title: 'Disciple · Launch sequence · STRATEGY COIN',
    description: 'Mission briefing: what Disciple is, how its flywheel feeds $STRATEGY, and the launch footage.',
    url: 'https://www.strategycoin.io/disciple',
    images: [{ url: '/disciple/og.jpg', width: 1200, height: 675, type: 'image/jpeg', alt: 'Disciple' }]
  },
  twitter: { card: 'summary_large_image', site: '@strategystock', images: ['/disciple/og.jpg'] }
};
export default function Page() { return <View />; }
