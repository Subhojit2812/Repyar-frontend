"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LeadForm } from "./lead-form";
import {
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const navItems = [
  { href: "#metrics", label: "Metrics" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#calculator", label: "Savings" },
  { href: "#final-cta", label: "Book a Demo" }
];

const headerNavItems = [
  { href: "#features", label: "How it Works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#trust", label: "Results" }
];

const metrics = [
  {
    label: "Faster Dispatch",
    value: 70,
    suffix: "%",
    icon: <ClockPulseIcon />
  },
  {
    label: "Cost Reduction",
    value: 30,
    suffix: "%",
    icon: <BoltArrowIcon />
  },
  {
    label: "Repairs Managed",
    value: 1240,
    suffix: "+",
    icon: <FleetNodeIcon />
  },
  {
    label: "Uptime Maintained",
    value: 95,
    suffix: "%",
    icon: <RadarIcon />
  }
];

const features = [
  {
    title: "Dispatch",
    copy:
      "Fast assignment of the right mechanic based on location and need",
    accent: "teal",
    icon: <ArrowLoopIcon />,
    kicker: "Incident intake"
  },
  {
    title: "Parts",
    copy:
      "Quick sourcing and delivery of required parts",
    accent: "red",
    icon: <GearOrbitIcon />,
    kicker: "Inventory coordination"
  },
  {
    title: "Mechanic Arrival",
    copy:
      "Verified professionals, tracked in real time",
    accent: "teal",
    icon: <MechanicStrideIcon />,
    kicker: "Field response"
  }
];

const planCards = [
  {
    name: "Response Core",
    monthly: "$2,400",
    yearly: "$25,920",
    badge: "For growing fleets",
    description:
      "A live repair desk for operators that need consistent response without adding headcount.",
    bullets: [
      "24/7 intake and dispatch routing",
      "Repair milestone tracking",
      "Driver updates and approvals",
      "Weekly incident insight review"
    ]
  },
  {
    name: "Command Layer",
    monthly: "$6,800",
    yearly: "$73,440",
    badge: "Primary plan",
    description:
      "The full operating layer for fleets that want visibility, analytics, and tighter downtime control.",
    bullets: [
      "Multi-region dispatch orchestration",
      "Parts delivery intelligence",
      "SLA scorecards and route risk alerts",
      "Predictive maintenance recommendations"
    ]
  }
];

const testimonialSlides = [
  {
    quote:
      "Before Repyar, every roadside incident became a coordination problem. Now dispatch, ETA, and repair status stay in one controlled loop.",
    author: "Operations Director",
    company: "Northline Logistics",
    visual: "/mechanic-service-scene.svg"
  },
  {
    quote:
      "The dashboard gives us proof. We can see how long response took, where it stalled, and how to prevent the same breakdown next month.",
    author: "Fleet Reliability Lead",
    company: "CargoSprint",
    visual: "/operations-team-scene.svg"
  },
  {
    quote:
      "Decision-makers respond to one thing: confidence. Repyar makes the repair process feel measured instead of improvised.",
    author: "Head of Transport",
    company: "MotiveGrid",
    visual: "/fleet-hero-scene.svg"
  }
];

const logos = [
  "Northline",
  "CargoSprint",
  "RoadAxis",
  "MetroFleet",
  "AxleWorks",
  "RouteForge"
];

const timelineSteps = [
  { title: "Request", detail: "Driver logs a failure with live location." },
  { title: "Dispatch", detail: "Closest qualified responder is activated." },
  { title: "Repair", detail: "Ops sees diagnostics, parts, and ETA updates." },
  { title: "Complete", detail: "Vehicle closes with service proof and learnings." }
];

const mobileFeatures = [
  "Driver SOS with photo capture",
  "Live mechanic ETA",
  "Repair checklist and approvals",
  "Push alerts when status changes"
];

const preventiveCards = [
  {
    title: "Battery cluster stability",
    status: "Healthy",
    statusColor: "bg-emerald-500/16 text-emerald-300 border-emerald-500/30",
    front: "Western corridor battery cycles are stable across the last 14 days.",
    back: "Continue the current preventive schedule. No escalation required this week."
  },
  {
    title: "Cooling system watch",
    status: "Attention",
    statusColor: "bg-amber-400/16 text-amber-200 border-amber-400/30",
    front: "Cooling system readings are drifting upward on Route 7 assets.",
    back: "Schedule coolant service before the next outbound peak to prevent avoidable failures."
  },
  {
    title: "Brake response risk",
    status: "Critical",
    statusColor: "bg-[#d72638]/16 text-[#ff9aa4] border-[#d72638]/30",
    front: "Brake lag and repeated service notes are clustering in one high-mileage group.",
    back: "Pull 6 vehicles into inspection this week and flag repeat routes for immediate review."
  }
];

const supportCards = [
  {
    name: "Maya Rao",
    role: "Dispatch Lead",
    image: "/operations-team-scene.svg",
    position: "center"
  },
  {
    name: "Arjun Patel",
    role: "Parts Control",
    image: "/mechanic-service-scene.svg",
    position: "center"
  },
  {
    name: "Nisha Iyer",
    role: "Fleet Success",
    image: "/operations-team-scene.svg",
    position: "left"
  },
  {
    name: "Kabir Singh",
    role: "Field Ops",
    image: "/mechanic-service-scene.svg",
    position: "right"
  }
];

const fleetScaleBars = [44, 68, 92, 124, 142, 176, 198];

type FleetLandingPageProps = {
  calendlyUrl?: string;
};

type BillingCycle = "monthly" | "yearly";

export function FleetLandingPage({ calendlyUrl }: FleetLandingPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [billing, setBilling] = useState<BillingCycle>("monthly");
  const [fleetSize, setFleetSize] = useState(120);
  const [monthlyRepairs, setMonthlyRepairs] = useState(16);
  const [averageCost, setAverageCost] = useState(1400);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeTimelineStep, setActiveTimelineStep] = useState(0);
  const [dashboardOffset, setDashboardOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const testimonialTimer = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonialSlides.length);
    }, 4400);

    const timelineTimer = window.setInterval(() => {
      setActiveTimelineStep((current) => (current + 1) % timelineSteps.length);
    }, 1900);

    return () => {
      window.clearInterval(testimonialTimer);
      window.clearInterval(timelineTimer);
    };
  }, []);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element, index) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 42 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            delay: index * 0.03,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%"
            }
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-grow-x]").forEach((element) => {
        gsap.to(element, {
          scaleX: 1,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 90%"
          }
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-grow-y]").forEach((element) => {
        gsap.to(element, {
          scaleY: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 92%"
          }
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-scale-copy]").forEach((element) => {
        gsap.fromTo(
          element,
          { scale: 0.96, autoAlpha: 0 },
          {
            scale: 1,
            autoAlpha: 1,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 84%"
            }
          }
        );
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  const calculator = useMemo(() => {
    const directSpend = monthlyRepairs * averageCost;
    const avoidedRepeatRepairs = directSpend * 0.17;
    const recoveredHours = monthlyRepairs * 2.4 + fleetSize * 0.35;
    const downtimeRecovery = recoveredHours * 92;
    const monthlySavings = Math.round(avoidedRepeatRepairs + downtimeRecovery);
    const annualSavings = monthlySavings * 12;
    const responseReduction = Math.min(
      46,
      Math.round(18 + fleetSize / 14 + monthlyRepairs / 3)
    );

    return {
      directSpend,
      monthlySavings,
      annualSavings,
      recoveredHours: Math.round(recoveredHours),
      responseReduction,
      repyarSpend: Math.round(directSpend - monthlySavings * 0.38)
    };
  }, [averageCost, fleetSize, monthlyRepairs]);

  const activeQuote = testimonialSlides[activeTestimonial];
  const storyProgress = ((activeTimelineStep + 1) / timelineSteps.length) * 100;

  const dashboardLayers: CSSProperties[] = [
    {
      transform: `translate3d(${dashboardOffset.x * 10}px, ${dashboardOffset.y * 10}px, 0)`
    },
    {
      transform: `translate3d(${dashboardOffset.x * -14}px, ${dashboardOffset.y * -10}px, 0)`
    },
    {
      transform: `translate3d(${dashboardOffset.x * 16}px, ${dashboardOffset.y * -12}px, 0)`
    }
  ];

  function handleDashboardMove(event: MouseEvent<HTMLDivElement>) {
    const target = dashboardRef.current;

    if (!target) {
      return;
    }

    const bounds = target.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    setDashboardOffset({ x, y });
  }

  return (
    <div ref={rootRef} className="relative overflow-x-hidden bg-[#05070c] text-white">
      <div className="noise-overlay" aria-hidden="true" />

      <main className="relative">
        <header className="sticky top-0 z-50 px-4 py-4">
          <div className="mx-auto grid max-w-[1240px] grid-cols-[auto_1fr_auto] items-center gap-4 rounded-full border border-white/10 bg-[#08101bd9] px-4 py-3 shadow-[0_18px_44px_rgba(0,0,0,0.24)] backdrop-blur md:px-6">
            <a href="#top" className="flex items-center">
              <Image
                src="/repyar-logo-white.png"
                alt="Repyar"
                width={148}
                height={46}
                priority
                className="h-auto w-[126px] md:w-[148px]"
                style={{ height: "auto" }}
              />
            </a>

            <nav className="hidden items-center justify-center gap-8 text-sm font-normal text-white/64 lg:flex">
              {headerNavItems.map((item) => (
                <a key={item.href} href={item.href} className="transition hover:text-white">
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center justify-self-end gap-3">
              <a
                href="#calculator"
                className="hidden rounded-full border border-white/10 bg-transparent px-4 py-2 text-sm font-normal text-white/60 transition hover:border-white/18 hover:text-white sm:inline-flex"
              >
                Estimate Savings
              </a>
              <LiquidButton href={calendlyUrl ?? "#final-cta"} label="Book a Demo" />
            </div>
          </div>
        </header>

        <section id="top" className="relative isolate overflow-hidden px-4 pb-24 pt-10 md:pb-[120px] md:pt-12">
          <div className="background-gradient" aria-hidden="true" />
          <div className="section-grid absolute inset-0" aria-hidden="true" />
          <div className="absolute inset-0 opacity-30" aria-hidden="true">
            <Image
              src="/fleet-hero-scene.svg"
              alt=""
              fill
              className="object-cover object-center"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,12,0.9)_0%,rgba(5,7,12,0.72)_45%,rgba(5,7,12,0.84)_100%)]" />

          <div className="relative mx-auto grid max-w-[1240px] items-center gap-16 xl:grid-cols-12">
            <div className="xl:col-span-5">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="mb-6 inline-flex rounded-full border border-[#008c8c]/26 bg-[#008c8c]/10 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.3em] text-[#8dd7d7]"
              >
                Repyar for modern fleet operators
              </motion.p>

              <h1 className="max-w-[11ch] text-[clamp(2.25rem,5vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-white">
                <WordReveal />
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.45, ease: "easeOut" }}
                className="mt-6 max-w-[34rem] text-[0.98rem] font-normal leading-7 text-white/70 md:text-[1.02rem]"
              >
                Real-time repair management for fleets. Reduce downtime, control costs, and keep operations moving.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
                className="mt-10 flex flex-col gap-3 sm:flex-row"
              >
                <LiquidButton href={calendlyUrl ?? "#final-cta"} label="Book a Demo" />
                <LiquidButton
                  href="#pricing"
                  label="View Pricing"
                  variant="ghost"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.7, ease: "easeOut" }}
                className="mt-12 grid gap-4 md:grid-cols-3"
              >
                {[
                  ["24/7", "repair desk coverage"],
                  ["4 layers", "of repair visibility"],
                  ["1 view", "for every active incident"]
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="glass-panel rounded-[28px] border-white/8 px-5 py-5"
                  >
                    <div className="text-[1.45rem] font-semibold tracking-[-0.04em] text-white">
                      {value}
                    </div>
                    <p className="mt-2 text-sm font-normal leading-6 text-white/58">{label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 80, rotate: 2 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.28 }}
              className="xl:col-span-7"
            >
              <TiltShell>
                <div className="hero-card-glow glass-panel relative overflow-hidden rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,rgba(10,14,24,0.96),rgba(9,12,20,0.88))] p-6 md:p-8">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#008c8c]/70 to-transparent" />
                  <div className="grid gap-6 xl:grid-cols-[1.04fr_0.96fr]">
                    <div className="rounded-[28px] border border-white/8 bg-[#08111a]/92 p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#85cfd0]">
                            Live repair request
                          </p>
                      <h2 className="mt-3 text-[1.65rem] font-semibold tracking-[-0.04em] text-white">
                            Breakdown Command
                          </h2>
                        </div>
                        <div className="rounded-full border border-[#d72638]/24 bg-[#d72638]/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#ff8995]">
                          High priority
                        </div>
                      </div>

                      <div className="mt-6 rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="text-sm font-normal text-white/46">Vehicle</p>
                            <p className="mt-1 text-[1rem] font-semibold text-white">
                              TRK-4821 | Flatbed 18T
                            </p>
                          </div>
                          <div className="pulse-dot h-3 w-3 rounded-full bg-[#008c8c]" />
                        </div>

                        <div className="mt-5 overflow-hidden rounded-[20px] border border-white/8 bg-[#071019]">
                          <Image
                            src="/fleet-hero-scene.svg"
                            alt="Fleet trucks in service corridor"
                            width={720}
                            height={440}
                            className="h-40 w-full object-cover object-center opacity-72"
                          />
                          <div className="border-t border-white/8 px-4 py-4">
                            <div className="flex items-center justify-between text-sm font-normal text-white/58">
                              <span>Issue</span>
                              <span>Fuel line failure</span>
                            </div>
                            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/6">
                              <motion.div
                                className="h-full rounded-full bg-gradient-to-r from-[#008c8c] via-[#00b2b2] to-[#d72638]"
                                animate={{ width: ["18%", "76%", "58%"] }}
                                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="rounded-[28px] border border-white/8 bg-white/[0.03] p-5">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="text-sm font-normal text-white/46">Repair status</p>
                            <p className="mt-1 text-[1rem] font-semibold text-white">
                              Roadside response now in motion
                            </p>
                          </div>
                          <span className="rounded-full bg-[#008c8c]/12 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#8dd7d7]">
                            Live
                          </span>
                        </div>

                        <div className="mt-5 space-y-3">
                          {[
                            ["Request accepted", "00:43", "Driver report validated"],
                            ["Mechanic en route", "ETA 11 min", "Nearest partner assigned"],
                            ["Parts check", "In stock", "Injector line reserved"]
                          ].map(([title, meta, detail]) => (
                            <div
                              key={title}
                              className="rounded-[20px] border border-white/8 bg-[#08111a]/88 px-4 py-4"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <p className="text-sm font-medium text-white/78">{title}</p>
                                  <p className="mt-1 text-sm font-normal text-white/48">
                                    {detail}
                                  </p>
                                </div>
                                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/38">
                                  {meta}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        {[
                          ["Dispatch health", "92% SLA"],
                          ["Approval speed", "< 3 min"]
                        ].map(([title, value]) => (
                          <div
                            key={title}
                            className="rounded-[24px] border border-white/8 bg-white/[0.03] px-4 py-4"
                          >
                            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/36">
                              {title}
                            </p>
                            <p className="mt-2 text-xl font-semibold tracking-[-0.03em] text-white">
                              {value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </TiltShell>
            </motion.div>
          </div>
        </section>

        <section id="metrics" className="px-4 py-24 md:py-[120px]">
          <div
            data-reveal
            className="glass-panel mx-auto grid max-w-[1240px] gap-8 rounded-[34px] border border-white/8 px-6 py-8 md:grid-cols-4 md:px-8"
          >
            {metrics.map((metric) => (
              <div key={metric.label} className="metric-divider">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03] text-[#8dd7d7]">
                  {metric.icon}
                </div>
                <div className="mt-5 text-[2.1rem] font-semibold tracking-[-0.05em] text-white">
                  <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                </div>
                <p className="mt-2 max-w-[15rem] text-sm font-normal leading-6 text-white/58">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="px-4 py-24 md:py-[120px]">
          <SectionIntro
            eyebrow="Workflow"
            title="Three Critical Moments. One Seamless Repair Flow."
            copy=""
          />

          <div className="mx-auto mt-12 grid max-w-[1240px] gap-6 xl:grid-cols-3">
            {features.map((feature) => (
              <motion.article
                data-reveal
                key={feature.title}
                whileHover={{ y: -10 }}
                className={`glass-panel group rounded-[32px] border px-6 py-7 ${
                  feature.accent === "teal"
                    ? "border-[#008c8c]/24"
                    : "border-[#d72638]/24"
                }`}
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03] ${
                    feature.accent === "teal"
                      ? "text-[#8dd7d7] group-hover:shadow-[0_0_24px_rgba(0,140,140,0.14)]"
                      : "text-[#ff7a86] group-hover:shadow-[0_0_24px_rgba(215,38,56,0.14)]"
                  } transition-shadow`}
                >
                  {feature.icon}
                </div>
                <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.3em] text-white/38">
                  {feature.kicker}
                </p>
                <h3 className="mt-3 text-[1.65rem] font-semibold tracking-[-0.04em] text-white">
                  {feature.title}
                </h3>
                <p className="mt-4 text-base font-normal leading-8 text-white/64">
                  {feature.copy}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="pricing" className="px-4 py-24 md:py-[120px]">
          <SectionIntro
            eyebrow="Pricing"
            title="Transparent Pricing That Scales With Your Fleet"
            copy="Choose a plan that fits your operations and start saving on every repair."
          />

          <div className="mx-auto mt-10 flex max-w-[1240px] justify-start">
            <div className="glass-panel flex rounded-full border border-white/8 p-1">
              {(["monthly", "yearly"] as BillingCycle[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setBilling(option)}
                  className={`relative rounded-full px-5 py-3 text-sm font-medium uppercase tracking-[0.24em] transition ${
                    billing === option ? "text-white" : "text-white/46"
                  }`}
                >
                  {billing === option ? (
                    <motion.span
                      layoutId="billing-pill"
                      className="absolute inset-0 rounded-full bg-white/8"
                    />
                  ) : null}
                  <span className="relative z-10">{option}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-12 grid max-w-[1240px] gap-6 xl:grid-cols-2">
            {planCards.map((plan) => {
              const isPrimary = plan.badge === "Primary plan";

              return (
                <motion.article
                  data-reveal
                  key={plan.name}
                  whileHover={{ scale: 1.05, y: -6 }}
                  className={`glass-panel relative rounded-[34px] border px-7 py-8 ${
                    isPrimary
                      ? "border-[#d72638]/58 shadow-[0_24px_60px_rgba(215,38,56,0.12)]"
                      : "border-white/8"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.26em] ${
                          isPrimary
                            ? "bg-[#d72638]/12 text-[#ff8995]"
                            : "bg-white/7 text-white/56"
                        }`}
                      >
                        {plan.badge}
                      </span>
                      <h3 className="mt-5 text-[1.7rem] font-semibold tracking-[-0.04em]">
                        {plan.name}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-8 flex items-end gap-3">
                    <div className="text-[3rem] font-semibold tracking-[-0.06em] text-white">
                      {billing === "monthly" ? plan.monthly : plan.yearly}
                    </div>
                    <div className="pb-2 text-sm font-normal uppercase tracking-[0.2em] text-white/38">
                      {billing === "monthly" ? "per month" : "per year"}
                    </div>
                  </div>

                  <p className="mt-5 max-w-[32rem] text-base font-normal leading-8 text-white/64">
                    {plan.description}
                  </p>

                  <div className="mt-7 space-y-3">
                    {plan.bullets.map((bullet) => (
                      <div key={bullet} className="flex items-start gap-3 text-white/72">
                        <span
                          className={`mt-2 h-2.5 w-2.5 rounded-full ${
                            isPrimary ? "bg-[#d72638]" : "bg-[#008c8c]"
                          }`}
                        />
                        <span className="font-normal leading-7">{bullet}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={calendlyUrl ?? "#final-cta"}
                    className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-6 py-4 text-sm font-medium uppercase tracking-[0.24em] transition ${
                      isPrimary
                        ? "bg-[#d72638] text-white shadow-[0_14px_32px_rgba(215,38,56,0.22)] animate-pulse"
                        : "border border-white/10 bg-white/5 text-white/80 hover:bg-white/8"
                    }`}
                  >
                    Start with {plan.name}
                  </a>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section id="calculator" className="px-4 py-24 md:py-[120px]">
          <SectionIntro
            eyebrow="Savings"
            title="See the Financial Impact of Smarter Repairs"
            copy="Track savings, reduce unnecessary costs, and optimize every repair decision."
          />

          <div className="mx-auto mt-12 grid max-w-[1240px] gap-8 xl:grid-cols-[0.98fr_1.02fr]">
            <div data-reveal className="glass-panel rounded-[34px] border border-white/8 p-6 md:p-7">
              <div className="space-y-7">
                <SliderField
                  label="Fleet size"
                  value={fleetSize}
                  min={20}
                  max={600}
                  step={10}
                  suffix="vehicles"
                  onChange={setFleetSize}
                />
                <SliderField
                  label="Monthly repairs"
                  value={monthlyRepairs}
                  min={2}
                  max={60}
                  step={1}
                  suffix="incidents"
                  onChange={setMonthlyRepairs}
                />
                <SliderField
                  label="Average repair cost"
                  value={averageCost}
                  min={400}
                  max={5000}
                  step={100}
                  prefix="$"
                  onChange={setAverageCost}
                />
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-[26px] border border-white/8 bg-white/[0.03] p-5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/38">
                    Response reduction
                  </p>
                    <div className="mt-3 text-[2rem] font-semibold tracking-[-0.05em] text-[#8dd7d7]">
                    <AnimatedCounter value={calculator.responseReduction} suffix="%" />
                  </div>
                </div>
                <div className="rounded-[26px] border border-white/8 bg-white/[0.03] p-5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/38">
                    Hours recovered / month
                  </p>
                    <div className="mt-3 text-[2rem] font-semibold tracking-[-0.05em] text-white">
                    <AnimatedCounter value={calculator.recoveredHours} />
                  </div>
                </div>
              </div>
            </div>

            <div data-reveal className="glass-panel rounded-[34px] border border-white/8 p-6 md:p-7">
              <div className="grid gap-5 md:grid-cols-3">
                <SavingsStat
                  label="Current monthly spend"
                  value={calculator.directSpend}
                  prefix="$"
                  accent="text-white"
                />
                <SavingsStat
                  label="Estimated monthly savings"
                  value={calculator.monthlySavings}
                  prefix="$"
                  accent="text-[#ff7a86]"
                />
                <SavingsStat
                  label="Estimated annual savings"
                  value={calculator.annualSavings}
                  prefix="$"
                  accent="text-[#8dd7d7]"
                />
              </div>

              <div className="mt-8 rounded-[30px] border border-white/8 bg-[#09111b] p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/38">
                      Cost comparison
                    </p>
                    <p className="mt-2 text-sm font-normal text-white/58">
                      Bar height updates with every slider move.
                    </p>
                  </div>
                  <div className="text-right text-[10px] font-medium uppercase tracking-[0.22em] text-white/34">
                    dynamic model
                  </div>
                </div>

                <div className="mt-8 grid min-h-[250px] grid-cols-2 items-end gap-6">
                  <DynamicBar
                    label="Current process"
                    color="from-white/40 to-white/15"
                    value={calculator.directSpend}
                    maxValue={Math.max(calculator.directSpend, calculator.repyarSpend)}
                  />
                  <DynamicBar
                    label="With Repyar"
                    color="from-[#008c8c] via-[#00a6a6] to-[#d72638]"
                    value={calculator.repyarSpend}
                    maxValue={Math.max(calculator.directSpend, calculator.repyarSpend)}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="dashboard" className="px-4 py-24 md:py-[120px]">
          <SectionIntro
            eyebrow="Dashboard"
            title="Complete Visibility Across Your Fleet"
            copy="Monitor repairs, track performance, and manage costs from a single dashboard."
          />

          <div
            ref={dashboardRef}
            onMouseMove={handleDashboardMove}
            onMouseLeave={() => setDashboardOffset({ x: 0, y: 0 })}
            className="mx-auto mt-12 max-w-[1240px] [perspective:1400px]"
          >
            <div className="relative min-h-[620px]">
              <motion.div
                data-reveal
                style={dashboardLayers[0]}
                className="glass-panel absolute left-0 top-0 w-full rounded-[36px] border border-white/8 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.24)] md:w-[72%] md:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8dd7d7]">
                      Control board
                    </p>
                    <h3 className="mt-3 text-[1.65rem] font-semibold tracking-[-0.04em] text-white">
                      A Fleet View With Depth, Movement, and Control
                    </h3>
                  </div>
                  <div className="rounded-full border border-white/8 bg-white/[0.03] px-4 py-2 text-sm font-normal text-white/62">
                    18 active breakdowns
                  </div>
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-[1.05fr_0.95fr]">
                  <div className="rounded-[28px] border border-white/8 bg-[#08111c] p-5">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-normal text-white/52">Live queue by region</p>
                      <div className="rounded-full bg-[#008c8c]/12 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-[#8dd7d7]">
                        Real time
                      </div>
                    </div>
                    <div className="mt-8 flex h-48 items-end gap-4">
                      {[36, 54, 76, 66, 92, 84].map((height, index) => (
                        <div key={height} className="flex flex-1 flex-col items-center gap-3">
                          <div className="relative h-40 w-full overflow-hidden rounded-t-[18px] rounded-b-lg bg-white/5">
                            <div
                              data-grow-y
                              className={`absolute inset-x-0 bottom-0 origin-bottom scale-y-0 rounded-t-[18px] ${
                                index === 4 || index === 5
                                  ? "bg-gradient-to-t from-[#d72638] to-[#ff7a86]"
                                  : "bg-gradient-to-t from-[#008c8c] to-[#39c2c2]"
                              }`}
                              style={{ height: `${height}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/34">
                            R{index + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-5">
                    {[
                      ["Tow dispatch lag", "2.8 min", "Teal zones holding SLA"],
                      ["Parts exception rate", "6%", "One region needs stock rebalance"],
                      ["Escalation risk", "3 alerts", "Hover for context"]
                    ].map(([title, value, tooltip]) => (
                      <div
                        key={title}
                        className="group relative rounded-[26px] border border-white/8 bg-white/[0.03] p-5 shadow-[0_12px_36px_rgba(0,0,0,0.16)]"
                      >
                        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/36">
                          {title}
                        </p>
                        <p className="mt-3 text-[1.65rem] font-semibold tracking-[-0.04em]">{value}</p>
                        <div className="pointer-events-none absolute right-4 top-4 rounded-full border border-white/8 bg-[#0d1620] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white/34 opacity-0 transition group-hover:opacity-100">
                          {tooltip}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                data-reveal
                style={dashboardLayers[1]}
                className="glass-panel absolute right-0 top-[336px] w-full rounded-[32px] border border-white/8 p-6 shadow-[0_20px_52px_rgba(0,0,0,0.2)] md:w-[36%]"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/36">
                  Incident detail
                </p>
                <div className="mt-5 space-y-4">
                  {[
                    ["Driver", "SOS filed at 09:12"],
                    ["Mechanic", "On-site in 7 minutes"],
                    ["Parts", "Fuel hose approved"]
                  ].map(([label, detail]) => (
                    <div
                      key={label}
                      className="rounded-[20px] border border-white/8 bg-white/[0.03] p-4"
                    >
                      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/36">
                        {label}
                      </p>
                      <p className="mt-2 text-sm font-normal text-white/72">{detail}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                data-reveal
                style={dashboardLayers[2]}
                className="glass-panel absolute bottom-0 left-[6%] w-full rounded-[28px] border border-white/8 p-5 shadow-[0_18px_42px_rgba(0,0,0,0.18)] md:w-[34%]"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/36">
                  Signal strength
                </p>
                <div className="mt-5 flex items-center justify-between">
                  {[0, 1, 2, 3, 4].map((index) => (
                    <span
                      key={index}
                      className={`h-3 w-3 rounded-full ${
                        index === 3 ? "bg-[#d72638]" : "bg-[#008c8c]"
                      } pulse-dot`}
                      style={{ animationDelay: `${index * 0.16}s` }}
                    />
                  ))}
                </div>
                <div className="mt-5 h-px bg-white/6" />
                <p className="mt-5 text-sm font-normal leading-7 text-white/62">
                  Floating cards still create depth, but the emphasis now stays on readable data.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="trust" className="px-4 py-24 md:py-[120px]">
          <SectionIntro
            eyebrow="Trust"
            title="Trusted by Fleet Operators Who Demand Reliability"
            copy="Real results from teams managing high-volume operations every day."
          />

          <div className="mx-auto mt-12 grid max-w-[1240px] gap-8 xl:grid-cols-[0.44fr_0.56fr]">
            <div className="space-y-5">
              <div data-reveal className="glass-panel overflow-hidden rounded-[34px] border border-white/8">
                <div className="relative h-[300px]">
                  <Image
                    src="/mechanic-service-scene.svg"
                    alt="Mechanic and fleet support visual"
                    fill
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070c]/72 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 px-6 pb-6">
                    <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8dd7d7]">
                      Service network
                    </p>
                    <p className="mt-3 max-w-[18rem] text-[1rem] font-semibold tracking-[-0.03em] text-white">
                      Real results from teams managing high-volume operations every day.
                    </p>
                  </div>
                </div>
              </div>

              <div data-reveal className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {logos.map((logo) => (
                  <div
                    key={logo}
                    className="glass-panel flex h-24 items-center justify-center rounded-[24px] border border-white/8 text-center text-sm font-medium uppercase tracking-[0.24em] text-white/38 grayscale transition hover:border-[#008c8c]/36 hover:text-[#8dd7d7] hover:grayscale-0"
                  >
                    {logo}
                  </div>
                ))}
              </div>
            </div>

            <div data-reveal className="glass-panel overflow-hidden rounded-[34px] border border-white/8">
              <div className="grid min-h-[480px] xl:grid-cols-[0.44fr_0.56fr]">
                <div className="relative min-h-[240px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeQuote.visual}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={activeQuote.visual}
                        alt={`${activeQuote.company} fleet operations visual`}
                        fill
                        className="object-cover object-center"
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#05070c]/62" />
                </div>

                <div className="p-7 md:p-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeQuote.quote}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                      <div className="text-[3.5rem] font-semibold leading-none text-[#d72638]">
                        "
                      </div>
                      <p className="max-w-[28rem] text-[1.25rem] font-semibold leading-[1.5] tracking-[-0.03em] text-white">
                        {activeQuote.quote}
                      </p>
                      <div className="mt-10">
                        <p className="font-semibold text-white">{activeQuote.author}</p>
                        <p className="mt-1 text-sm font-normal text-white/52">
                          {activeQuote.company}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="breakdown-story" className="px-4 py-24 md:py-[120px]">
          <SectionIntro
            eyebrow="Process"
            title="From Breakdown to Back on the Road — Seamlessly"
            copy="A structured repair journey that ensures speed, transparency, and control at every step."
          />

          <div className="mx-auto mt-12 max-w-[1240px]">
            <div data-reveal className="glass-panel rounded-[36px] border border-white/8 p-6 md:p-8">
              <div className="story-progress h-2 overflow-hidden rounded-full">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#008c8c] via-[#00b2b2] to-[#d72638]"
                  animate={{ width: `${storyProgress}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>

              <div className="mt-10 grid gap-8 xl:grid-cols-[0.48fr_0.52fr]">
                <div className="space-y-4">
                  {timelineSteps.map((step, index) => {
                    const active = index <= activeTimelineStep;

                    return (
                      <div
                        key={step.title}
                        className={`rounded-[28px] border px-5 py-5 transition ${
                          active
                            ? "border-[#008c8c]/34 bg-[#008c8c]/10"
                            : "border-white/8 bg-white/[0.02]"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-sm font-medium ${
                              active
                                ? "border-[#008c8c]/34 bg-[#008c8c]/16 text-[#8dd7d7]"
                                : "border-white/10 bg-white/[0.03] text-white/42"
                            }`}
                          >
                            {index + 1}
                          </div>
                          <div>
                            <p className="text-xl font-semibold tracking-[-0.03em] text-white">
                              {step.title}
                            </p>
                            <p className="mt-2 text-sm font-normal leading-7 text-white/58">
                              {step.detail}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-[30px] border border-white/8 bg-[#09111a] p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/40">
                        Visual progression
                      </p>
                      <p className="mt-2 text-sm font-normal text-white/58">
                        The incident path and moving repair icon reinforce the same story as the steps.
                      </p>
                    </div>
                  </div>

                  <div className="relative mt-8 h-[340px] overflow-hidden rounded-[28px] border border-white/8 bg-[radial-gradient(circle_at_22%_18%,rgba(0,140,140,0.16),transparent_20%),radial-gradient(circle_at_82%_74%,rgba(215,38,56,0.18),transparent_22%),linear-gradient(180deg,#071019,#05070d)]">
                    <Image
                      src="/fleet-hero-scene.svg"
                      alt="Fleet route response visual"
                      fill
                      className="object-cover object-center opacity-22"
                    />
                    <div className="absolute left-[10%] right-[10%] top-1/2 h-px -translate-y-1/2 bg-white/12" />
                    {timelineSteps.map((step, index) => (
                      <div
                        key={step.title}
                        className="absolute top-1/2 -translate-y-1/2"
                        style={{ left: `${14 + index * 24}%` }}
                      >
                        <div
                          className={`h-4 w-4 rounded-full ${
                            index <= activeTimelineStep ? "bg-[#008c8c]" : "bg-white/18"
                          } pulse-dot`}
                        />
                        <p className="mt-6 -translate-x-1/3 text-[10px] font-medium uppercase tracking-[0.22em] text-white/42">
                          {step.title}
                        </p>
                      </div>
                    ))}
                    <motion.div
                      animate={{ left: `${8 + activeTimelineStep * 24}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="absolute top-1/2 -translate-y-1/2"
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-[#d72638]/16 text-[#ff7a86] shadow-[0_0_24px_rgba(215,38,56,0.18)]">
                        <RepairTruckIcon />
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="mobile" className="px-4 py-24 md:py-[120px]">
          <SectionIntro
            eyebrow="Mobile"
            title="Built for Teams on the Move"
            copy="Manage repairs, track progress, and stay updated from anywhere."
          />

          <div className="mx-auto mt-12 grid max-w-[1240px] gap-10 xl:grid-cols-[0.42fr_0.58fr]">
            <motion.div
              data-reveal
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center justify-center"
            >
              <div className="rounded-[42px] border border-white/10 bg-[#07101b] p-3 shadow-[0_20px_54px_rgba(0,0,0,0.25)]">
                <div className="w-[290px] rounded-[34px] border border-white/8 bg-[#04070d] p-4">
                  <div className="mx-auto mb-4 h-1.5 w-20 rounded-full bg-white/12" />
                  <div className="mb-4">
                    <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8dd7d7]">
                      Field Operations App
                    </p>
                  </div>
                  <div className="h-[560px] overflow-hidden rounded-[26px] border border-white/8 bg-[#0a1119]">
                    <div className="auto-screen">
                      <Image
                        src="/field-ops-screen.png"
                        alt="Repyar mechanic app screen"
                        width={919}
                        height={939}
                        className="h-auto w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="space-y-5">
              {mobileFeatures.map((feature) => (
                <div
                  data-reveal
                  key={feature}
                  className="glass-panel rounded-[30px] border border-white/8 px-6 py-5"
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8dd7d7]">
                      Field-ready
                  </p>
                  <h3 className="mt-3 text-[1.45rem] font-semibold tracking-[-0.04em]">
                    {feature}
                  </h3>
                  <p className="mt-3 max-w-[34rem] text-base font-normal leading-8 text-white/62">
                    Manage repairs, track progress, and stay updated from anywhere.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="parts" className="px-4 py-24 md:py-[120px]">
          <SectionIntro
            eyebrow="Parts Delivery"
            title="Parts Delivered Fast. Repairs Done Right."
            copy="Efficient logistics ensure every repair happens without delay."
          />

          <div className="mx-auto mt-12 max-w-[1240px]">
            <div data-reveal className="glass-panel rounded-[36px] border border-white/8 p-6 md:p-8">
              <div className="relative overflow-hidden rounded-[30px] border border-white/8 bg-[#08111a] p-5">
                <Image
                  src="/parts-flow-scene.svg"
                  alt="Warehouse to transit to vehicle parts delivery flow"
                  width={1280}
                  height={640}
                  className="h-auto w-full rounded-[24px] opacity-88"
                />

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {[
                    ["1", "Warehouse", "Parts pulled and staged for the incident"],
                    ["2", "Transit", "Delivery moves on a monitored route"],
                    ["3", "Vehicle", "Mechanic receives the part on-site"]
                  ].map(([step, title, copy]) => (
                    <div
                      key={title}
                      className="rounded-[24px] border border-white/8 bg-white/[0.03] px-4 py-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/8 bg-white/[0.03] text-sm font-medium text-white">
                          {step}
                        </span>
                        <p className="text-[1rem] font-semibold tracking-[-0.03em] text-white">{title}</p>
                      </div>
                      <p className="mt-3 text-sm font-normal leading-7 text-white/58">{copy}</p>
                    </div>
                  ))}
                </div>

                <div className="pointer-events-none absolute left-[26%] top-[43%] hidden md:block">
                  <motion.div
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#0d1722] text-[#8dd7d7] shadow-[0_0_24px_rgba(0,140,140,0.16)]"
                    animate={{ x: [0, 300, 620], y: [0, 0, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <SmallBoxIcon />
                  </motion.div>
                </div>
                <div className="pointer-events-none absolute left-[54%] top-[43%] hidden md:block">
                  <motion.div
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#121b27] text-[#ff8995] shadow-[0_0_24px_rgba(215,38,56,0.16)]"
                    animate={{ x: [0, 220], y: [0, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                  >
                    <RepairTruckIcon />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="preventive" className="px-4 py-24 md:py-[120px]">
          <SectionIntro
            eyebrow="Predictive Maintenance"
            title="Fix Before It Breaks"
            copy="Identify issues early and reduce unexpected breakdowns."
          />

          <div className="mx-auto mt-12 grid max-w-[1240px] gap-6 xl:grid-cols-3">
            {preventiveCards.map((card) => (
              <div data-reveal key={card.title} className="h-[320px] [perspective:1200px]">
                <div className="flip-card relative h-full w-full">
                  <div className="flip-face glass-panel absolute inset-0 rounded-[34px] border border-white/8 p-7">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8dd7d7]">
                        {card.title}
                      </p>
                      <span
                        className={`rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] ${card.statusColor}`}
                      >
                        {card.status}
                      </span>
                    </div>
                    <h3 className="mt-8 text-[1.45rem] font-semibold leading-[1.3] tracking-[-0.04em] text-white">
                      {card.front}
                    </h3>
                    <p className="mt-10 text-sm font-normal uppercase tracking-[0.22em] text-white/42">
                      Identify issues early
                    </p>
                  </div>
                  <div className="flip-face flip-back glass-panel absolute inset-0 rounded-[34px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-7">
                    <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8dd7d7]">
                      Recommended action
                    </p>
                    <h3 className="mt-8 text-[1.45rem] font-semibold leading-[1.3] tracking-[-0.04em] text-white">
                      {card.back}
                    </h3>
                    <p className="mt-8 text-base font-normal leading-8 text-white/62">
                      Turn repeating breakdowns into planned interventions before they hit the route.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="scale" className="px-4 py-24 md:py-[120px]">
          <SectionIntro
            eyebrow="Scale"
            title="Built to Handle Fleets at Scale"
            copy="Whether 10 vehicles or 1,000 — Repyar grows with you."
          />

          <div className="mx-auto mt-12 max-w-[1240px]">
            <div className="glass-panel grid-scroll relative overflow-hidden rounded-[38px] border border-white/8 p-6 md:p-8">
              <div className="relative z-10 grid gap-10 xl:grid-cols-[0.9fr_1.1fr]">
                <div data-scale-copy className="max-w-[28rem]">
                  <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8dd7d7]">
                    Active fleet capacity
                  </p>
                  <div className="mt-5 text-[clamp(3.1rem,7vw,5.8rem)] font-bold leading-none tracking-[-0.08em] text-white">
                    <AnimatedCounter value={4200} suffix="+" />
                  </div>
                  <p className="mt-4 text-base font-normal leading-7 text-white/64">
                    Vehicles can be managed inside a single repair response layer without losing operational clarity.
                  </p>
                </div>

                <div className="grid gap-5">
                  <div className="grid grid-cols-7 items-end gap-4 rounded-[30px] border border-white/8 bg-[#08111a] px-5 pb-5 pt-10">
                    {fleetScaleBars.map((height, index) => (
                      <div key={height} className="flex flex-col items-center gap-3">
                        <div className="relative h-48 w-full overflow-hidden rounded-[18px] bg-white/5">
                          <div
                            data-grow-y
                            className={`absolute inset-x-0 bottom-0 origin-bottom scale-y-0 rounded-[18px] ${
                              index > 4
                                ? "bg-gradient-to-t from-[#d72638] to-[#ff7a86]"
                                : "bg-gradient-to-t from-[#008c8c] to-[#58d8d8]"
                            }`}
                            style={{ height: `${height}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/34">
                          Q{index + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-[28px] border border-white/8 bg-white/[0.03] px-5 py-4 text-sm font-normal leading-7 text-white/62">
                    Whether 10 vehicles or 1,000 — Repyar grows with you.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="support" className="px-4 py-24 md:py-[120px]">
          <SectionIntro
            eyebrow="Support"
            title="Real People. Real Support."
            copy="Dedicated assistance whenever you need it."
          />

          <div className="mx-auto mt-12 grid max-w-[1240px] gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {supportCards.map((member) => (
              <div
                data-reveal
                key={member.name}
                className="glass-panel group overflow-hidden rounded-[34px] border border-white/8"
              >
                <div className="relative h-[340px] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={`${member.role} support visual`}
                    fill
                    className={`object-cover transition duration-300 group-hover:scale-[1.04] ${
                      member.position === "left"
                        ? "object-left"
                        : member.position === "right"
                          ? "object-right"
                          : "object-center"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070c] via-[#05070c]/18 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 px-6 pb-6">
                    <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-white/62">
                      {member.role}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">
                      {member.name}
                    </h3>
                    <p className="mt-3 max-w-[16rem] text-sm font-normal leading-7 text-white/72 opacity-0 transition duration-300 group-hover:opacity-100">
                      Coordinates urgent fleet issues while keeping updates clear for drivers and ops leads.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="final-cta" className="px-4 pb-24 pt-24 md:pb-28 md:pt-[120px]">
          <motion.div
            data-reveal
            className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[40px] border border-white/10 px-6 py-12 md:px-10 md:py-14"
          >
            <div className="background-gradient opacity-90" aria-hidden="true" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(7,16,27,0.68),rgba(7,16,27,0.2),rgba(215,38,56,0.08))]" />
            <div className="relative z-10 grid gap-10 xl:grid-cols-[0.54fr_0.46fr] xl:items-start">
              <div data-scale-copy className="max-w-[34rem] pt-2">
                <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#8dd7d7]">
                  Final CTA
                </p>
                <h2 className="mt-5 text-[clamp(2.2rem,4.3vw,3.9rem)] font-semibold leading-[1.04] tracking-[-0.05em] text-white">
                  Stop Managing Breakdowns. Start Controlling Them.
                </h2>
                <p className="mt-5 max-w-[30rem] text-base font-normal leading-7 text-white/68">
                  Take control of your fleet repairs with speed, clarity, and confidence.
                </p>
                <div className="mt-8 space-y-3 text-sm font-normal text-white/58">
                  <p>Share your team details and we will tailor the walkthrough to your fleet operations.</p>
                  <p>We will cover dispatch flow, repair visibility, cost controls, and rollout fit.</p>
                </div>
              </div>

              <LeadForm compact />
            </div>
          </motion.div>
        </section>

        <footer className="px-4 pb-10">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-5 border-t border-white/8 pt-8 text-sm font-normal text-white/46 md:flex-row md:items-center md:justify-between">
            <p>Repyar fleet platform concept. Calmer, clearer, and aligned to a serious B2B repair product.</p>
            <div className="flex flex-wrap gap-4">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="transition hover:text-white/72">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function WordReveal() {
  const words = ["Your", "Fleet", "Breaks.", "We", "Fix", "It", "in", "Minutes."];

  return (
    <>
      {words.map((word, index) => {
        const highlighted = word === "Fix";

        return (
          <motion.span
            key={`${word}-${index}`}
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              delay: 0.08 * index,
              duration: 0.58,
              ease: [0.21, 1, 0.3, 1]
            }}
            className={`mr-3 inline-block ${highlighted ? "text-[#d72638]" : "text-white"}`}
          >
            {word}
          </motion.span>
        );
      })}
    </>
  );
}

function LiquidButton({
  href,
  label,
  variant = "primary"
}: {
  href: string;
  label: string;
  variant?: "primary" | "ghost";
}) {
  const baseClasses =
    "liquid-button inline-flex items-center justify-center rounded-full px-6 py-4 text-sm font-medium uppercase tracking-[0.22em] transition-transform duration-200 hover:-translate-y-0.5";

  if (variant === "ghost") {
    return (
      <a
        href={href}
        className={`${baseClasses} ghost border border-white/10 bg-white/5 text-white shadow-[0_14px_32px_rgba(0,0,0,0.18)]`}
      >
        {label}
      </a>
    );
  }

  return (
    <a
      href={href}
      className={`${baseClasses} border border-[#d72638]/40 bg-[#d72638]/14 text-white shadow-[0_16px_36px_rgba(215,38,56,0.18)]`}
    >
      {label}
    </a>
  );
}

function SectionIntro({
  eyebrow,
  title,
  copy
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="mx-auto max-w-[1240px]">
      <div data-reveal className="max-w-[44rem]">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#8dd7d7]">
          {eyebrow}
        </p>
        <h2 className="mt-5 text-[clamp(1.85rem,3.4vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-white">
          {title}
        </h2>
        <p className="mt-5 max-w-[36rem] text-base font-normal leading-7 text-white/64">
          {copy}
        </p>
      </div>
    </div>
  );
}

function TiltShell({ children }: { children: ReactNode }) {
  const [style, setStyle] = useState<CSSProperties>({
    transform: "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)"
  });

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;

    setStyle({
      transform: `perspective(1200px) rotateX(${(-offsetY * 7).toFixed(
        2
      )}deg) rotateY(${(offsetX * 7).toFixed(2)}deg) translateY(-4px)`
    });
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() =>
        setStyle({
          transform: "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)"
        })
      }
      style={style}
      className="transition-transform duration-200 ease-out [transform-style:preserve-3d]"
    >
      {children}
    </div>
  );
}

function AnimatedCounter({
  value,
  prefix = "",
  suffix = ""
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const currentValueRef = useRef(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const formatter = new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 0
    });

    const element = elementRef.current;

    if (!element) {
      return;
    }

    element.textContent = `${prefix}${formatter.format(0)}${suffix}`;

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: "top 90%",
      once: true,
      onEnter: () => {
        setIsVisible(true);
      }
    });

    return () => trigger.kill();
  }, [prefix, suffix]);

  useEffect(() => {
    if (!isVisible || !elementRef.current) {
      return;
    }

    const formatter = new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 0
    });
    const target = { value: currentValueRef.current };

    const tween = gsap.to(target, {
      value,
      duration: 1.1,
      ease: "power2.out",
      onUpdate: () => {
        currentValueRef.current = target.value;

        if (elementRef.current) {
          elementRef.current.textContent = `${prefix}${formatter.format(
            Math.round(target.value)
          )}${suffix}`;
        }
      }
    });

    return () => {
      tween.kill();
    };
  }, [isVisible, prefix, suffix, value]);

  return <span ref={elementRef}>{`${prefix}0${suffix}`}</span>;
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  prefix = "",
  suffix = "",
  onChange
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <div className="flex items-end justify-between gap-4">
        <span className="text-sm font-medium uppercase tracking-[0.22em] text-white/40">
          {label}
        </span>
        <span className="text-2xl font-semibold tracking-[-0.03em] text-white">
          {prefix}
          {value.toLocaleString("en-US")}
          {suffix ? ` ${suffix}` : ""}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-5 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/8 accent-[#d72638]"
      />
      <div className="mt-3 flex justify-between text-xs font-medium uppercase tracking-[0.18em] text-white/28">
        <span>
          {prefix}
          {min.toLocaleString("en-US")}
        </span>
        <span>
          {prefix}
          {max.toLocaleString("en-US")}
        </span>
      </div>
    </label>
  );
}

function SavingsStat({
  label,
  value,
  prefix,
  accent
}: {
  label: string;
  value: number;
  prefix: string;
  accent: string;
}) {
  return (
    <div className="rounded-[26px] border border-white/8 bg-white/[0.03] p-5">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/38">{label}</p>
      <div className={`mt-3 text-[2.35rem] font-semibold tracking-[-0.05em] ${accent}`}>
        <AnimatedCounter value={value} prefix={prefix} />
      </div>
    </div>
  );
}

function DynamicBar({
  label,
  color,
  value,
  maxValue
}: {
  label: string;
  color: string;
  value: number;
  maxValue: number;
}) {
  const height = Math.max(24, (value / maxValue) * 100);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="text-sm font-normal text-white/60">${value.toLocaleString("en-US")}</div>
      <div className="relative flex h-[210px] w-full items-end justify-center rounded-[24px] bg-white/4 px-4 pb-4">
        <motion.div
          className={`w-full rounded-[20px] bg-gradient-to-t ${color}`}
          animate={{ height: `${height}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
        />
      </div>
      <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/34">{label}</p>
    </div>
  );
}

function ClockPulseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7v5l3 2" />
      <path d="M3 12H1M23 12h-2" opacity="0.6" />
    </svg>
  );
}

function BoltArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8">
      <path d="M13 2L5 14h5l-1 8 8-12h-5l1-8z" />
    </svg>
  );
}

function FleetNodeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8">
      <rect x="3" y="5" width="6" height="6" rx="2" />
      <rect x="15" y="5" width="6" height="6" rx="2" />
      <rect x="9" y="13" width="6" height="6" rx="2" />
      <path d="M9 8h6M12 11v2" />
    </svg>
  );
}

function RadarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <path d="M12 12l5-5" />
    </svg>
  );
}

function ArrowLoopIcon() {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="h-7 w-7 fill-none stroke-current"
      strokeWidth="1.8"
      animate={{ x: [0, 4, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <path d="M4 12h13" />
      <path d="M13 5l7 7-7 7" />
    </motion.svg>
  );
}

function GearOrbitIcon() {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="h-7 w-7 fill-none stroke-current"
      strokeWidth="1.8"
      animate={{ rotate: 360 }}
      transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
    >
      <path d="M12 8.2a3.8 3.8 0 100 7.6a3.8 3.8 0 000-7.6z" />
      <path d="M3 12h2.2M18.8 12H21M12 3v2.2M12 18.8V21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" />
    </motion.svg>
  );
}

function MechanicStrideIcon() {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="h-7 w-7 fill-none stroke-current"
      strokeWidth="1.8"
      animate={{ x: [0, 3, 0] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <circle cx="14" cy="5.5" r="2" />
      <path d="M12 8.5l-2.8 4.3l2.8 2.2l2.4-3.4l2.8 2.2" />
      <path d="M10.2 15l-1.7 4M15.8 14.3L18 19" />
    </motion.svg>
  );
}

function RepairTruckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8">
      <path d="M3 7h11v8H3z" />
      <path d="M14 10h3l3 3v2h-6z" />
      <circle cx="8" cy="17" r="2" />
      <circle cx="18" cy="17" r="2" />
    </svg>
  );
}

function SmallBoxIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8">
      <path d="M4 8l8-4l8 4l-8 4z" />
      <path d="M4 8v8l8 4l8-4V8" />
      <path d="M12 12v8" />
    </svg>
  );
}
