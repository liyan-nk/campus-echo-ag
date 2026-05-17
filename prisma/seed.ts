import { PrismaClient, PostStatus, Role } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seeding...");

  // 1. Seed Categories
  const categories = [
    { name: "Academics", color: "blue" },
    { name: "Hostel", color: "green" },
    { name: "Cafeteria", color: "orange" },
    { name: "Infrastructure", color: "purple" },
    { name: "Mental Health", color: "pink" },
  ];

  console.log("Creating categories...");
  for (const cat of categories) {
    await prisma.category.upsert({
      where: { name: cat.name },
      update: {},
      create: cat,
    });
  }

  // 2. Seed Admin User
  console.log("Creating Admin account...");
  const adminPassword = await hash("Admin@123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@campusecho.com" },
    update: {},
    create: {
      email: "admin@campusecho.com",
      passwordHash: adminPassword,
      role: Role.ADMIN,
      anonymousId: "Admin-Root",
    },
  });

  // 3. Seed Demo Student
  console.log("Creating Student demo account...");
  const studentPassword = await hash("Student@123", 10);
  const student = await prisma.user.upsert({
    where: { email: "student@campusecho.com" },
    update: {},
    create: {
      email: "student@campusecho.com",
      passwordHash: studentPassword,
      role: Role.STUDENT,
      anonymousId: "Echo#8x9p",
    },
  });

  // 4. Seed Demo Posts
  console.log("Creating demo posts...");
  const academicsCat = await prisma.category.findUnique({ where: { name: "Academics" } });
  const cafeteriaCat = await prisma.category.findUnique({ where: { name: "Cafeteria" } });

  if (academicsCat && cafeteriaCat) {
    const post1 = await prisma.post.create({
      data: {
        title: "Library hours should be extended during finals",
        content: "The main library currently closes at 10 PM. During finals week, many of us need a quiet place to study until midnight. Can we get extended hours?",
        status: PostStatus.UNDER_REVIEW,
        authorId: student.id,
        categoryId: academicsCat.id,
        score: 15,
      },
    });

    const post2 = await prisma.post.create({
      data: {
        title: "Cafeteria vegan options are severely lacking",
        content: "The cafeteria menu has almost zero protein options for vegans. Can the administration look into partnering with better food vendors?",
        status: PostStatus.RESOLVED,
        authorId: student.id,
        categoryId: cafeteriaCat.id,
        score: 42,
      },
    });

    // 5. Seed Comments
    console.log("Adding demo comments...");
    await prisma.comment.create({
      data: {
        content: "I completely agree, the library gets packed around 9 PM anyway.",
        authorId: admin.id,
        postId: post1.id,
      },
    });
    
    // 6. Admin Response
    await prisma.adminResponse.create({
      data: {
        content: "We have reviewed the vendor contracts and will be introducing a dedicated vegan station next semester.",
        authorId: admin.id,
        postId: post2.id,
      },
    });
  }

  console.log("✅ Database seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
