export type Category = {
  id: string;
  name: string;
  icon: string;
  color: string;
  count: number;
};

export type Skill = {
  id: string;
  name: string;
  category: string;
  description: string;
};

export type Step = {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
};

export type Feature = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export type Stat = {
  id: string;
  value: string;
  label: string;
};

export const categories: Category[] = [
  { id: 'programming', name: 'Programming', icon: 'Code2', color: 'from-teal-500 to-teal-700', count: 6 },
  { id: 'web-dev', name: 'Web Development', icon: 'Globe', color: 'from-blue-500 to-blue-700', count: 5 },
  { id: 'design', name: 'Design', icon: 'Palette', color: 'from-amber-500 to-amber-700', count: 4 },
  { id: 'languages', name: 'Languages', icon: 'Languages', color: 'from-rose-500 to-rose-700', count: 3 },
  { id: 'music', name: 'Music', icon: 'Music', color: 'from-violet-500 to-violet-700', count: 3 },
  { id: 'business', name: 'Business', icon: 'Briefcase', color: 'from-emerald-500 to-emerald-700', count: 4 },
  { id: 'communication', name: 'Communication', icon: 'MessageSquare', color: 'from-cyan-500 to-cyan-700', count: 3 },
  { id: 'data-science', name: 'Data Science', icon: 'BarChart3', color: 'from-indigo-500 to-indigo-700', count: 4 },
];

export const skills: Skill[] = [
  { id: 'java', name: 'Java', category: 'Programming', description: 'Object-oriented programming fundamentals and advanced concepts.' },
  { id: 'python', name: 'Python', category: 'Programming', description: 'Versatile language for scripting, automation, and data work.' },
  { id: 'cpp', name: 'C++', category: 'Programming', description: 'Systems programming with memory management and performance.' },
  { id: 'sql', name: 'SQL', category: 'Programming', description: 'Query and manage relational databases with confidence.' },
  { id: 'react', name: 'React', category: 'Web Development', description: 'Build modern component-based user interfaces.' },
  { id: 'uiux', name: 'UI/UX', category: 'Design', description: 'Design intuitive, user-centered digital experiences.' },
  { id: 'data-science', name: 'Data Science', category: 'Data Science', description: 'Analyze data and build predictive models.' },
  { id: 'figma', name: 'Figma', category: 'Design', description: 'Collaborative interface design and prototyping.' },
  { id: 'nodejs', name: 'Node.js', category: 'Web Development', description: 'Server-side JavaScript for scalable applications.' },
  { id: 'spanish', name: 'Spanish', category: 'Languages', description: "Learn one of the world's most spoken languages." },
  { id: 'guitar', name: 'Guitar', category: 'Music', description: 'From chords to fingerstyle — start playing music.' },
  { id: 'marketing', name: 'Marketing', category: 'Business', description: 'Digital marketing strategies for real-world growth.' },
];

export const steps: Step[] = [
  { id: 'step1', number: '01', title: 'Create Your Profile', description: 'Add your department, year, bio, and the skills you can teach or want to learn.', icon: 'UserPlus' },
  { id: 'step2', number: '02', title: 'Discover Skills', description: 'Explore the skills and students available on the platform.', icon: 'Search' },
  { id: 'step3', number: '03', title: 'Send a Swap Request', description: 'Find someone whose skills match what you want to learn and reach out.', icon: 'Send' },
  { id: 'step4', number: '04', title: 'Learn Together', description: 'Exchange knowledge through a peer-to-peer skill session.', icon: 'GraduationCap' },
];

export const features: Feature[] = [
  { id: 'discover', title: 'DISCOVER', description: 'Find skills and students that match your interests.', icon: 'Compass' },
  { id: 'peer-learning', title: 'PEER LEARNING', description: 'Learn directly from fellow students who know the material.', icon: 'Users' },
  { id: 'skill-exchange', title: 'SKILL EXCHANGE', description: 'Exchange knowledge instead of simply consuming courses.', icon: 'Repeat' },
  { id: 'reviews', title: 'REVIEWS', description: 'Build trust through feedback from completed learning sessions.', icon: 'Star' },
];

export const stats: Stat[] = [
  { id: 'skills', value: '20+', label: 'Skills' },
  { id: 'categories', value: '8', label: 'Categories' },
  { id: 'model', value: 'P2P', label: 'Peer-to-Peer Learning' },
];

export const heroFloatingSkills = [
  { name: 'Java', top: '8%', left: '6%', delay: '0s', duration: '6s' },
  { name: 'Python', top: '18%', right: '8%', delay: '0.5s', duration: '5s' },
  { name: 'UI/UX', bottom: '28%', left: '4%', delay: '1s', duration: '7s' },
  { name: 'Data Science', top: '52%', right: '4%', delay: '1.5s', duration: '5.5s' },
  { name: 'Web Dev', bottom: '10%', right: '12%', delay: '0.8s', duration: '6.5s' },
  { name: 'Music', top: '72%', left: '10%', delay: '1.2s', duration: '4.5s' },
];
