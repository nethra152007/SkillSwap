import { useEffect, useState } from 'react';

import {
  ArrowRight,
  Users,
  X,
  Send,
  Star,
} from 'lucide-react';

import {
  Code2,
  Globe,
  Palette,
  Languages,
  Music,
  Briefcase,
  MessageSquare,
  BarChart3,
  type LucideIcon,
} from 'lucide-react';

import { categories } from '@/data/content';

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Globe,
  Palette,
  Languages,
  Music,
  Briefcase,
  MessageSquare,
  BarChart3,
};

type BackendCategory = {
  categoryId: number;
  categoryName: string;
};

type BackendSkill = {
  skillId: number;
  skillName: string;
  description: string;
  category: BackendCategory;
};

type BackendTeaches = {
  teachId: number;
  studentId: number;
  skillId: number;
  skillLevel: string;
  experienceYears: number;
};

type BackendStudent = {
  studentId: number;
  name: string;
  department: string;
  year: number;
  bio: string;
};

type BackendWantsToLearn = {
  learnId: number;
  studentId: number;
  skillId: number;
  priority: number;
  targetLevel: string;
};

type BackendReview = {
  reviewId: number;
  sessionId: number;
  reviewerId: number;
  revieweeId: number;
  rating: number;
  comment: string;
};

type ProfileData = {
  student: BackendStudent;
  teaches: BackendTeaches[];
  wantsToLearn: BackendWantsToLearn[];
  reviews: BackendReview[];
};

type Match = {
  teachId: number;
  studentId: number;
  studentName: string;
  department: string;
  year: number;
  skillName: string;
  skillId: number;
  skillLevel: string;
  experienceYears: number;
};

type SenderSkill = {
  skillId: number;
  skillName: string;
};

