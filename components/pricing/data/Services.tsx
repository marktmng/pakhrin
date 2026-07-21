export interface Service {
  id: string;
  slug: string;
  title: string;
  icon: string;
  description: string;
  longDescription: string;
  price: string;
  priceRange?: string;
  buttonText: string;
  href: string;
  idealFor: string[];
  included: string[];
  technologies: string[];
  timeline: string;
  benefits: {
    title: string;
    description: string;
  }[];
  features: string[];
  process: {
    step: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  metadata: {
    title: string;
    description: string;
    ogImage?: string;
  };
}

export const services: Service[] = [
  {
    id: "software-development",
    slug: "software-development",
    title: "Software Development",
    icon: "Code2",
    description: "Custom software solutions engineered for scalability, performance, and long-term growth.",
    longDescription: "We build custom software tailored to your business goals using modern technologies and scalable architectures. Whether you need an internal platform, SaaS product or enterprise system, every solution is engineered for performance, security and long term growth.",
    price: "From NZ$8,000",
    buttonText: "Learn More",
    href: "/services/software-development",
    idealFor: ["Businesses", "Startups", "Enterprise"],
    included: [
      "Discovery & Planning",
      "UI/UX Design",
      "Frontend Development",
      "Backend Development",
      "REST APIs",
      "Database Design",
      "Authentication",
      "Admin Dashboard",
      "Testing",
      "Deployment",
      "Documentation",
      "30 Days Support"
    ],
    technologies: [
      "Next.js", "React", "TypeScript", "Node.js", ".NET",
      "Prisma", "PostgreSQL", "AWS", "Azure", "Cloudflare",
      "Vercel", "GitHub Actions"
    ],
    timeline: "6–16 weeks",
    benefits: [
      {
        title: "Scalable Architecture",
        description: "Built to grow with your business, handling increased loads and complex requirements."
      },
      {
        title: "Security First",
        description: "Enterprise-grade security practices protecting your data and users."
      },
      {
        title: "Modern Technology Stack",
        description: "Leveraging the latest frameworks and tools for optimal performance."
      }
    ],
    features: [
      "Custom Web Applications",
      "SaaS Platforms",
      "REST API Development",
      "Backend Systems",
      "Database Design",
      "Performance Optimization"
    ],
    process: [
      {
        step: "Discovery",
        description: "We understand your business goals, user needs, and technical requirements."
      },
      {
        step: "Planning",
        description: "Detailed architecture design and project roadmap creation."
      },
      {
        step: "Design",
        description: "User-centered design with premium UI/UX for exceptional experiences."
      },
      {
        step: "Development",
        description: "Agile development with continuous integration and testing."
      },
      {
        step: "Testing",
        description: "Comprehensive testing ensuring quality, performance, and security."
      },
      {
        step: "Launch",
        description: "Smooth deployment with monitoring and optimization."
      },
      {
        step: "Support",
        description: "Ongoing maintenance and support for long-term success."
      }
    ],
    faqs: [
      {
        question: "What is the typical timeline for a software development project?",
        answer: "Projects typically take 6–16 weeks depending on complexity, scope, and requirements. We'll provide a detailed timeline during the discovery phase."
      },
      {
        question: "Do you provide ongoing maintenance and support?",
        answer: "Yes, we offer 30 days of support included with every project, with extended maintenance plans available for long-term partnerships."
      },
      {
        question: "What technologies do you use?",
        answer: "We use modern technologies including Next.js, React, TypeScript, Node.js, .NET, PostgreSQL, and cloud platforms like AWS and Azure."
      },
      {
        question: "Can you work with our existing systems?",
        answer: "Absolutely. We specialize in integrating with existing systems, APIs, and databases to ensure seamless operation."
      },
      {
        question: "What is your development process?",
        answer: "We follow an agile methodology with regular updates, sprint reviews, and continuous communication throughout the project."
      },
      {
        question: "Do you offer custom pricing for enterprise projects?",
        answer: "Yes, we provide custom quotes for enterprise projects based on specific requirements and scale."
      },
      {
        question: "How do you ensure code quality?",
        answer: "We implement comprehensive testing, code reviews, and follow industry best practices for maintainable, scalable code."
      },
      {
        question: "What happens after the project launches?",
        answer: "We provide 30 days of support post-launch, including bug fixes, optimization, and training for your team."
      }
    ],
    metadata: {
      title: "Custom Software Development | Pakhreen",
      description: "Enterprise-grade custom software development services. Scalable, secure, and built for long-term growth. From NZ$8,000.",
      ogImage: "/og/software-development.jpg"
    }
  },
  {
    id: "mobile-app-development",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    icon: "Smartphone",
    description: "Native and cross-platform mobile applications for iOS and Android designed for exceptional user experiences.",
    longDescription: "We develop premium mobile applications that help businesses engage customers, streamline operations and launch new digital products. Every application is optimized for performance, security and scalability.",
    price: "From NZ$8,000",
    priceRange: "Business App: From NZ$15,000",
    buttonText: "View Mobile Apps",
    href: "/services/mobile-app-development",
    idealFor: ["Businesses", "Startups", "Enterprise"],
    included: [
      "Discovery",
      "UI Design",
      "UX Design",
      "React Native Development",
      "Native Integrations",
      "Authentication",
      "Push Notifications",
      "Offline Support",
      "API Integration",
      "Database",
      "Testing",
      "Analytics",
      "App Store Submission",
      "Google Play Submission",
      "30 Days Support"
    ],
    technologies: [
      "React Native", "Expo", "Firebase", "Supabase",
      "Prisma", "PostgreSQL", "Stripe", "Google Maps",
      "Clerk", "OpenAI"
    ],
    timeline: "8–20 weeks",
    benefits: [
      {
        title: "Native Performance",
        description: "High-performance apps that feel native on both iOS and Android."
      },
      {
        title: "Cross-Platform Efficiency",
        description: "Build once, deploy everywhere with React Native."
      },
      {
        title: "Engaging User Experiences",
        description: "Designed for exceptional engagement and user retention."
      }
    ],
    features: [
      "iOS Development",
      "Android Development",
      "React Native",
      "Push Notifications",
      "Authentication",
      "App Store Deployment"
    ],
    process: [
      {
        step: "Discovery",
        description: "Understanding your mobile app vision and target audience."
      },
      {
        step: "UI/UX Design",
        description: "Creating intuitive, beautiful mobile interfaces."
      },
      {
        step: "Development",
        description: "Building with React Native for cross-platform compatibility."
      },
      {
        step: "Testing",
        description: "Rigorous testing across devices and platforms."
      },
      {
        step: "Launch",
        description: "App Store and Google Play deployment."
      },
      {
        step: "Support",
        description: "Post-launch support and optimization."
      }
    ],
    faqs: [
      {
        question: "What platforms do you develop for?",
        answer: "We develop for iOS, Android, and cross-platform using React Native."
      },
      {
        question: "What is the typical timeline for a mobile app?",
        answer: "Timelines range from 8–20 weeks depending on complexity and features."
      },
      {
        question: "Do you help with app store submission?",
        answer: "Yes, we handle the entire App Store and Google Play submission process."
      },
      {
        question: "Can you integrate with existing systems?",
        answer: "We can integrate with existing APIs, databases, and third-party services."
      },
      {
        question: "What about ongoing maintenance?",
        answer: "We offer 30 days support included, with extended maintenance plans available."
      }
    ],
    metadata: {
      title: "Mobile App Development | Pakhreen",
      description: "Premium iOS and Android app development services. Native performance, cross-platform efficiency. From NZ$8,000.",
      ogImage: "/og/mobile-app-development.jpg"
    }
  },
  {
    id: "ai-automation",
    slug: "ai-automation",
    title: "AI Automation",
    icon: "Bot",
    description: "AI powered workflow automation that eliminates repetitive work and helps businesses operate more efficiently.",
    longDescription: "Transform repetitive business processes using AI powered automation. We integrate Make.com, n8n, OpenAI and business systems to automate tasks, improve productivity and reduce operational costs.",
    price: "From NZ$1,500",
    priceRange: "Business Automation: From NZ$3,500 • AI Agents: From NZ$7,500",
    buttonText: "Explore AI Automation",
    href: "/services/ai-automation",
    idealFor: ["Businesses", "Startups", "Enterprise"],
    included: [
      "Business Process Review",
      "Workflow Design",
      "AI Integration",
      "OpenAI",
      "Claude",
      "Make.com",
      "n8n",
      "Webhook Integration",
      "CRM Integration",
      "Email Automation",
      "Google Workspace",
      "Microsoft 365",
      "Slack",
      "Teams",
      "Reporting",
      "Documentation",
      "Training"
    ],
    technologies: [
      "OpenAI", "Make.com", "n8n", "REST APIs",
      "Webhooks", "Node.js", "Python", "PostgreSQL",
      "Prisma"
    ],
    timeline: "1–6 weeks",
    benefits: [
      {
        title: "Eliminate Repetitive Work",
        description: "Automate routine tasks and free up your team for strategic work."
      },
      {
        title: "AI-Powered Intelligence",
        description: "Leverage advanced AI models for smarter automation."
      },
      {
        title: "Rapid Implementation",
        description: "Quick deployment with measurable ROI within weeks."
      }
    ],
    features: [
      "AI Workflow Automation",
      "Make.com",
      "n8n",
      "OpenAI Integration",
      "CRM Automation",
      "API Integration"
    ],
    process: [
      {
        step: "Discovery",
        description: "Identifying automation opportunities in your business."
      },
      {
        step: "Workflow Design",
        description: "Designing efficient automated workflows."
      },
      {
        step: "AI Integration",
        description: "Implementing AI capabilities for intelligent automation."
      },
      {
        step: "Testing",
        description: "Ensuring reliability and accuracy."
      },
      {
        step: "Launch",
        description: "Deploying automation with team training."
      }
    ],
    faqs: [
      {
        question: "What can AI automation do for my business?",
        answer: "AI automation can handle repetitive tasks, improve efficiency, reduce errors, and free up your team for high-value work."
      },
      {
        question: "How quickly can we see results?",
        answer: "Results are typically visible within 1–6 weeks, with immediate efficiency gains."
      },
      {
        question: "What platforms do you work with?",
        answer: "We work with Make.com, n8n, OpenAI, and integrate with CRMs, ERPs, and business tools."
      },
      {
        question: "Do I need technical expertise?",
        answer: "No, we handle all technical aspects and provide training for your team."
      }
    ],
    metadata: {
      title: "AI Automation Services | Pakhreen",
      description: "AI-powered workflow automation for modern businesses. Eliminate repetitive work and operate more efficiently. From NZ$1,500.",
      ogImage: "/og/ai-automation.jpg"
    }
  },
  {
    id: "cloud-devops",
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    icon: "Cloud",
    description: "Reliable cloud infrastructure, deployment pipelines and DevOps solutions for modern applications.",
    longDescription: "Our cloud infrastructure and DevOps services improve scalability, reliability and deployment efficiency using modern cloud platforms and automation tools.",
    price: "NZ$120–180/hr",
    buttonText: "Learn More",
    href: "/services/cloud-devops",
    idealFor: ["Businesses", "Startups", "Enterprise"],
    included: [
      "Cloud Infrastructure Setup",
      "CI/CD Pipelines",
      "Docker",
      "Deployment Automation",
      "Monitoring",
      "Server Optimization"
    ],
    technologies: [
      "AWS", "Azure", "Google Cloud", "Cloudflare",
      "Docker", "CI/CD", "GitHub Actions",
      "Monitoring", "Security", "Infrastructure Automation"
    ],
    timeline: "2–8 weeks",
    benefits: [
      {
        title: "Scalable Infrastructure",
        description: "Cloud infrastructure that scales with your business needs."
      },
      {
        title: "Automated Deployments",
        description: "CI/CD pipelines for reliable, efficient deployments."
      },
      {
        title: "Enterprise Security",
        description: "Security-first approach protecting your infrastructure."
      }
    ],
    features: [
      "Cloud Infrastructure",
      "CI/CD Pipelines",
      "Docker",
      "Deployment Automation",
      "Monitoring",
      "Server Optimization"
    ],
    process: [
      {
        step: "Assessment",
        description: "Evaluating your current infrastructure and needs."
      },
      {
        step: "Design",
        description: "Architecting scalable, secure cloud solutions."
      },
      {
        step: "Implementation",
        description: "Setting up infrastructure and automation."
      },
      {
        step: "Monitoring",
        description: "Ensuring reliability and performance."
      }
    ],
    faqs: [
      {
        question: "What cloud platforms do you work with?",
        answer: "We work with AWS, Azure, Google Cloud, and Cloudflare."
      },
      {
        question: "What is included in your DevOps services?",
        answer: "Infrastructure setup, CI/CD pipelines, monitoring, security, and automation."
      },
      {
        question: "Can you help migrate existing infrastructure?",
        answer: "Yes, we provide migration services to modern cloud platforms."
      }
    ],
    metadata: {
      title: "Cloud & DevOps Services | Pakhreen",
      description: "Enterprise cloud infrastructure and DevOps solutions. Scalable, secure, and automated. NZ$120–180/hr.",
      ogImage: "/og/cloud-devops.jpg"
    }
  },
  {
    id: "ecommerce-solutions",
    slug: "ecommerce-solutions",
    title: "E-Commerce Solutions",
    icon: "ShoppingBag",
    description: "Scalable ecommerce platforms designed to increase sales and deliver exceptional customer experiences.",
    longDescription: "We create high performance ecommerce platforms that combine premium design, secure payments and scalable architecture to support business growth.",
    price: "From NZ$4,000",
    buttonText: "Learn More",
    href: "/services/ecommerce-solutions",
    idealFor: ["Businesses", "Startups", "Enterprise"],
    included: [
      "Shopify",
      "WooCommerce",
      "Custom Ecommerce",
      "Stripe",
      "Inventory",
      "Analytics",
      "Marketing",
      "SEO",
      "Checkout Optimisation"
    ],
    technologies: [
      "Shopify", "WooCommerce", "Stripe", "React",
      "Next.js", "TypeScript", "Node.js", "PostgreSQL"
    ],
    timeline: "4–12 weeks",
    benefits: [
      {
        title: "Increased Sales",
        description: "Optimized conversion funnels and checkout experiences."
      },
      {
        title: "Scalable Platform",
        description: "Ecommerce that grows with your business."
      },
      {
        title: "Secure Payments",
        description: "Enterprise-grade payment security and compliance."
      }
    ],
    features: [
      "Shopify",
      "Custom Ecommerce",
      "Stripe Integration",
      "Store Optimization",
      "Checkout Experience",
      "Inventory Systems"
    ],
    process: [
      {
        step: "Strategy",
        description: "Defining ecommerce goals and requirements."
      },
      {
        step: "Design",
        description: "Creating premium ecommerce experiences."
      },
      {
        step: "Development",
        description: "Building robust ecommerce platforms."
      },
      {
        step: "Launch",
        description: "Deploying with optimization and support."
      }
    ],
    faqs: [
      {
        question: "Which ecommerce platform do you recommend?",
        answer: "We work with Shopify, WooCommerce, and custom solutions based on your needs."
      },
      {
        question: "Can you integrate with our existing systems?",
        answer: "Yes, we integrate with CRMs, ERPs, and other business systems."
      },
      {
        question: "What payment gateways do you support?",
        answer: "We support Stripe, PayPal, and other major payment providers."
      }
    ],
    metadata: {
      title: "E-Commerce Solutions | Pakhreen",
      description: "Premium ecommerce platforms designed to increase sales. Secure, scalable, and conversion-focused. From NZ$4,000.",
      ogImage: "/og/ecommerce-solutions.jpg"
    }
  },
  {
    id: "web-digital-design",
    slug: "web-digital-design",
    title: "Web & Digital Design",
    icon: "Palette",
    description: "Premium UI/UX design and digital experiences crafted for modern brands.",
    longDescription: "Beautiful digital experiences designed to strengthen your brand, improve usability and create memorable customer interactions across every device.",
    price: "From NZ$1,500",
    buttonText: "Learn More",
    href: "/services/web-digital-design",
    idealFor: ["Businesses", "Startups", "Enterprise"],
    included: [
      "UI Design",
      "UX Design",
      "Website Design",
      "Landing Pages",
      "Brand Identity",
      "Logo Design",
      "Design Systems",
      "Marketing Assets"
    ],
    technologies: [
      "Figma", "Framer", "Webflow", "Design Systems",
      "Motion Design", "Prototyping"
    ],
    timeline: "2–8 weeks",
    benefits: [
      {
        title: "Brand Identity",
        description: "Distinctive brand experiences that resonate with your audience."
      },
      {
        title: "User-Centered Design",
        description: "Intuitive experiences that drive engagement."
      },
      {
        title: "Premium Quality",
        description: "World-class design for premium brands."
      }
    ],
    features: [
      "UI/UX Design",
      "Web Design",
      "Brand Identity",
      "Design Systems",
      "Motion Design",
      "Marketing Assets"
    ],
    process: [
      {
        step: "Discovery",
        description: "Understanding your brand and audience."
      },
      {
        step: "Research",
        description: "User research and competitive analysis."
      },
      {
        step: "Design",
        description: "Creating premium visual designs."
      },
      {
        step: "Refinement",
        description: "Iterative improvements based on feedback."
      }
    ],
    faqs: [
      {
        question: "What does your design process include?",
        answer: "Discovery, research, design, and refinement with a focus on premium quality."
      },
      {
        question: "Do you provide design systems?",
        answer: "Yes, we create comprehensive design systems for consistency and scalability."
      }
    ],
    metadata: {
      title: "Web & Digital Design | Pakhreen",
      description: "Premium UI/UX design services for modern brands. Beautiful, user-centered digital experiences. From NZ$1,500.",
      ogImage: "/og/web-digital-design.jpg"
    }
  }
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(service => service.slug === slug);
}