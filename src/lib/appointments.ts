import prisma from './prisma.js';

// 1. Book Appointment
export async function bookAppointment(data: {
    patientId: number;
    doctorId: number;
    appointmentDate: Date;
    notes?: string | null;
}) {
    return await prisma.appointment.create({
        data: {
            patient: {
                connect: { id: data.patientId },
            },
            doctor: {
                connect: { id: data.doctorId },
            },
            appointmentDate: data.appointmentDate,
            notes: data.notes ?? null,
        },
        include: {
            patient: true,
            doctor: true,
        },
    });
}
// 2. Get Full Appointment Details
export async function getAppointmentFull(id: number) {
    const appointment = await prisma.appointment.findUnique({
        where: { id },
        include: {
            patient: true,
            doctor: true,
        },
    });

    if (!appointment) {
        throw new Error('Appointment not found');
    }

    return appointment;
}
// 3. Get Doctor's Upcoming Appointments
export async function getDoctorUpcomingAppointments(doctorId: number) {
    return await prisma.appointment.findMany({
        where: {
            doctorId,
            appointmentDate: {
                gte: new Date(),
            },
            status: 'scheduled',
        },
        include: {
            patient: true,
            doctor: true,
        },
        orderBy: {
            appointmentDate: 'asc',
        },
    });
}
// 4. Update Appointment Status
export async function setAppointmentStatus(
    id: number,
    status: string
) {
    return await prisma.appointment.update({
        where: { id },
        data: { status },
    });
}
// 5. Cancel All Scheduled Appointments for a Patient
export async function cancelAllPatientAppointments(patientId: number) {
    return await prisma.appointment.updateMany({
        where: {
            patientId,
            status: 'scheduled',
        },
        data: {
            status: 'cancelled',
        },
    });
}
// 6. Delete Appointment
export async function deleteAppointment(id: number) {
    return await prisma.appointment.delete({
        where: { id },
    });
}