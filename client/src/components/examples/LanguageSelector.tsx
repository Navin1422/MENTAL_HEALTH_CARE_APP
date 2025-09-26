import LanguageSelector from '../LanguageSelector';

export default function LanguageSelectorExample() {
  return (
    <LanguageSelector 
      onLanguageSelect={(lang) => console.log('Language selected:', lang)} 
    />
  );
}