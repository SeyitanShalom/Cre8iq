import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  const logoClassName = className ?? "";

  return (
    <>
      <Image
        src="/images/cre8iq-logo-light.png"
        alt="Cre8iq"
        width={308}
        height={95}
        priority={priority}
        className={`${logoClassName} dark:hidden`}
      />
      <Image
        src="/images/cre8iq-logo.png"
        alt=""
        aria-hidden="true"
        width={308}
        height={95}
        priority={priority}
        className={`hidden ${logoClassName} dark:block`}
      />
    </>
  );
}
