const http = require('http');

function post(url, data) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify(data);
    const u = new URL(url);
    const req = http.request(
      {
        hostname: u.hostname,
        port: u.port,
        path: u.pathname,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(postData),
        },
      },
      (res) => {
        let raw = '';
        res.on('data', (c) => (raw += c));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(raw) });
          } catch (e) {
            resolve({ status: res.statusCode, raw });
          }
        });
      }
    );
    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

function get(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let raw = '';
      res.on('data', (c) => (raw += c));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(raw) });
        } catch (e) {
          resolve({ status: res.statusCode, raw });
        }
      });
    }).on('error', reject);
  });
}

async function run() {
  console.log('--- Testing Faculty Interview Slot Creation ---');
  const createRes = await post('http://localhost:5000/api/interviews/slots', {
    title: 'Faculty Distributed Systems Mock',
    interviewType: 'Technical Mock',
    date: '2026-10-20',
    startTime: '03:00 PM',
    endTime: '03:45 PM',
    venue: 'Faculty Lab 3 / Online',
    meetingLink: 'https://meet.google.com/fac-live-mock',
    interviewerName: 'Dr. Ramesh Kulkarni (Faculty Interviewer)',
    facultyId: 'usr_faculty_01',
  });
  console.log('Create Slot Response:', createRes.status, createRes.body?.success, createRes.body?.slot?.interviewerName);

  const slotId = createRes.body?.slot?._id;

  console.log('\n--- Testing Student Booking of Faculty Slot ---');
  const bookRes = await post(`http://localhost:5000/api/interviews/slots/${slotId}/book`, {
    studentNotes: 'Need thorough grilling on Redis caching and Kafka',
  });
  console.log('Book Slot Response:', bookRes.status, bookRes.body?.success, bookRes.body?.slot?.bookedByName);

  console.log('\n--- Testing Faculty Feedback Evaluation Submission ---');
  const feedbackRes = await post('http://localhost:5000/api/feedback', {
    interviewSlotId: slotId,
    studentId: 'usr_student_01',
    facultyId: 'usr_faculty_01',
    interviewerName: 'Dr. Ramesh Kulkarni (Faculty Interviewer)',
    technicalScore: 92,
    communicationScore: 88,
    confidenceScore: 90,
    problemSolvingScore: 94,
    overallScore: 91,
    strengths: 'Exceptional knowledge of message brokers and event-driven architecture.',
    areasForImprovement: 'Minor polish on distributed lock edge cases.',
    comments: 'Superb interview. High probability of clearing Tier-1 placement rounds.',
    recommendation: 'Exceptional / Ready for Day-1 Placement',
  });
  console.log('Feedback Response:', feedbackRes.status, feedbackRes.body?.success, feedbackRes.body?.feedback?.interviewerName, 'Score:', feedbackRes.body?.feedback?.overallScore);

  console.log('\n--- Testing Retrieval of Feedbacks ---');
  const allFeedbacks = await get('http://localhost:5000/api/feedback/all');
  console.log('Total Feedbacks in DB:', allFeedbacks.body?.count, 'Latest Interviewer:', allFeedbacks.body?.feedbacks?.[0]?.interviewerName);
}

run().catch(console.error);
