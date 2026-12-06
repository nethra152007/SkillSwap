import { useEffect, useState } from 'react';
import { Check, X, Clock, Calendar, Star } from 'lucide-react';

type SwapRequest = {
  requestId: number;
  senderId: number;
  receiverId: number;
  senderSkillId: number;
  receiverSkillId: number;
  matchScore: number | null;
  message: string | null;
  status: string;
};

type Student = {
  studentId: number;
  name: string;
  department: string;
  year: number;
};

type Skill = {
  skillId: number;
  skillName: string;
};

type SkillSession = {
  sessionId: number;
  requestId: number;
  scheduledDate: string;
  startTime: string;
  endTime: string;
  mode: string;
  location: string | null;
  status: string;
};

type Review = {
  reviewId: number;
  sessionId: number;
  reviewerId: number;
  revieweeId: number;
  rating: number;
  comment: string | null;
};

export default function SwapRequests() {
  const [requests, setRequests] = useState<SwapRequest[]>([]);
  const [sessionMap, setSessionMap] = useState<Record<number, SkillSession>>({});
  const [students, setStudents] = useState<Student[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<number | null>(null);
  const [sessionStatusLoading, setSessionStatusLoading] = useState<number | null>(null);
  const [error, setError] = useState('');

  const [selectedRequest, setSelectedRequest] =
    useState<SwapRequest | null>(null);

  const [scheduledDate, setScheduledDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [mode, setMode] = useState('ONLINE');
  const [location, setLocation] = useState('');

  const [sessionLoading, setSessionLoading] = useState(false);
  const [sessionMessage, setSessionMessage] = useState('');
  const [sessionCreated, setSessionCreated] = useState(false);

  const [reviewRequest, setReviewRequest] =
    useState<SwapRequest | null>(null);
  const [reviewSession, setReviewSession] =
    useState<SkillSession | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewMessage, setReviewMessage] = useState('');
  const [reviewCreated, setReviewCreated] = useState(false);
  const [reviewAlreadyExists, setReviewAlreadyExists] = useState(false);

  const storedStudentId = localStorage.getItem('skillswapStudentId');
  const studentId = storedStudentId ? Number(storedStudentId) : null;

  useEffect(() => {
    if (!studentId || Number.isNaN(studentId)) {
      setError('Unable to identify the logged-in student.');
      setLoading(false);
      return;
    }

    Promise.all([
      fetch('https://skillswap-qivf.onrender.com/api/swap-requests').then(
        (response) => {
          if (!response.ok) {
            throw new Error('Failed to fetch requests');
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
    ])
      .then(([requestData, studentData, skillData]) => {
        const userRequests = (requestData as SwapRequest[]).filter(
          (request) =>
            request.senderId === studentId ||
            request.receiverId === studentId
        );

        setRequests(userRequests);
        setStudents(studentData);
        setSkills(skillData);
        setLoading(false);

        const acceptedRequests = userRequests.filter(
          (request) => request.status === 'ACCEPTED'
        );

        if (acceptedRequests.length > 0) {
          Promise.all(
            acceptedRequests.map(async (request) => {
              const response = await fetch(
                `https://skillswap-qivf.onrender.com/api/skill-sessions/request/${request.requestId}`
              );

              if (!response.ok) {
                return null;
              }

              const session: SkillSession = await response.json();
              return { requestId: request.requestId, session };
            })
          ).then((sessionResults) => {
            const nextSessionMap: Record<number, SkillSession> = {};

            sessionResults.forEach((result) => {
              if (result) {
                nextSessionMap[result.requestId] = result.session;
              }
            });

            setSessionMap(nextSessionMap);
          });
        } else {
          setSessionMap({});
        }
      })
      .catch(() => {
        setError('Unable to load swap requests.');
        setLoading(false);
      });
  }, []);

  const getStudentName = (studentId: number) => {
    return (
      students.find((student) => student.studentId === studentId)?.name ??
      'Student'
    );
  };

  const getSessionForRequest = (requestId: number) => {
    return sessionMap[requestId];
  };

  const getCounterpartId = (request: SwapRequest) => {
    return request.senderId === studentId
      ? request.receiverId
      : request.senderId;
  };

  const isSessionOver = (session: SkillSession) => {
    const sessionEnd = new Date(
      `${session.scheduledDate}T${session.endTime}`
    );

    return sessionEnd.getTime() <= Date.now();
  };

  const markSessionCompleted = async (session: SkillSession) => {
    if (session.status === 'COMPLETED') {
      return;
    }

    if (!isSessionOver(session)) {
      setError('The session can be marked completed after the scheduled end time.');
      return;
    }

    setSessionStatusLoading(session.sessionId);

    try {
      const response = await fetch(
        `https://skillswap-qivf.onrender.com/api/skill-sessions/${session.sessionId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            requestId: session.requestId,
            scheduledDate: session.scheduledDate,
            startTime: session.startTime,
            endTime: session.endTime,
            mode: session.mode,
            location: session.location,
            status: 'COMPLETED',
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to complete session');
      }

      const updatedSession: SkillSession = await response.json();

      setSessionMap((currentMap) => ({
        ...currentMap,
        [updatedSession.requestId]: updatedSession,
      }));

      setError('');
    } catch {
      setError('Unable to mark the session as completed.');
    } finally {
      setSessionStatusLoading(null);
    }
  };

  const openReviewForm = async (request: SwapRequest) => {
    setReviewRequest(request);
    setReviewSession(null);
    setReviewRating(5);
    setReviewComment('');
    setReviewMessage('');
    setReviewCreated(false);
    setReviewAlreadyExists(false);
    setReviewLoading(true);

    try {
      const sessionResponse = await fetch(
        `https://skillswap-qivf.onrender.com/api/skill-sessions/request/${request.requestId}`
      );

      if (sessionResponse.status === 404) {
        setReviewMessage(
          'No skill session has been scheduled for this request yet.'
        );
        return;
      }

      if (!sessionResponse.ok) {
        throw new Error('Failed to fetch session');
      }

      const session: SkillSession = await sessionResponse.json();
      setReviewSession(session);

      if (session.status !== 'COMPLETED') {
        setReviewMessage(
          'You can leave a review after the skill session is completed.'
        );
        return;
      }

      const reviewsResponse = await fetch(
        `https://skillswap-qivf.onrender.com/api/reviews/session/${session.sessionId}`
      );

      if (!reviewsResponse.ok) {
        throw new Error('Failed to fetch reviews');
      }

      const reviews: Review[] = await reviewsResponse.json();

      const existingReview = reviews.find(
        (review) =>
          review.reviewerId === studentId &&
          review.revieweeId === (request.senderId === studentId ? request.receiverId : request.senderId)
      );

      if (existingReview) {
        setReviewRating(existingReview.rating);
        setReviewComment(existingReview.comment ?? '');
        setReviewAlreadyExists(true);
        setReviewMessage('You have already reviewed this skill session.');
      }
    } catch {
      setReviewMessage(
        'Unable to load the review form. Please try again.'
      );
    } finally {
      setReviewLoading(false);
    }
  };

  const closeReviewForm = () => {
    if (reviewLoading) {
      return;
    }

    setReviewRequest(null);
    setReviewSession(null);
    setReviewRating(5);
    setReviewComment('');
    setReviewMessage('');
    setReviewCreated(false);
    setReviewAlreadyExists(false);
  };

  const submitReview = async () => {
    if (!reviewRequest || !reviewSession) {
      return;
    }

    if (reviewRating < 1 || reviewRating > 5) {
      setReviewMessage('Please select a rating from 1 to 5.');
      return;
    }

    if (!studentId || Number.isNaN(studentId)) {
      setReviewMessage('Unable to identify the logged-in student.');
      return;
    }

    setReviewLoading(true);
    setReviewMessage('');

    try {
      const response = await fetch(
        'https://skillswap-qivf.onrender.com/api/reviews',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            sessionId: reviewSession.sessionId,
            reviewerId: studentId,
            revieweeId:
              reviewRequest.senderId === studentId
                ? reviewRequest.receiverId
                : reviewRequest.senderId,
            rating: reviewRating,
            comment: reviewComment.trim() || null,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to create review');
      }

      setReviewCreated(true);
      setReviewMessage('Review submitted successfully!');
    } catch {
      setReviewMessage(
        'Unable to submit the review. Please try again.'
      );
    } finally {
      setReviewLoading(false);
    }
  };

  const getSkillName = (skillId: number) => {
    return (
      skills.find((skill) => skill.skillId === skillId)?.skillName ??
      'Skill'
    );
  };

  const updateRequestStatus = async (
    request: SwapRequest,
    status: 'ACCEPTED' | 'REJECTED'
  ) => {
    setActionLoading(request.requestId);

    try {
      const response = await fetch(
        `https://skillswap-qivf.onrender.com/api/swap-requests/${request.requestId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            senderId: request.senderId,
            receiverId: request.receiverId,
            senderSkillId: request.senderSkillId,
            receiverSkillId: request.receiverSkillId,
            matchScore: request.matchScore,
            message: request.message,
            status,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to update request');
      }

      setRequests((currentRequests) =>
        currentRequests.map((item) =>
          item.requestId === request.requestId
            ? { ...item, status }
            : item
        )
      );
    } catch {
      setError('Unable to update the request.');
    } finally {
      setActionLoading(null);
    }
  };

  const openScheduleForm = (request: SwapRequest) => {
    setSelectedRequest(request);
    setScheduledDate('');
    setStartTime('');
    setEndTime('');
    setMode('ONLINE');
    setLocation('');
    setSessionMessage('');
    setSessionCreated(false);
  };

  const closeScheduleForm = () => {
    if (sessionLoading) {
      return;
    }

    setSelectedRequest(null);
    setScheduledDate('');
    setStartTime('');
    setEndTime('');
    setMode('ONLINE');
    setLocation('');
    setSessionMessage('');
    setSessionCreated(false);
  };

  const createSession = async () => {
    if (!selectedRequest) {
      return;
    }

    if (!scheduledDate || !startTime || !endTime) {
      setSessionMessage('Please fill in the date, start time, and end time.');
      return;
    }

    if (endTime <= startTime) {
      setSessionMessage('End time must be later than start time.');
      return;
    }

    if (mode === 'IN_PERSON' && !location.trim()) {
      setSessionMessage('Please enter a location for an in-person session.');
      return;
    }

    setSessionLoading(true);
    setSessionMessage('');

    try {
      const existingResponse = await fetch(
        `https://skillswap-qivf.onrender.com/api/skill-sessions/request/${selectedRequest.requestId}`
      );

      if (existingResponse.ok) {
        setSessionMessage(
          'A session has already been scheduled for this request.'
        );
        setSessionCreated(true);
        setSessionLoading(false);
        return;
      }

      if (existingResponse.status !== 404) {
        throw new Error('Failed to check existing session');
      }

      const response = await fetch(
        'https://skillswap-qivf.onrender.com/api/skill-sessions',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            requestId: selectedRequest.requestId,
            scheduledDate,
            startTime,
            endTime,
            mode,
            location: location.trim() || null,
            status: 'SCHEDULED',
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to create session');
      }

      setSessionCreated(true);
      setSessionMessage('Skill session scheduled successfully!');
    } catch {
      setSessionMessage(
        'Unable to schedule the session. Please try again.'
      );
    } finally {
      setSessionLoading(false);
    }
  };

  return (
    <section className="relative py-24 lg:py-32 bg-ink-50 overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-primary-50/60 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">

        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="reveal text-sm font-600 uppercase tracking-widest text-primary-600 mb-3">
            Swap Requests
          </p>

          <h2 className="reveal reveal-delay-1 font-display font-800 text-3xl sm:text-4xl lg:text-5xl text-ink-900 leading-tight tracking-tight mb-4">
            Your swap requests.
          </h2>

          <p className="reveal reveal-delay-2 text-lg text-ink-500 leading-relaxed">
            Review students who want to exchange skills with you.
          </p>
        </div>

        {loading && (
          <div className="text-center py-10 text-ink-500">
            Loading requests...
          </div>
        )}

        {error && (
          <div className="text-center py-10 text-red-500">
            {error}
          </div>
        )}

        {!loading && !error && requests.length === 0 && (
          <div className="max-w-xl mx-auto text-center bg-white rounded-2xl border border-ink-100 p-8">
            <p className="text-ink-500">
              You don't have any swap requests yet.
            </p>
          </div>
        )}

        {!loading && !error && requests.length > 0 && (
          <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
            {requests.map((request, idx) => {
              const isIncoming = request.receiverId === studentId;
              const counterpartId = isIncoming
                ? request.senderId
                : request.receiverId;
              const counterpartName = getStudentName(counterpartId);
              const senderSkill = getSkillName(request.senderSkillId);
              const receiverSkill = getSkillName(request.receiverSkillId);
              const session = getSessionForRequest(request.requestId);

              const isPending = request.status === 'PENDING';
              const isAccepted = request.status === 'ACCEPTED';
              const isRejected = request.status === 'REJECTED';

              return (
                <div
                  key={request.requestId}
                  className={`reveal reveal-delay-${Math.min(
                    idx + 1,
                    4
                  )} bg-white rounded-2xl border border-ink-100 p-6 shadow-sm`}
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center text-white font-700 text-lg">
                        {counterpartName
                          .split(' ')
                          .map((name) => name[0])
                          .join('')
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>

                      <div>
                        <h3 className="font-display font-700 text-base text-ink-900">
                          {counterpartName}
                        </h3>

                        <p className="text-xs text-ink-400">
                          {isIncoming
                            ? 'wants to exchange skills with you'
                            : 'your skill exchange request'}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-600 ${
                        isPending
                          ? 'bg-amber-50 text-amber-700'
                          : isAccepted
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-red-50 text-red-700'
                      }`}
                    >
                      {isPending && <Clock className="w-3.5 h-3.5" />}
                      {request.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="rounded-xl bg-primary-50 p-4">
                      <p className="text-[10px] font-600 uppercase tracking-wider text-primary-600 mb-1">
                        {isIncoming ? 'They offer' : 'You offer'}
                      </p>

                      <p className="text-sm font-700 text-ink-800">
                        {senderSkill}
                      </p>
                    </div>

                    <div className="rounded-xl bg-accent-50 p-4">
                      <p className="text-[10px] font-600 uppercase tracking-wider text-accent-600 mb-1">
                        They want
                      </p>

                      <p className="text-sm font-700 text-ink-800">
                        {receiverSkill}
                      </p>
                    </div>
                  </div>

                  {request.message && (
                    <div className="rounded-xl bg-ink-50 p-4 mb-5">
                      <p className="text-xs font-600 text-ink-500 mb-1">
                        Message
                      </p>

                      <p className="text-sm text-ink-700 leading-relaxed">
                        "{request.message}"
                      </p>
                    </div>
                  )}

                  {isPending && isIncoming && (
                    <div className="flex gap-3">
                      <button
                        onClick={() =>
                          updateRequestStatus(request, 'ACCEPTED')
                        }
                        disabled={actionLoading === request.requestId}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-700 text-white hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Check className="w-4 h-4" />

                        {actionLoading === request.requestId
                          ? 'Updating...'
                          : 'Accept'}
                      </button>

                      <button
                        onClick={() =>
                          updateRequestStatus(request, 'REJECTED')
                        }
                        disabled={actionLoading === request.requestId}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-ink-200 px-4 py-3 text-sm font-700 text-ink-700 hover:bg-ink-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Reject
                      </button>
                    </div>
                  )}

                  {isAccepted && (
                    <div>
                      <div className="text-sm font-600 text-emerald-700 mb-4">
                        ✓ Request accepted. You can now arrange your skill
                        exchange.
                      </div>

                      {session && (
                        <div className="rounded-xl bg-primary-50 border border-primary-100 p-4 mb-4">
                          <p className="text-xs font-600 uppercase tracking-wider text-primary-600 mb-2">
                            {session.status === 'COMPLETED'
                              ? 'Session completed'
                              : 'Session scheduled'}
                          </p>
                          <p className="text-sm font-700 text-ink-800">
                            {session.scheduledDate} • {session.startTime} - {session.endTime}
                          </p>
                          <p className="text-xs text-ink-500 mt-1">
                            {session.mode === 'ONLINE' ? 'Online' : 'In-person'}
                            {session.location ? ` • ${session.location}` : ''}
                          </p>
                        </div>
                      )}

                      {session &&
                        session.status === 'SCHEDULED' &&
                        isSessionOver(session) && (
                          <div className="mb-4">
                            <p className="text-xs text-ink-500 mb-2">
                              Either participant can mark the session as completed.
                            </p>

                            <button
                              onClick={() => markSessionCompleted(session)}
                              disabled={sessionStatusLoading === session.sessionId}
                              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-700 text-white hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                              <Check className="w-4 h-4" />
                              {sessionStatusLoading === session.sessionId
                                ? 'Updating...'
                                : 'Mark Session as Completed'}
                            </button>
                          </div>
                        )}

                      {session && session.status === 'COMPLETED' && (
                        <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-4 mb-4">
                          <p className="text-sm font-600 text-emerald-700">
                            Session completed. Both participants can now leave their own review.
                          </p>
                        </div>
                      )}

                      {!session && (
                        <div className="rounded-xl bg-ink-50 border border-ink-100 p-4 mb-4">
                          <p className="text-sm font-600 text-ink-700">
                            Waiting for the other student to schedule the session.
                          </p>
                        </div>
                      )}

                      <div className="grid sm:grid-cols-2 gap-3">
                        {isIncoming && (
                          <button
                            onClick={() => openScheduleForm(request)}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-700 text-white hover:bg-primary-700 transition-colors"
                          >
                            <Calendar className="w-4 h-4" />
                            {session ? 'View / Reschedule Session' : 'Schedule Session'}
                          </button>
                        )}

                        {session && (
                          <button
                            onClick={() => openReviewForm(request)}
                            disabled={reviewLoading || session.status !== 'COMPLETED'}
                            className={`w-full inline-flex items-center justify-center gap-2 rounded-xl border border-accent-200 bg-accent-50 px-4 py-3 text-sm font-700 text-accent-700 hover:bg-accent-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${
                              !isIncoming ? 'sm:col-span-2' : ''
                            }`}
                          >
                            <Star className="w-4 h-4 fill-current" />
                            {session.status === 'COMPLETED'
                              ? 'Leave a Review'
                              : 'Review After Completion'}
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {isRejected && (
                    <div className="text-sm font-600 text-red-600">
                      {isIncoming
                        ? 'This request was rejected.'
                        : 'Your swap request was rejected.'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-5">
          <div
            className="absolute inset-0 bg-ink-900/60 backdrop-blur-sm"
            onClick={closeScheduleForm}
          />

          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-7 sm:p-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={closeScheduleForm}
              disabled={sessionLoading}
              className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-ink-400 hover:bg-ink-50 hover:text-ink-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-10 mb-6">
              <p className="text-sm font-600 uppercase tracking-widest text-primary-600 mb-2">
                Skill Session
              </p>

              <h3 className="font-display font-800 text-2xl text-ink-900 mb-2">
                Schedule your skill exchange
              </h3>

              <p className="text-sm text-ink-500">
                Set a date and time for your session with{' '}
                <span className="font-600 text-primary-700">
                  {getStudentName(
                    selectedRequest.receiverId === studentId
                      ? selectedRequest.senderId
                      : selectedRequest.receiverId
                  )}
                </span>
                .
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-5">
              <div>
                <label className="block text-sm font-600 text-ink-800 mb-2">
                  Date
                </label>

                <input
                  type="date"
                  value={scheduledDate}
                  onChange={(event) =>
                    setScheduledDate(event.target.value)
                  }
                  disabled={sessionLoading || sessionCreated}
                  className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm text-ink-800 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-600 text-ink-800 mb-2">
                  Mode
                </label>

                <select
                  value={mode}
                  onChange={(event) => setMode(event.target.value)}
                  disabled={sessionLoading || sessionCreated}
                  className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm text-ink-800 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
                >
                  <option value="ONLINE">Online</option>
                  <option value="IN_PERSON">In-person</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-5">
              <div>
                <label className="block text-sm font-600 text-ink-800 mb-2">
                  Start time
                </label>

                <input
                  type="time"
                  value={startTime}
                  onChange={(event) =>
                    setStartTime(event.target.value)
                  }
                  disabled={sessionLoading || sessionCreated}
                  className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm text-ink-800 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-600 text-ink-800 mb-2">
                  End time
                </label>

                <input
                  type="time"
                  value={endTime}
                  onChange={(event) =>
                    setEndTime(event.target.value)
                  }
                  disabled={sessionLoading || sessionCreated}
                  className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm text-ink-800 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-600 text-ink-800 mb-2">
                {mode === 'ONLINE' ? 'Meeting link' : 'Location'}
              </label>

              <input
                type="text"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                disabled={sessionLoading || sessionCreated}
                placeholder={
                  mode === 'ONLINE'
                    ? 'e.g. Google Meet link'
                    : 'e.g. Library, Block A'
                }
                className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm text-ink-800 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
              />
            </div>

            {sessionMessage && (
              <div
                className={`mb-5 rounded-xl px-4 py-3 text-sm ${
                  sessionCreated
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                    : 'bg-red-50 text-red-700 border border-red-100'
                }`}
              >
                {sessionMessage}
              </div>
            )}

            <button
              onClick={createSession}
              disabled={sessionLoading || sessionCreated}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-5 py-3.5 text-sm font-700 text-white hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Calendar className="w-4 h-4" />

              {sessionLoading
                ? 'Scheduling...'
                : sessionCreated
                ? 'Session Scheduled'
                : 'Schedule Session'}
            </button>
          </div>
        </div>
      )}

      {reviewRequest && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-5">
          <div
            className="absolute inset-0 bg-ink-900/60 backdrop-blur-sm"
            onClick={closeReviewForm}
          />

          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-7 sm:p-8">
            <button
              onClick={closeReviewForm}
              disabled={reviewLoading}
              className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-ink-400 hover:bg-ink-50 hover:text-ink-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-10 mb-6">
              <p className="text-sm font-600 uppercase tracking-widest text-accent-600 mb-2">
                Skill Session Review
              </p>

              <h3 className="font-display font-800 text-2xl text-ink-900 mb-2">
                Share your experience
              </h3>

              <p className="text-sm text-ink-500">
                Review your skill exchange with{' '}
                <span className="font-600 text-primary-700">
                  {getStudentName(getCounterpartId(reviewRequest))}
                </span>
                .
              </p>
            </div>

            {reviewLoading && (
              <div className="py-8 text-center text-sm text-ink-500">
                Loading review details...
              </div>
            )}

            {!reviewLoading && reviewMessage && (
              <div
                className={`mb-5 rounded-xl px-4 py-3 text-sm ${
                  reviewCreated || reviewAlreadyExists
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                    : 'bg-amber-50 text-amber-700 border border-amber-100'
                }`}
              >
                {reviewMessage}
              </div>
            )}

            {!reviewLoading &&
              reviewSession?.status === 'COMPLETED' &&
              !reviewAlreadyExists &&
              !reviewCreated && (
                <>
                  <div className="mb-6">
                    <p className="text-sm font-600 text-ink-800 mb-3">
                      Your rating
                    </p>

                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="p-1 rounded-lg hover:bg-accent-50 transition-colors"
                          aria-label={`Give ${star} star${
                            star === 1 ? '' : 's'
                          }`}
                        >
                          <Star
                            className={`w-7 h-7 ${
                              star <= reviewRating
                                ? 'text-accent-500 fill-accent-500'
                                : 'text-ink-200'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-600 text-ink-800 mb-2">
                      Comment
                    </label>

                    <textarea
                      value={reviewComment}
                      onChange={(event) =>
                        setReviewComment(event.target.value)
                      }
                      disabled={reviewLoading}
                      rows={4}
                      placeholder="Share a few words about the session..."
                      className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm text-ink-800 bg-white resize-none focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
                    />
                  </div>

                  <button
                    onClick={submitReview}
                    disabled={reviewLoading}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-accent-600 px-5 py-3.5 text-sm font-700 text-white hover:bg-accent-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Star className="w-4 h-4 fill-current" />
                    {reviewLoading ? 'Submitting...' : 'Submit Review'}
                  </button>
                </>
              )}

            {!reviewLoading &&
              reviewAlreadyExists &&
              reviewSession?.status === 'COMPLETED' && (
                <div className="rounded-2xl bg-ink-50 border border-ink-100 p-5">
                  <p className="text-sm font-600 text-ink-800 mb-3">
                    Your review
                  </p>

                  <div className="flex items-center gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-5 h-5 ${
                          star <= reviewRating
                            ? 'text-accent-500 fill-accent-500'
                            : 'text-ink-200'
                        }`}
                      />
                    ))}
                  </div>

                  {reviewComment && (
                    <p className="text-sm text-ink-600 leading-relaxed">
                      "{reviewComment}"
                    </p>
                  )}
                </div>
              )}

            {!reviewLoading &&
              reviewCreated &&
              reviewSession?.status === 'COMPLETED' && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-5">
                  <div className="flex items-center gap-2 text-emerald-700">
                    <Check className="w-5 h-5" />
                    <p className="text-sm font-700">
                      Thank you for your review!
                    </p>
                  </div>
                </div>
              )}

            {!reviewLoading &&
              reviewSession &&
              reviewSession.status !== 'COMPLETED' && (
                <div className="rounded-2xl bg-ink-50 border border-ink-100 p-5">
                  <p className="text-sm text-ink-600 leading-relaxed">
                    The session is currently{' '}
                    <span className="font-700">
                      {reviewSession.status.toLowerCase()}
                    </span>
                    . You can submit a review after it has been completed.
                  </p>
                </div>
              )}
          </div>
        </div>
      )}
    </section>
  );
}