import Link from "next/link";

export default function Home() {
  return (
    <main className="flex justify-center align-middle">
      <p className="text-4xl">Hola mundo</p>
      <br />
      <Link href={'/about'}>Acerca de nostros</Link>
    </main>
  );
}
