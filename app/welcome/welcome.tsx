import React, { useEffect, useMemo, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  type HTMLMotionProps,
} from "framer-motion";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Separator } from "~/components/ui/separator";
import { Input } from "~/components/ui/input";
import { Textarea } from "~/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import {
  Sun,
  Moon,
  Rocket,
  ShieldCheck,
  LineChart,
  Cloud,
  Users,
  Layers,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ExternalLink,
  Star,
  Quote,
} from "lucide-react";

const THEME_KEY = "companyProfile.theme" as const;

type Theme = "light" | "dark";

function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "light";
    const saved = sessionStorage.getItem(THEME_KEY) as Theme | null;
    if (saved) return saved;
    const prefersDark = window.matchMedia?.(
      "(prefers-color-scheme: dark)"
    ).matches;
    return prefersDark ? "dark" : "light";
  });

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.classList.remove(theme === "dark" ? "light" : "dark");
    root.classList.add(theme);
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    sessionStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  return [theme, toggle];
}

// Animation variants
const fadeUp:Omit<HTMLMotionProps<"div">, "ref"> = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
};

const slideInFromLeft: Omit<HTMLMotionProps<"p">, "ref"> = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

const slideInFromRight: Omit<HTMLMotionProps<"p">, "ref"> = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

const slideInFromRightForm: Omit<HTMLMotionProps<"form">, "ref"> = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};
const cardHover = {
  whileHover: {
    y: -5,
    transition: { duration: 0.2 },
  },
};

