import { useState } from 'react';
import { MAX_CHARACTERS } from '../../lib/const';

type FeedbackFormProps = {
  onAddToList: (value: string) => void;
};

const FeedbackForm = ({ onAddToList }: FeedbackFormProps) => {
  const [text, setText] = useState('');
  const [validationIndicator, setValidationIndicator] = useState<'success' | 'error' | null>(null);

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = event.target.value;
    if (newText.length > MAX_CHARACTERS) {
      return;
    }
    setText(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const feedbackText = text.trim();

    if (
      feedbackText.includes('#') &&
      feedbackText.length >= 5 &&
      feedbackText.split(' ').length > 1
    ) {
      setValidationIndicator('success');

      setTimeout(() => setValidationIndicator(null), 2000);
    } else {
      setValidationIndicator('error');
      setTimeout(() => setValidationIndicator(null), 2000);
      return;
    }

    onAddToList(feedbackText);
    setText('');
  };

  const charCount = MAX_CHARACTERS - text.length;

  return (
    <div className="form-wrapper">
      <form
        onSubmit={handleSubmit}
        className={`form ${
          validationIndicator === 'success'
            ? 'form--valid'
            : validationIndicator === 'error'
            ? 'form--invalid'
            : ''
        }`}>
        <textarea
          value={text}
          onChange={handleChange}
          id="feedback-textarea"
          placeholder="blabla"
          spellCheck={false}
        />

        <label htmlFor="feedback-textarea">
          Enter your feedback here, remember to #hashtag the company
        </label>

        <div>
          <p className="u-italic">{charCount}</p>
          <button>
            <span>Submit</span>
          </button>
        </div>
      </form>

      {validationIndicator === 'error' && <p className="form-error">Please #hashtag the company</p>}
    </div>
  );
};

export default FeedbackForm;
