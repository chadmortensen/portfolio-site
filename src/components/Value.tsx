import { MarginNote } from "@/components/ui/marker";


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
    <section id="value" className="py-24 bg-surface-primary">
      <div className="swiss-grid fade-in">
        <div className="col-span-12 text-center mb-20">
          <MarginNote accent="orange">where I help most</MarginNote>
          <h2 className="text-headline text-text-primary mb-6">Value I Bring</h2>
          <p className="text-body text-text-secondary max-w-3xl mx-auto">
            As a product design leader, I wear many hats and I focus on the work that drives clarity, alignment, and impact across the organization.
          </p>
        </div>

        <div className="col-span-12 grid lg:grid-cols-2 gap-12">
          {valueProps.map((value, index) => (
            <div key={index} className="group">
              <h3 className="text-title text-text-primary font-light mb-4">
                {value.title}
              </h3>
              <p className="text-body text-text-secondary leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Value;
