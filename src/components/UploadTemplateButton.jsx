import { useState } from 'react';
import { FiUpload } from 'react-icons/fi';
import { themeSignal } from '../signals';

function UploadTemplateButton({ onUpload }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div className="fixed top-6 right-6 z-50 flex items-center">
      <label
        className={`transition-all duration-300 ease-in-out rounded-full w-14 h-14 flex items-center justify-center hover:w-64 cursor-pointer
          bg-light-accent3 border-2 border-light-accent3 shadow-lg
          dark:bg-dark-accent2 dark:border-dark-accent2
          ${hovered ? 'w-64' : 'w-14'}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        tabIndex={0}
        htmlFor="template-upload-input"
        style={{ boxShadow: hovered ? (themeSignal.value === 'dark' ? '0 0 10px 2px #fbbf24' : '0 0 10px 2px #fbbf24') : undefined }}
      >
        <span className={`flex items-center justify-center w-14 h-14 ${hovered ? 'animate-bounce' : ''}`}>
          <FiUpload size={32} color={themeSignal.value === 'dark' ? '#fbbf24' : '#fff'} />
        </span>
        {hovered && (
          <span className="ml-2 font-semibold animate-fade-in text-light-accent3 dark:text-yellow-300">Upload Template</span>
        )}
      </label>
      {/*
      <input
        type="file"
        accept=".xlsx,.xls"
        className="ml-2"
        style={{ display: 'none' }}
        id="template-upload-input"
        onChange={onUpload}
      />
      */}
    </div>
  );
}

export default UploadTemplateButton;
