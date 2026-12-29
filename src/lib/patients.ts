// 1. Create Patient
import prisma from './prisma.js';
export async function createPatient(data: {
    name: string;
    email: string;
    phone?: string | null;
    dateOfBirth?: Date | null;
}) {
    return await prisma.patient.create({
        data: {
            name: data.name,
            email: data.email,
            phone: data.phone ?? null,
            dateOfBirth: data.dateOfBirth ?? null,
        },
    });
}
// 2. Get Patient by ID
export async function getPatient(id: number) {
    const patient = await prisma.patient.findUnique({
        where: { id },
    });

    if (!patient) {
        throw new Error('Patient not found');
    }

    return patient;
}
// 3. Search Patients
export async function searchPatients(searchTerm: string) {
    return await prisma.patient.findMany({
        where: {
            OR: [
                {
                    name: {
                        contains: searchTerm,
                        mode: 'insensitive',
                    },
                },
                {
                    email: {
                        contains: searchTerm,
                        mode: 'insensitive',
                    },
                },
            ],
        },
    });
}
// 4. Update Patient Phone Number
export async function updatePatientPhone(id: number, phone: string) {
    return await prisma.patient.update({
        where: { id },
        data: {
            phone: phone,
        },
    });
}
// 5. Delete Patient
export async function deletePatient(id: number) {
    return await prisma.patient.delete({
        where: { id },
    });
}