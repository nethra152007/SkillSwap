import { useEffect, useState } from 'react';

import { Star, ArrowRight, Pencil, X } from 'lucide-react';

type Student = {
  studentId: number;
  name: string;
  email: string;
  department: string;
  year: number;
  bio: string;
  role: string;
};

type Teaches = {
  teachId: number;
  studentId: number;
  skillId: number;
  skillLevel: string;
  experienceYears: number;
};

type WantsToLearn = {
  learnId: number;
  studentId: number;
  skillId: number;
  priority: number;
  targetLevel: string;
};

type Skill = {
  skillId: number;
  skillName: string;
  description: string;
};

type Review = {
  reviewId: number;
  sessionId: number;
  reviewerId: number;
  revieweeId: number;
  rating: number;
  comment: string;
};

export default function StudentProfile() {
  const [student, setStudent] = useState<Student | null>(null);
  const [teaches, setTeaches] = useState<Teaches[]>([]);
  const [wantsToLearn, setWantsToLearn] = useState<WantsToLearn[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState<number | null>(null);

  const [isEditingSkills, setIsEditingSkills] = useState(false);
  const [editTeachingSkillIds, setEditTeachingSkillIds] = useState<number[]>([]);
  const [editLearningSkillIds, setEditLearningSkillIds] = useState<number[]>([]);
  const [skillsSaving, setSkillsSaving] = useState(false);
  const [skillsMessage, setSkillsMessage] = useState('');

  useEffect(() => {
    const storedStudentId = localStorage.getItem('skillswapStudentId');
    const studentId = storedStudentId ? Number(storedStudentId) : 1;

    Promise.all([
      fetch(`https://skillswap-qivf.onrender.com/api/students/${studentId}`).then(
        (response) => {
          if (!response.ok) {
            throw new Error('Failed to fetch student');
          }
          return response.json();
        }
      ),

      fetch('https://skillswap-qivf.onrender.com/api/teaches').then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch teaching data');
        }
        return response.json();
      }),

      fetch(
        `https://skillswap-qivf.onrender.com/api/wants-to-learn/student/${studentId}`
      ).then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch learning data');
        }
        return response.json();
      }),

      fetch('https://skillswap-qivf.onrender.com/api/skills').then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch skills');
        }
        return response.json();
      }),

      fetch('https://skillswap-qivf.onrender.com/api/reviews').then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch reviews');
        }
        return response.json();
      }),
    ])
      .then(
        ([
          studentData,
          teachesData,
          wantsData,
          skillsData,
          reviewsData,
        ]) => {
          setStudent(studentData);

          setTeaches(
            teachesData.filter(
              (item: Teaches) => item.studentId === studentId
            )
          );

          setWantsToLearn(wantsData);
          setSkills(skillsData);

          const studentReviews = reviewsData.filter(
            (review: Review) => review.revieweeId === studentId
          );

          setReviews(studentReviews);

          if (studentReviews.length > 0) {
            const totalRating = studentReviews.reduce(
              (sum: number, review: Review) => sum + review.rating,
              0
            );

            setRating(
              Number(
                (totalRating / studentReviews.length).toFixed(1)
              )
            );
          } else {
            setRating(null);
          }
        }
      )
      .catch((error) => {
        console.error('Error loading student profile:', error);
      });
  }, []);

  const getSkillName = (skillId: number) => {
    const skill = skills.find((item) => item.skillId === skillId);
    return skill ? skill.skillName : 'Unknown Skill';
  };

  const openEditSkills = () => {
    setEditTeachingSkillIds(teaches.map((item) => item.skillId));
    setEditLearningSkillIds(wantsToLearn.map((item) => item.skillId));
    setSkillsMessage('');
    setIsEditingSkills(true);
  };

  const closeEditSkills = () => {
    if (skillsSaving) {
      return;
    }

    setIsEditingSkills(false);
    setSkillsMessage('');
  };

  const toggleTeachingSkill = (skillId: number) => {
    setEditTeachingSkillIds((current) =>
      current.includes(skillId)
        ? current.filter((id) => id !== skillId)
        : [...current, skillId]
    );
  };

  const toggleLearningSkill = (skillId: number) => {
    setEditLearningSkillIds((current) =>
      current.includes(skillId)
        ? current.filter((id) => id !== skillId)
        : [...current, skillId]
    );
  };

  const saveSkills = async () => {
    const storedStudentId = localStorage.getItem('skillswapStudentId');
    const studentId = storedStudentId ? Number(storedStudentId) : null;

    if (!studentId || Number.isNaN(studentId)) {
      setSkillsMessage('Unable to identify the logged-in student.');
      return;
    }

    if (editTeachingSkillIds.length === 0) {
      setSkillsMessage('Please select at least one skill you can teach.');
      return;
    }

    if (editLearningSkillIds.length === 0) {
      setSkillsMessage('Please select at least one skill you want to learn.');
      return;
    }

    setSkillsSaving(true);
    setSkillsMessage('');

    try {
      const currentTeaches = teaches.filter(
        (item) => item.studentId === studentId
      );
      const currentWantsToLearn = wantsToLearn.filter(
        (item) => item.studentId === studentId
      );

      const selectedTeaching = new Set(editTeachingSkillIds);
      const selectedLearning = new Set(editLearningSkillIds);

      await Promise.all(
        currentTeaches
          .filter((item) => !selectedTeaching.has(item.skillId))
          .map(async (item) => {
            const response = await fetch(
              `https://skillswap-qivf.onrender.com/api/teaches/${item.teachId}`,
              { method: 'DELETE' }
            );

            if (!response.ok) {
              throw new Error('Failed to remove a teaching skill');
            }
          })
      );

      await Promise.all(
        currentWantsToLearn
          .filter((item) => !selectedLearning.has(item.skillId))
          .map(async (item) => {
            const response = await fetch(
              `https://skillswap-qivf.onrender.com/api/wants-to-learn/${item.learnId}`,
              { method: 'DELETE' }
            );

            if (!response.ok) {
              throw new Error('Failed to remove a learning skill');
            }
          })
      );

      const existingTeaching = new Set(currentTeaches.map((item) => item.skillId));
      const existingLearning = new Set(
        currentWantsToLearn.map((item) => item.skillId)
      );

      await Promise.all(
        editTeachingSkillIds
          .filter((skillId) => !existingTeaching.has(skillId))
          .map(async (skillId) => {
            const response = await fetch('https://skillswap-qivf.onrender.com/api/teaches', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                studentId,
                skillId,
                skillLevel: 'BEGINNER',
                experienceYears: 0,
              }),
            });

            if (!response.ok) {
              throw new Error('Failed to add a teaching skill');
            }
          })
      );

      await Promise.all(
        editLearningSkillIds
          .filter((skillId) => !existingLearning.has(skillId))
          .map(async (skillId) => {
            const response = await fetch(
              'https://skillswap-qivf.onrender.com/api/wants-to-learn',
              {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  studentId,
                  skillId,
                  priority: 1,
                  targetLevel: 'BEGINNER',
                }),
              }
            );

            if (!response.ok) {
              throw new Error('Failed to add a learning skill');
            }
          })
      );

      const [teachesResponse, wantsResponse] = await Promise.all([
        fetch('https://skillswap-qivf.onrender.com/api/teaches'),
        fetch(`https://skillswap-qivf.onrender.com/api/wants-to-learn/student/${studentId}`),
      ]);

      if (!teachesResponse.ok || !wantsResponse.ok) {
        throw new Error('Failed to refresh skills');
      }

      const [updatedTeaches, updatedWants] = await Promise.all([
        teachesResponse.json(),
        wantsResponse.json(),
      ]);

      setTeaches(
        updatedTeaches.filter(
          (item: Teaches) => item.studentId === studentId
        )
      );
      setWantsToLearn(updatedWants);
      setSkillsMessage('Skills updated successfully.');
      setIsEditingSkills(false);
    } catch (error) {
      console.error('Error updating skills:', error);
      setSkillsMessage(
        'Unable to update skills. Please try again.'
      );
    } finally {
      setSkillsSaving(false);
    }
  };

  return (
    <section className="relative py-24 lg:py-32 bg-ink-50/50 overflow-hidden">
      <div className="absolute inset-0 bg-dot opacity-40" />

      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-primary-100/40 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          <div>
            <p className="reveal text-sm font-600 uppercase tracking-widest text-primary-600 mb-3">
              Student Profile Preview
            </p>

            <h2 className="reveal reveal-delay-1 font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-ink-900 leading-tight tracking-tight mb-5 text-balance">
              Meet the people you can learn from.
            </h2>

            <p className="reveal reveal-delay-2 text-lg text-ink-500 leading-relaxed mb-8">
              Every SkillSwap profile shows what a student can teach, what they
              want to learn, and what their peers say. Find your perfect
              learning match.
            </p>

            <a
              href="#explore"
              className="reveal reveal-delay-3 group inline-flex items-center gap-2 text-sm font-600 text-primary-700 hover:gap-3 transition-all duration-300"
            >
              Browse more students
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="reveal reveal-delay-2 relative">

            <div className="absolute inset-0 bg-gradient-to-br from-primary-200/30 to-accent-200/20 rounded-3xl blur-2xl" />

            <div className="relative bg-white rounded-3xl border border-ink-100 shadow-2xl shadow-ink-300/20 p-6 sm:p-8 max-w-md mx-auto">

              {student ? (
                <>

                  <div className="flex items-center gap-4 mb-6">

                    <div className="relative">

                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center text-white font-700 text-xl shadow-lg">
                        {student.name
                          .split(' ')
                          .map((name) => name[0])
                          .join('')
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>

                      <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-white" />

                    </div>

                    <div>
                      <h3 className="font-display font-700 text-lg text-ink-900">
                        {student.name}
                      </h3>

                      <p className="text-sm text-ink-400">
                        {student.department} • Year {student.year}
                      </p>
                    </div>

                  </div>

                  <p className="text-sm text-ink-500 leading-relaxed mb-6">
                    {student.bio}
                  </p>

                  <div className="mb-5">

                    <p className="text-[10px] font-600 uppercase tracking-wider text-primary-600 mb-2.5">
                      Teaches
                    </p>

                    <div className="flex flex-wrap gap-2">

                      {teaches.length > 0 ? (
                        teaches.map((item) => (
                          <span
                            key={item.teachId}
                            className="px-3 py-1.5 rounded-lg bg-primary-50 text-primary-700 text-sm font-500 border border-primary-100"
                          >
                            {getSkillName(item.skillId)}
                          </span>
                        ))
                      ) : (
                        <span className="text-sm text-ink-400">
                          No skills listed
                        </span>
                      )}

                    </div>
                  </div>

                  <div className="mb-6">

                    <p className="text-[10px] font-600 uppercase tracking-wider text-accent-600 mb-2.5">
                      Wants to learn
                    </p>

                    <div className="flex flex-wrap gap-2">

                      {wantsToLearn.length > 0 ? (
                        wantsToLearn.map((item) => (
                          <span
                            key={item.learnId}
                            className="px-3 py-1.5 rounded-lg bg-accent-50 text-accent-700 text-sm font-500 border border-accent-100"
                          >
                            {getSkillName(item.skillId)}
                          </span>
                        ))
                      ) : (
                        <span className="text-sm text-ink-400">
                          No skills listed
                        </span>
                      )}

                    </div>
                  </div>

                  <div className="mb-6">
                    <p className="text-[10px] font-600 uppercase tracking-wider text-primary-600 mb-2.5">
                      Reviews received
                    </p>

                    {reviews.length > 0 ? (
                      <div className="space-y-3 max-h-40 overflow-y-auto pr-1">
                        {reviews.map((review) => (
                          <div
                            key={review.reviewId}
                            className="p-3 rounded-xl bg-ink-50 border border-ink-100"
                          >
                            <div className="flex items-center gap-1 mb-1">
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

                  <div className="flex items-center justify-between pt-5 border-t border-ink-100">

                    <div className="flex items-center gap-1">

                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-accent-400 fill-accent-400"
                        />
                      ))}

                      <span className="text-sm font-500 text-ink-400 ml-1.5">
                        {rating !== null ? rating.toFixed(1) : 'New'}
                      </span>

                    </div>

                    <button
                      onClick={openEditSkills}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink-900 text-white text-sm font-600 hover:bg-primary-700 transition-colors duration-300"
                    >
                      <Pencil className="w-4 h-4" />
                      Edit Skills
                    </button>

                  </div>

                </>
              ) : (
                <div className="py-12 text-center text-ink-400">
                  Loading profile...
                </div>
              )}

            </div>
          </div>

        </div>
      </div>

      {isEditingSkills && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-5">
          <div
            className="absolute inset-0 bg-ink-900/60 backdrop-blur-sm"
            onClick={closeEditSkills}
          />

          <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-3xl shadow-2xl p-7 sm:p-8">
            <button
              onClick={closeEditSkills}
              disabled={skillsSaving}
              className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-ink-400 hover:bg-ink-50 hover:text-ink-700 transition-colors"
              aria-label="Close edit skills"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-10 mb-6">
              <p className="text-sm font-600 uppercase tracking-widest text-primary-600 mb-2">
                Edit Skills
              </p>

              <h3 className="font-display font-800 text-2xl text-ink-900 mb-2">
                Update your skill exchange profile
              </h3>

              <p className="text-sm text-ink-500 leading-relaxed">
                Choose the skills you can teach and the skills you want to learn.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-700 text-ink-800 mb-3">
                  Skills I can teach
                </p>

                <div className="max-h-64 overflow-y-auto space-y-2 rounded-2xl border border-ink-100 p-3">
                  {skills.map((skill) => (
                    <label
                      key={skill.skillId}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-primary-50 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={editTeachingSkillIds.includes(skill.skillId)}
                        onChange={() => toggleTeachingSkill(skill.skillId)}
                        disabled={skillsSaving}
                        className="w-4 h-4 accent-primary-600"
                      />
                      <span className="text-sm text-ink-700">
                        {skill.skillName}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-700 text-ink-800 mb-3">
                  Skills I want to learn
                </p>

                <div className="max-h-64 overflow-y-auto space-y-2 rounded-2xl border border-ink-100 p-3">
                  {skills.map((skill) => (
                    <label
                      key={skill.skillId}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-accent-50 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={editLearningSkillIds.includes(skill.skillId)}
                        onChange={() => toggleLearningSkill(skill.skillId)}
                        disabled={skillsSaving}
                        className="w-4 h-4 accent-primary-600"
                      />
                      <span className="text-sm text-ink-700">
                        {skill.skillName}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {skillsMessage && (
              <div
                className={`mt-5 rounded-xl px-4 py-3 text-sm ${
                  skillsMessage === 'Skills updated successfully.'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                    : 'bg-red-50 text-red-700 border border-red-100'
                }`}
              >
                {skillsMessage}
              </div>
            )}

            <div className="flex gap-3 mt-6">
              <button
                onClick={closeEditSkills}
                disabled={skillsSaving}
                className="flex-1 rounded-xl border border-ink-200 px-4 py-3 text-sm font-700 text-ink-700 hover:bg-ink-50 disabled:opacity-50 transition-colors"
              >
                Cancel
              </button>

              <button
                onClick={saveSkills}
                disabled={skillsSaving}
                className="flex-1 rounded-xl bg-primary-600 px-4 py-3 text-sm font-700 text-white hover:bg-primary-700 disabled:opacity-50 transition-colors"
              >
                {skillsSaving ? 'Saving...' : 'Save Skills'}
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}