export default function ExploreSkills({
  isLoggedIn: appIsLoggedIn,
}: {
  isLoggedIn: boolean;
}) {
  const [skills, setSkills] = useState<BackendSkill[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [senderSkills, setSenderSkills] = useState<SenderSkill[]>([]);

  const [loading, setLoading] = useState(true);
  const [matchesLoading, setMatchesLoading] = useState(true);

  const [error, setError] = useState('');
  const [matchesError, setMatchesError] = useState('');

  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [selectedSenderSkill, setSelectedSenderSkill] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  const [sendingRequest, setSendingRequest] = useState(false);
  const [requestMessage, setRequestMessage] = useState('');
  const [requestSuccess, setRequestSuccess] = useState(false);

  const [selectedProfile, setSelectedProfile] = useState<Match | null>(null);
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState('');

  // The landing page must always start in public mode.
  // Login/logout changes are communicated by the Navbar.
  const [isLoggedIn, setIsLoggedIn] = useState(appIsLoggedIn);

  useEffect(() => {
    const handleUserChange = () => {
      setIsLoggedIn(Boolean(localStorage.getItem('skillswapStudentId')));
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
    fetch('https://skillswap-qivf.onrender.com/api/skills')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch skills');
        }

        return response.json();
      })
      .then((data: BackendSkill[]) => {
        setSkills(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to load skills.');
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    // Skill matches are personal data, so they should only load after login.
    // Do not use localStorage alone to decide whether the user is logged in,
    // because an old stored ID must not make the fresh landing page personal.
    if (!isLoggedIn) {
      setMatches([]);
      setSenderSkills([]);
      setMatchesLoading(false);
      setMatchesError('');
      return;
    }

    const storedStudentId = localStorage.getItem('skillswapStudentId');
    const studentId = storedStudentId ? Number(storedStudentId) : null;

    // Login state and the stored student ID must both exist before
    // any personal match data is requested.
    if (!studentId) {
      setMatches([]);
      setSenderSkills([]);
      setMatchesLoading(false);
      return;
    }

    setMatchesLoading(true);
    setMatchesError('');

    Promise.all([
      fetch(`https://skillswap-qivf.onrender.com/api/teaches/matches/${studentId}`).then(
        (response) => {
          if (!response.ok) {
            throw new Error('Failed to fetch matches');
          }

          return response.json();
        }
      ),

      fetch('https://skillswap-qivf.onrender.com/api/students').then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch students');
        }

        return response.json();
      }),

      fetch('https://skillswap-qivf.onrender.com/api/skills').then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch skills');
        }

        return response.json();
      }),

      fetch('https://skillswap-qivf.onrender.com/api/teaches').then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch teaches');
        }

        return response.json();
      }),
    ])
      .then(
        ([
          matchData,
          studentsData,
          skillsData,
          teachesData,
        ]) => {
          const studentMap = new Map<number, BackendStudent>(
            studentsData.map((student: BackendStudent) => [
              student.studentId,
              student,
            ])
          );

          const skillMap = new Map<number, BackendSkill>(
            skillsData.map((skill: BackendSkill) => [
              skill.skillId,
              skill,
            ])
          );

          const formattedMatches: Match[] = matchData.map(
            (teach: BackendTeaches) => {
              const student = studentMap.get(teach.studentId);
              const skill = skillMap.get(teach.skillId);

              return {
                teachId: teach.teachId,
                studentId: teach.studentId,
                studentName: student?.name ?? 'Student',
                department: student?.department ?? '',
                year: student?.year ?? 0,
                skillName: skill?.skillName ?? 'Skill',
                skillId: teach.skillId,
                skillLevel: teach.skillLevel,
                experienceYears: teach.experienceYears,
              };
            }
          );

          const studentOneSkills: SenderSkill[] = teachesData
            .filter(
              (teach: BackendTeaches) =>
                teach.studentId === studentId
            )
            .map((teach: BackendTeaches) => {
              const skill = skillMap.get(teach.skillId);

              return {
                skillId: teach.skillId,
                skillName: skill?.skillName ?? 'Skill',
              };
            });

          setMatches(formattedMatches);
          setSenderSkills(studentOneSkills);
          setMatchesLoading(false);
        }
      )
      .catch(() => {
        setMatchesError('Unable to load matches.');
        setMatchesLoading(false);
      });
  }, [isLoggedIn]);

  const getSkillCount = (categoryName: string) => {
    return skills.filter(
      (skill) => skill.category.categoryName === categoryName
    ).length;
  };

  const openRequestForm = async (match: Match) => {
    setSelectedMatch(match);
    setSelectedSenderSkill(null);
    setMessage('');
    setRequestMessage('');
    setRequestSuccess(false);

    const storedStudentId = localStorage.getItem('skillswapStudentId');
    const currentStudentId = storedStudentId
      ? Number(storedStudentId)
      : null;

    if (!currentStudentId) {
      setSenderSkills([]);
      return;
    }

    try {
      const response = await fetch(
        'https://skillswap-qivf.onrender.com/api/teaches'
      );

      if (!response.ok) {
        throw new Error('Failed to fetch latest teaching skills');
      }

      const teachesData: BackendTeaches[] = await response.json();

      const latestSenderSkills: SenderSkill[] = teachesData
        .filter((teach) => teach.studentId === currentStudentId)
        .map((teach) => {
          const skill = skills.find(
            (item) => item.skillId === teach.skillId
          );

          return {
            skillId: teach.skillId,
            skillName: skill?.skillName ?? 'Skill',
          };
        });

      setSenderSkills(latestSenderSkills);
      setSelectedSenderSkill(
        latestSenderSkills[0]?.skillId ?? null
      );
    } catch {
      setSelectedSenderSkill(senderSkills[0]?.skillId ?? null);
    }
  };

  const closeRequestForm = () => {
    if (sendingRequest) {
      return;
    }

    setSelectedMatch(null);
    setSelectedSenderSkill(null);
    setMessage('');
    setRequestMessage('');
    setRequestSuccess(false);
  };

  const openStudentProfile = async (match: Match) => {
    setSelectedProfile(match);
    setProfileData(null);
    setProfileError('');
    setProfileLoading(true);

    try {
      const [studentResponse, teachesResponse, wantsResponse, reviewsResponse] =
        await Promise.all([
          fetch(`https://skillswap-qivf.onrender.com/api/students/${match.studentId}`),
          fetch('https://skillswap-qivf.onrender.com/api/teaches'),
          fetch(
            `https://skillswap-qivf.onrender.com/api/wants-to-learn/student/${match.studentId}`
          ),
          fetch(
            `https://skillswap-qivf.onrender.com/api/reviews/reviewee/${match.studentId}`
          ),
        ]);

      if (
        !studentResponse.ok ||
        !teachesResponse.ok ||
        !wantsResponse.ok ||
        !reviewsResponse.ok
      ) {
        throw new Error('Failed to load student profile');
      }

      const [student, teaches, wantsToLearn, reviews] = await Promise.all([
        studentResponse.json(),
        teachesResponse.json(),
        wantsResponse.json(),
        reviewsResponse.json(),
      ]);

      setProfileData({
        student,
        teaches: teaches.filter(
          (item: BackendTeaches) => item.studentId === match.studentId
        ),
        wantsToLearn,
        reviews,
      });
    } catch (error) {
      console.error('Error loading student profile:', error);
      setProfileError('Unable to load this student profile.');
    } finally {
      setProfileLoading(false);
    }
  };

  const closeStudentProfile = () => {
    if (profileLoading) {
      return;
    }

    setSelectedProfile(null);
    setProfileData(null);
    setProfileError('');
  };

  const getAverageRating = (reviews: BackendReview[]) => {
    if (reviews.length === 0) {
      return null;
    }

    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return (total / reviews.length).toFixed(1);
  };

  const getProfileSkillName = (skillId: number) => {
    const skill = skills.find((item) => item.skillId === skillId);
    return skill?.skillName ?? 'Skill';
  };

  const sendSwapRequest = async () => {
    const storedStudentId = localStorage.getItem('skillswapStudentId');
    const currentStudentId = storedStudentId
      ? Number(storedStudentId)
      : null;

    if (!isLoggedIn || !currentStudentId) {
      setRequestMessage('Please log in before sending a swap request.');
      return;
    }

    if (!selectedMatch || selectedSenderSkill === null) {
      setRequestMessage('Please select a skill you can teach.');
      return;
    }

    setSendingRequest(true);
    setRequestMessage('');

    try {
      const response = await fetch(
        'https://skillswap-qivf.onrender.com/api/swap-requests',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            senderId: currentStudentId,
            receiverId: selectedMatch.studentId,
            senderSkillId: selectedSenderSkill,
            receiverSkillId: selectedMatch.skillId,
            matchScore: null,
            message: message.trim() || null,
            status: 'PENDING',
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to send swap request');
      }

      setRequestSuccess(true);
      setRequestMessage('Swap request sent successfully!');
    } catch {
      setRequestMessage(
        'Unable to send the swap request. Please try again.'
      );
    } finally {
      setSendingRequest(false);
    }
  };

  return (
    <section
      id="explore"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-accent-50/40 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">

        {!isLoggedIn && (
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="reveal text-sm font-600 uppercase tracking-widest text-primary-600 mb-3">
              Explore Skills
            </p>

            <h2 className="reveal reveal-delay-1 font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-ink-900 leading-tight tracking-tight mb-4 text-balance">
              Discover something new.
            </h2>

            <p className="reveal reveal-delay-2 text-lg text-ink-500 leading-relaxed">
              Explore skills shared by students across different interests.
            </p>
          </div>
        )}

        {!isLoggedIn && (
          <>
            <div className="flex flex-wrap justify-center gap-3 mb-12 max-w-4xl mx-auto">
              {categories.map((cat, idx) => {
                const Icon = iconMap[cat.icon];
                const count = getSkillCount(cat.name);

                return (
                  <div
                    key={cat.id}
                    className={`reveal reveal-delay-${Math.min(
                      idx + 1,
                      4
                    )} group flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-white border border-ink-100 shadow-sm hover:shadow-lg hover:border-primary-200 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-5 h-5 text-white" strokeWidth={2} />
                    </div>

                    <div className="pr-1">
                      <p className="text-sm font-600 text-ink-800 leading-tight">
                        {cat.name}
                      </p>

                      <p className="text-xs text-ink-400">
                        {count} skills
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {loading && (
              <div className="text-center py-10 text-ink-500">
                Loading skills...
              </div>
            )}

            {error && (
              <div className="text-center py-10 text-red-500">
                {error}
              </div>
            )}

            {!loading && !error && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5">
                {skills.map((skill, idx) => (
                  <div
                    key={skill.skillId}
                    className={`reveal reveal-delay-${Math.min(
                      (idx % 4) + 1,
                      4
                    )} group bg-white rounded-2xl border border-ink-100 p-5 hover:shadow-xl hover:shadow-ink-300/15 hover:border-primary-200 hover:-translate-y-1 transition-all duration-400`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-display font-700 text-base text-ink-900 mb-1">
                          {skill.skillName}
                        </h4>

                        <p className="text-xs font-500 text-primary-600">
                          {skill.category.categoryName}
                        </p>
                      </div>

                      <span className="w-2 h-2 rounded-full bg-primary-400 mt-2 group-hover:scale-150 transition-transform duration-300" />
                    </div>

                    <p className="text-sm text-ink-500 leading-relaxed mb-4">
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {isLoggedIn && (
          <div className="mt-24">
            <div className="max-w-2xl mx-auto text-center mb-10">
            <p className="reveal text-sm font-600 uppercase tracking-widest text-primary-600 mb-3">
              Skill Matches
            </p>

            <h2 className="reveal reveal-delay-1 font-display font-800 text-3xl sm:text-4xl text-ink-900 leading-tight tracking-tight mb-4">
              Find students you can learn from.
            </h2>

            <p className="reveal reveal-delay-2 text-lg text-ink-500 leading-relaxed">
              We found students who teach skills that match what you want to learn.
            </p>
          </div>

          {matchesLoading && (
            <div className="text-center py-10 text-ink-500">
              Finding matches...
            </div>
          )}

          {matchesError && (
            <div className="text-center py-10 text-red-500">
              {matchesError}
            </div>
          )}

          {!matchesLoading && !matchesError && matches.length === 0 && (
            <div className="text-center py-10 text-ink-500">
              No matches found.
            </div>
          )}

          {!matchesLoading && !matchesError && matches.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
              {matches.map((match, idx) => (
                <div
                  key={`${match.teachId}-${idx}`}
                  className={`reveal reveal-delay-${Math.min(
                    (idx % 3) + 1,
                    3
                  )} bg-white rounded-2xl border border-ink-100 p-6 hover:shadow-xl hover:border-primary-200 hover:-translate-y-1 transition-all duration-300`}
                >
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center text-white font-700 text-lg">
                      {match.studentName
                        .split(' ')
                        .map((name) => name[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>

                    <div>
                      <h3 className="font-display font-700 text-base text-ink-900">
                        {match.studentName}
                      </h3>

                      <p className="text-xs text-ink-400">
                        {match.department} • Year {match.year}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <Users className="w-4 h-4 text-primary-600" />

                    <span className="text-sm font-600 text-primary-700">
                      Teaches {match.skillName}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-ink-500">
                    <span>{match.skillLevel}</span>

                    <span>
                      {match.experienceYears} years experience
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <button
                      onClick={() => openStudentProfile(match)}
                      className="inline-flex items-center gap-1.5 text-sm font-600 text-ink-700 hover:text-primary-700 transition-colors duration-300"
                    >
                      View Profile
                    </button>

                    <button
                      onClick={() => openRequestForm(match)}
                      className="inline-flex items-center gap-1.5 text-sm font-600 text-primary-700 hover:gap-2.5 transition-all duration-300"
                    >
                      Send Swap Request
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            )}
          </div>
        )}
      </div>

      {selectedProfile && (
        <div className="fixed inset-0 z-[55] flex items-center justify-center px-5">
          <div
            className="absolute inset-0 bg-ink-900/60 backdrop-blur-sm"
            onClick={closeStudentProfile}
          />

          <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-3xl shadow-2xl p-7 sm:p-8">
            <button
              onClick={closeStudentProfile}
              disabled={profileLoading}
              className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-ink-400 hover:bg-ink-50 hover:text-ink-700 transition-colors"
              aria-label="Close profile"
            >
              <X className="w-5 h-5" />
            </button>

            {profileLoading && (
              <div className="py-16 text-center text-ink-500">
                Loading profile...
              </div>
            )}

            {!profileLoading && profileError && (
              <div className="py-16 text-center text-red-500">
                {profileError}
              </div>
            )}

            {!profileLoading && !profileError && profileData && (
              <>
                <div className="pr-10 mb-7">
                  <p className="text-sm font-600 uppercase tracking-widest text-primary-600 mb-2">
                    Student Profile
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center text-white font-700 text-lg">
                      {profileData.student.name
                        .split(' ')
                        .map((name) => name[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>

                    <div>
                      <h3 className="font-display font-800 text-2xl text-ink-900">
                        {profileData.student.name}
                      </h3>
                      <p className="text-sm text-ink-500">
                        {profileData.student.department} • Year{' '}
                        {profileData.student.year}
                      </p>
                    </div>
                  </div>

                  {profileData.student.bio && (
                    <p className="mt-4 text-sm text-ink-500 leading-relaxed">
                      {profileData.student.bio}
                    </p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="rounded-2xl border border-primary-100 bg-primary-50/50 p-5">
                    <p className="text-[10px] font-600 uppercase tracking-wider text-primary-600 mb-3">
                      Teaches
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {profileData.teaches.length > 0 ? (
                        profileData.teaches.map((item) => (
                          <span
                            key={item.teachId}
                            className="px-3 py-1.5 rounded-lg bg-white text-primary-700 text-sm font-500 border border-primary-100"
                          >
                            {getProfileSkillName(item.skillId)}
                          </span>
                        ))
                      ) : (
                        <span className="text-sm text-ink-400">
                          No skills listed
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-accent-100 bg-accent-50/50 p-5">
                    <p className="text-[10px] font-600 uppercase tracking-wider text-accent-600 mb-3">
                      Wants to learn
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {profileData.wantsToLearn.length > 0 ? (
                        profileData.wantsToLearn.map((item) => (
                          <span
                            key={item.learnId}
                            className="px-3 py-1.5 rounded-lg bg-white text-accent-700 text-sm font-500 border border-accent-100"
                          >
                            {getProfileSkillName(item.skillId)}
                          </span>
                        ))
                      ) : (
                        <span className="text-sm text-ink-400">
                          No skills listed
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-ink-100 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-[10px] font-600 uppercase tracking-wider text-primary-600">
                      Reviews
                    </p>

                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            getAverageRating(profileData.reviews) !== null &&
                            i <= Number(getAverageRating(profileData.reviews))
                              ? 'text-accent-400 fill-accent-400'
                              : 'text-ink-200'
                          }`}
                        />
                      ))}
                      <span className="text-sm font-600 text-ink-500 ml-1.5">
                        {getAverageRating(profileData.reviews) ?? 'New'}
                      </span>
                    </div>
                  </div>

                  {profileData.reviews.length > 0 ? (
                    <div className="space-y-3 max-h-48 overflow-y-auto">
                      {profileData.reviews.map((review) => (
                        <div
                          key={review.reviewId}
                          className="rounded-xl bg-ink-50 border border-ink-100 p-3"
                        >
                          <div className="flex items-center gap-1 mb-1.5">
                            {[1, 2, 3, 4, 5].map((i) => (
                              <Star
                                key={i}
                                className={`w-3.5 h-3.5 ${
                                  i <= review.rating
                                    ? 'text-accent-400 fill-accent-400'
                                    : 'text-ink-200'
                                }`}
                              />
                            ))}
                          </div>

                          <p className="text-sm text-ink-600 leading-relaxed">
                            {review.comment || 'No comment provided.'}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-ink-400">
                      No reviews received yet.
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {selectedMatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-5">
          <div
            className="absolute inset-0 bg-ink-900/60 backdrop-blur-sm"
            onClick={closeRequestForm}
          />

          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-7 sm:p-8">
            <button
              onClick={closeRequestForm}
              disabled={sendingRequest}
              className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-ink-400 hover:bg-ink-50 hover:text-ink-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-10">
              <p className="text-sm font-600 uppercase tracking-widest text-primary-600 mb-2">
                Skill Swap
              </p>

              <h3 className="font-display font-800 text-2xl text-ink-900 mb-2">
                Send a request to {selectedMatch.studentName}
              </h3>

              <p className="text-sm text-ink-500 mb-6">
                They can teach you{' '}
                <span className="font-600 text-primary-700">
                  {selectedMatch.skillName}
                </span>
                . Choose a skill you can offer in exchange.
              </p>
            </div>

            <div className="mb-5">
              <label className="block text-sm font-600 text-ink-800 mb-2">
                Your skill to offer
              </label>

              <select
                value={selectedSenderSkill ?? ''}
                onChange={(event) =>
                  setSelectedSenderSkill(
                    event.target.value
                      ? Number(event.target.value)
                      : null
                  )
                }
                disabled={sendingRequest || requestSuccess}
                className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm text-ink-800 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
              >
                <option value="">
                  Select a skill
                </option>

                {senderSkills.map((skill) => (
                  <option
                    key={skill.skillId}
                    value={skill.skillId}
                  >
                    {skill.skillName}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-600 text-ink-800 mb-2">
                Message
              </label>

              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                disabled={sendingRequest || requestSuccess}
                rows={4}
                placeholder={`Hi ${selectedMatch.studentName.split(' ')[0]}, I'd like to learn ${selectedMatch.skillName} and can teach you in return.`}
                className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm text-ink-800 bg-white resize-none focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
              />
            </div>

            {requestMessage && (
              <div
                className={`mb-5 rounded-xl px-4 py-3 text-sm ${
                  requestSuccess
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                    : 'bg-red-50 text-red-700 border border-red-100'
                }`}
              >
                {requestMessage}
              </div>
            )}

            <button
              onClick={sendSwapRequest}
              disabled={
                sendingRequest ||
                requestSuccess ||
                selectedSenderSkill === null
              }
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-5 py-3.5 text-sm font-700 text-white hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />

              {sendingRequest
                ? 'Sending...'
                : requestSuccess
                ? 'Request Sent'
                : 'Send Swap Request'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}