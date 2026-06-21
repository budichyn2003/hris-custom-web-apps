import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding default permissions...');

  const defaultPermissions = [
    // Auth & Users
    { name: 'user:create', description: 'Create system users' },
    { name: 'user:read', description: 'View user records' },
    { name: 'user:update', description: 'Edit user accounts' },
    { name: 'user:delete', description: 'Suspend or remove users' },

    // Employees
    { name: 'employee:create', description: 'Add new employee profiles' },
    { name: 'employee:read', description: 'View employee profiles & directory' },
    { name: 'employee:update', description: 'Modify employment/personal details' },
    { name: 'employee:delete', description: 'Terminate/Resign employee profiles' },

    // Attendance
    { name: 'attendance:checkin', description: 'Perform check-in/out logging' },
    { name: 'attendance:read', description: 'View historical attendance records' },
    { name: 'attendance:manage', description: 'Adjust schedules, shifts, or timesheets' },

    // Leaves
    { name: 'leave:request', description: 'Submit leave request forms' },
    { name: 'leave:approve', description: 'Approve or reject leave requests' },
    { name: 'leave:read', description: 'View personal or team leave calendars' },

    // Meetings
    { name: 'meeting:create', description: 'Schedule meetings and invite participants' },
    { name: 'meeting:read', description: 'View scheduled meetings' },

    // AI & RAG KB
    { name: 'ai:chat', description: 'Interact with AI assistant workspace' },
    { name: 'document:manage', description: 'Upload and delete company SOP handbooks' },

    // Analytics
    { name: 'analytics:read', description: 'Access dashboard report metrics' }
  ];

  for (const perm of defaultPermissions) {
    await prisma.permission.upsert({
      where: { name: perm.name },
      update: { description: perm.description },
      create: { name: perm.name, description: perm.description }
    });
  }

  console.log(`Successfully seeded ${defaultPermissions.length} permissions.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
