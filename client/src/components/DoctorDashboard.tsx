import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Calendar as CalendarIcon,
  Users, 
  Clock,
  CheckCircle,
  XCircle,
  Stethoscope,
  MessageSquare,
  Phone
} from 'lucide-react';

interface DoctorDashboardProps {
  language: 'en' | 'regional';
  doctorName: string;
}

export default function DoctorDashboard({ language, doctorName }: DoctorDashboardProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedAppointment, setSelectedAppointment] = useState<string | null>(null);

  const text = {
    en: {
      welcome: 'Welcome back, Dr.',
      dashboard: 'Doctor Dashboard',
      todaySchedule: "Today's Schedule",
      upcomingAppointments: 'Upcoming Appointments',
      patientRequests: 'Patient Requests',
      availability: 'Manage Availability',
      statistics: 'Statistics',
      totalPatients: 'Total Patients',
      appointmentsToday: 'Appointments Today',
      pendingRequests: 'Pending Requests',
      approve: 'Approve',
      decline: 'Decline',
      reschedule: 'Reschedule',
      completed: 'Completed',
      pending: 'Pending',
      confirmed: 'Confirmed',
      viewDetails: 'View Details',
      addNotes: 'Add Notes',
      contactPatient: 'Contact Patient',
      setAvailable: 'Set Available',
      unavailable: 'Set Unavailable',
      timeSlot: 'Time Slot',
      patient: 'Patient',
      reason: 'Reason',
      status: 'Status',
      notes: 'Notes',
      save: 'Save Notes'
    },
    regional: {
      welcome: 'واپس آنے پر خوش آمدید، ڈاکٹر',
      dashboard: 'ڈاکٹر ڈیش بورڈ',
      todaySchedule: 'آج کا شیڈول',
      upcomingAppointments: 'آنے والی ملاقاتیں',
      patientRequests: 'مریضوں کی درخواستیں',
      availability: 'دستیابی کا انتظام',
      statistics: 'اعداد و شمار',
      totalPatients: 'کل مریض',
      appointmentsToday: 'آج ملاقاتیں',
      pendingRequests: 'زیر التوا درخواستیں',
      approve: 'منظور کریں',
      decline: 'مسترد کریں',
      reschedule: 'دوبارہ شیڈول کریں',
      completed: 'مکمل',
      pending: 'زیر التوا',
      confirmed: 'تصدیق شدہ',
      viewDetails: 'تفصیلات دیکھیں',
      addNotes: 'نوٹس شامل کریں',
      contactPatient: 'مریض سے رابطہ کریں',
      setAvailable: 'دستیاب قرار دیں',
      unavailable: 'غیر دستیاب قرار دیں',
      timeSlot: 'وقت کا خانہ',
      patient: 'مریض',
      reason: 'وجہ',
      status: 'حالت',
      notes: 'نوٹس',
      save: 'نوٹس محفوظ کریں'
    }
  };

  const t = text[language];

  // Mock data - todo: remove mock functionality
  const mockData = {
    stats: {
      totalPatients: 42,
      appointmentsToday: 6,
      pendingRequests: 3
    },
    appointments: [
      {
        id: '1',
        patient: 'Sarah Ahmed',
        time: '09:00 AM',
        date: '2024-01-20',
        reason: 'Anxiety consultation',
        status: 'confirmed',
        notes: 'First-time patient, referred by college counselor'
      },
      {
        id: '2',
        patient: 'Mohammed Hassan',
        time: '10:30 AM',
        date: '2024-01-20',
        reason: 'Follow-up depression treatment',
        status: 'completed',
        notes: 'Showing improvement, continue current medication'
      },
      {
        id: '3',
        patient: 'Fatima Khan',
        time: '02:00 PM',
        date: '2024-01-20',
        reason: 'Stress management',
        status: 'pending',
        notes: ''
      }
    ],
    requests: [
      {
        id: '4',
        patient: 'Ali Raza',
        requestedTime: '03:30 PM',
        requestedDate: '2024-01-21',
        reason: 'Panic attacks',
        urgency: 'high'
      },
      {
        id: '5',
        patient: 'Zara Malik',
        requestedTime: '11:00 AM',
        requestedDate: '2024-01-22',
        reason: 'Sleep disorders',
        urgency: 'medium'
      }
    ]
  };

  const handleAppointmentAction = (appointmentId: string, action: string) => {
    console.log(`${action} appointment:`, appointmentId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-orange-100 text-orange-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4 space-y-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-heading text-3xl font-semibold text-foreground mb-2">
            {t.welcome} {doctorName}
          </h1>
          <p className="text-muted-foreground">{t.dashboard}</p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.totalPatients}</p>
                  <p className="font-semibold text-2xl">{mockData.stats.totalPatients}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center">
                  <Clock className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.appointmentsToday}</p>
                  <p className="font-semibold text-2xl">{mockData.stats.appointmentsToday}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                  <MessageSquare className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.pendingRequests}</p>
                  <p className="font-semibold text-2xl">{mockData.stats.pendingRequests}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Today's Schedule */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5" />
                {t.todaySchedule}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockData.appointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className={`p-4 rounded-xl border transition-all hover-elevate cursor-pointer ${
                    selectedAppointment === appointment.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedAppointment(appointment.id)}
                  data-testid={`appointment-${appointment.id}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Stethoscope className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">{appointment.patient}</h4>
                        <p className="text-xs text-muted-foreground">{appointment.time}</p>
                      </div>
                    </div>
                    <Badge className={`text-xs ${getStatusColor(appointment.status)}`}>
                      {t[appointment.status as keyof typeof t] || appointment.status}
                    </Badge>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-2">{appointment.reason}</p>
                  
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="text-xs h-7">
                      {t.viewDetails}
                    </Button>
                    {appointment.status === 'pending' && (
                      <>
                        <Button 
                          size="sm" 
                          variant="default" 
                          className="text-xs h-7"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAppointmentAction(appointment.id, 'approve');
                          }}
                          data-testid={`button-approve-${appointment.id}`}
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {t.approve}
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="text-xs h-7"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAppointmentAction(appointment.id, 'decline');
                          }}
                          data-testid={`button-decline-${appointment.id}`}
                        >
                          <XCircle className="h-3 w-3 mr-1" />
                          {t.decline}
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Patient Requests */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>{t.patientRequests}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockData.requests.map((request) => (
                <div
                  key={request.id}
                  className="p-4 rounded-xl border hover-elevate"
                  data-testid={`request-${request.id}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-sm">{request.patient}</h4>
                    <Badge className={`text-xs ${getUrgencyColor(request.urgency)}`}>
                      {request.urgency} priority
                    </Badge>
                  </div>
                  
                  <div className="text-xs text-muted-foreground mb-3 space-y-1">
                    <p><strong>{t.timeSlot}:</strong> {request.requestedTime}, {request.requestedDate}</p>
                    <p><strong>{t.reason}:</strong> {request.reason}</p>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="default" 
                      className="text-xs h-7"
                      onClick={() => handleAppointmentAction(request.id, 'approve')}
                      data-testid={`button-approve-request-${request.id}`}
                    >
                      <CheckCircle className="h-3 w-3 mr-1" />
                      {t.approve}
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="text-xs h-7"
                      onClick={() => handleAppointmentAction(request.id, 'reschedule')}
                      data-testid={`button-reschedule-${request.id}`}
                    >
                      <Clock className="h-3 w-3 mr-1" />
                      {t.reschedule}
                    </Button>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="text-xs h-7"
                      onClick={() => handleAppointmentAction(request.id, 'contact')}
                      data-testid={`button-contact-${request.id}`}
                    >
                      <Phone className="h-3 w-3 mr-1" />
                      {t.contactPatient}
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Availability Management */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>{t.availability}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-3">
                    {selectedDate ? selectedDate.toLocaleDateString() : 'Select a date'}
                  </h4>
                  <div className="space-y-2">
                    {['09:00 AM', '10:30 AM', '02:00 PM', '03:30 PM', '05:00 PM'].map((time) => (
                      <div key={time} className="flex items-center justify-between p-2 rounded-lg border">
                        <span className="text-sm">{time}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-xs h-7"
                          onClick={() => console.log(`Toggle availability for ${time}`)}
                          data-testid={`button-toggle-${time.replace(/[^a-zA-Z0-9]/g, '')}`}
                        >
                          {t.setAvailable}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
                
                {selectedAppointment && (
                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-3">{t.addNotes}</h4>
                    <Textarea
                      placeholder="Add notes about this appointment..."
                      className="mb-3"
                      data-testid="textarea-appointment-notes"
                    />
                    <Button 
                      size="sm" 
                      className="w-full"
                      onClick={() => console.log('Save notes for', selectedAppointment)}
                      data-testid="button-save-notes"
                    >
                      {t.save}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}