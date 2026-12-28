import prisma from './prisma.js';

async function main() {
    await prisma.appointment.deleteMany();
    await prisma.patient.deleteMany();
    await prisma.doctor.deleteMany();

    const patient = await prisma.patient.create({
        data: {
            name: 'Test Patient',
            email: 'testpatient@example.com',
            phone: '9876543210',
        },
    });

    const doctor = await prisma.doctor.create({
        data: {
            name: 'Dr. Test',
            specialty: 'General Medicine',
            email: 'doctor@example.com',
        },
    });

    console.log('Seed data created successfully!');
    console.log('Patient:', patient.name);
    console.log('Doctor:', doctor.name);
}

main()
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });