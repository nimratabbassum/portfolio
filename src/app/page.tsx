import Link from "next/link";

export default function HomePage() {
  return (
    <section className="text-center py-20">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Portfolio</h1>
      <p className="text-lg mb-6">
        Hi, I'm <b>Nimra Tabbassum</b>.<br />
        I am an <b>AI Developer</b> and <b>Web Automation Expert</b>.
      </p>
      <div className="flex justify-center gap-6">
        <Link href="/about" className="bg-blue-600 text-white px-4 py-2 rounded-lg">About Me</Link>
        <Link href="/projects" className="bg-green-600 text-white px-4 py-2 rounded-lg">Projects</Link>
        <Link href="/contact" className="bg-purple-600 text-white px-4 py-2 rounded-lg">Contact</Link>
      </div>
    </section>
  );
}
