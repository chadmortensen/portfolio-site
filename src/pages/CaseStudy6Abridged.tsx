import { Link } from "react-router-dom";
import { MdxCaseStudyPage } from "@/components/case-study/MdxCaseStudyPage";
import Content, { frontmatter } from "../../content/case-studies/ai-native-design-team-abridged.mdx";

export default function CaseStudy6Abridged() {
  return (
    <MdxCaseStudyPage
      title={frontmatter.title}
      subtitle={frontmatter.subtitle}
      note={
        <>
          This is the abridged plan.{" "}
          <Link to="/work/ai-native-design-team" className="text-accent-blue underline underline-offset-4 hover:no-underline">
            Want to read the long form version?
          </Link>
        </>
      }
      Content={Content}
    />
  );
}
