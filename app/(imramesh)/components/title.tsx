"use client";


import HorizontalDashedBorder from "@/components/horizontal-dashed-border";
import PortfolioTools from "./portfolio-tools";
import VerticalDashedBorderLayout from "@/components/vertical-dashed-border-layout";
import BackBtn from "./back-btn";

function Title({
  title,
  isSubPage = false,
}: {
  title: string;
  isSubPage?: boolean;
}) {
  const HeadingTag = isSubPage ? "h1" : "h2";

  return (
    <>
      {!isSubPage && <HorizontalDashedBorder />}

      <VerticalDashedBorderLayout className={"py-2 sm:py-3"}>
        <div className="flex flex-wrap items-center justify-between">
          <div className="flex items-center gap-2">
            {isSubPage ? <BackBtn /> : null}

            <HeadingTag id={title === "Education" ? "education" : undefined} className="text-[16px] sm:text-[20px] font-bold leading-tight text-foreground">
              {title}
            </HeadingTag>
          </div>

          {isSubPage ? (
            <PortfolioTools inline />
          ) : null}
        </div>
      </VerticalDashedBorderLayout>

      <HorizontalDashedBorder />
    </>
  );
}

export default Title;
