import { useState, useEffect, type FormEvent } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Explore Skills', href: '#explore' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
];

const API_BASE = 'https://skillswap-qivf.onrender.com/api';

type Skill = {
  skillId: number;
  skillName: string;
  description?: string;
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [authMode, setAuthMode] = useState<'login' | 'signup' | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [year, setYear] = useState('');
  const [bio, setBio] = useState('');
  const [availableSkills, setAvailableSkills] = useState<Skill[]>([]);
  const [teachingSkillIds, setTeachingSkillIds] = useState<number[]>([]);
  const [learningSkillIds, setLearningSkillIds] = useState<number[]>([]);

  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      mobileOpen || authMode ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, authMode]);

  useEffect(() => {
    const handleUserChange = () => {
      const studentId = localStorage.getItem('skillswapStudentId');
      setIsAuthenticated(!!studentId);
    };

    window.addEventListener('skillswap-user-changed', handleUserChange);

    return () => {
      window.removeEventListener(
        'skillswap-user-changed',
        handleUserChange
      );
    };
  }, []);

  useEffect(() => {
    const handleOpenSignup = () => {
      openSignup();
    };

    window.addEventListener('skillswap-open-signup', handleOpenSignup);

    return () => {
      window.removeEventListener(
        'skillswap-open-signup',
        handleOpenSignup
      );
    };
  }, []);

  useEffect(() => {
    fetch(`${API_BASE}/skills`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch skills');
        }
        return response.json();
      })
      .then((data: Skill[]) => {
        setAvailableSkills(data);
      })
      .catch((error) => {
        console.error('Error loading skills:', error);
        setAuthError('Unable to load available skills. Please try again.');
      });
  }, []);

  const resetAuthMessages = () => {
    setAuthError('');
    setAuthSuccess('');
  };

  const openLogin = () => {
    setMobileOpen(false);
    resetAuthMessages();
    setAuthMode('login');
  };

  const openSignup = () => {
    setMobileOpen(false);
    resetAuthMessages();
    setTeachingSkillIds([]);
    setLearningSkillIds([]);
    setAuthMode('signup');
  };

  const toggleTeachingSkill = (skillId: number) => {
    setTeachingSkillIds((current) =>
      current.includes(skillId)
        ? current.filter((id) => id !== skillId)
        : [...current, skillId]
    );
  };

  const toggleLearningSkill = (skillId: number) => {
    setLearningSkillIds((current) =>
      current.includes(skillId)
        ? current.filter((id) => id !== skillId)
        : [...current, skillId]
    );
  };

  const closeAuth = () => {
    setAuthMode(null);
    resetAuthMessages();
    setTeachingSkillIds([]);
    setLearningSkillIds([]);
  };

  const handleSignOut = () => {
    localStorage.removeItem('skillswapStudentId');
    localStorage.removeItem('skillswapStudentName');
    setIsAuthenticated(false);
    setMobileOpen(false);
    window.dispatchEvent(new Event('skillswap-user-changed'));
  };

  const switchAuthMode = () => {
    resetAuthMessages();
    setAuthMode(authMode === 'login' ? 'signup' : 'login');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setAuthError('');
    setAuthSuccess('');
    setAuthLoading(true);

    try {
      // LOGIN
      if (authMode === 'login') {
        const response = await fetch(
          `${API_BASE}/students/email/${encodeURIComponent(email.trim())}`
        );

        if (!response.ok) {
          if (response.status === 404) {
            setAuthError(
              'No account found with this email. Please create an account first.'
            );
          } else {
            setAuthError('Unable to login. Please try again.');
          }

          return;
        }

        const student = await response.json();

        const teachResponses = await Promise.all(
          teachingSkillIds.map((skillId) =>
            fetch(`${API_BASE}/teaches`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                studentId: student.studentId,
                skillId,
                skillLevel: 'BEGINNER',
                experienceYears: 0,
              }),
            })
          )
        );

        if (teachResponses.some((teachResponse) => !teachResponse.ok)) {
          throw new Error('Failed to save teaching skills');
        }

        const learnResponses = await Promise.all(
          learningSkillIds.map((skillId) =>
            fetch(`${API_BASE}/wants-to-learn`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                studentId: student.studentId,
                skillId,
                priority: 1,
                targetLevel: 'BEGINNER',
              }),
            })
          )
        );

        if (learnResponses.some((learnResponse) => !learnResponse.ok)) {
          throw new Error('Failed to save learning skills');
        }

        localStorage.setItem(
          'skillswapStudentId',
          String(student.studentId)
        );

        localStorage.setItem(
          'skillswapStudentName',
          student.name
        );

        setAuthSuccess(`Welcome back, ${student.name}!`);

        setTimeout(() => {
          window.dispatchEvent(new Event('skillswap-user-changed'));
          setAuthMode(null);
        }, 800);

        return;
      }

      // CREATE ACCOUNT
      if (authMode === 'signup') {
        // First check whether the email already exists.
        const existingResponse = await fetch(
          `${API_BASE}/students/email/${encodeURIComponent(email.trim())}`
        );

        if (existingResponse.ok) {
          setAuthError(
            'An account with this email already exists. Please login instead.'
          );
          return;
        }

        if (teachingSkillIds.length === 0 || learningSkillIds.length === 0) {
          setAuthError(
            'Please select at least one skill you can teach and one skill you want to learn.'
          );
          return;
        }

        // Create the new student.
        const response = await fetch(`${API_BASE}/students`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            passwordHash: 'DEMO_PASSWORD',
            department: department.trim(),
            year: Number(year),
            bio: bio.trim() || null,
            role: 'STUDENT',
          }),
        });

        if (!response.ok) {
          setAuthError(
            'Unable to create your account. Please check your details and try again.'
          );
          return;
        }

        const student = await response.json();

        if (teachingSkillIds.length === 0 || learningSkillIds.length === 0) {
          setAuthError(
            'Please select at least one skill you can teach and one skill you want to learn.'
          );
          return;
        }

        const teachResponses = await Promise.all(
          teachingSkillIds.map((skillId) =>
            fetch(`${API_BASE}/teaches`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                studentId: student.studentId,
                skillId,
                skillLevel: 'BEGINNER',
                experienceYears: 0,
              }),
            })
          )
        );

        if (teachResponses.some((teachResponse) => !teachResponse.ok)) {
          throw new Error('Failed to save teaching skills');
        }

        const learnResponses = await Promise.all(
          learningSkillIds.map((skillId) =>
            fetch(`${API_BASE}/wants-to-learn`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                studentId: student.studentId,
                skillId,
                priority: 1,
                targetLevel: 'BEGINNER',
              }),
            })
          )
        );

        if (learnResponses.some((learnResponse) => !learnResponse.ok)) {
          throw new Error('Failed to save learning skills');
        }

        localStorage.setItem(
          'skillswapStudentId',
          String(student.studentId)
        );

        localStorage.setItem(
          'skillswapStudentName',
          student.name
        );

        setAuthSuccess(
          `Account created successfully! Welcome, ${student.name}!`
        );

        setTimeout(() => {
          window.dispatchEvent(new Event('skillswap-user-changed'));
          setAuthMode(null);
        }, 800);
      }
    } catch (error) {
      console.error('Authentication error:', error);

      setAuthError(
        'Could not connect to the SkillSwap server. Make sure the backend is running.'
      );
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/85 backdrop-blur-xl shadow-[0_1px_20px_rgba(15,23,42,0.08)] border-b border-ink-200/60 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:scale-105 transition-transform duration-300">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 8h10M7 8l2.5-2.5M7 8l2.5 2.5M17 16H7M17 16l-2.5-2.5M17 16l-2.5 2.5" />
              </svg>
            </div>

            <span className="font-display font-700 text-lg tracking-tight text-ink-900">
              SkillSwap
            </span>
          </a>

          {/* Desktop Navigation */}
          {!isAuthenticated && (
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`px-4 py-2 text-sm font-500 rounded-full transition-all duration-300 ${
                  scrolled
                    ? 'text-ink-600 hover:text-primary-700 hover:bg-primary-50'
                    : 'text-ink-600 hover:text-primary-700 hover:bg-primary-50/60'
                }`}
              >
                {link.label}
              </a>
              ))}
            </div>
          )}

          {/* Desktop Auth Buttons */}
          <div className="hidden lg:flex items-center gap-3">

            {!isAuthenticated ? (
              <>
                <button
                  onClick={openLogin}
                  className={`text-sm font-600 px-4 py-2 rounded-full transition-all duration-300 ${
                    scrolled
                      ? 'text-ink-700 hover:bg-ink-100'
                      : 'text-ink-700 hover:bg-ink-100/60'
                  }`}
                >
                  Login
                </button>

                <button
                  onClick={openSignup}
                  className="group text-sm font-600 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary-500 to-primary-700 text-white shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-1.5"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300" />
                </button>
              </>
            ) : (
              <button
                onClick={handleSignOut}
                className={`text-sm font-600 px-5 py-2.5 rounded-full transition-all duration-300 ${
                  scrolled
                    ? 'text-ink-700 border border-ink-200 hover:bg-ink-100'
                    : 'text-ink-700 border border-ink-200/80 hover:bg-ink-100/60'
                }`}
              >
                Sign Out
              </button>
            )}

          </div>


          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-lg transition-colors text-ink-800"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">

          <div
            className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />

          <div className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-white shadow-2xl flex flex-col">

            <div className="flex items-center justify-between p-5 border-b border-ink-100">

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 8h10M7 8l2.5-2.5M7 8l2.5 2.5M17 16H7M17 16l-2.5-2.5M17 16l-2.5 2.5" />
                  </svg>
                </div>

                <span className="font-display font-700 text-lg text-ink-900">
                  SkillSwap
                </span>
              </div>

              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-lg hover:bg-ink-100"
                aria-label="Close menu"
              >
                <X className="w-5 h-5 text-ink-700" />
              </button>

            </div>

            {!isAuthenticated && (
              <div className="flex flex-col p-4 gap-1">
                {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-base font-500 text-ink-700 rounded-xl hover:bg-primary-50 hover:text-primary-700 transition-colors"
                >
                  {link.label}
                </a>
                ))}
              </div>
            )}

            <div className="mt-auto p-5 border-t border-ink-100 flex flex-col gap-3">

              {!isAuthenticated ? (
                <>
                  <button
                    onClick={openLogin}
                    className="text-center text-sm font-600 px-5 py-3 rounded-full border border-ink-200 text-ink-700 hover:bg-ink-50 transition-colors"
                  >
                    Login
                  </button>

                  <button
                    onClick={openSignup}
                    className="text-center text-sm font-600 px-5 py-3 rounded-full bg-gradient-to-r from-primary-500 to-primary-700 text-white shadow-lg shadow-primary-500/25"
                  >
                    Get Started
                  </button>
                </>
              ) : (
                <button
                  onClick={handleSignOut}
                  className="text-center text-sm font-600 px-5 py-3 rounded-full border border-ink-200 text-ink-700 hover:bg-ink-50 transition-colors"
                >
                  Sign Out
                </button>
              )}

            </div>
          </div>
        </div>
      )}

      {/* AUTH MODAL */}
      {authMode && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-5">

          <div
            className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm"
            onClick={closeAuth}
          />

          <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl">

            {/* Header */}
            <div className="p-7 pb-5 border-b border-ink-100">

              <div className="flex items-center justify-between">

                <div>
                  <h2 className="text-2xl font-display font-700 text-ink-900">
                    {authMode === 'login'
                      ? 'Welcome back 👋'
                      : 'Join SkillSwap'}
                  </h2>

                  <p className="mt-1 text-sm text-ink-500">
                    {authMode === 'login'
                      ? 'Login to continue learning and sharing.'
                      : 'Create your student profile and start swapping skills.'}
                  </p>
                </div>

                <button
                  onClick={closeAuth}
                  className="p-2 rounded-full hover:bg-ink-100 transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5 text-ink-600" />
                </button>

              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="p-7 space-y-4"
            >

              {/* CREATE ACCOUNT FIELDS */}
              {authMode === 'signup' && (
                <>
                  <div>
                    <label className="block text-sm font-600 text-ink-700 mb-1.5">
                      Full Name
                    </label>

                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-600 text-ink-700 mb-1.5">
                      Department
                    </label>

                    <input
                      type="text"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      placeholder="e.g. Computer Science"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-600 text-ink-700 mb-1.5">
                      Year
                    </label>

                    <select
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-ink-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
                    >
                      <option value="">Select year</option>
                      <option value="1">Year 1</option>
                      <option value="2">Year 2</option>
                      <option value="3">Year 3</option>
                      <option value="4">Year 4</option>
                      <option value="5">Year 5</option>
                    </select>
                  </div>
                </>
              )}

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-600 text-ink-700 mb-1.5">
                  Email / Username
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-ink-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
                />
              </div>

              {/* BIO */}
              {authMode === 'signup' && (
                <div>
                  <label className="block text-sm font-600 text-ink-700 mb-1.5">
                    Bio
                  </label>

                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell other students a little about yourself..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-ink-200 resize-none focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
                  />
                </div>
              )}

              {/* SKILLS */}
              {authMode === 'signup' && (
                <>
                  <div>
                    <label className="block text-sm font-600 text-ink-700 mb-2">
                      Skills I can teach
                    </label>

                    <div className="max-h-40 overflow-y-auto rounded-xl border border-ink-200 p-3 space-y-2">
                      {availableSkills.length > 0 ? (
                        availableSkills.map((skill) => (
                          <label
                            key={`teach-${skill.skillId}`}
                            className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-primary-50 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={teachingSkillIds.includes(skill.skillId)}
                              onChange={() => toggleTeachingSkill(skill.skillId)}
                              className="w-4 h-4 accent-primary-600"
                            />
                            <span className="text-sm text-ink-700">
                              {skill.skillName}
                            </span>
                          </label>
                        ))
                      ) : (
                        <p className="text-sm text-ink-400">
                          Loading available skills...
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-600 text-ink-700 mb-2">
                      Skills I want to learn
                    </label>

                    <div className="max-h-40 overflow-y-auto rounded-xl border border-ink-200 p-3 space-y-2">
                      {availableSkills.length > 0 ? (
                        availableSkills.map((skill) => (
                          <label
                            key={`learn-${skill.skillId}`}
                            className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-accent-50 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={learningSkillIds.includes(skill.skillId)}
                              onChange={() => toggleLearningSkill(skill.skillId)}
                              className="w-4 h-4 accent-accent-600"
                            />
                            <span className="text-sm text-ink-700">
                              {skill.skillName}
                            </span>
                          </label>
                        ))
                      ) : (
                        <p className="text-sm text-ink-400">
                          Loading available skills...
                        </p>
                      )}
                    </div>
                  </div>
                </>
              )}

              {/* ERROR */}
              {authError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                  {authError}
                </div>
              )}

              {/* SUCCESS */}
              {authSuccess && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-700">
                  {authSuccess}
                </div>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary-500 to-primary-700 text-white font-600 shadow-lg shadow-primary-500/20 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {authLoading
                  ? 'Please wait...'
                  : authMode === 'login'
                    ? 'Login'
                    : 'Create Account'}
              </button>

              {/* SWITCH */}
              {!authLoading && !authSuccess && (
                <p className="text-center text-sm text-ink-500 pt-2">
                  {authMode === 'login'
                    ? "Don't have an account? "
                    : 'Already have an account? '}

                  <button
                    type="button"
                    onClick={switchAuthMode}
                    className="font-600 text-primary-600 hover:text-primary-700"
                  >
                    {authMode === 'login'
                      ? 'Create one'
                      : 'Login'}
                  </button>
                </p>
              )}

            </form>
          </div>
        </div>
      )}
    </>
  );
}