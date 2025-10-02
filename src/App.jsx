import ThemeSwitcher from './components/ThemeSwitcher';
import PatientForm from './components/PatientForm';
// import UploadTemplateButton from './components/UploadTemplateButton';
// import TransliterateInput from './components/TransliterateInput';
// import LanguageSelector from './components/LanguageSelector';

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-light-bg dark:bg-dark-bg text-black dark:text-white relative">
      {/* <UploadTemplateButton onUpload={handleTemplateUpload} /> */}
      <div className="w-full max-w-2xl p-6">
        <div className="flex items-center mb-6">
          <h1 className="text-3xl font-bold">DoctorDocGen</h1>
          <div className="ml-4"><ThemeSwitcher /></div>
        </div>
        {/* <LanguageSelector /> */}
        <PatientForm />
        {/* <TransliterateInput /> */}
      </div>
    </div>
  );
}

export default App;