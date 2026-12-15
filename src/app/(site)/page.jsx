// كل سكشن بياخد الداتا بتاعته من ملف واحد في src/data
// الداتا بتيجي من Firestore (لوحة التحكم /admin) وبترجع لملفات src/data لو مفيش.
import { getContent } from "@/lib/content-store";

// الصفحة بتتحدّث لوحدها كل 5 دقايق، وفوراً لما تحفظ من لوحة التحكم
export const revalidate = 300;

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Work from "@/components/sections/Work";
import Process from "@/components/sections/Process";
import Practice from "@/components/sections/Practice";
import MoodBoards from "@/components/sections/MoodBoards";
import Collage from "@/components/sections/Collage";
import AiExperiments from "@/components/sections/AiExperiments";
import About from "@/components/sections/About";
import Walls from "@/components/sections/Walls";
import Shows from "@/components/sections/Shows";
import Contact from "@/components/sections/Contact";

function buildJsonLd({ site, hero }) {
  const url = site.url;
  const personId = `${url}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        alternateName: site.alternateNames,
        url,
        image: `${url}${hero.portrait.src}`,
        email: `mailto:${site.email}`,
        jobTitle: site.person.jobTitle,
        description: site.seo.description,
        knowsAbout: site.person.knowsAbout,
        address: { "@type": "PostalAddress", addressLocality: site.person.city, addressCountry: site.person.country },
        homeLocation: { "@type": "Place", name: `${site.person.city}, Egypt` },
        alumniOf: { "@type": "CollegeOrUniversity", name: site.person.alumniOf },
        sameAs: Object.values(site.socials),
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: `${site.name} Portfolio`,
        alternateName: [site.arabicName, site.shortName],
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}/#profile`,
        url,
        name: site.seo.title,
        description: site.seo.description,
        inLanguage: "en",
        isPartOf: { "@id": `${url}/#website` },
        mainEntity: { "@id": personId },
      },
    ],
  };
}

export default async function Page() {
  const { site, hero, marquee, work, process, practice, moodboards, collage, ai, about, walls, shows, contact } = await getContent();
  return (
    <>
      <JsonLd data={buildJsonLd({ site, hero })} />
      <Navbar nav={site.nav} />
      <main className="overflow-x-clip">
        <Hero data={hero} />
        <Marquee data={marquee} />
        <Work data={work} />
        <Process data={process} />
        <Practice data={practice} />
        <MoodBoards data={moodboards} />
        <Collage data={collage} />
        <AiExperiments data={ai} />
        <About data={about} />
        <Walls data={walls} />
        <Shows data={shows} />
        <Contact data={contact} />
      </main>
      <Footer text={site.footer.text} />
    </>
  );
}
