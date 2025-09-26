import StudentDashboard from '../StudentDashboard';

export default function StudentDashboardExample() {
  return (
    <StudentDashboard 
      language="en" 
      userName="Sarah Ahmed"
      onBookAppointment={() => console.log('Book appointment clicked')}
    />
  );
}