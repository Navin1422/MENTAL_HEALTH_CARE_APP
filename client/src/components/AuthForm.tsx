import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Eye, EyeOff, Heart } from 'lucide-react';

interface AuthFormProps {
  language: 'en' | 'regional';
  onAuth: (type: 'login' | 'signup', data: any) => void;
}

export default function AuthForm({ language, onAuth }: AuthFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const text = {
    en: {
      title: 'Welcome to Swizzle AI',
      subtitle: 'Your mental health companion for a better tomorrow',
      login: 'Sign In',
      signup: 'Sign Up',
      name: 'Full Name',
      email: 'Email Address',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      loginButton: 'Sign In',
      signupButton: 'Create Account',
      namePlaceholder: 'Enter your full name',
      emailPlaceholder: 'Enter your email address',
      passwordPlaceholder: 'Enter your password',
      confirmPasswordPlaceholder: 'Confirm your password',
      passwordStrength: 'Use at least 8 characters with letters and numbers',
      haveAccount: 'Already have an account?',
      needAccount: 'Need an account?'
    },
    regional: {
      title: 'سوِزل AI میں خوش آمدید',
      subtitle: 'بہتر کل کے لیے آپ کا ذہنی صحت کا ساتھی',
      login: 'لاگ ان',
      signup: 'اکاؤنٹ بنائیں',
      name: 'پورا نام',
      email: 'ای میل ایڈریس',
      password: 'پاس ورڈ',
      confirmPassword: 'پاس ورڈ کی تصدیق کریں',
      loginButton: 'لاگ ان کریں',
      signupButton: 'اکاؤنٹ بنائیں',
      namePlaceholder: 'اپنا پورا نام درج کریں',
      emailPlaceholder: 'اپنا ای میل ایڈریس درج کریں',
      passwordPlaceholder: 'اپنا پاس ورڈ درج کریں',
      confirmPasswordPlaceholder: 'اپنے پاس ورڈ کی تصدیق کریں',
      passwordStrength: 'کم از کم 8 حروف، حروف اور نمبر استعمال کریں',
      haveAccount: 'پہلے سے اکاؤنٹ موجود ہے؟',
      needAccount: 'اکاؤنٹ کی ضرورت ہے؟'
    }
  };

  const t = text[language];

  const handleSubmit = (type: 'login' | 'signup') => {
    console.log(`${type} submitted:`, formData);
    onAuth(type, formData);
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center pb-6">
          <div className="mx-auto mb-4 w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
            <Heart className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="font-heading text-2xl text-foreground">
            {t.title}
          </CardTitle>
          <p className="text-muted-foreground text-sm">
            {t.subtitle}
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login" data-testid="tab-login">{t.login}</TabsTrigger>
              <TabsTrigger value="signup" data-testid="tab-signup">{t.signup}</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="space-y-4">
              <div>
                <Label htmlFor="login-email">{t.email}</Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder={t.emailPlaceholder}
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  className="mt-2"
                  data-testid="input-login-email"
                />
              </div>
              
              <div>
                <Label htmlFor="login-password">{t.password}</Label>
                <div className="relative mt-2">
                  <Input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={t.passwordPlaceholder}
                    value={formData.password}
                    onChange={(e) => updateFormData('password', e.target.value)}
                    className="pr-10"
                    data-testid="input-login-password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3"
                    onClick={() => setShowPassword(!showPassword)}
                    data-testid="button-toggle-password"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              
              <Button
                onClick={() => handleSubmit('login')}
                className="w-full mt-6"
                data-testid="button-login-submit"
              >
                {t.loginButton}
              </Button>
            </TabsContent>
            
            <TabsContent value="signup" className="space-y-4">
              <div>
                <Label htmlFor="signup-name">{t.name}</Label>
                <Input
                  id="signup-name"
                  type="text"
                  placeholder={t.namePlaceholder}
                  value={formData.name}
                  onChange={(e) => updateFormData('name', e.target.value)}
                  className="mt-2"
                  data-testid="input-signup-name"
                />
              </div>
              
              <div>
                <Label htmlFor="signup-email">{t.email}</Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder={t.emailPlaceholder}
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  className="mt-2"
                  data-testid="input-signup-email"
                />
              </div>
              
              <div>
                <Label htmlFor="signup-password">{t.password}</Label>
                <div className="relative mt-2">
                  <Input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={t.passwordPlaceholder}
                    value={formData.password}
                    onChange={(e) => updateFormData('password', e.target.value)}
                    className="pr-10"
                    data-testid="input-signup-password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{t.passwordStrength}</p>
              </div>
              
              <div>
                <Label htmlFor="signup-confirm-password">{t.confirmPassword}</Label>
                <Input
                  id="signup-confirm-password"
                  type="password"
                  placeholder={t.confirmPasswordPlaceholder}
                  value={formData.confirmPassword}
                  onChange={(e) => updateFormData('confirmPassword', e.target.value)}
                  className="mt-2"
                  data-testid="input-signup-confirm-password"
                />
              </div>
              
              <Button
                onClick={() => handleSubmit('signup')}
                className="w-full mt-6"
                data-testid="button-signup-submit"
              >
                {t.signupButton}
              </Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}