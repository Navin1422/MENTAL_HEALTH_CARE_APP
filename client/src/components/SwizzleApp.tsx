import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import LandingPage from './LandingPage';
import LanguageSelector from './LanguageSelector';
import RoleSelector from './RoleSelector';
import AuthForm from './AuthForm';
import StudentDashboard from './StudentDashboard';
import DoctorDashboard from './DoctorDashboard';
import CollegeDashboard from './CollegeDashboard';
import ScreeningTest from './ScreeningTest';
import TherapeuticGames from './TherapeuticGames';
import AIChat from './AIChat';
import AppointmentBooking from './AppointmentBooking';
import { Sun, Moon, ArrowLeft } from 'lucide-react';

type AppState = 
  | 'landing'
  | 'language-selection'
  | 'role-selection'
  | 'auth'
  | 'student-dashboard'
  | 'doctor-dashboard'
  | 'college-dashboard'
  | 'screening'
  | 'games'
  | 'chat'
  | 'appointments';

type UserRole = 'student' | 'management' | 'doctor';
type Language = 'en' | 'regional';

interface User {
  name: string;
  email: string;
  role: UserRole;
  additionalInfo: string;
  language: Language;
}

export default function SwizzleApp() {
  const [currentState, setCurrentState] = useState<AppState>('landing');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('en');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
    console.log('Dark mode toggled:', !isDarkMode);
  };

  // Navigation handlers
  const handleGetStarted = () => {
    setCurrentState('language-selection');
    console.log('Get started flow initiated');
  };

  const handleSignIn = () => {
    setCurrentState('language-selection');
    console.log('Sign in flow initiated');
  };

  const handleLanguageSelect = (language: Language) => {
    setSelectedLanguage(language);
    setCurrentState('role-selection');
    console.log('Language selected:', language);
  };

  const handleRoleSelect = (role: UserRole, additionalInfo: string) => {
    setSelectedRole(role);
    setCurrentState('auth');
    console.log('Role selected:', role, 'Additional info:', additionalInfo);
  };

  const handleAuth = (type: 'login' | 'signup', data: any) => {
    // Mock user creation - todo: remove mock functionality
    const user: User = {
      name: data.name || 'Demo User',
      email: data.email,
      role: selectedRole!,
      additionalInfo: 'Mock ID',
      language: selectedLanguage
    };
    
    setCurrentUser(user);
    
    // Navigate to appropriate dashboard based on role
    if (selectedRole === 'student') {
      setCurrentState('student-dashboard');
    } else if (selectedRole === 'doctor') {
      setCurrentState('doctor-dashboard');
    } else {
      setCurrentState('college-dashboard');
    }
    
    console.log('User authenticated:', user);
  };

  const handleScreeningComplete = (results: { phq9: number[]; gad7: number[] }) => {
    console.log('Screening completed:', results);
    // todo: Save results to backend
    setCurrentState('student-dashboard');
  };

  const handleBookingComplete = (booking: any) => {
    console.log('Appointment booking completed:', booking);
    // todo: Save booking to backend
    setCurrentState('student-dashboard');
  };

  const handleBackToLanding = () => {
    setCurrentState('landing');
    setCurrentUser(null);
    setSelectedRole(null);
    console.log('Returned to landing page');
  };

  const handleBackToDashboard = () => {
    if (currentUser?.role === 'student') {
      setCurrentState('student-dashboard');
    } else if (currentUser?.role === 'doctor') {
      setCurrentState('doctor-dashboard');
    } else {
      setCurrentState('college-dashboard');
    }
  };

  // Navigation header for authenticated states
  const renderNavigationHeader = () => {
    if (!currentUser || currentState === 'landing' || currentState === 'language-selection' || 
        currentState === 'role-selection' || currentState === 'auth') {
      return null;
    }

    const text = {
      en: {
        backToDashboard: 'Back to Dashboard',
        dashboard: 'Dashboard',
        screening: 'Screening',
        games: 'Games',
        chat: 'AI Chat',
        appointments: 'Book Appointment',
        signOut: 'Sign Out'
      },
      regional: {
        backToDashboard: 'ڈیش بورڈ پر واپس',
        dashboard: 'ڈیش بورڈ',
        screening: 'جانچ',
        games: 'کھیل',
        chat: 'AI چیٹ',
        appointments: 'ملاقات کا وقت',
        signOut: 'لاگ آؤٹ'
      }
    };

    const t = text[selectedLanguage];

    return (
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBackToDashboard}
              className="flex items-center gap-2"
              data-testid="button-back-dashboard"
            >
              <ArrowLeft className="h-4 w-4" />
              {t.backToDashboard}
            </Button>
            <Badge variant="secondary" className="text-xs">
              {currentUser.role === 'student' ? 'Student' : 
               currentUser.role === 'doctor' ? 'Doctor' : 'Management'} | {currentUser.language === 'en' ? 'English' : 'Regional'}
            </Badge>
          </div>
          
          {currentUser.role === 'student' && (
            <nav className="flex items-center gap-2">
              <Button
                variant={currentState === 'student-dashboard' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentState('student-dashboard')}
                data-testid="nav-dashboard"
              >
                {t.dashboard}
              </Button>
              <Button
                variant={currentState === 'screening' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentState('screening')}
                data-testid="nav-screening"
              >
                {t.screening}
              </Button>
              <Button
                variant={currentState === 'games' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentState('games')}
                data-testid="nav-games"
              >
                {t.games}
              </Button>
              <Button
                variant={currentState === 'chat' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentState('chat')}
                data-testid="nav-chat"
              >
                {t.chat}
              </Button>
              <Button
                variant={currentState === 'appointments' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentState('appointments')}
                data-testid="nav-appointments"
              >
                {t.appointments}
              </Button>
            </nav>
          )}

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              data-testid="button-theme-toggle"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBackToLanding}
              data-testid="button-sign-out"
            >
              {t.signOut}
            </Button>
          </div>
        </div>
      </header>
    );
  };

  // Render current state
  const renderCurrentState = () => {
    switch (currentState) {
      case 'landing':
        return (
          <LandingPage
            onGetStarted={handleGetStarted}
            onSignIn={handleSignIn}
          />
        );

      case 'language-selection':
        return (
          <LanguageSelector
            onLanguageSelect={handleLanguageSelect}
            selectedLanguage={selectedLanguage}
          />
        );

      case 'role-selection':
        return (
          <RoleSelector
            onRoleSelect={handleRoleSelect}
            language={selectedLanguage}
          />
        );

      case 'auth':
        return (
          <AuthForm
            language={selectedLanguage}
            onAuth={handleAuth}
          />
        );

      case 'student-dashboard':
        return (
          <StudentDashboard
            language={selectedLanguage}
            userName={currentUser?.name || 'User'}
            onBookAppointment={() => setCurrentState('appointments')}
          />
        );

      case 'doctor-dashboard':
        return (
          <DoctorDashboard
            language={selectedLanguage}
            doctorName={currentUser?.name || 'Doctor'}
          />
        );

      case 'college-dashboard':
        return (
          <CollegeDashboard
            language={selectedLanguage}
            collegeName="Sample College"
          />
        );

      case 'screening':
        return (
          <ScreeningTest
            language={selectedLanguage}
            onComplete={handleScreeningComplete}
            onBack={handleBackToDashboard}
          />
        );

      case 'games':
        return (
          <TherapeuticGames
            language={selectedLanguage}
          />
        );

      case 'chat':
        return (
          <AIChat
            language={selectedLanguage}
            userName={currentUser?.name || 'User'}
          />
        );

      case 'appointments':
        return (
          <AppointmentBooking
            language={selectedLanguage}
            studentName={currentUser?.name || 'User'}
            onBookingComplete={handleBookingComplete}
          />
        );

      default:
        return <div>State not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {renderNavigationHeader()}
      {renderCurrentState()}
    </div>
  );
}