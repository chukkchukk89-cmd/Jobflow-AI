
import React from 'react';
import { Variant } from '../../types';

interface ResumeEditorProps {
  selectedVariant: Variant;
  handleUpdateBullet: (variantId: string, bulletIndex: number, newText: string) => void;
}

const ResumeEditor: React.FC<ResumeEditorProps> = ({ selectedVariant, handleUpdateBullet }) => {
  return (
    <div className="bg-white text-zinc-900 rounded-sm shadow-xl p-8 font-serif text-sm">
      <h3 className="text-xs font-bold uppercase border-b border-zinc-300 mb-2 pb-1">
        Professional Summary
      </h3>
      <p className="text-zinc-700 leading-relaxed mb-4">{selectedVariant.summary}</p>

      <h3 className="text-xs font-bold uppercase border-b border-zinc-300 mb-2 pb-1">
        Experience
      </h3>
      <ul className="space-y-2 list-disc pl-5">
        {selectedVariant.bullets.map((bullet, i) => (
          <li
            key={i}
            className={`transition-all ${
              bullet.status === 'needs_review' ? 'bg-yellow-100 p-2 rounded' : ''
            }`}
          >
            {bullet.status === 'needs_review' && (
              <div className="text-xs text-yellow-700 font-bold mb-1">
                Please Review: <span className="font-normal italic">"{bullet.originalText}"</span>
              </div>
            )}
            <input
              value={bullet.text}
              onChange={(e) => handleUpdateBullet(selectedVariant.variant_id, i, e.target.value)}
              className={`w-full outline-none leading-relaxed ${
                bullet.status === 'needs_review' ? 'focus:bg-yellow-200' : 'focus:bg-blue-50'
              }`}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ResumeEditor;
