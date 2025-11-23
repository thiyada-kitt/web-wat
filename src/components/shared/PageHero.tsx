interface PageHeroProps {
  title: string;
  subtitle?: string;
  imageSrc?: string;
}

export const PageHero = ({
  title,
  subtitle,
  imageSrc = "/image-1-5.png",
}: PageHeroProps) => {
  return (
    <div className="relative w-full h-[415px] bg-[#0000004c]">
      <img
        className="absolute inset-0 w-full h-full object-cover"
        alt={`${title} banner`}
        src={imageSrc}
      />
      <div className="absolute inset-0 bg-[#0000004c]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
        <h1 className="font-bold text-white text-5xl font-['Inter'] text-center">
          {title}
        </h1>
        {subtitle && (
          <p className="font-bold text-white text-xl font-['Inter'] text-center">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
