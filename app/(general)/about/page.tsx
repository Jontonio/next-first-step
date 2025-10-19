import { Metadata } from "next";

export const metadata: Metadata = {
 title: 'SEO Title',
 description: 'SEO Description',
 keywords: ['SEO', 'About', 'José Antonio'], 
};

export default function AboutPage() {
  return (
    <div>
      <main className="flex justify-center align-middle p-24">
       ABOUT PAGE
      </main>
    </div>
  )
}
