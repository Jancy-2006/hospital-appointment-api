import prisma from './lib/prisma.js';

import {
    createPatient,
    getPatient,
    searchPatients,
    updatePatientPhone,
    deletePatient,
} from './lib/patients.js';

import {
    createDoctor,
    getDoctor,
    listDoctorsBySpecialty,
    deleteDoctor,
} from './lib/doctors.js';

import {
    bookAppointment,
    getAppointmentFull,
    getDoctorUpcomingAppointments,
    setAppointmentStatus,
    cancelAllPatientAppointments,
    deleteAppointment,
} from './lib/appointments.js';

async function main() {
    console.log('── Patients ──────────────────────────');

    const uniqueId = Date.now();

    const patient = await createPatient({
        name: `CRUD Test Patient ${uniqueId}`,
        email: `patient${uniqueId}@example.com`,
        phone: '9876543210',
    });

    console.log('Created:', patient.name);

    const foundPatient = await getPatient(patient.id);
    console.log('Found:', foundPatient.name);

    const updatedPatient = await updatePatientPhone(
        patient.id,
        '8888888888'
    );

    console.log('Updated phone:', updatedPatient.phone);

    const searchResults = await searchPatients(patient.name);
    console.log('Search results:', searchResults.length);

    console.log('── Doctors ───────────────────────────');

    const doctor = await createDoctor({
        name: 'Dr. CRUD Test',
        specialty: 'General Medicine',
        email: `doctor${uniqueId}@example.com`,
    });

    console.log('Created:', doctor.name);
    console.log('Found:', (await getDoctor(doctor.id)).name);

    const doctors = await listDoctorsBySpecialty('General Medicine');

    console.log(
        'General Medicine doctors:',
        doctors.filter((item) => item.id === doctor.id).length
    );

    console.log('── Appointments ──────────────────────');

    const appointment = await bookAppointment({
        patientId: patient.id,
        doctorId: doctor.id,
        appointmentDate: new Date(Date.now() + 86400000),
        notes: 'Test appointment',
    });

    console.log('Booked for:', appointment.patient.name);

    const fullAppointment = await getAppointmentFull(appointment.id);

    console.log(
        'Full fetch:',
        fullAppointment.patient.name,
        'with',
        fullAppointment.doctor.name
    );

    const schedule = await getDoctorUpcomingAppointments(doctor.id);

    console.log('Doctor schedule:', schedule.length, 'appointment(s)');

    try {
        await deleteDoctor(doctor.id);
    } catch (error) {
        if (error instanceof Error) {
            console.log('Delete doctor with an appointment:', error.message);
        }
    }

    const updatedAppointment = await setAppointmentStatus(
        appointment.id,
        'completed'
    );

    console.log('Status updated to:', updatedAppointment.status);

    const secondAppointment = await bookAppointment({
        patientId: patient.id,
        doctorId: doctor.id,
        appointmentDate: new Date(Date.now() + 172800000),
        notes: 'Second test appointment',
    });

    const cancelled = await cancelAllPatientAppointments(patient.id);

    console.log(
        'Cancelled scheduled appointments:',
        cancelled.count
    );

    console.log('── Cleanup ───────────────────────────');

    await deleteAppointment(appointment.id);
    await deleteAppointment(secondAppointment.id);
    await deletePatient(patient.id);
    await deleteDoctor(doctor.id);

    console.log('Test data cleaned up!');
}

main()
    .catch((error) => {
        console.error('Test failed:', error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });