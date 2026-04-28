import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.voter.deleteMany();
  await prisma.candidate.deleteMany();
  await prisma.user.deleteMany();

  // Create Admin
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@election.com',
      password: hashedPassword,
      role: 'Admin',
    },
  });

  // Create Dummy Candidates
  await prisma.candidate.createMany({
    data: [
      {
        name: 'Rahul Sharma',
        party: 'Development Party',
        electionType: 'MLA',
        ward: 'West Zone',
        manifesto: 'Better roads and water supply.',
      },
      {
        name: 'Priya Patel',
        party: 'Progressive Alliance',
        electionType: 'Municipal',
        ward: 'Ward 4',
        manifesto: 'Green city initiative.',
      },
    ],
  });

  // Create Dummy Voters
  await prisma.voter.createMany({
    data: [
      {
        voterId: 'VOTER12345',
        name: 'Amit Kumar',
        age: 35,
        gender: 'Male',
        ward: 'West Zone',
        booth: 'Booth 1A',
        tag: 'Undecided',
        phone: '9876543210',
      },
      {
        voterId: 'VOTER67890',
        name: 'Sunita Singh',
        age: 42,
        gender: 'Female',
        ward: 'Ward 4',
        booth: 'Booth 4B',
        tag: 'Supporter',
        phone: '9876543211',
      },
      {
        voterId: 'VOTER11111',
        name: 'Rohan Desai',
        age: 28,
        gender: 'Male',
        ward: 'West Zone',
        booth: 'Booth 1A',
        tag: 'Opposition',
      },
    ],
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
