export type ProductCategory = "trabalho" | "estudo" | "desempenho";

export type Product = {
  brand: string;
  name: string;
  description: string;
  price: string;
  category: ProductCategory[];
  tag: string;
  specs: string[];
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  {
    brand: "Lenovo",
    name: "IdeaPad 1i",
    description: "Leve e prático para acompanhar seus estudos e tarefas do dia a dia.",
    price: "R$ 2.499",
    category: ["estudo", "trabalho"],
    tag: "Para o dia a dia",
    specs: ["Intel Core i3", "8 GB RAM", "SSD 256 GB"],
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Notebook Lenovo aberto",
  },
  {
    brand: "Acer",
    name: "Aspire 5",
    description: "Um parceiro versátil para produtividade, aulas e entretenimento.",
    price: "R$ 3.199",
    category: ["estudo", "trabalho"],
    tag: "Mais procurado",
    specs: ["Intel Core i5", "8 GB RAM", "SSD 512 GB"],
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Notebook Acer sobre uma mesa",
  },
  {
    brand: "Dell",
    name: "Inspiron 15",
    description: "Tela ampla e desempenho equilibrado para uma rotina produtiva.",
    price: "R$ 3.799",
    category: ["trabalho", "estudo"],
    tag: "Boa escolha",
    specs: ["Intel Core i5", "16 GB RAM", "SSD 512 GB"],
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Notebook Dell em uma mesa de trabalho",
  },
  {
    brand: "ASUS",
    name: "VivoBook 15",
    description: "Design moderno e recursos na medida para trabalhar de qualquer lugar.",
    price: "R$ 3.499",
    category: ["trabalho", "estudo"],
    tag: "Leve e versátil",
    specs: ["Intel Core i5", "8 GB RAM", "SSD 512 GB"],
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Notebook ASUS aberto",
  },
  {
    brand: "Lenovo",
    name: "LOQ 15",
    description: "Mais potência para criação, multitarefa e seus jogos favoritos.",
    price: "R$ 5.799",
    category: ["desempenho"],
    tag: "Alto desempenho",
    specs: ["Intel Core i5", "16 GB RAM", "RTX 3050"],
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Notebook de alto desempenho",
  },
  {
    brand: "Acer",
    name: "Nitro V",
    description: "Performance dedicada para encarar projetos exigentes e games.",
    price: "R$ 6.299",
    category: ["desempenho"],
    tag: "Potência extra",
    specs: ["Intel Core i7", "16 GB RAM", "RTX 4050"],
    image: "https://images.unsplash.com/photo-1593642634367-d91a135587b5?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Notebook para jogos e tarefas exigentes",
  },
];
