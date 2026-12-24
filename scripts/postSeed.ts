import { PrismaClient, PostStatus } from "../app/generated/prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import "dotenv/config"

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
})
const prisma = new PrismaClient({ adapter })

const posts = [
  {
    slug: "business-analysis-from-zero",
    title: "تحلیل کسب‌وکار: نقطه شروعی کاربردی",
    excerpt:
      "نیازهای کسب‌وکار را درک کنید، مشکلات را شناسایی کنید و انتظارات ذی‌نفعان را به نیازمندی‌های قابل اجرا تبدیل کنید.",
    image: "/images/blog/business-analysis.jpg",
    category: "Business Analysis",
    tags: ["BA", "BABOK", "نیازمندی‌ها"],
    readTime: 7,
  },
  {
    slug: "business-process-engineering",
    title: "مهندسی فرایندهای کسب‌وکار: گلوگاه را پیدا کنید",
    excerpt:
      "یاد بگیرید چگونه گردش کار را ترسیم کنید، محدودیت‌ها را شناسایی کنید و فرایندها را با تمرکز بر نتایج قابل اندازه‌گیری بازطراحی کنید.",
    image: "/images/blog/process-engineering.jpg",
    category: "Business Analysis",
    tags: ["BPE", "BPM", "بهینه‌سازی"],
    readTime: 8,
  },
  {
    slug: "introduction-to-bpm",
    title: "مدیریت فرایندهای کسب‌وکار چیست؟",
    excerpt:
      "با نحوه ارتباط مدل‌سازی، اجرا، پایش و بهبود مستمر فرایندها آشنا شوید.",
    image: "/images/blog/bpm.jpg",
    category: "Business Analysis",
    tags: ["BPM", "فرایندها", "مدیریت"],
    readTime: 6,
  },
  {
    slug: "find-the-real-business-problem",
    title: "آیا دارید مسئله درستی را حل می‌کنید؟",
    excerpt:
      "پیش از صرف زمان و هزینه برای ارائه راه‌حل، نشانه‌های مشکل را از دلایل ریشه‌ای آن تفکیک کنید.",
    image: "/images/blog/root-cause.jpg",
    category: "Business Analysis",
    tags: ["حل مسئله", "تحلیل", "استراتژی"],
    readTime: 5,
  },
  {
    slug: "kpi-design-for-teams",
    title: "شاخص‌های کلیدی عملکردی طراحی کنید که واقعاً اهمیت دارند",
    excerpt:
      "معیارهایی انتخاب کنید که عملکرد واقعی را نشان دهند و به تصمیم‌گیری بهتر کمک کنند، نه اینکه صرفاً گزارش‌های ظاهری تولید کنند.",
    image: "/images/blog/kpi.jpg",
    category: "Business Analysis",
    tags: ["KPI", "معیارهای عملکرد", "تیم‌ها"],
    readTime: 7,
  },
  {
    slug: "stakeholder-analysis-guide",
    title: "تحلیل ذی‌نفعان بدون حدس و گمان",
    excerpt:
      "میزان نفوذ، انتظارات و نیازهای ارتباطی ذی‌نفعان را مشخص کنید تا ابتکارها و پروژه‌های پیچیده در مسیر مشترکی حرکت کنند.",
    image: "/images/blog/stakeholders.jpg",
    category: "Business Analysis",
    tags: ["ذی‌نفعان", "BABOK", "ارتباطات"],
    readTime: 6,
  },
  {
    slug: "user-stories-that-work",
    title: "داستان‌های کاربری بنویسید که برای توسعه‌دهندگان کاربردی باشند",
    excerpt:
      "نیازهای کاربران را به معیارهای پذیرش شفاف و نتایجی قابل ارزیابی برای تیم توسعه تبدیل کنید.",
    image: "/images/blog/user-stories.jpg",
    category: "Technology",
    tags: ["چابک", "نیازمندی‌ها", "توسعه"],
    readTime: 6,
  },
  {
    slug: "root-cause-analysis",
    title: "پنج چرا: ابزاری ساده برای تحلیل علت ریشه‌ای",
    excerpt:
      "با استفاده از پرسشگری ساختاریافته، مشکلات تکرارشونده را بدون نتیجه‌گیری عجولانه بررسی کنید.",
    image: "/images/blog/five-whys.jpg",
    category: "Productivity",
    tags: ["حل مسئله", "فرایندها", "تحلیل"],
    readTime: 4,
  },
  {
    slug: "scrum-fundamentals",
    title: "مبانی اسکرام برای تحلیلگران کسب‌وکار",
    excerpt:
      "با مسئولیت‌ها، رویدادها و مصنوعات اسکرام و همچنین نقش تحلیلگران در فرایند تحویل محصول آشنا شوید.",
    image: "/images/blog/scrum.jpg",
    category: "Technology",
    tags: ["اسکرام", "چابک", "تیم‌ها"],
    readTime: 8,
  },
  {
    slug: "scrumban-practical-guide",
    title: "اسکرام‌بن: ترکیب ساختار با جریان کار",
    excerpt:
      "یاد بگیرید چه زمانی باید چرخه برنامه‌ریزی اسکرام را حفظ کرد و از روش‌های کانبان برای آشکارسازی گلوگاه‌ها استفاده کرد.",
    image: "/images/blog/scrumban.jpg",
    category: "Technology",
    tags: ["اسکرام‌بن", "کانبان", "چابک"],
    readTime: 9,
  },
  {
    slug: "kanban-work-in-progress",
    title: "چرا محدود کردن کارهای در حال انجام، جریان کار را بهبود می‌دهد؟",
    excerpt:
      "ببینید چگونه محدودیت کارهای در حال انجام، فشار بیش از حد بر تیم‌ها را آشکار می‌کند و به تکمیل سریع‌تر کارها کمک می‌کند.",
    image: "/images/blog/kanban.jpg",
    category: "Productivity",
    tags: ["کانبان", "WIP", "تیم‌ها"],
    readTime: 5,
  },
  {
    slug: "measure-process-efficiency",
    title: "اندازه‌گیری کارایی فرایند با زمان چرخه",
    excerpt:
      "از زمان چرخه و نرخ خروجی برای درک عملکرد تحویل و شناسایی تأخیرها استفاده کنید.",
    image: "/images/blog/cycle-time.jpg",
    category: "Business Analysis",
    tags: ["BPM", "معیارهای عملکرد", "کانبان"],
    readTime: 7,
  },
  {
    slug: "mvp-validation",
    title:
      "یک MVP بسازید تا یاد بگیرید، نه اینکه دیگران را تحت تأثیر قرار دهید",
    excerpt:
      "کوچک‌ترین آزمایش کاربردی را طراحی کنید تا درستی فرضیات کسب‌وکار خود را بسنجید.",
    image: "/images/blog/mvp.jpg",
    category: "Startups",
    tags: ["MVP", "اعتبارسنجی", "محصول"],
    readTime: 6,
  },
  {
    slug: "tam-sam-som",
    title: "TAM، SAM و SOM: اندازه بازار خود را تخمین بزنید",
    excerpt:
      "یک فرصت گسترده در بازار را به تخمینی واقع‌بینانه از مشتریانی که می‌توانید به آن‌ها خدمت‌رسانی کنید تبدیل کنید.",
    image: "/images/blog/tam-sam-som.jpg",
    category: "Startups",
    tags: ["تحقیقات بازار", "استراتژی", "استارتاپ‌ها"],
    readTime: 7,
  },
  {
    slug: "product-market-fit-signals",
    title: "چگونه نشانه‌های اولیه تناسب محصول با بازار را تشخیص دهیم؟",
    excerpt:
      "فراتر از تعداد دانلودها و ثبت‌نام‌ها بروید و شواهدی پیدا کنید که نشان می‌دهند مشتریان واقعاً برای محصول شما ارزش قائل هستند.",
    image: "/images/blog/product-market-fit.jpg",
    category: "Startups",
    tags: ["محصول", "مشتریان", "رشد"],
    readTime: 8,
  },
  {
    slug: "customer-journey-mapping",
    title: "نقشه‌برداری از سفر مشتری برای بهبود نرخ تبدیل",
    excerpt:
      "موانع و نقاط اصطکاک را در مراحل آگاهی، شروع استفاده، فعال‌سازی، حفظ مشتری و خرید مجدد شناسایی کنید.",
    image: "/images/blog/customer-journey.jpg",
    category: "Business Development",
    tags: ["سفر مشتری", "نرخ تبدیل", "رشد"],
    readTime: 7,
  },
  {
    slug: "sales-funnel-metrics",
    title: "قیف فروش خود را با داده‌ها تحلیل کنید",
    excerpt:
      "نرخ تبدیل در هر مرحله را بررسی کنید تا مشخص شود مشتریان بالقوه در کدام بخش از فرایند فروش از دست می‌روند.",
    image: "/images/blog/sales-funnel.jpg",
    category: "Business Development",
    tags: ["فروش", "نرخ تبدیل", "معیارهای عملکرد"],
    readTime: 6,
  },
  {
    slug: "customer-segmentation",
    title: "بخش‌بندی مشتریان فراتر از ویژگی‌های جمعیت‌شناختی",
    excerpt:
      "مشتریان را بر اساس رفتار، نیازها و ارزش آن‌ها گروه‌بندی کنید تا بازاریابی و فروش هدفمندتری داشته باشید.",
    image: "/images/blog/segmentation.jpg",
    category: "Business Development",
    tags: ["CRM", "بخش‌بندی", "بازاریابی"],
    readTime: 7,
  },
  {
    slug: "unit-economics",
    title: "اقتصاد واحد: بدانید جذب هر مشتری چقدر هزینه دارد",
    excerpt:
      "هزینه جذب مشتری، ارزش طول عمر مشتری و حاشیه سود مشارکت را به یکدیگر پیوند دهید تا از پایداری اقتصادی کسب‌وکار مطمئن شوید.",
    image: "/images/blog/unit-economics.jpg",
    category: "Finance",
    tags: ["اقتصاد واحد", "CAC", "LTV"],
    readTime: 8,
  },
  {
    slug: "cash-flow-for-startups",
    title:
      "جریان نقدی: چرا کسب‌وکارهای سودآور هم ممکن است با کمبود پول مواجه شوند؟",
    excerpt:
      "تفاوت سود حسابداری و نقدینگی موردنیاز برای انجام تعهدات مالی را درک کنید.",
    image: "/images/blog/cash-flow.jpg",
    category: "Finance",
    tags: ["جریان نقدی", "استارتاپ‌ها", "مالی"],
    readTime: 6,
  },
  {
    slug: "break-even-analysis",
    title: "تحلیل نقطه سربه‌سر برای تصمیم‌گیری بهتر",
    excerpt:
      "محاسبه کنید برای پوشش هزینه‌های ثابت و متغیر، به فروش چند واحد از محصول خود نیاز دارید.",
    image: "/images/blog/break-even.jpg",
    category: "Finance",
    tags: ["نقطه سربه‌سر", "مالی", "برنامه‌ریزی"],
    readTime: 5,
  },
  {
    slug: "prioritization-frameworks",
    title: "اولویت‌بندی کارها بر اساس تأثیر و میزان تلاش",
    excerpt:
      "ابتکارها و فعالیت‌های رقیب را با استفاده از یک چارچوب کاربردی مقایسه کنید، بدون اینکه وانمود کنید تمام تخمین‌ها دقیق هستند.",
    image: "/images/blog/prioritization.jpg",
    category: "Productivity",
    tags: ["اولویت‌بندی", "استراتژی", "برنامه‌ریزی"],
    readTime: 5,
  },
  {
    slug: "deep-work-for-builders",
    title: "کار عمیق برای کسانی که چیزی می‌سازند",
    excerpt:
      "جلسات کاری متمرکزی ایجاد کنید که از توجه و تمرکز شما محافظت کنند و در عین حال همکاری و پیشرفت کارها را متوقف نکنند.",
    image: "/images/blog/deep-work.jpg",
    category: "Productivity",
    tags: ["تمرکز", "بهره‌وری", "عادت‌ها"],
    readTime: 6,
  },
  {
    slug: "automation-process-first",
    title: "پیش از خودکارسازی یک فرایند، آن را اصلاح کنید",
    excerpt:
      "چرا خودکارسازی یک گردش کار معیوب می‌تواند ناکارآمدی را سریع‌تر، پرهزینه‌تر و شناسایی آن را دشوارتر کند.",
    image: "/images/blog/automation.jpg",
    category: "Technology",
    tags: ["خودکارسازی", "BPE", "بهینه‌سازی"],
    readTime: 7,
  },
]

async function main() {
  const now = new Date()

  for (const [index, post] of posts.entries()) {
    const publishedAt = new Date(now)
    publishedAt.setDate(now.getDate() - index * 3)

    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {
        ...post,
        status: PostStatus.PUBLISHED,
        publishedAt,
      },
      create: {
        ...post,
        status: PostStatus.PUBLISHED,
        publishedAt,
      },
    })
  }

  console.log(`Seeded ${posts.length} blog posts.`)
}

main()
  .catch((error) => {
    console.error("Failed to seed blog posts:", error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
