import { Link } from "react-router-dom";
import { MdxCaseStudyPage } from "@/components/case-study/MdxCaseStudyPage";
import Content, { frontmatter } from "../../content/case-studies/ai-native-design-team.mdx";

export default function CaseStudy6() {
  return (
    <MdxCaseStudyPage
      title={frontmatter.title}
      subtitle={frontmatter.subtitle}
      note={
        <>
          This is the long form version.{" "}
          <Link to="/work/ai-native-design-team-abridged" className="text-accent-blue underline underline-offset-4 hover:no-underline">
            Want to read the abridged version?
          </Link>
        </>
      }
      Content={Content}
    />
  );
}
