import { MarginNote } from "@/components/ui/marker";

const About = () => {
  return (
    <section id="about" className="py-24 bg-surface-primary">
      <div className="swiss-grid fade-in">
        <div className="col-span-12 text-center mb-16">
          <MarginNote accent="teal">the short version</MarginNote>
          <h2 className="text-headline text-text-primary mb-6">About Me</h2>
          <p className="text-body text-text-secondary max-w-4xl mx-auto">
            A career in design, a love of people, and a belief that the best solutions start with empathy (and sometimes pie).
          </p>
        </div>

        <div className="col-span-12 lg:col-span-6 space-y-10">
          <div>
            <h3 className="text-title text-text-primary mb-6 font-light">Background</h3>
            <p className="text-body text-text-secondary leading-relaxed">
              I'm a product design leader with 13+ years of experience leading design teams. I turn complex problems into meaningful outcomes by guiding teams, shaping culture, and building thoughtful, scalable design solutions across eCommerce, health tech, and omnichannel platforms.
            </p>
          </div>
          <div>
            <h3 className="text-title text-text-primary mb-6 font-light">My Super Power</h3>
            <p className="text-body text-text-secondary leading-relaxed">
              I do my best work when things get complex and the stakes are high. When pressure rises, I stay steady. I quickly assess what matters most, create clarity, and move with urgency without adding noise or unnecessary stress. I've been told I have a way of lowering the temperature in heated discussions and helping teams shift from tension to traction. Diplomatic but honest, calm but decisive, I create the conditions for thoughtful decisions and meaningful forward progress.
            </p>
          </div>
          <div>
            <h3 className="text-title text-text-primary mb-6 font-light">Outside of Work</h3>
            <p className="text-body text-text-secondary leading-relaxed">
              I'm a dad of two, a fan of quiet weekends on our 20-acre rural property, and married to a pastry chef who runs a local cooking school. Food, friends, and meaningful conversations are my happy place.
              <br /><br />
              Also, I have a framed picture of Yoda in a three-piece suit hanging in my office. Interpret that however you'd like.
            </p>
          </div>
        </div>

        {/* Photos are hidden on phones to keep the section short. */}
        <div className="hidden md:block col-span-12 lg:col-span-6">
          <div className="about-photo-frame">
            <div className="about-photo-collage">
            <img
              src="/img/cabin-dusk.webp"
              alt="Cabins with warmly lit windows beside a meadow and evergreen trees at dusk."
              width={1800}
              height={1350}
              loading="lazy"
              decoding="async"
              className="about-personal-photo"
            />
            <img
              src="/img/chad-portrait.webp"
              alt="Chad Mortensen outdoors in a gray ball cap and patterned blue shirt."
              width={461}
              height={542}
              loading="lazy"
              decoding="async"
              className="about-personal-photo about-portrait-photo"
            />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
