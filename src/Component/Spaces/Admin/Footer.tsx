import Link from "next/link";

function Footer() {
  return (
    <footer className="footer sm:footer-horizontal footer-center bg-info-content text-base-content p-4">
      <aside>
        <p>
          Copyright © {new Date().getFullYear()} - Développé par{" "}
          <Link href="https://edensonglaude.vercel.app/" target="_blank">
            Edenson Glaude
          </Link>
        </p>
      </aside>
    </footer>
  );
}

export default Footer;
