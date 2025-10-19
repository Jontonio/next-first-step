import { Metadata } from 'next';
// mr to create automatic metadata

export const metadata: Metadata = {
 title: 'Contact Page',
 description: 'SEO Title',
 keywords: ['SEO', 'Contact', 'Suport message'],
};

export default function ContactPage() {
  return (
    <div>
      <main className="flex justify-center align-middle p-24">
       CONTACT PAGE
      </main>
    </div>
  )
}
