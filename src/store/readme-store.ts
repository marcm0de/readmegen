import { create } from 'zustand';

export interface Badge {
  id: string;
  label: string;
  url: string;
  imageUrl: string;
}

export interface Screenshot {
  id: string;
  url: string;
  alt: string;
  caption: string;
}

export interface ReadmeData {
  projectName: string;
  description: string;
  logoUrl: string;
  badges: Badge[];
  features: string;
  prerequisites: string;
  installation: string;
  usage: string;
  screenshots: Screenshot[];
  techStack: string[];
  contributing: string;
  license: string;
  authorName: string;
  authorGithub: string;
  acknowledgments: string;
}

export type TemplateName = 'minimal' | 'standard' | 'detailed' | 'awesome';

interface ReadmeStore {
  data: ReadmeData;
  activeTemplate: TemplateName;
  darkMode: boolean;
  activeTab: 'editor' | 'preview' | 'raw';
  setData: (data: Partial<ReadmeData>) => void;
  setTemplate: (template: TemplateName) => void;
  toggleDarkMode: () => void;
  setActiveTab: (tab: 'editor' | 'preview' | 'raw') => void;
  addBadge: (badge: Badge) => void;
  removeBadge: (id: string) => void;
  addScreenshot: (screenshot: Screenshot) => void;
  removeScreenshot: (id: string) => void;
  toggleTech: (tech: string) => void;
  reset: () => void;
}

const defaultData: ReadmeData = {
  projectName: '',
  description: '',
  logoUrl: '',
  badges: [],
  features: '',
  prerequisites: '',
  installation: '',
  usage: '',
  screenshots: [],
  techStack: [],
  contributing: `Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your Changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the Branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request`,
  license: 'MIT',
  authorName: '',
  authorGithub: '',
  acknowledgments: '',
};

export const useReadmeStore = create<ReadmeStore>((set) => ({
  data: defaultData,
  activeTemplate: 'standard',
  darkMode: false,
  activeTab: 'editor',
  setData: (partial) => set((s) => ({ data: { ...s.data, ...partial } })),
  setTemplate: (activeTemplate) => set({ activeTemplate }),
  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
  setActiveTab: (activeTab) => set({ activeTab }),
  addBadge: (badge) => set((s) => ({ data: { ...s.data, badges: [...s.data.badges, badge] } })),
  removeBadge: (id) => set((s) => ({ data: { ...s.data, badges: s.data.badges.filter((b) => b.id !== id) } })),
  addScreenshot: (screenshot) => set((s) => ({ data: { ...s.data, screenshots: [...s.data.screenshots, screenshot] } })),
  removeScreenshot: (id) => set((s) => ({ data: { ...s.data, screenshots: s.data.screenshots.filter((ss) => ss.id !== id) } })),
  toggleTech: (tech) =>
    set((s) => ({
      data: {
        ...s.data,
        techStack: s.data.techStack.includes(tech)
          ? s.data.techStack.filter((t) => t !== tech)
          : [...s.data.techStack, tech],
      },
    })),
  reset: () => set({ data: defaultData }),
}));
