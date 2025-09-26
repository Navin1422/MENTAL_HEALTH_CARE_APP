import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe } from 'lucide-react';

interface LanguageSelectorProps {
  onLanguageSelect: (language: 'en' | 'regional') => void;
  selectedLanguage?: 'en' | 'regional';
}

export default function LanguageSelector({ onLanguageSelect, selectedLanguage }: LanguageSelectorProps) {
  const [selected, setSelected] = useState<'en' | 'regional' | null>(selectedLanguage || null);

  const handleLanguageSelect = (lang: 'en' | 'regional') => {
    setSelected(lang);
    onLanguageSelect(lang);
    console.log(`Language selected: ${lang}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center pb-6">
          <div className="mx-auto mb-4 w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
            <Globe className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="font-heading text-2xl text-foreground">
            Choose Your Language
          </CardTitle>
          <p className="text-muted-foreground text-sm">
            Please select your preferred language to continue
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            variant={selected === 'en' ? 'default' : 'outline'}
            size="lg"
            className="w-full h-14 text-base font-medium justify-start gap-3"
            onClick={() => handleLanguageSelect('en')}
            data-testid="button-language-english"
          >
            <span className="text-2xl">🇺🇸</span>
            <div className="flex flex-col items-start">
              <span>English</span>
              <span className="text-xs opacity-70">International Language</span>
            </div>
          </Button>
          
          <Button
            variant={selected === 'regional' ? 'default' : 'outline'}
            size="lg"
            className="w-full h-14 text-base font-medium justify-start gap-3"
            onClick={() => handleLanguageSelect('regional')}
            data-testid="button-language-regional"
          >
            <span className="text-2xl">🏔️</span>
            <div className="flex flex-col items-start">
              <span>Regional Language</span>
              <span className="text-xs opacity-70">Urdu / Kashmiri</span>
            </div>
          </Button>
          
          {selected && (
            <div className="pt-4">
              <p className="text-sm text-muted-foreground text-center">
                ✓ You selected {selected === 'en' ? 'English' : 'Regional Language'}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}