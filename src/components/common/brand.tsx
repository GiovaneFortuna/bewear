import Image from "next/image";

const BrandsList = () => {
  const brands = [
    { name: "Nike", img: "/simple-icons_nike.png" },
    { name: "Adidas", img: "/simple-icons_adidas.png" },
    { name: "Puma", img: "/simple-icons_puma.png" },
    { name: "New Balance", img: "/simple-icons_newbalance.png" },
    { name: "Zara", img: "/Zara_logo 1.png" },
    { name: "Polo", img: "/Polo Ralph Lauren Black 1.png" },
  ];

  return (
    <div className="flex flex-col items-center space-y-10">
      <h3 className="font-semibold">Marcas Parceiras</h3>
      <div className="flex w-full max-w-md items-center justify-center gap-10 overflow-x-auto [&::-webkit-scrollbar]:hidden">
        {brands.map((brand) => (
          <div
            key={brand.name}
            className="flex flex-shrink-0 flex-col items-center gap-2"
          >
            <div className="flex size-16 items-center justify-center rounded-xl border">
              <Image
                src={brand.img}
                alt={`${brand.name} logo`}
                width={50}
                height={50}
              />
            </div>
            <span className="text-sm font-semibold">{brand.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrandsList;
