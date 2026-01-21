import { create } from 'zustand';
import { Feedback } from '../lib/types';

type Store = {
  feedbackItems: Feedback[];
  isLoading: boolean;
  errorMessage: string;
  selectedCompany: string;
  getCompanyList: () => string[];
  getFilteredFeedbackItems: () => Feedback[];
  addItemToList: (text: string) => Promise<void>;
  selectCompany: (company: string) => void;
  fetchFeedbackItems: () => Promise<void>;
};

export const useFeedbackItemsStore = create<Store>((set, get) => ({
  feedbackItems: [],
  isLoading: false,
  errorMessage: '',
  selectedCompany: '',
  getCompanyList: () =>
    get()
      .feedbackItems?.map((item) => item.company)
      .filter((company, index, array) => array.indexOf(company) === index),
  getFilteredFeedbackItems: () => {
    const state = get();

    return state.selectedCompany
      ? state.feedbackItems?.filter((item) => item.company === state.selectedCompany)
      : state.feedbackItems;
  },
  addItemToList: async (text: string) => {
    const company =
      text
        .split(' ')
        .find((word) => word.includes('#'))
        ?.substring(1) || '';

    const newItem: Feedback = {
      id: new Date().getTime(),
      text: text,
      upvoteCount: 0,
      daysAgo: 0,
      company,
      badgeLetter: company?.substring(0, 1).toUpperCase(),
    };

    set((state) => ({ feedbackItems: [newItem, ...state.feedbackItems] }));

    await fetch('https://6965d0a1f6de16bde44b2e3b.mockapi.io/feedbacks', {
      method: 'POST',
      body: JSON.stringify(newItem),
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    });
  },
  selectCompany: (company: string) => {
    set((state) => ({ selectedCompany: state.selectedCompany === company ? '' : company }));
  },
  fetchFeedbackItems: async () => {
    set(() => ({ isLoading: true }));

    try {
      const response = await fetch('https://6965d0a1f6de16bde44b2e3b.mockapi.io/feedbacks');

      if (!response.ok) {
        throw new Error('Error fetching data');
      }

      const data = await response.json();

      set(() => ({ feedbackItems: data }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong';
      set(() => ({ errorMessage: message }));
    }
    set(() => ({ isLoading: false }));
  },
}));
