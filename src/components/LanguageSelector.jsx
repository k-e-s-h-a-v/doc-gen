import { langSignal } from '../signals';

function LanguageSelector() {
  return (
    <select
      className="mb-4 px-2 py-1 border rounded"
      value={langSignal.value}
      onChange={e => (langSignal.value = e.target.value)}
    >
      <option value="hi">Hindi</option>
      <option value="ta">Tamil</option>
      <option value="te">Telugu</option>
      <option value="bn">Bangla</option>
      <option value="gu">Gujarati</option>
      <option value="ml">Malayalam</option>
      <option value="kn">Kannada</option>
      <option value="mr">Marathi</option>
      <option value="pa">Punjabi</option>
      <option value="ur">Urdu</option>
      {/* Add more as needed */}
    </select>
  );
}

export default LanguageSelector;
