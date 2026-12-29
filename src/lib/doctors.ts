import prisma from './prisma.js';

// 1. Create Doctor
export async function createDoctor(data: {
    name: string;
    specialty: string;
    email: string;
}) {
    return await prisma.doctor.create({
        data: {
            name: data.name,
            specialty: data.specialty,
            email: data.email,
        },
    });
}
// 2. Get Doctor by ID
export async function getDoctor(id: number) {
    const doctor = await prisma.doctor.findUnique({
        where: { id },
    });

    if (!doctor) {
        throw new Error('Doctor not found');
    }

    return doctor;
}
// 3. List Doctors by Specialty
export async function listDoctorsBySpecialty(specialty: string) {
    return await prisma.doctor.findMany({
        where: {
            specialty: {
                equals: specialty,
                mode: 'insensitive',
            },
        },
    });
}
// 4. Delete Doctor
export async function deleteDoctor(id: number) {
    try {
        return await prisma.doctor.delete({
            where: { id },
        });
    } catch (error: unknown) {
        if (
            typeof error === 'object' &&
            error !== null &&
            'code' in error &&
            error.code === 'P2003'
        ) {
            throw new Error(
                'Cannot delete a doctor who still has appointments.'
            );
        }

        throw error;
    }
}