export default function Welcome() {
  const [theme, toggleTheme] = useTheme();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav theme={theme} onToggleTheme={toggleTheme} />

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <BackgroundGlow />
        <div className="container mx-auto px-4 pt-28 pb-16 sm:pt-36 sm:pb-24">
          <motion.div style={{ y, opacity }} className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Badge className="mb-4">We build products that scale</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl/tight font-bold sm:text-5xl/tight md:text-6xl/tight"
            >
              Crafting delightful software for ambitious teams
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-5 max-w-2xl text-muted-foreground"
            >
              We are an end‑to‑end product studio helping startups and
              enterprises design, ship, and scale modern web & mobile apps. From
              strategy to cloud, we turn ideas into business outcomes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button asChild size="lg">
                  <a href="#contact" className="inline-flex items-center gap-2">
                    Start a project <ArrowRight className="size-4" />
                  </a>
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button asChild size="lg" variant="outline">
                  <a href="#work" className="inline-flex items-center gap-2">
                    See our work <ExternalLink className="size-4" />
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {[
                { k: "Projects", v: "120+" },
                { k: "NPS", v: "73" },
                { k: "Avg. ROI", v: "3.4x" },
                { k: "Uptime", v: "99.99%" },
              ].map((s, index) => (
                <motion.div
                  key={s.k}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                >
                  <StatChip label={s.k} value={s.v} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Clients */}
      <AnimatedSection id="clients" className="border-t">
        <div className="container mx-auto px-4 py-10 sm:py-14">
          <motion.p
            {...slideInFromLeft}
            className="mb-6 text-sm text-muted-foreground"
          >
            Trusted by teams at
          </motion.p>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 items-center gap-6 sm:grid-cols-4 md:grid-cols-6"
          >
            {["Aperture", "Chronos", "Helix", "Nimbus", "Voyage", "Zenith"].map(
              (brand, index) => (
                <motion.div
                  key={brand}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center justify-center rounded-xl border bg-card px-4 py-3 text-sm font-medium text-muted-foreground cursor-pointer"
                >
                  {brand}
                </motion.div>
              )
            )}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* About */}
      <AnimatedSection id="about" className="border-t">
        <div className="container mx-auto grid gap-10 px-4 py-16 sm:grid-cols-2 sm:gap-16">
          <motion.div {...slideInFromLeft}>
            <Badge className="mb-3">About us</Badge>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Strategy. Craft. Velocity.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Founded by engineers and designers, we combine product thinking
              with deep technical expertise. Our cross‑functional squads embed
              with your team to discover opportunities, de‑risk delivery, and
              accelerate time to value.
            </p>
            <motion.ul
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="mt-6 space-y-3 text-muted-foreground"
            >
              {[
                {
                  icon: ShieldCheck,
                  text: "Security-first architecture & reviews",
                },
                {
                  icon: Rocket,
                  text: "Rapid prototyping & iterative delivery",
                },
                {
                  icon: LineChart,
                  text: "Data‑driven optimization & A/B testing",
                },
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <item.icon className="mt-0.5 size-5" />
                  {item.text}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div {...slideInFromRight} className="grid content-center">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <motion.div
                    initial={{ scale: 1.2, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="aspect-[16/10] w-full bg-gradient-to-br from-primary/10 via-transparent to-muted"
                  />
                </CardContent>
                <Separator />
                <CardHeader>
                  <CardTitle className="text-base text-muted-foreground">
                    ISO 27001 ready • SOC2 practices • GDPR compliant
                  </CardTitle>
                </CardHeader>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Services */}
      <AnimatedSection id="services" className="border-t">
        <div className="container mx-auto px-4 py-16">
          <motion.div
            {...fadeUp}
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <Badge className="mb-3">Services</Badge>
            <h2 className="text-3xl font-semibold sm:text-4xl">What we do</h2>
            <p className="mt-3 text-muted-foreground">
              From zero‑to‑one to scale, we cover the full product lifecycle.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <ServiceCard
              icon={<Layers className="size-5" />}
              title="Product & Design"
              desc="Discovery, UX/UI, design systems, and prototyping to validate fast."
              tags={["Workshops", "Wireframes", "Design QA"]}
            />
            <ServiceCard
              icon={<Cloud className="size-5" />}
              title="Cloud & Platform"
              desc="Cloud‑native apps, DevOps, SRE, and observability with 24/7 uptime."
              tags={["Kubernetes", "CI/CD", "Tracing"]}
            />
            <ServiceCard
              icon={<ShieldCheck className="size-5" />}
              title="Security & Compliance"
              desc="Threat modeling, audits, and governance baked into delivery."
              tags={["Zero‑trust", "OWASP", "GDPR"]}
            />
            <ServiceCard
              icon={<Rocket className="size-5" />}
              title="Engineering"
              desc="Full‑stack squads shipping React, Node, and mobile with quality."
              tags={["React", "Node.js", "React Native"]}
            />
            <ServiceCard
              icon={<LineChart className="size-5" />}
              title="Data & AI"
              desc="Analytics, pipelines, and AI features tied to measurable KPIs."
              tags={["ETL", "LLM", "A/B Test"]}
            />
            <ServiceCard
              icon={<Users className="size-5" />}
              title="Staff Augmentation"
              desc="Plug our experts into your roadmap to move faster with less risk."
              tags={["Squads", "Fractional", "Mentoring"]}
            />
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Work */}
      <AnimatedSection id="work" className="border-t">
        <div className="container mx-auto px-4 py-16">
          <motion.div
            {...fadeUp}
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <Badge className="mb-3">Case studies</Badge>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Proof in production
            </h2>
            <p className="mt-3 text-muted-foreground">
              Highlights from recent engagements delivering impact at scale.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {caseStudies.map((cs, index) => (
              <motion.div
                key={cs.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card className="group overflow-hidden h-full">
                  <CardContent className="p-0">
                    <motion.div
                      className="aspect-[16/10] w-full bg-muted transition-colors group-hover:bg-muted/70"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    />
                  </CardContent>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between gap-3 text-xl">
                      <span>{cs.title}</span>
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                      >
                        <Badge variant="secondary">{cs.metric}</Badge>
                      </motion.div>
                    </CardTitle>
                    <p className="text-muted-foreground">{cs.desc}</p>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Testimonials */}
      <AnimatedSection id="testimonials" className="border-t">
        <div className="container mx-auto px-4 py-16">
          <motion.div
            {...fadeUp}
            className="mx-auto mb-10 max-w-xl text-center"
          >
            <Badge className="mb-3">Testimonials</Badge>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              What clients say
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="h-full">
                  <CardHeader className="space-y-2">
                    <motion.div
                      initial={{ rotate: -10, opacity: 0 }}
                      whileInView={{ rotate: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <Quote className="size-5 text-muted-foreground" />
                    </motion.div>
                    <CardTitle className="text-base font-normal text-muted-foreground">
                      "{t.quote}"
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center gap-3">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                    >
                      <Avatar>
                        <AvatarImage src={t.avatar} alt={t.name} />
                        <AvatarFallback>
                          {t.name.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </motion.div>
                    <div>
                      <p className="font-medium">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.title}</p>
                    </div>
                    <motion.div
                      className="ml-auto flex items-center gap-1 text-yellow-500 dark:text-yellow-400"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                    >
                      {Array.from({ length: 5 }).map((_, s) => (
                        <motion.div
                          key={s}
                          initial={{ scale: 0, rotate: -180 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.4,
                            delay: 0.5 + s * 0.1,
                            type: "spring",
                            stiffness: 200,
                          }}
                        >
                          <Star className="size-4 fill-current" />
                        </motion.div>
                      ))}
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Team */}
      <AnimatedSection id="team" className="border-t">
        <div className="container mx-auto px-4 py-16">
          <motion.div
            {...fadeUp}
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <Badge className="mb-3">Team</Badge>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Leaders & experts
            </h2>
            <p className="mt-3 text-muted-foreground">
              A senior crew of builders with a track‑record of shipping.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {team.map((m, index) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="h-full">
                  <CardContent className="flex items-center gap-4 p-6">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: 0.2,
                        type: "spring",
                        stiffness: 200,
                      }}
                    >
                      <Avatar className="size-14">
                        <AvatarImage src={m.avatar} alt={m.name} />
                        <AvatarFallback>{m.initials}</AvatarFallback>
                      </Avatar>
                    </motion.div>
                    <div>
                      <p className="font-medium">{m.name}</p>
                      <p className="text-sm text-muted-foreground">{m.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Contact */}
      <AnimatedSection id="contact" className="border-t">
        <div className="container mx-auto grid gap-8 px-4 py-16 sm:grid-cols-2 sm:gap-12">
          <motion.div {...slideInFromLeft}>
            <Badge className="mb-3">Contact</Badge>
            <h2 className="text-3xl font-semibold sm:text-4xl">Let's talk</h2>
            <p className="mt-3 text-muted-foreground">
              Tell us about your product vision. We'll reply within 1 business
              day.
            </p>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="mt-6 space-y-3 text-muted-foreground"
            >
              {[
                { icon: Mail, text: "contact@sanstudio.com" },
                { icon: Phone, text: "+62 838-951-04256" },
                { icon: MapPin, text: "Malang, Indonesia" },
              ].map((item, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <item.icon className="size-4" /> {item.text}
                </motion.p>
              ))}
            </motion.div>
          </motion.div>

          <motion.form
            {...slideInFromRightForm}
            onSubmit={(e) => e.preventDefault()}
            className="grid gap-4"
          >
            {[
              { type: "text", placeholder: "Your name", required: true },
              { type: "email", placeholder: "Email", required: true },
              { type: "text", placeholder: "Company", required: false },
            ].map((field, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Input
                  type={field.type}
                  placeholder={field.placeholder}
                  required={field.required}
                />
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <Textarea
                placeholder="What are you building?"
                className="min-h-[120px]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="flex items-center justify-between gap-3"
            >
              <p className="text-xs text-muted-foreground">
                By submitting, you agree to our privacy policy.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button type="submit">Send</Button>
              </motion.div>
            </motion.div>
          </motion.form>
        </div>
      </AnimatedSection>

      {/* Footer */}
      <footer className="border-t">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-between gap-3 sm:flex-row"
          >
            <p className="text-sm text-muted-foreground">
              © {year} San Studio. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              {["Privacy", "Terms", "Security"].map((item, index) => (
                <React.Fragment key={item}>
                  <motion.a
                    className="hover:text-foreground"
                    href="#"
                    whileHover={{ scale: 1.05 }}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    {item}
                  </motion.a>
                  {index < 2 && (
                    <Separator orientation="vertical" className="mx-1 h-4" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}

function SiteNav({
  theme,
  onToggleTheme,
}: {
  theme: Theme;
  onToggleTheme: () => void;
}) {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur"
    >
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <motion.a
          href="#home"
          className="flex items-center gap-2 font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.span
            className="inline-flex size-6 items-center justify-center rounded bg-primary text-primary-foreground"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            S
          </motion.span>
          <span>Studio</span>
        </motion.a>

        <nav className="hidden items-center gap-6 text-sm sm:flex">
          {["About", "Services", "Work", "Testimonials", "Team", "Contact"].map(
            (item, index) => (
              <motion.a
                key={item}
                className="text-muted-foreground hover:text-foreground"
                href={`#${item.toLowerCase()}`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
                whileHover={{ scale: 1.1, color: "var(--foreground)" }}
              >
                {item}
              </motion.a>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
          >
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle theme"
              onClick={onToggleTheme}
            >
              {theme === "dark" ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button asChild>
              <a href="#contact">Get in touch</a>
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}

// Animated Section Wrapper Component
function AnimatedSection({
  children,
  className = "",
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  );
}

function BackgroundGlow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <motion.div
        className="absolute left-1/2 top-[-10%] h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl dark:bg-primary/25"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute left-[10%] top-[40%] h-72 w-72 rounded-full bg-muted/60 blur-3xl dark:bg-muted/40"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute right-[10%] top-[20%] h-64 w-64 rounded-full bg-secondary/30 blur-3xl dark:bg-secondary/40"
        animate={{
          x: [0, -25, 0],
          y: [0, 15, 0],
          scale: [1, 0.8, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

function StatChip({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      className="rounded-2xl border bg-card p-4"
      whileHover={{
        scale: 1.05,
        y: -5,
        boxShadow:
          "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
      }}
      transition={{ duration: 0.2 }}
    >
      <motion.p
        className="text-2xl font-semibold"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          delay: 0.2,
          type: "spring",
          stiffness: 200,
        }}
      >
        {value}
      </motion.p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </motion.div>
  );
}

function ServiceCard({
  icon,
  title,
  desc,
  tags,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  tags: string[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{
        y: -8,
        scale: 1.02,
        transition: { duration: 0.2 },
      }}
    >
      <Card className="h-full">
        <CardHeader className="flex-row items-center gap-3">
          <motion.div
            className="rounded-lg border bg-card p-2 text-muted-foreground"
            whileHover={{
              scale: 1.1,
              rotate: 360,
              backgroundColor: "var(--primary)",
              color: "var(--primary-foreground)",
            }}
            transition={{ duration: 0.3 }}
          >
            {icon}
          </motion.div>
          <CardTitle className="text-xl">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{desc}</p>
          <motion.div
            className="mt-4 flex flex-wrap gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {tags.map((t, index) => (
              <motion.div
                key={t}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.3,
                  delay: 0.3 + index * 0.1,
                  type: "spring",
                  stiffness: 200,
                }}
                whileHover={{ scale: 1.1 }}
              >
                <Badge variant="secondary">{t}</Badge>
              </motion.div>
            ))}
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

const caseStudies = [
  {
    title: "Fintech growth platform",
    desc: "Scaled user onboarding and reduced churn with experiment‑driven UX.",
    metric: "+42% MAU",
  },
  {
    title: "Healthcare data mesh",
    desc: "HIPAA‑ready pipelines and self‑serve analytics for clinicians.",
    metric: "-60% ETL",
  },
  {
    title: "E‑commerce modernization",
    desc: "Headless storefront with <200ms TTFB across regions.",
    metric: "+18% CVR",
  },
];

const testimonials = [
  {
    name: "Dewi Hartati",
    title: "VP Product, Helix",
    quote:
      "The squad integrated seamlessly and shipped outcomes, not just tickets.",
    avatar: "",
  },
  {
    name: "Arif Wibowo",
    title: "CTO, Nimbus",
    quote:
      "World‑class engineering mindset. Our uptime and velocity both improved.",
    avatar: "",
  },
  {
    name: "Maya Putri",
    title: "Founder, Voyage",
    quote:
      "Design work was impeccable and grounded in data. Highly recommended.",
    avatar: "",
  },
];

const team = [
  { name: "Raka Pratama", role: "Founder & CEO", initials: "RP", avatar: "" },
  {
    name: "Rehan Maulana",
    role: "Software Engineer",
    initials: "RM",
    avatar: "",
  },
  { name: "Erlin Faberu", role: "Project Manager", initials: "EF", avatar: "" },
  { name: "Sinta Lestari", role: "Head of Design", initials: "SL", avatar: "" },
];
