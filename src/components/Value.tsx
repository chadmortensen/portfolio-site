import { Section, SectionHeader, SubsectionTitle } from "@/components/ds";


const Value = () => {
  const valueProps = [
    {
      title: "Build trusted cross-functional partnerships",
      description: "Strong collaboration with product, engineering, analytics, and research is foundational. I invest early and consistently in these relationships to ensure design is part of strategic decision-making, not an afterthought."
    },
    {
      title: "Stay hands-on and close to the work",
      description: "I build alongside my designers. I facilitate and participate in exploration to help move past blockers. That keeps me close to the work that matters, while also clarifying what the horizon is and where the team and company are headed."
    },
    {
      title: "Connect design to company strategy",
      description: "I help design teams zoom out. By aligning day-to-day efforts with broader business goals, I ensure we're focusing on what matters most, advocating for the right resourcing and investing in high-leverage work."
    },
    {
      title: "Grow people and careers",
      description: "Coaching is core to my leadership. I guide performance with empathy and clarity, give honest and useful feedback, and create opportunities for career progression. I strive to make growth conversations feel supportive, not evaluative."
    },
    {
      title: "Design for team health and effectiveness",
      description: "I keep a pulse on team morale and operational clarity, listening for signals and adjusting processes, rituals, or roles to support long-term health, cohesion, and effectiveness."
    },
    {
      title: "Contribute to org-wide design culture",
      description: "Beyond my direct team, I contribute to the broader design organization, leading or sponsoring initiatives around hiring, recognition, design thinking, and internal education that make the culture stronger and more inclusive."
    }
  ];

  return (
    <Section id="value">
      <SectionHeader
        className="mb-20"
        title="Value I Bring"
        description="As a product design leader, I wear many hats and I focus on the work that drives clarity, alignment, and impact across the organization."
        width="3xl"
      />

      <div className="col-span-12 grid lg:grid-cols-2 gap-12">
        {valueProps.map((value, index) => (
          <div key={index} className="group">
            <SubsectionTitle className="mb-4">
              {value.title}
            </SubsectionTitle>
            <p className="text-body text-text-secondary leading-relaxed">
              {value.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Value;
