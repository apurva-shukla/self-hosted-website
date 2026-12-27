import PostLayout from '../_components/post-layout';
import MdxLayout from '../_components/mdx-layout';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for ashukla.co and the claude-mcp personal OAuth application.',
};

export default function PrivacyPage() {
  return (
    <PostLayout breadcrumb={{ text: 'privacy', href: '/privacy' }}>
      <MdxLayout>
        <h1>Privacy Policy</h1>
        <p>
          <code>claude-mcp</code> is a private, personal Google OAuth application
          operated solely by Apurva Shukla for his own personal use. It is not
          offered to the public and does not collect, sell, or share third-party
          user data.
        </p>
        <p>
          This website (ashukla.co) does not collect, sell, or share personal
          information.
        </p>
        <p>Last updated: December 26, 2026</p>
      </MdxLayout>
    </PostLayout>
  );
}
