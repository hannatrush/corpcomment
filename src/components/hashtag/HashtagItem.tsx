import { useFeedbackItemsStore } from '../../stores/feedbackItemsStore';

type HashtagItemProps = {
  company: string;
  onClick: (value: string) => void;
};

const HashtagItem = ({ company, onClick }: HashtagItemProps) => {
  const selectedCompany = useFeedbackItemsStore((state) => state.selectedCompany);

  return (
    <li>
      <button
        onClick={() => onClick(company)}
        className={selectedCompany === company ? 'selected-hashtag' : ''}>
        #{company}
      </button>
    </li>
  );
};

export default HashtagItem;
