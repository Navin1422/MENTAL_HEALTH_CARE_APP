import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { GraduationCap, Building, Stethoscope } from 'lucide-react';

interface RoleSelectorProps {
  onRoleSelect: (role: 'student' | 'management' | 'doctor', additionalInfo: string) => void;
  language: 'en' | 'regional';
}

export default function RoleSelector({ onRoleSelect, language }: RoleSelectorProps) {
  const [selectedRole, setSelectedRole] = useState<'student' | 'management' | 'doctor' | null>(null);
  const [additionalInfo, setAdditionalInfo] = useState('');

  const text = {
    en: {
      title: 'Select Your Role',
      subtitle: 'Choose your role to access personalized features',
      student: 'College Student',
      management: 'College Management',
      doctor: 'Doctor',
      studentDesc: 'Access mental health resources and support',
      managementDesc: 'Monitor student mental health analytics',
      doctorDesc: 'Provide professional mental health services',
      collegeId: 'College ID',
      professionalId: 'Professional License ID',
      continue: 'Continue',
      placeholder: 'Enter your ID...'
    },
    regional: {
      title: 'اپنا کردار منتخب کریں',
      subtitle: 'ذاتی خصوصیات تک رسائی کے لیے اپنا کردار منتخب کریں',
      student: 'کالج کا طالب علم',
      management: 'کالج کا انتظام',
      doctor: 'ڈاکٹر',
      studentDesc: 'ذہنی صحت کے وسائل اور مدد تک رسائی',
      managementDesc: 'طلباء کی ذہنی صحت کا جائزہ',
      doctorDesc: 'پیشہ ورانہ ذہنی صحت کی خدمات',
      collegeId: 'کالج آئی ڈی',
      professionalId: 'پیشہ ور لائسنس آئی ڈی',
      continue: 'جاری رکھیں',
      placeholder: 'اپنی آئی ڈی درج کریں...'
    }
  };

  const t = text[language];

  const roles = [
    {
      id: 'student' as const,
      title: t.student,
      description: t.studentDesc,
      icon: GraduationCap,
      color: 'bg-primary/10 text-primary'
    },
    {
      id: 'management' as const,
      title: t.management,
      description: t.managementDesc,
      icon: Building,
      color: 'bg-secondary/10 text-secondary'
    },
    {
      id: 'doctor' as const,
      title: t.doctor,
      description: t.doctorDesc,
      icon: Stethoscope,
      color: 'bg-accent/10 text-accent'
    }
  ];

  const handleContinue = () => {
    if (selectedRole && additionalInfo.trim()) {
      onRoleSelect(selectedRole, additionalInfo);
      console.log(`Role selected: ${selectedRole}, Additional info: ${additionalInfo}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader className="text-center pb-6">
          <CardTitle className="font-heading text-3xl text-foreground">
            {t.title}
          </CardTitle>
          <p className="text-muted-foreground">
            {t.subtitle}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4">
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <Button
                  key={role.id}
                  variant={selectedRole === role.id ? 'default' : 'outline'}
                  size="lg"
                  className="h-20 justify-start gap-4 p-6"
                  onClick={() => setSelectedRole(role.id)}
                  data-testid={`button-role-${role.id}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${role.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col items-start text-left">
                    <span className="font-medium text-base">{role.title}</span>
                    <span className="text-sm opacity-70">{role.description}</span>
                  </div>
                </Button>
              );
            })}
          </div>
          
          {selectedRole && (
            <div className="space-y-4 pt-4 border-t">
              <div>
                <Label htmlFor="additional-info" className="text-sm font-medium">
                  {selectedRole === 'doctor' ? t.professionalId : t.collegeId}
                </Label>
                <Input
                  id="additional-info"
                  type="text"
                  placeholder={t.placeholder}
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                  className="mt-2"
                  data-testid="input-additional-info"
                />
              </div>
              
              <Button
                onClick={handleContinue}
                className="w-full"
                disabled={!additionalInfo.trim()}
                data-testid="button-continue-role"
              >
                {t.continue}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}