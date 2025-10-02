import { IndicTransliterate } from '@ai4bharat/indic-transliterate';
import { langSignal, textSignal } from '../signals';

function TransliterateInput() {
  return (
    <div className="mt-6">
      <label className="block mb-1">Transliterate</label>
      <IndicTransliterate
        value={textSignal.value}
        onChangeText={text => (textSignal.value = text)}
        lang={langSignal.value}
        className="border px-2 py-1 rounded w-full"
      />
    </div>
  );
}

export default TransliterateInput;
