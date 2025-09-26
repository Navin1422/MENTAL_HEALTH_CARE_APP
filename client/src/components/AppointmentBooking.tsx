import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  CalendarIcon,
  Clock,
  Stethoscope,
  MapPin,
  Phone,
  CheckCircle,
  Star,
  Video
} from 'lucide-react';

interface AppointmentBookingProps {
  language: 'en' | 'regional';
  studentName: string;
  onBookingComplete: (booking: any) => void;
}

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  location: string;
  availability: string[];
  consultationFee: string;
  languages: string[];
  avatar: string;
  isOnline: boolean;
}

export default function AppointmentBooking({ language, studentName, onBookingComplete }: AppointmentBookingProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [appointmentType, setAppointmentType] = useState<'in-person' | 'video'>('video');
  const [concerns, setConcerns] = useState<string>('');
  const [urgencyLevel, setUrgencyLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [currentStep, setCurrentStep] = useState<'doctors' | 'datetime' | 'details' | 'confirmation'>('doctors');

  const text = {
    en: {
      title: 'Book Appointment',
      subtitle: 'Connect with qualified mental health professionals',
      selectDoctor: 'Select a Doctor',
      selectDateTime: 'Choose Date & Time',
      appointmentDetails: 'Appointment Details',
      confirmation: 'Confirmation',
      availableDoctors: 'Available Doctors',
      specialty: 'Specialty',
      experience: 'Experience',
      rating: 'Rating',
      location: 'Location',
      languages: 'Languages',
      consultationFee: 'Consultation Fee',
      available: 'Available',
      selectButton: 'Select This Doctor',
      backButton: 'Back',
      nextButton: 'Next',
      bookButton: 'Book Appointment',
      appointmentDate: 'Appointment Date',
      timeSlot: 'Time Slot',
      appointmentType: 'Appointment Type',
      inPerson: 'In-Person',
      videoCall: 'Video Call',
      concerns: 'Describe Your Concerns',
      urgencyLevel: 'Urgency Level',
      low: 'Low',
      medium: 'Medium',
      high: 'High - Need urgent attention',
      concernsPlaceholder: 'Please describe what you would like to discuss with the doctor...',
      bookingSuccess: 'Appointment Booked Successfully!',
      bookingDetails: 'Your appointment has been scheduled. You will receive a confirmation email shortly.',
      contactDoctor: 'Contact Doctor',
      rescheduleOption: 'Reschedule if needed',
      timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM']
    },
    regional: {
      title: 'ملاقات کا وقت طے کریں',
      subtitle: 'قابل ذہنی صحت کے پیشہ ور افراد سے رابطہ کریں',
      selectDoctor: 'ڈاکٹر کا انتخاب کریں',
      selectDateTime: 'تاریخ اور وقت منتخب کریں',
      appointmentDetails: 'ملاقات کی تفصیلات',
      confirmation: 'تصدیق',
      availableDoctors: 'دستیاب ڈاکٹرز',
      specialty: 'خصوصیت',
      experience: 'تجربہ',
      rating: 'درجہ بندی',
      location: 'مقام',
      languages: 'زبانیں',
      consultationFee: 'مشاورے کی فیس',
      available: 'دستیاب',
      selectButton: 'اس ڈاکٹر کا انتخاب کریں',
      backButton: 'واپس',
      nextButton: 'اگلا',
      bookButton: 'ملاقات کا وقت طے کریں',
      appointmentDate: 'ملاقات کی تاریخ',
      timeSlot: 'وقت کا خانہ',
      appointmentType: 'ملاقات کی قسم',
      inPerson: 'ذاتی طور پر',
      videoCall: 'ویڈیو کال',
      concerns: 'اپنے خدشات بیان کریں',
      urgencyLevel: 'فوری ضرورت کی سطح',
      low: 'کم',
      medium: 'اوسط',
      high: 'زیادہ - فوری توجہ درکار',
      concernsPlaceholder: 'براہ کرم بتائیں کہ آپ ڈاکٹر سے کیا بات چیت کرنا چاہتے ہیں...',
      bookingSuccess: 'ملاقات کامیابی سے طے ہو گئی!',
      bookingDetails: 'آپ کی ملاقات کا شیڈول ہو گیا ہے۔ آپ کو جلد ہی تصدیقی ای میل موصول ہوگی۔',
      contactDoctor: 'ڈاکٹر سے رابطہ کریں',
      rescheduleOption: 'ضرورت پڑنے پر دوبارہ وقت طے کریں',
      timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM']
    }
  };

  const t = text[language];

  // Mock doctors data - in real app, this would come from API
  const mockDoctors: Doctor[] = [
    {
      id: '1',
      name: 'Dr. Fatima Shah',
      specialty: 'Clinical Psychologist',
      experience: '8 years',
      rating: 4.8,
      location: 'Srinagar',
      availability: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'],
      consultationFee: '₹800',
      languages: ['English', 'Urdu', 'Kashmiri'],
      avatar: '👩‍⚕️',
      isOnline: true
    },
    {
      id: '2',
      name: 'Dr. Ahmad Mir',
      specialty: 'Psychiatrist',
      experience: '12 years',
      rating: 4.9,
      location: 'Jammu',
      availability: ['10:00 AM', '11:00 AM', '04:00 PM', '05:00 PM'],
      consultationFee: '₹1200',
      languages: ['English', 'Urdu', 'Hindi'],
      avatar: '👨‍⚕️',
      isOnline: true
    },
    {
      id: '3',
      name: 'Dr. Priya Sharma',
      specialty: 'Counseling Psychologist',
      experience: '6 years',
      rating: 4.7,
      location: 'Jammu',
      availability: ['09:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'],
      consultationFee: '₹600',
      languages: ['English', 'Hindi'],
      avatar: '👩‍⚕️',
      isOnline: false
    }
  ];

  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setCurrentStep('datetime');
    console.log('Doctor selected:', doctor.name);
  };

  const handleDateTimeNext = () => {
    if (selectedDate && selectedTimeSlot) {
      setCurrentStep('details');
    }
  };

  const handleBookingSubmit = () => {
    const booking = {
      doctor: selectedDoctor,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      type: appointmentType,
      concerns: concerns,
      urgencyLevel: urgencyLevel,
      studentName: studentName,
      bookingId: Date.now().toString()
    };
    
    console.log('Appointment booked:', booking);
    setCurrentStep('confirmation');
    onBookingComplete(booking);
  };

  const renderDoctorSelection = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="font-heading text-2xl font-semibold mb-2">{t.availableDoctors}</h2>
        <p className="text-muted-foreground">{t.subtitle}</p>
      </div>
      
      <div className="grid gap-6">
        {mockDoctors.map((doctor) => (
          <Card 
            key={doctor.id} 
            className={`shadow-sm hover-elevate cursor-pointer transition-all ${
              selectedDoctor?.id === doctor.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => handleDoctorSelect(doctor)}
            data-testid={`doctor-card-${doctor.id}`}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="text-4xl">{doctor.avatar}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-medium text-lg">{doctor.name}</h3>
                    {doctor.isOnline && (
                      <Badge variant="secondary" className="text-xs">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                        {t.available}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm mb-4">
                    <div className="flex items-center gap-2">
                      <Stethoscope className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">{t.specialty}:</span>
                      <span>{doctor.specialty}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-secondary" />
                      <span className="text-muted-foreground">{t.experience}:</span>
                      <span>{doctor.experience}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="text-muted-foreground">{t.rating}:</span>
                      <span>{doctor.rating}/5</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-accent" />
                      <span className="text-muted-foreground">{t.location}:</span>
                      <span>{doctor.location}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{t.languages}: {doctor.languages.join(', ')}</p>
                      <p className="font-medium text-primary">{t.consultationFee}</p>
                    </div>
                    <Button 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDoctorSelect(doctor);
                      }}
                      data-testid={`button-select-doctor-${doctor.id}`}
                    >
                      {t.selectButton}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderDateTimeSelection = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="font-heading text-2xl font-semibold mb-2">{t.selectDateTime}</h2>
        <p className="text-muted-foreground">with Dr. {selectedDoctor?.name}</p>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">{t.appointmentDate}</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              disabled={(date) => date < new Date() || date > new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)}
              className="rounded-md border"
              data-testid="calendar-appointment"
            />
          </CardContent>
        </Card>
        
        <div className="space-y-6">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">{t.timeSlot}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {selectedDoctor?.availability.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTimeSlot === time ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedTimeSlot(time)}
                    className="justify-center"
                    data-testid={`time-slot-${time.replace(/[^a-zA-Z0-9]/g, '')}`}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">{t.appointmentType}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button
                  variant={appointmentType === 'video' ? 'default' : 'outline'}
                  className="w-full justify-start gap-3"
                  onClick={() => setAppointmentType('video')}
                  data-testid="button-video-appointment"
                >
                  <Video className="h-4 w-4" />
                  {t.videoCall}
                </Button>
                <Button
                  variant={appointmentType === 'in-person' ? 'default' : 'outline'}
                  className="w-full justify-start gap-3"
                  onClick={() => setAppointmentType('in-person')}
                  data-testid="button-inperson-appointment"
                >
                  <MapPin className="h-4 w-4" />
                  {t.inPerson}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <div className="flex justify-between pt-6">
        <Button 
          variant="outline" 
          onClick={() => setCurrentStep('doctors')}
          data-testid="button-back-to-doctors"
        >
          {t.backButton}
        </Button>
        <Button 
          onClick={handleDateTimeNext}
          disabled={!selectedDate || !selectedTimeSlot}
          data-testid="button-next-to-details"
        >
          {t.nextButton}
        </Button>
      </div>
    </div>
  );

  const renderAppointmentDetails = () => (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="font-heading text-2xl font-semibold mb-2">{t.appointmentDetails}</h2>
        <p className="text-muted-foreground">Please provide additional information</p>
      </div>
      
      <Card className="shadow-sm">
        <CardContent className="p-6 space-y-6">
          <div>
            <Label htmlFor="concerns" className="text-sm font-medium">{t.concerns}</Label>
            <Textarea
              id="concerns"
              placeholder={t.concernsPlaceholder}
              value={concerns}
              onChange={(e) => setConcerns(e.target.value)}
              className="mt-2 min-h-[120px]"
              data-testid="textarea-concerns"
            />
          </div>
          
          <div>
            <Label className="text-sm font-medium">{t.urgencyLevel}</Label>
            <Select value={urgencyLevel} onValueChange={(value: 'low' | 'medium' | 'high') => setUrgencyLevel(value)}>
              <SelectTrigger className="mt-2" data-testid="select-urgency">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">{t.low}</SelectItem>
                <SelectItem value="medium">{t.medium}</SelectItem>
                <SelectItem value="high">{t.high}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Appointment Summary */}
          <div className="border-t pt-6">
            <h3 className="font-medium mb-4">Appointment Summary</h3>
            <div className="bg-primary/5 rounded-lg p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Doctor:</span>
                <span>{selectedDoctor?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date:</span>
                <span>{selectedDate?.toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Time:</span>
                <span>{selectedTimeSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Type:</span>
                <span>{appointmentType === 'video' ? t.videoCall : t.inPerson}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Fee:</span>
                <span className="font-medium">{selectedDoctor?.consultationFee}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={() => setCurrentStep('datetime')}
          data-testid="button-back-to-datetime"
        >
          {t.backButton}
        </Button>
        <Button 
          onClick={handleBookingSubmit}
          disabled={!concerns.trim()}
          data-testid="button-book-appointment"
        >
          {t.bookButton}
        </Button>
      </div>
    </div>
  );

  const renderConfirmation = () => (
    <div className="max-w-2xl mx-auto text-center">
      <div className="mb-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h2 className="font-heading text-2xl font-semibold mb-2">{t.bookingSuccess}</h2>
        <p className="text-muted-foreground">{t.bookingDetails}</p>
      </div>
      
      <Card className="shadow-sm text-left mb-6">
        <CardContent className="p-6">
          <h3 className="font-medium mb-4">Booking Details</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Booking ID:</span>
              <span className="font-mono">#{Date.now().toString().slice(-6)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Doctor:</span>
              <span>{selectedDoctor?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date & Time:</span>
              <span>{selectedDate?.toLocaleDateString()} at {selectedTimeSlot}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Type:</span>
              <span>{appointmentType === 'video' ? t.videoCall : t.inPerson}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <Badge className="bg-green-100 text-green-800">Confirmed</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button variant="outline" className="flex items-center gap-2">
          <Phone className="h-4 w-4" />
          {t.contactDoctor}
        </Button>
        <Button variant="outline" className="flex items-center gap-2">
          <CalendarIcon className="h-4 w-4" />
          {t.rescheduleOption}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="font-heading text-3xl font-semibold text-foreground mb-2">
            {t.title}
          </h1>
          
          {/* Progress Steps */}
          <div className="flex items-center gap-2 mt-4">
            {['doctors', 'datetime', 'details', 'confirmation'].map((step, index) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep === step ? 'bg-primary text-primary-foreground' :
                  ['doctors', 'datetime', 'details', 'confirmation'].indexOf(currentStep) > index ? 'bg-green-100 text-green-600' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {index + 1}
                </div>
                {index < 3 && (
                  <div className={`w-8 h-0.5 ${
                    ['doctors', 'datetime', 'details', 'confirmation'].indexOf(currentStep) > index ? 'bg-green-200' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {currentStep === 'doctors' && renderDoctorSelection()}
        {currentStep === 'datetime' && renderDateTimeSelection()}
        {currentStep === 'details' && renderAppointmentDetails()}
        {currentStep === 'confirmation' && renderConfirmation()}
      </div>
    </div>
  );
}