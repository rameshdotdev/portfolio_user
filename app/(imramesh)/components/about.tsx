"use client";
import CalendarButton from "@/components/calendar-button";
import EmailButton from "@/components/email-button";
import BlurFade from "@/components/magicui/blur-fade";
import { useAppSelector } from "@/hooks/hooks";
import { BLUR_FADE_DELAY } from "@/lib/utils";
import { getContactData } from "@/store/features/contactSlice";
import { getActiveCharacter } from "@/store/features/heroSlice";
import ReactMarkdown from "react-markdown";

function About() {
  const user = useAppSelector(getActiveCharacter);
  const contact = useAppSelector(getContactData);
  return (
    <section aria-labelledby="about-heading" className="space-y-4">
      <h2 id="about-heading" className="sr-only">
        About Ramesh Kumar
      </h2>

      <div className="flex flex-col gap-2 text-[16px] leading-relaxed text-muted-foreground">
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <div className="text-xs md:text-[16px] leading-relaxed text-muted-foreground [&>p]:mb-2 [&>p:last-child]:mb-0">
            <ReactMarkdown>{user.description}</ReactMarkdown>
          </div>
        </BlurFade>
      </div>
      <div>
        <div className="flex flex-col min-[390px]:flex-row pt-4.5 gap-2 select-none max-sm:[&_a]:min-h-11">
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <CalendarButton />
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <EmailButton href={`mailto:${contact.email}`}>
              Send an email
            </EmailButton>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

export default About;
