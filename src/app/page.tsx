import {
  Badge,
  Button,
  Card,
  Container,
  Divider,
  Footer,
  HeroLayout,
  Navigation,
  Section,
  SectionHeading,
} from "@/components/ui";
import { BriefcaseBusiness, FileText, Mail, MessageCircle, Phone } from "lucide-react";

const navLinks = [
  { label: "Journey", href: "#journey" },
  { label: "Pulse360 AI", href: "#featured-work" },
  { label: "Connect", href: "#connect" },
];

const careItems = [
  {
    title: "Customer Relationships",
    description:
      "Strong relationships begin with listening closely and following through consistently over time.",
  },
  {
    title: "Customer Success",
    description:
      "Success is most durable when customers feel seen, supported, and aligned to clear business outcomes.",
  },
  {
    title: "Enterprise Accounts",
    description:
      "Enterprise work demands patience, context, and the ability to navigate complexity with clarity.",
  },
  {
    title: "Retention & Growth",
    description:
      "Retention improves when value is continuously reinforced, and growth follows when trust is already established.",
  },
  {
    title: "Growth Guided by Data",
    description:
      "The strongest customer relationships are built by combining empathy with measurable insights, helping every decision create lasting value.",
  },
  {
    title: "AI Exploration",
    description:
      "I am exploring AI as a practical partner to make Customer Success more proactive, precise, and human.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <Navigation
        brand="Sushree"
        links={navLinks}
        action={<Button href="#connect" variant="secondary">Let&apos;s Connect</Button>}
      />

      <main className="flex-1">
        <Section id="hero">
          <HeroLayout
            className="ui-fade-in"
            left={
              <>
                <Badge>Executive Personal Website</Badge>
                <p className="type-headline text-text-primary">I&apos;m Sushree.</p>
                <h1 className="type-display text-text-primary">
                  Helping customers grow, stay, and succeed.
                </h1>
                <p className="type-caption text-accent">
                  Key Account Manager • Customer Success Enthusiast • AI Explorer
                </p>
                <p className="type-body-lg max-w-3xl text-text-secondary">
                  I believe meaningful customer relationships are built through trust, consistency, and a clear understanding of business outcomes. Over the past 7+ years, I&apos;ve partnered with enterprise customers to drive adoption, strengthen relationships, improve retention, and create long-term value. Today, I&apos;m exploring how AI can make Customer Success even more impactful.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Button href="https://pulse360-ai.vercel.app" variant="primary">
                    Explore Pulse360 AI
                  </Button>
                  <Button href="https://www.linkedin.com" variant="secondary">
                    View LinkedIn
                  </Button>
                  <Button href="#" variant="ghost">
                    Download Resume
                  </Button>
                </div>
              </>
            }
            right={
              <Card variant="editorial" className="p-8">
                <p className="type-caption text-accent">Guiding Principle</p>
                <p className="type-quote text-text-primary">
                  “Growth is meaningful when it is built on trust, continuity, and measurable outcomes.”
                </p>
                <Divider className="my-6" />
                <p className="type-body text-text-secondary">
                  I work best where relationships, strategy, and execution meet.
                </p>
              </Card>
            }
          />
        </Section>

        <Section id="journey" tone="surface">
          <Container className="ui-editorial-stack">
            <SectionHeading
              eyebrow="The Journey"
              title="A story shaped by customers, curiosity, and outcomes"
              description="My path has been defined less by titles and more by moments of learning with enterprise customers, where consistency, trust, and clear business impact matter every day."
            />

            <Card className="p-8 md:p-10">
              <div className="space-y-6">
                <p className="type-body text-text-secondary">
                  Over the years, I have learned that strong customer outcomes rarely come from a single playbook. They come from understanding context, building confidence with stakeholders, and staying steady through change.
                </p>
                <p className="type-body text-text-secondary">
                  Working with enterprise accounts has deepened my appreciation for thoughtful execution. Adoption takes patience, retention takes consistency, and growth follows when teams align around clear value.
                </p>
                <p className="type-body text-text-secondary">
                  That ongoing learning has led me to explore AI with intention. Not as a trend, but as a practical way to make Customer Success more proactive, more precise, and more impactful.
                </p>
              </div>
            </Card>
          </Container>
        </Section>

        <Section id="featured-work">
          <Container className="ui-editorial-stack">
            <SectionHeading
              eyebrow="Featured Work"
              title="Pulse360 AI"
              description="An AI-powered customer intelligence workspace designed to help Customer Success teams see risk earlier, act with confidence, and drive long-term account value."
            />

            <Card variant="elevated" className="p-8 md:p-10">
              <div className="ui-grid-2">
                <div className="space-y-5">
                  <h3 className="type-title text-text-primary">Overview</h3>
                  <p className="type-body text-text-secondary">
                    Pulse360 AI brings customer health, renewals, opportunities, and reporting into one calm interface so teams can move from reactive updates to deliberate action.
                  </p>

                  <h4 className="type-title text-text-primary">Why Pulse360 AI?</h4>
                  <div className="space-y-4">
                    <p className="type-body text-text-secondary">
                      Pulse360 AI was inspired by a simple observation: Customer Success teams often work across multiple tools to understand customer health, renewals, opportunities and engagement.
                    </p>
                    <p className="type-body text-text-secondary">
                      This project explores how those workflows can be brought together into a single AI-assisted workspace, helping teams focus more on customers and less on context switching.
                    </p>
                  </div>

                  <h4 className="type-title text-text-primary">Key Capabilities</h4>
                  <p className="type-body text-text-secondary">
                    AI Copilot guidance, customer health visibility, renewal planning, opportunity tracking, and executive-ready portfolio reporting.
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button href="https://pulse360-ai.vercel.app">Live Demo</Button>
                    <Button href="https://github.com/SushreeSwarnaprava/pulse360-ai" variant="secondary">
                      GitHub
                    </Button>
                  </div>
                </div>

                <Card className="p-6 md:p-8">
                  <div className="space-y-4">
                    <p className="type-caption text-accent">Product Preview</p>
                    <div className="ui-card bg-surface-muted p-6">
                      <p className="type-caption text-text-muted">Pulse360 AI Interface</p>
                      <Divider className="my-4" />
                      <div className="space-y-3">
                        <div className="ui-card p-4">
                          <p className="type-button text-text-primary">Portfolio Health</p>
                        </div>
                        <div className="ui-card p-4">
                          <p className="type-button text-text-primary">Renewal Readiness</p>
                        </div>
                        <div className="ui-card p-4">
                          <p className="type-button text-text-primary">AI Copilot Suggestions</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </Card>
          </Container>
        </Section>

        <Section id="care" tone="muted">
          <Container className="ui-editorial-stack">
            <SectionHeading
              eyebrow="What I Care About"
              title="The principles that guide how I work"
              description="These are the areas I return to consistently while supporting customers and building long-term value."
            />

            <div className="ui-grid-3">
              {careItems.map((item) => (
                <Card key={item.title} className="p-7">
                  <div className="space-y-4">
                    <h3 className="type-title text-text-primary">{item.title}</h3>
                    <p className="type-body text-text-secondary">{item.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        <Section id="experience">
          <Container className="ui-editorial-stack">
            <SectionHeading
              eyebrow="Experience"
              title="A minimal timeline"
              description="A concise view of key chapters that shaped my approach to Customer Success and product thinking."
            />

            <Card className="p-8 md:p-10">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <span className="ui-icon-mark" aria-hidden="true">01</span>
                  <div>
                    <p className="type-title text-text-primary">Amazon</p>
                    <p className="type-body text-text-secondary">Enterprise customer partnership, account stewardship, and outcome-led execution.</p>
                  </div>
                </div>
                <Divider />
                <div className="flex items-start gap-4">
                  <span className="ui-icon-mark" aria-hidden="true">02</span>
                  <div>
                    <p className="type-title text-text-primary">Previous Experience</p>
                    <p className="type-body text-text-secondary">Foundational years in customer-facing roles focused on learning, reliability, and growth.</p>
                  </div>
                </div>
                <Divider />
                <div className="flex items-start gap-4">
                  <span className="ui-icon-mark" aria-hidden="true">03</span>
                  <div>
                    <p className="type-title text-text-primary">Pulse360 AI</p>
                    <p className="type-body text-text-secondary">A practical exploration of how AI can strengthen modern Customer Success workflows.</p>
                  </div>
                </div>
              </div>
            </Card>
          </Container>
        </Section>

        <Section id="certifications" tone="surface">
          <Container className="ui-editorial-stack">
            <SectionHeading
              eyebrow="Certifications"
              title="Learning that continues"
              description="Current and upcoming certifications presented as a horizontal, expandable collection."
            />

            <div className="flex gap-4 overflow-x-auto pb-2">
              <Card className="min-w-[280px] p-6">
                <p className="type-title text-text-primary">Customer Success Foundations</p>
                <p className="type-body text-text-secondary">Completed certification focused on customer lifecycle strategy and retention discipline.</p>
              </Card>
              <Card className="min-w-[280px] p-6">
                <p className="type-title text-text-primary">Enterprise Account Management</p>
                <p className="type-body text-text-secondary">Program focused on strategic account planning, stakeholder mapping, and business alignment.</p>
              </Card>
              <Card className="min-w-[280px] p-6">
                <p className="type-title text-text-primary">In Progress</p>
                <p className="type-body text-text-secondary">Reserved for upcoming certifications in AI for Customer Success and strategic leadership.</p>
              </Card>
            </div>
          </Container>
        </Section>

        <Section id="connect" tone="muted">
          <Container>
            <div className="space-y-5">
              <p className="type-caption text-accent">Let&apos;s Connect</p>
              <h3 className="type-title text-text-primary">Start a Conversation</h3>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  href="https://www.linkedin.com/in/sushreeswarnaprava"
                  variant="ghost"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BriefcaseBusiness size={16} aria-hidden="true" />
                  LinkedIn
                </Button>
                <Button href="mailto:sushrees605@gmail.com" variant="ghost">
                  <Mail size={16} aria-hidden="true" />
                  sushrees605@gmail.com
                </Button>
                <div className="flex items-center gap-2">
                  <Button href="tel:+918884449296" variant="ghost" ariaLabel="Call +91 88844 49296">
                    <Phone size={16} aria-hidden="true" />
                    +91 88844 49296
                  </Button>
                  <Button
                    href="https://wa.me/918884449296"
                    variant="ghost"
                    target="_blank"
                    rel="noopener noreferrer"
                    ariaLabel="Open WhatsApp chat"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span className="sr-only">WhatsApp</span>
                  </Button>
                </div>
                <Button href="#" variant="ghost">
                  <FileText size={16} aria-hidden="true" />
                  Resume
                </Button>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer
        brand="Sushree"
        tagline="Helping customers grow, stay, and succeed."
        links={[{ label: "© 2026", href: "#" }]}
      />
    </div>
  );
}
