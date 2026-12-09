import Image from "next/image";
import Link from "next/link";

const profiles = [
  { category: "estudo", title: "Para estudo", image: "/images/profiles/estudo.webp" },
  { category: "trabalho", title: "Para trabalho", image: "/images/profiles/trabalho.webp" },
  { category: "gamer", title: "Para jogos", image: "/images/profiles/jogos.webp" },
];

export function UseProfiles() {
  return (
    <section className="use-profiles section-wrap" aria-labelledby="profile-title">
      <h2 id="profile-title">Escolha pelo seu tipo de uso</h2>
      <div className="profile-grid">
        {profiles.map(({ category, title, image }) => (
          <Link className="profile-card" key={category} href={`/?category=${category}#catalogo`}>
            <Image src={image} alt="" fill sizes="(max-width: 560px) calc(100vw - 40px), (max-width: 1440px) 30vw, 400px" />
            <strong>{title}</strong>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
