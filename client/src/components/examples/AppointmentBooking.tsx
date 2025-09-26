import AppointmentBooking from '../AppointmentBooking';

export default function AppointmentBookingExample() {
  return (
    <AppointmentBooking
      language="en"
      studentName="Sarah Ahmed"
      onBookingComplete={(booking) => console.log('Booking completed:', booking)}
    />
  );
}